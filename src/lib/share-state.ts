/**
 * Client-Side URL State Sharing, Clipboard Helper & ISO/IEC 18004 QR Code Engine
 * Serializes arbitrary financial plans to URL hash `#plan=...` using CompressionStream / Base64URL,
 * writes `#plan=...` into `window.location.hash` so Share buttons & reloads preserve state,
 * and generates real scannable SVG QR codes with Reed-Solomon ECC Level L.
 */
import { toast } from '@/lib/toast';

/**
 * Copy arbitrary text to clipboard using secure `navigator.clipboard` with
 * legacy `<textarea>` fallback for non-HTTPS / WebView environments.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy copy
  }
  const bridged = window as unknown as { AndroidBridge?: { copyToClipboard?: (l: string, t: string) => void } };
  if (bridged.AndroidBridge?.copyToClipboard) {
    try {
      bridged.AndroidBridge.copyToClipboard('AusFinance Suite', text);
      return true;
    } catch {
      // Fall through
    }
  }
  return legacyCopyToClipboard(text);
}

/**
 * Copy the current page URL (including any `#plan=` / query state) to the
 * clipboard and show a "Link copied" toast via the sonner Toaster.
 */
export async function copyShareLink(): Promise<string> {
  const url = window.location.href;
  const ok = await copyTextToClipboard(url);
  if (ok) {
    toast.success('Link copied to clipboard');
  } else {
    toast.error('Could not copy link — copy it from the address bar');
  }
  return url;
}

function legacyCopyToClipboard(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export interface ShareNativeOptions {
  title?: string;
  text?: string;
}

export async function shareNative(
  options: ShareNativeOptions = {}
): Promise<'shared' | 'copied' | 'unsupported'> {
  const url = window.location.href;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: options.title ?? (typeof document !== 'undefined' ? document.title : undefined),
        text: options.text,
        url,
      });
      return 'shared';
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'AbortError') return 'shared';
      await copyShareLink();
      return 'copied';
    }
  }

  await copyShareLink();
  return 'copied';
}

function bytesToBase64Url(bytes: Uint8Array): string {
  const maybeModern = bytes as Uint8Array & {
    toBase64?: (opts?: { alphabet?: 'base64' | 'base64url'; omitPadding?: boolean }) => string;
  };
  if (typeof maybeModern.toBase64 === 'function') {
    return maybeModern.toBase64({ alphabet: 'base64url', omitPadding: true });
  }
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(cleanHash: string): Uint8Array {
  const ctor = Uint8Array as typeof Uint8Array & {
    fromBase64?: (b64: string, opts?: { alphabet?: 'base64' | 'base64url' }) => Uint8Array;
  };
  if (typeof ctor.fromBase64 === 'function') {
    return ctor.fromBase64(cleanHash, { alphabet: 'base64url' });
  }
  let b64 = cleanHash.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4 !== 0) b64 += '=';
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Losslessly compress an object to a URL-safe Base64URL string.
 */
export async function encodePlanToHash<T>(data: T): Promise<string> {
  const jsonStr = JSON.stringify(data);

  if (typeof CompressionStream !== 'undefined') {
    try {
      const stream = new Blob([jsonStr]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      const buffer = await new Response(stream).arrayBuffer();
      return bytesToBase64Url(new Uint8Array(buffer));
    } catch {
      // Fallback
    }
  }

  return bytesToBase64Url(new TextEncoder().encode(jsonStr));
}

/**
 * Encode `data` into `#plan=...`, update `window.location.hash` via `history.replaceState`
 * (preserving query string and Astro history state), copy to clipboard, and return the full URL.
 */
export async function writePlanToUrlHash<T>(data: T): Promise<string> {
  const hash = await encodePlanToHash(data);
  if (typeof window === 'undefined') return `#plan=${hash}`;
  const newUrl = `${window.location.origin}${window.location.pathname}${window.location.search}#plan=${hash}`;
  try {
    window.history.replaceState(
      window.history.state,
      '',
      `${window.location.pathname}${window.location.search}#plan=${hash}`,
    );
  } catch {}
  await copyTextToClipboard(newUrl);
  return newUrl;
}

/**
 * Decode a URL hash string back into the original object.
 */
export async function decodePlanFromHash<T>(hashStr: string): Promise<T | null> {
  try {
    const idx = hashStr.indexOf('plan=');
    const cleanHash = (idx >= 0 ? hashStr.slice(idx + 'plan='.length) : hashStr.replace(/^#/, '')).trim();
    if (!cleanHash) return null;

    const bytes = base64UrlToBytes(cleanHash);

    if (typeof DecompressionStream !== 'undefined') {
      try {
        const stream = new Blob([bytes as unknown as BlobPart])
          .stream()
          .pipeThrough(new DecompressionStream('deflate-raw'));
        const text = await new Response(stream).text();
        return JSON.parse(text) as T;
      } catch {
        // Fallback to uncompressed UTF-8
      }
    }

    const jsonStr = new TextDecoder().decode(bytes);
    return JSON.parse(jsonStr) as T;
  } catch (err) {
    console.warn('Failed to decode plan from hash:', err);
    return null;
  }
}

/**
 * Format CSV rows safely compliant with RFC 4180 and sanitize against CSV formula injection.
 */
export function exportToCSV(filename: string, headers: string[], rows: (string | number)[][]): void {
  const sanitize = (val: string | number): string => {
    let str = String(val ?? '');
    if (/^[=+\-@\t\r]/.test(str)) {
      str = "'" + str;
    }
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      str = '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  };

  const csvContent = [
    headers.map(sanitize).join(','),
    ...rows.map(row => row.map(sanitize).join(',')),
  ].join('\r\n');

  const safeFilename = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  const bridged = window as unknown as {
    AndroidBridge?: { downloadCsv?: (name: string, content: string) => void };
  };
  if (bridged.AndroidBridge?.downloadCsv) {
    bridged.AndroidBridge.downloadCsv(safeFilename, csvContent);
    return;
  }

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', safeFilename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/* ─── Pure Zero-Dependency ISO/IEC 18004 QR Code Generator (Byte Mode, ECC Level L, v1–v14) ─── */

interface QrVersionSpec {
  v: number;
  totalCodewords: number;
  ecCodewordsPerBlock: number;
  blocksGroup1: number;
  dataPerBlock1: number;
  blocksGroup2: number;
  dataPerBlock2: number;
  align: number[];
}

const QR_LEVEL_L_SPECS: QrVersionSpec[] = [
  { v: 1, totalCodewords: 26, ecCodewordsPerBlock: 7, blocksGroup1: 1, dataPerBlock1: 19, blocksGroup2: 0, dataPerBlock2: 0, align: [] },
  { v: 2, totalCodewords: 44, ecCodewordsPerBlock: 10, blocksGroup1: 1, dataPerBlock1: 34, blocksGroup2: 0, dataPerBlock2: 0, align: [6, 18] },
  { v: 3, totalCodewords: 70, ecCodewordsPerBlock: 15, blocksGroup1: 1, dataPerBlock1: 55, blocksGroup2: 0, dataPerBlock2: 0, align: [6, 22] },
  { v: 4, totalCodewords: 100, ecCodewordsPerBlock: 20, blocksGroup1: 1, dataPerBlock1: 80, blocksGroup2: 0, dataPerBlock2: 0, align: [6, 26] },
  { v: 5, totalCodewords: 134, ecCodewordsPerBlock: 26, blocksGroup1: 1, dataPerBlock1: 108, blocksGroup2: 0, dataPerBlock2: 0, align: [6, 30] },
  { v: 6, totalCodewords: 172, ecCodewordsPerBlock: 18, blocksGroup1: 2, dataPerBlock1: 68, blocksGroup2: 0, dataPerBlock2: 0, align: [6, 34] },
  { v: 7, totalCodewords: 196, ecCodewordsPerBlock: 20, blocksGroup1: 2, dataPerBlock1: 78, blocksGroup2: 0, dataPerBlock2: 0, align: [6, 22, 38] },
  { v: 8, totalCodewords: 242, ecCodewordsPerBlock: 24, blocksGroup1: 2, dataPerBlock1: 97, blocksGroup2: 0, dataPerBlock2: 0, align: [6, 24, 42] },
  { v: 9, totalCodewords: 292, ecCodewordsPerBlock: 30, blocksGroup1: 2, dataPerBlock1: 116, blocksGroup2: 0, dataPerBlock2: 0, align: [6, 26, 46] },
  { v: 10, totalCodewords: 346, ecCodewordsPerBlock: 18, blocksGroup1: 2, dataPerBlock1: 68, blocksGroup2: 2, dataPerBlock2: 69, align: [6, 28, 50] },
  { v: 11, totalCodewords: 404, ecCodewordsPerBlock: 20, blocksGroup1: 4, dataPerBlock1: 81, blocksGroup2: 0, dataPerBlock2: 0, align: [6, 30, 54] },
  { v: 12, totalCodewords: 466, ecCodewordsPerBlock: 24, blocksGroup1: 2, dataPerBlock1: 92, blocksGroup2: 2, dataPerBlock2: 93, align: [6, 32, 58] },
  { v: 13, totalCodewords: 532, ecCodewordsPerBlock: 26, blocksGroup1: 4, dataPerBlock1: 107, blocksGroup2: 0, dataPerBlock2: 0, align: [6, 34, 62] },
  { v: 14, totalCodewords: 581, ecCodewordsPerBlock: 30, blocksGroup1: 3, dataPerBlock1: 115, blocksGroup2: 1, dataPerBlock2: 116, align: [6, 26, 46, 66] },
];

function gfMul(x: number, y: number): number {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d);
    z ^= ((y >>> i) & 1) * x;
  }
  return z;
}

function rsDivisor(degree: number): Uint8Array {
  const result = new Uint8Array(degree);
  result[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) {
      result[j] = gfMul(result[j], root);
      if (j + 1 < degree) result[j] ^= result[j + 1];
    }
    root = gfMul(root, 0x02);
  }
  return result;
}

function rsRemainder(data: Uint8Array, divisor: Uint8Array): Uint8Array {
  const result = new Uint8Array(divisor.length);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ result[0];
    result.copyWithin(0, 1);
    result[divisor.length - 1] = 0;
    for (let j = 0; j < divisor.length; j++) {
      result[j] ^= gfMul(divisor[j], factor);
    }
  }
  return result;
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function encodeQrMatrix(text: string): boolean[][] | null {
  const payload = new TextEncoder().encode(text);
  const spec = QR_LEVEL_L_SPECS.find(s => {
    const capBytes =
      s.blocksGroup1 * s.dataPerBlock1 + s.blocksGroup2 * s.dataPerBlock2 - (s.v >= 10 ? 3 : 2);
    return payload.length <= capBytes;
  });
  if (!spec) return null;

  const dataCapacity =
    spec.blocksGroup1 * spec.dataPerBlock1 + spec.blocksGroup2 * spec.dataPerBlock2;
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };

  // Byte mode indicator (0100) + character count
  pushBits(0b0100, 4);
  pushBits(payload.length, spec.v >= 10 ? 16 : 8);
  for (let i = 0; i < payload.length; i++) pushBits(payload[i], 8);

  const maxBits = dataCapacity * 8;
  pushBits(0, Math.min(4, maxBits - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCodewords = new Uint8Array(dataCapacity);
  let byteIdx = 0;
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    dataCodewords[byteIdx++] = b;
  }
  let padToggle = true;
  while (byteIdx < dataCapacity) {
    dataCodewords[byteIdx++] = padToggle ? 0xec : 0x11;
    padToggle = !padToggle;
  }

  // Split into RS blocks & interleave
  const divisor = rsDivisor(spec.ecCodewordsPerBlock);
  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let offset = 0;
  const totalBlocks = spec.blocksGroup1 + spec.blocksGroup2;
  for (let b = 0; b < totalBlocks; b++) {
    const len = b < spec.blocksGroup1 ? spec.dataPerBlock1 : spec.dataPerBlock2;
    const slice = dataCodewords.subarray(offset, offset + len);
    offset += len;
    dataBlocks.push(slice);
    ecBlocks.push(rsRemainder(slice, divisor));
  }

  const allCodewords: number[] = [];
  const maxDataLen = Math.max(spec.dataPerBlock1, spec.dataPerBlock2);
  for (let i = 0; i < maxDataLen; i++) {
    for (const blk of dataBlocks) if (i < blk.length) allCodewords.push(blk[i]);
  }
  for (let i = 0; i < spec.ecCodewordsPerBlock; i++) {
    for (const blk of ecBlocks) allCodewords.push(blk[i]);
  }

  const size = spec.v * 4 + 17;
  const modules: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
  const isFunc: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false));

  const setFunc = (x: number, y: number, dark: boolean) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    modules[y][x] = dark;
    isFunc[y][x] = true;
  };

  const drawFinder = (cx: number, cy: number) => {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        setFunc(cx + dx, cy + dy, dist !== 2 && dist !== 4);
      }
    }
  };

  drawFinder(3, 3);
  drawFinder(size - 4, 3);
  drawFinder(3, size - 4);

  for (let i = 0; i < size; i++) {
    if (!isFunc[6][i]) setFunc(i, 6, i % 2 === 0);
    if (!isFunc[i][6]) setFunc(6, i, i % 2 === 0);
  }

  for (const ay of spec.align) {
    for (const ax of spec.align) {
      if ((ax === 6 && ay === 6) || (ax === 6 && ay === size - 7) || (ax === size - 7 && ay === 6)) {
        continue;
      }
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          setFunc(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
        }
      }
    }
  }

  // Reserve format info & dark module
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      setFunc(8, i, false);
      setFunc(i, 8, false);
    }
  }
  for (let i = 0; i < 8; i++) {
    setFunc(size - 1 - i, 8, false);
    setFunc(8, size - 1 - i, false);
  }
  setFunc(8, size - 8, true);

  if (spec.v >= 7) {
    let rem = spec.v;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    const vBits = (spec.v << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = ((vBits >>> i) & 1) !== 0;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setFunc(a, b, bit);
      setFunc(b, a, bit);
    }
  }

  // Place data bits in zig-zag columns
  let bitIdx = 0;
  const totalDataBits = allCodewords.length * 8;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vert : vert;
        if (!isFunc[y][x]) {
          let dark = false;
          if (bitIdx < totalDataBits) {
            dark = ((allCodewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) !== 0;
            bitIdx++;
          }
          // Mask 0: (x + y) % 2 === 0
          if ((x + y) % 2 === 0) dark = !dark;
          modules[y][x] = dark;
        }
      }
    }
  }

  // Format bits for ECC Level L (01) + Mask 0 (000) -> data = 0b01000
  const fmtData = (0b01 << 3) | 0;
  let fmtRem = fmtData;
  for (let i = 0; i < 10; i++) fmtRem = (fmtRem << 1) ^ ((fmtRem >>> 9) * 0x537);
  const fmtBits = ((fmtData << 10) | fmtRem) ^ 0x5412;

  for (let i = 0; i <= 5; i++) setFunc(8, i, ((fmtBits >>> i) & 1) !== 0);
  setFunc(8, 7, ((fmtBits >>> 6) & 1) !== 0);
  setFunc(8, 8, ((fmtBits >>> 7) & 1) !== 0);
  setFunc(7, 8, ((fmtBits >>> 8) & 1) !== 0);
  for (let i = 9; i < 15; i++) setFunc(14 - i, 8, ((fmtBits >>> i) & 1) !== 0);

  for (let i = 0; i < 8; i++) setFunc(size - 1 - i, 8, ((fmtBits >>> i) & 1) !== 0);
  for (let i = 8; i < 15; i++) setFunc(8, size - 15 + i, ((fmtBits >>> i) & 1) !== 0);
  setFunc(8, size - 8, true);

  return modules;
}

/**
 * Zero-dependency scannable ISO/IEC 18004 QR Code SVG generator for URL sharing.
 */
export function generateSimpleQRCodeSVG(text: string, size = 180): string {
  const safeText = escapeXml(text);
  const matrix = encodeQrMatrix(text);

  if (!matrix) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Share link QR preview" class="rounded-xl bg-white p-2 shadow-md">
      <rect width="100%" height="100%" fill="#ffffff"/>
      <text x="50%" y="48%" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">AusFinance Plan Link</text>
      <text x="50%" y="62%" font-family="monospace" font-size="8" fill="#64748b" text-anchor="middle">${safeText.slice(0, 26)}...</text>
    </svg>`;
  }

  const quietZone = 4;
  const n = matrix.length;
  const viewSize = n + quietZone * 2;
  const parts: string[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (matrix[y][x]) {
        parts.push(`M${x + quietZone},${y + quietZone}h1v1h-1z`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewSize} ${viewSize}" width="${size}" height="${size}" shape-rendering="crispEdges" role="img" aria-label="QR Code for ${safeText.slice(0, 60)}" class="rounded-xl bg-white p-2 shadow-md">
    <rect width="100%" height="100%" fill="#ffffff"/>
    <path fill="#0f172a" d="${parts.join('')}"/>
  </svg>`;
}
