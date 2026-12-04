/**
 * On-demand loader for the React overlay host (command palette + shortcuts + performance modal)
 * and the Sonner toast viewport.
 *
 * Astro's ClientRouter replaces `document.body` on client-side route swaps, which detaches any
 * previously appended `#overlay-host` / `#toast-host` container. We therefore check `.isConnected`
 * on the live DOM container and tear down roots on `astro:before-swap` so overlays and toasts
 * work cleanly across every route change without leaking listeners or mounting duplicate roots.
 */

type RootHandle = { render: (node: unknown) => void; unmount?: () => void };
type CreateRoot = (container: Element) => RootHandle;

let mountPromise: Promise<void> | null = null;
let toastMountPromise: Promise<void> | null = null;
let overlayRoot: RootHandle | null = null;
let toastRoot: RootHandle | null = null;
let mounted = false;
let toastMounted = false;
let swapCleanupWired = false;

function resetOverlayHost(): void {
  if (overlayRoot?.unmount) {
    try {
      overlayRoot.unmount();
    } catch {}
  }
  overlayRoot = null;
  mounted = false;
  mountPromise = null;
}

function resetToastHost(): void {
  if (toastRoot?.unmount) {
    try {
      toastRoot.unmount();
    } catch {}
  }
  toastRoot = null;
  toastMounted = false;
  toastMountPromise = null;
}

function wireSwapCleanup(): void {
  if (swapCleanupWired || typeof document === 'undefined') return;
  swapCleanupWired = true;
  document.addEventListener('astro:before-swap', () => {
    resetOverlayHost();
    resetToastHost();
  });
}

export function isOverlayHostMounted(): boolean {
  if (typeof document === 'undefined') return false;
  const host = document.getElementById('overlay-host');
  return Boolean(mounted && host && host.isConnected);
}

function hostContainer(id: string): HTMLElement {
  let host = document.getElementById(id);
  if (!host || !host.isConnected) {
    host = document.createElement('div');
    host.id = id;
    document.body.appendChild(host);
  }
  return host;
}

function ensureHost(): Promise<void> {
  wireSwapCleanup();
  if (mounted && !isOverlayHostMounted()) {
    resetOverlayHost();
  }

  if (!mountPromise) {
    const container = hostContainer('overlay-host');
    mountPromise = (async () => {
      const { createRoot } = (await import('react-dom/client')) as { createRoot: CreateRoot };
      const { createElement } = await import('react');
      const { OverlayHost } = await import('@/components/OverlayHost');

      const liveContainer = container.isConnected ? container : hostContainer('overlay-host');
      const ready = new Promise<void>(resolve => {
        document.addEventListener('overlay-host-ready', () => resolve(), { once: true });
      });
      overlayRoot = createRoot(liveContainer);
      overlayRoot.render(createElement(OverlayHost));
      await ready;
      mounted = true;
    })().catch((error: unknown) => {
      mountPromise = null;
      mounted = false;
      throw error;
    });
  }
  return mountPromise;
}

function ensureToastHost(): Promise<void> {
  wireSwapCleanup();
  const existing = typeof document !== 'undefined' ? document.getElementById('toast-host') : null;
  if (toastMounted && (!existing || !existing.isConnected)) {
    resetToastHost();
  }

  if (!toastMountPromise) {
    const container = hostContainer('toast-host');
    toastMountPromise = (async () => {
      const { createRoot } = (await import('react-dom/client')) as { createRoot: CreateRoot };
      const { createElement } = await import('react');
      const { ToastHost } = await import('@/components/ToastHost');

      const liveContainer = container.isConnected ? container : hostContainer('toast-host');
      toastRoot = createRoot(liveContainer);
      toastRoot.render(createElement(ToastHost));
      toastMounted = true;
    })().catch((error: unknown) => {
      toastMountPromise = null;
      toastMounted = false;
      throw error;
    });
  }
  return toastMountPromise;
}

/** Open the command palette, fetching React on first use. */
export async function openCommandPalette(): Promise<void> {
  await ensureHost();
  document.dispatchEvent(new CustomEvent('open-command-palette'));
}

/** Toggle the keyboard shortcuts modal, fetching React on first use. */
export async function toggleShortcutsModal(): Promise<void> {
  await ensureHost();
  document.dispatchEvent(new CustomEvent('toggle-shortcuts-modal'));
}

/** Open the performance/privacy modal, fetching React on first use. */
export async function openPerformanceModal(): Promise<void> {
  await ensureHost();
  document.dispatchEvent(new CustomEvent('open-performance-modal'));
}

/** Ensure the Sonner viewport is mounted before the first toast is dispatched. */
export async function ensureToastHostMounted(): Promise<void> {
  await ensureToastHost();
}
