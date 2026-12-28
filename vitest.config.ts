import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react({ compiler: true })],
  test: {
    globals: true,
    environment: 'node',
    css: false,
    pool: 'forks',
    isolate: false,
    setupFiles: ['./src/test-setup.ts'],
    deps: {
      optimizer: {
        client: {
          enabled: true,
          include: [
            'react',
            'react-dom',
            'react/jsx-dev-runtime',
            '@testing-library/react',
            'lucide-react',
            'recharts',
          ],
        },
      },
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
});
