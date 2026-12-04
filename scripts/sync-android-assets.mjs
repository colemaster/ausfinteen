#!/usr/bin/env node
/**
 * Syncs the compiled Astro static build (`dist/`) into the Android app's
 * bundled assets directory (`android/app/src/main/assets/public/`).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const androidAssetsPublicDir = path.join(
  rootDir,
  'android',
  'app',
  'src',
  'main',
  'assets',
  'public'
);

if (!fs.existsSync(distDir)) {
  console.error('❌ Error: dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

// Clean existing assets/public directory
if (fs.existsSync(androidAssetsPublicDir)) {
  fs.rmSync(androidAssetsPublicDir, { recursive: true, force: true });
}
fs.mkdirSync(androidAssetsPublicDir, { recursive: true });

// Recursively copy dist/ -> android/app/src/main/assets/public/
// Copies all compiled HTML, JS, CSS, fonts, SVG, JSON, WebP, AVIF, and JPG files while skipping sourcemaps (.map).
let copiedFiles = 0;
let copiedBytes = 0;

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      // Skip sourcemaps if any
      if (entry.name.endsWith('.map')) continue;
      fs.copyFileSync(srcPath, destPath);
      copiedFiles++;
      copiedBytes += fs.statSync(destPath).size;
    }
  }
}

copyDir(distDir, androidAssetsPublicDir);

const mb = (copiedBytes / (1024 * 1024)).toFixed(2);
console.log(
  `✓ Synced ${copiedFiles} files (${mb} MB) from dist/ to android/app/src/main/assets/public/`
);
