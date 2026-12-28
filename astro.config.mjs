import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { visualizer } from 'rollup-plugin-visualizer';

/**
 * Unwraps redundant `@supports (color:color-mix(in lab, red, red)){...}` wrappers
 * emitted by Tailwind v4 since our build target is `es2025` (all target browsers
 * have supported `color-mix()` natively since 2023).
 */
function stripColorMixSupports() {
  const TARGET = '@supports (color:color-mix(in lab, red, red)){';
  return {
    name: 'strip-color-mix-supports',
    generateBundle(_options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type !== 'asset' || !file.fileName.endsWith('.css')) continue;
        const src = typeof file.source === 'string' ? file.source : new TextDecoder().decode(file.source);
        let out = '';
        let i = 0;
        while (i < src.length) {
          const idx = src.indexOf(TARGET, i);
          if (idx === -1) {
            out += src.slice(i);
            break;
          }
          out += src.slice(i, idx);
          let depth = 1;
          let j = idx + TARGET.length;
          while (j < src.length && depth > 0) {
            const ch = src.charCodeAt(j);
            if (ch === 123 /* { */) depth++;
            else if (ch === 125 /* } */) depth--;
            j++;
          }
          if (depth === 0) {
            out += src.slice(idx + TARGET.length, j - 1);
            i = j;
          } else {
            out += src.slice(idx);
            break;
          }
        }
        file.source = out;
      }
    },
  };
}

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
      stripColorMixSupports(),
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
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'lucide-icons',
                test: /[\\/]node_modules[\\/]lucide-react[\\/]/,
                minShareCount: 10,
              },
            ],
          },
        },
      },
    },
  },
});
