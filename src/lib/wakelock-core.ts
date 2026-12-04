/**
 * Framework-free Screen WakeLock API Controller
 * Keeps the screen awake during active financial calculations and modeling sessions.
 * Supports both `?wakelock=1` URL parameter and persistent in-app Appearance toggle.
 */

const WAKELOCK_STORAGE_KEY = 'aus_wakelock';

let wakeLock: WakeLockSentinel | null = null;
let globalWired = false;

export function isWakeLockSupported(): boolean {
  return typeof navigator !== 'undefined' && 'wakeLock' in navigator && Boolean(navigator.wakeLock);
}

export async function requestWakeLock(): Promise<boolean> {
  if (!isWakeLockSupported()) return false;
  if (wakeLock !== null && !wakeLock.released) return true;

  try {
    wakeLock = await navigator.wakeLock.request('screen');
    wakeLock.addEventListener('release', () => {
      wakeLock = null;
    });
    return true;
  } catch {
    return false;
  }
}

export async function releaseWakeLock(): Promise<void> {
  if (wakeLock !== null) {
    try {
      await wakeLock.release();
    } catch {
      // Ignore error
    } finally {
      wakeLock = null;
    }
  }
}

export function isWakeLockActive(): boolean {
  return wakeLock !== null && !wakeLock.released;
}

export function isWakeLockEnabledByUrl(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = new URLSearchParams(window.location.search).get('wakelock');
    return raw === '1' || raw === 'true';
  } catch {
    return false;
  }
}

export function getWakeLockPreference(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = new URLSearchParams(window.location.search).get('wakelock');
    if (raw === '1' || raw === 'true') return true;
    if (raw === '0' || raw === 'false') return false;
    return window.localStorage.getItem(WAKELOCK_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export async function setWakeLockPreference(enabled: boolean): Promise<boolean> {
  if (typeof window !== 'undefined') {
    try {
      if (enabled) {
        window.localStorage.setItem(WAKELOCK_STORAGE_KEY, '1');
      } else {
        window.localStorage.removeItem(WAKELOCK_STORAGE_KEY);
      }
      const url = new URL(window.location.href);
      if (enabled) url.searchParams.set('wakelock', '1');
      else url.searchParams.delete('wakelock');
      window.history.replaceState(window.history.state, '', url);
      document.documentElement.toggleAttribute('data-wakelock', enabled);
    } catch {}
  }
  if (enabled) {
    return requestWakeLock();
  }
  await releaseWakeLock();
  return false;
}

export async function syncGlobalWakeLock(): Promise<boolean> {
  const wanted = getWakeLockPreference();
  if (typeof document !== 'undefined') {
    document.documentElement.toggleAttribute('data-wakelock', wanted);
  }
  if (wanted) {
    return requestWakeLock();
  }
  await releaseWakeLock();
  return false;
}

export function initGlobalWakeLock(): void {
  if (typeof window === 'undefined') return;
  void syncGlobalWakeLock();
  if (globalWired) return;
  globalWired = true;

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && getWakeLockPreference() && !isWakeLockActive()) {
      void requestWakeLock();
    }
  });
  document.addEventListener('astro:page-load', () => {
    void syncGlobalWakeLock();
  });
}
