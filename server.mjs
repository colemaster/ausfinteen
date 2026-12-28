import http from 'node:http';
import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pipeline } from 'node:stream';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, 'dist');
const DIST_RESOLVED = path.resolve(DIST);

if (!fs.existsSync(DIST_RESOLVED)) {
  console.error(`Error: dist directory not found at ${DIST_RESOLVED}. Run "npm run build" first.`);
  process.exit(1);
}

const rawBase = (process.env.VITE_BASE || '/').trim();
const BASE_PREFIX = rawBase === '/' || rawBase === ''
  ? ''
  : '/' + rawBase.replace(/^\/+|\/+$/g, '');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.csv': 'text/csv; charset=utf-8',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

const IMMUTABLE_RE = /\/_astro\/|\.[\da-f]{8,}\./;
const COMPRESSIBLE_RE = /^(text\/|application\/json|application\/javascript|application\/manifest|image\/svg)/;
const MAX_CACHE_FILE_BYTES = 512 * 1024;
const MAX_CACHE_TOTAL_BYTES = 32 * 1024 * 1024;

/**
 * Startup static file index: eliminates per-request fs.existsSync / fs.statSync
 * syscalls for every known file in dist/.
 */
const DIST_INDEX = new Map();
function buildDistIndex(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      buildDistIndex(abs);
    } else if (entry.isFile()) {
      const stat = fs.statSync(abs);
      const ext = path.extname(abs).toLowerCase();
      const contentType = MIME[ext] || 'application/octet-stream';
      const relUrl = '/' + path.relative(DIST_RESOLVED, abs).split(path.sep).join('/');
      const isImmutable = IMMUTABLE_RE.test(relUrl);
      const cacheControl = relUrl === '/404.html'
        ? 'no-cache, no-store, must-revalidate'
        : isImmutable
          ? 'public, max-age=31536000, immutable'
          : ext === '.html'
            ? 'public, max-age=0, must-revalidate'
            : 'public, max-age=3600';
      DIST_INDEX.set(relUrl, {
        filePath: abs,
        size: stat.size,
        etag: `W/"${stat.size}-${Math.floor(stat.mtimeMs)}"`,
        contentType,
        cacheControl,
        compressible: COMPRESSIBLE_RE.test(contentType),
      });
    }
  }
}
buildDistIndex(DIST_RESOLVED);
const NOT_FOUND_ENTRY = DIST_INDEX.get('/404.html') || null;

/**
 * Bounded LRU response cache storing raw + pre-compressed br/gzip Buffers
 * for static assets <= 512 KB.
 */
const responseCache = new Map();
let cacheBytes = 0;

function getCachedBuffer(entry, encoding) {
  const key = `${entry.filePath}\0${encoding}`;
  const hit = responseCache.get(key);
  if (hit) {
    // Refresh LRU position
    responseCache.delete(key);
    responseCache.set(key, hit);
    return hit;
  }
  const raw = fs.readFileSync(entry.filePath);
  const buf = encoding === 'br'
    ? zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } })
    : encoding === 'gzip'
      ? zlib.gzipSync(raw, { level: 6 })
      : raw;

  if (buf.length <= MAX_CACHE_TOTAL_BYTES) {
    while (cacheBytes + buf.length > MAX_CACHE_TOTAL_BYTES && responseCache.size > 0) {
      const oldestKey = responseCache.keys().next().value;
      const oldest = responseCache.get(oldestKey);
      responseCache.delete(oldestKey);
      cacheBytes -= oldest.length;
    }
    responseCache.set(key, buf);
    cacheBytes += buf.length;
  }
  return buf;
}

function resolveEntry(relPath) {
  const normalized = path.posix.normalize(relPath.startsWith('/') ? relPath : '/' + relPath);
  if (normalized.includes('\0') || normalized.startsWith('/..')) {
    return { status: 403, entry: null };
  }
  let entry = DIST_INDEX.get(normalized);
  if (entry) return { status: 200, entry };

  const trimmed = normalized.endsWith('/') ? normalized.slice(0, -1) : normalized;
  entry = DIST_INDEX.get(`${trimmed}/index.html`) || DIST_INDEX.get(`${trimmed}.html`);
  if (entry) return { status: 200, entry };

  return { status: 404, entry: NOT_FOUND_ENTRY };
}

function checkPort(port) {
  return new Promise((resolve) => {
    const s = net.createServer();
    s.once('error', () => resolve(false));
    s.once('listening', () => {
      s.close(() => resolve(true));
    });
    s.listen(port, '127.0.0.1');
  });
}

async function findAvailablePort(startPort) {
  for (let port = startPort; port < 65000; port++) {
    const ok = await checkPort(port);
    if (ok) return port;
  }
  return 0;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain', Allow: 'GET, HEAD' });
    res.end('Method Not Allowed');
    return;
  }

  let urlPath;
  try {
    urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('400 Bad Request');
    return;
  }

  let relPath = urlPath;
  if (BASE_PREFIX && (relPath === BASE_PREFIX || relPath.startsWith(BASE_PREFIX + '/'))) {
    relPath = relPath.slice(BASE_PREFIX.length) || '/';
  }

  const resolvedPath = path.resolve(DIST_RESOLVED, '.' + relPath);
  if (resolvedPath !== DIST_RESOLVED && !resolvedPath.startsWith(DIST_RESOLVED + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  const { status: statusCode, entry } = resolveEntry(relPath);
  if (!entry) {
    res.writeHead(statusCode, {
      'Content-Type': 'text/plain',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    });
    res.end(statusCode === 403 ? '403 Forbidden' : '404 Not Found');
    return;
  }

  const headers = {
    'Content-Type': entry.contentType,
    ETag: entry.etag,
    'Cache-Control': statusCode === 404 ? 'no-cache, no-store, must-revalidate' : entry.cacheControl,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  };

  const ifNoneMatch = req.headers['if-none-match'];
  if (
    statusCode === 200 &&
    ifNoneMatch &&
    (ifNoneMatch === entry.etag || ifNoneMatch.split(',').some((s) => s.trim() === entry.etag))
  ) {
    res.writeHead(304, headers);
    res.end();
    return;
  }

  const acceptEncoding = req.headers['accept-encoding'] || '';
  const encoding = entry.compressible
    ? acceptEncoding.includes('br')
      ? 'br'
      : acceptEncoding.includes('gzip')
        ? 'gzip'
        : 'identity'
    : 'identity';

  if (encoding !== 'identity') {
    headers['Content-Encoding'] = encoding;
    headers['Vary'] = 'Accept-Encoding';
  }

  if (req.method === 'HEAD') {
    res.writeHead(statusCode, headers);
    res.end();
    return;
  }

  // Fast path: cached pre-compressed Buffer for files <= 512 KB
  if (entry.size <= MAX_CACHE_FILE_BYTES) {
    const body = getCachedBuffer(entry, encoding);
    headers['Content-Length'] = body.length;
    res.writeHead(statusCode, headers);
    res.end(body);
    return;
  }

  // Large file streaming fallback
  const onStreamError = (err) => {
    if (err && err.code !== 'ERR_STREAM_PREMATURE_CLOSE' && !res.destroyed) {
      res.destroy(err);
    }
  };
  res.writeHead(statusCode, headers);
  if (encoding === 'br') {
    pipeline(
      fs.createReadStream(entry.filePath),
      zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } }),
      res,
      onStreamError,
    );
  } else if (encoding === 'gzip') {
    pipeline(
      fs.createReadStream(entry.filePath),
      zlib.createGzip({ level: 6 }),
      res,
      onStreamError,
    );
  } else {
    pipeline(fs.createReadStream(entry.filePath), res, onStreamError);
  }
});

async function runSelfCheck() {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const origin = `http://127.0.0.1:${addr.port}${BASE_PREFIX}`;
  try {
    const assert = (cond, msg) => {
      if (!cond) throw new Error(msg);
    };

    const home = await fetch(`${origin}/`);
    assert(home.status === 200, `Expected 200 for /, got ${home.status}`);
    assert((home.headers.get('content-type') || '').includes('text/html'), 'Expected text/html for /');
    const etag = home.headers.get('etag');
    assert(Boolean(etag), 'Expected ETag header on /');
    await home.arrayBuffer();

    const notMod = await fetch(`${origin}/`, { headers: { 'If-None-Match': etag } });
    assert(notMod.status === 304, `Expected 304 for If-None-Match, got ${notMod.status}`);

    const calc = await fetch(`${origin}/calculators/`);
    assert(calc.status === 200, `Expected 200 for /calculators/, got ${calc.status}`);
    await calc.arrayBuffer();

    const astroDir = path.join(DIST_RESOLVED, '_astro');
    if (fs.existsSync(astroDir)) {
      const jsFile = fs.readdirSync(astroDir).find((f) => f.endsWith('.js'));
      if (jsFile) {
        const asset = await fetch(`${origin}/_astro/${jsFile}`);
        assert(asset.status === 200, `Expected 200 for /_astro/${jsFile}, got ${asset.status}`);
        assert((asset.headers.get('cache-control') || '').includes('immutable'), 'Expected immutable Cache-Control on /_astro/ asset');
        await asset.arrayBuffer();
      }
    }

    const missing = await fetch(`${origin}/this-route-does-not-exist/`);
    assert(missing.status === 404, `Expected 404 for nonexistent route, got ${missing.status}`);
    assert(!(missing.headers.get('cache-control') || '').includes('immutable'), '404 must not send immutable Cache-Control');
    await missing.arrayBuffer();

    console.log(`server:check OK (${origin})`);
    server.close(() => process.exit(0));
  } catch (err) {
    console.error(`server:check FAILED:`, err);
    server.close(() => process.exit(1));
  }
}

if (process.argv.includes('--self-check')) {
  await runSelfCheck();
} else {
  const requestedPort = parseInt(process.env.PORT || '48000', 10);
  const PORT = process.env.PORT ? requestedPort : await findAvailablePort(requestedPort);
  server.listen(PORT, '0.0.0.0', () => {
    const activePort = server.address().port;
    console.log(`\n  🚀 AusFinance Suite Frontend Server Ready!`);
    console.log(`  ➜ Local:   http://localhost:${activePort}${BASE_PREFIX}/`);
    console.log(`  ➜ Network: http://0.0.0.0:${activePort}${BASE_PREFIX}/`);
    console.log(`  ➜ Features: Pre-indexed routes, 32MB LRU Brotli/Gzip cache, ETag/304, immutable assets${BASE_PREFIX ? `, VITE_BASE=${BASE_PREFIX}` : ''}\n`);
  });
}
