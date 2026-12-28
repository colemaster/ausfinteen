import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Ensure jsdom trees are unmounted between tests even when workers are reused
// (e.g. isolate: false on 2-core CI runners).
afterEach(() => {
  if (typeof document !== 'undefined') {
    cleanup();
  }
});
