import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { visualizer } from 'rollup-plugin-visualizer';

// https://astro.build/config
export default defineConfig({
  site: 'https://ausfintools.com',
  base: process.env.VITE_BASE ?? '/',
  output: 'static',
  compressHTML: 'jsx',
  prerenderConflictBehavior: 'error',
  scopedStyleStrategy: 'where',
  prefetch: {
    defaultStrategy: 'hover',
    prefetchAll: true,
  },
  experimental: {
    clientPrerender: true,
    parallelPrerender: true,
  },
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [
    react({
      include: ['**/src/**/*.{jsx,tsx}'],
      compiler: true,
    }),
    sitemap(),
  ],
  server: {
    host: '0.0.0.0',
    port: 4321,
  },
  vite: {
    plugins: [
      tailwindcss(),
      ...(process.env.ANALYZE
        ? [
            visualizer({
              filename: '.astro/report.html',
              gzipSize: true,
              brotliSize: true,
              template: 'treemap',
              open: false,
            }),
          ]
        : []),
    ],
    resolve: {
      tsconfigPaths: true,
      // The @astrojs/react renderer pulls React through a CJS interop shim while
      // application code imports the ESM build. Without dedupe the bundler can
      // emit two React instances, which both doubles the payload and breaks
      // hook identity across the boundary.
      dedupe: ['react', 'react-dom'],
    },
    build: {
      target: 'es2025',
      assetsInlineLimit: 8192,
      modulePreload: { polyfill: false },
      sourcemap: false,
      reportCompressedSize: true,
      chunkSizeWarningLimit: 900,
    },
  },
});
