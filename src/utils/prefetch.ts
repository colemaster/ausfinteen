import { withBasePath } from '@/lib/router';

/**
 * Lightweight Route Prefetching Utility.
 * Uses native `<link rel="prefetch">` hints (deduplicated per route) so Vite
 * never bundles dynamic imports of statically-imported Astro page views.
 */
const prefetchedRoutes = new Set<string>();

export function prefetchRoute(path: string): void {
  if (typeof document === 'undefined') return;
  const cleanPath = path.split('?')[0].split('#')[0];
  if (!cleanPath || prefetchedRoutes.has(cleanPath)) return;
  prefetchedRoutes.add(cleanPath);

  try {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'document';
    link.href = withBasePath(cleanPath);
    document.head.appendChild(link);
  } catch {
    // Ignore prefetch errors in restricted environments
  }
}
