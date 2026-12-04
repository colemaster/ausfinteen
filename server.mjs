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

// Hashed assets (e.g. _astro/*.js) can be cached forever
const IMMUTABLE_RE = /\/_astro\/|\.[\da-f]{8,}\./;
// Compressible content types
const COMPRESSIBLE_RE = /^(text\/|application\/json|application\/javascript|application\/manifest|image\/svg)/;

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

  let filePath = path.resolve(DIST_RESOLVED, '.' + relPath);
  if (filePath !== DIST_RESOLVED && !filePath.startsWith(DIST_RESOLVED + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  let statusCode = 200;

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  if (!fs.existsSync(filePath)) {
    if (fs.existsSync(filePath + '.html')) {
      filePath = filePath + '.html';
    } else {
      filePath = path.join(DIST_RESOLVED, '404.html');
      statusCode = 404;
    }
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain', 'Cache-Control': 'no-cache, no-store, must-revalidate' });
    res.end('404 Not Found');
    return;
  }

  const stat = fs.statSync(filePath);
  const etag = `W/"${stat.size}-${Math.floor(stat.mtimeMs)}"`;
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';

  // Performance: set aggressive caching for hashed assets, never immutable on 404
  const headers = { 'Content-Type': contentType, ETag: etag };
  if (statusCode === 404) {
    headers['Cache-Control'] = 'no-cache, no-store, must-revalidate';
  } else if (IMMUTABLE_RE.test(relPath)) {
    headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  } else if (ext === '.html') {
    headers['Cache-Control'] = 'public, max-age=0, must-revalidate';
  } else {
    headers['Cache-Control'] = 'public, max-age=3600';
  }

  // Security headers
  headers['X-Content-Type-Options'] = 'nosniff';
  headers['X-Frame-Options'] = 'DENY';
  headers['Referrer-Policy'] = 'strict-origin-when-cross-origin';

  const ifNoneMatch = req.headers['if-none-match'];
  if (
    statusCode === 200 &&
    ifNoneMatch &&
    (ifNoneMatch === etag || ifNoneMatch.split(',').map((s) => s.trim()).includes(etag))
  ) {
    res.writeHead(304, headers);
    res.end();
    return;
  }

  if (req.method === 'HEAD') {
    res.writeHead(statusCode, headers);
    res.end();
    return;
  }

  const onStreamError = (err) => {
    if (err && err.code !== 'ERR_STREAM_PREMATURE_CLOSE' && !res.destroyed) {
      res.destroy(err);
    }
  };

  // Performance: Brotli/gzip compression for compressible content
  const acceptEncoding = req.headers['accept-encoding'] || '';
  if (COMPRESSIBLE_RE.test(contentType)) {
    if (acceptEncoding.includes('br')) {
      headers['Content-Encoding'] = 'br';
      headers['Vary'] = 'Accept-Encoding';
      res.writeHead(statusCode, headers);
      pipeline(
        fs.createReadStream(filePath),
        zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } }),
        res,
        onStreamError,
      );
      return;
    } else if (acceptEncoding.includes('gzip')) {
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
      res.writeHead(statusCode, headers);
      pipeline(
        fs.createReadStream(filePath),
        zlib.createGzip({ level: 6 }),
        res,
        onStreamError,
      );
      return;
    }
  }

  res.writeHead(statusCode, headers);
  pipeline(fs.createReadStream(filePath), res, onStreamError);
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
    console.log(`  ➜ Features: Brotli/Gzip, ETag/304, immutable asset caching${BASE_PREFIX ? `, VITE_BASE=${BASE_PREFIX}` : ''}\n`);
  });
}
