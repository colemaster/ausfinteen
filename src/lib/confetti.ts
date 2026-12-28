import type { Options } from 'canvas-confetti';

type ConfettiFn = (options?: Options) => Promise<null> | null;
let confettiPromise: Promise<ConfettiFn> | null = null;

function isMotionReduced(): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return true;
  if (document.documentElement.hasAttribute('data-motion-reduce')) return true;
  try {
    return (
      document.documentElement.dataset.motion !== 'full' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  } catch {
    return false;
  }
}

/**
 * Dynamically imports and triggers `canvas-confetti` only on celebration actions,
 * keeping it out of the initial page critical path. Respects reduced-motion settings.
 */
export function fireConfetti(options?: Options): void {
  if (isMotionReduced()) return;
  confettiPromise ??= import('canvas-confetti').then((mod) => {
    const candidate = mod as unknown as { default?: ConfettiFn } | ConfettiFn;
    return typeof candidate === 'function' ? candidate : (candidate.default as ConfettiFn);
  });
  void confettiPromise
    .then((fn) => {
      fn?.(options);
    })
    .catch(() => {
      // Ignore celebration load failures
    });
}
