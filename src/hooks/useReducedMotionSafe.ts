import { useEffect, useState } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function resolve(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  const root = document.documentElement;
  if (root.dataset.motion === 'reduce' || root.hasAttribute('data-motion-reduce')) return true;
  if (root.dataset.motion === 'full') return false;
  return typeof window.matchMedia === 'function' ? window.matchMedia(QUERY).matches : false;
}

export function useReducedMotionSafe(): boolean {
  // Start false on both SSR and client initial render to guarantee hydration parity,
  // then synchronize immediately in `useEffect`.
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = typeof window.matchMedia === 'function' ? window.matchMedia(QUERY) : null;
    const sync = () => setReduced(resolve());

    media?.addEventListener('change', sync);
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-motion', 'data-motion-reduce'],
    });

    sync();
    return () => {
      media?.removeEventListener('change', sync);
      observer.disconnect();
    };
  }, []);

  return reduced;
}
