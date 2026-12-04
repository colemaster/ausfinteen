/**
 * Framework-free motion preference.
 *
 * Resolves the OS `prefers-reduced-motion` setting against the in-app tri-state
 * override (`system` | `full` | `reduce`), writing `data-motion` and
 * `data-motion-reduce` onto `<html>`.
 */

export type MotionPreference = 'system' | 'full' | 'reduce';

const KEY = 'aus_motion';
const QUERY = '(prefers-reduced-motion: reduce)';

function isPreference(value: unknown): value is MotionPreference {
  return value === 'system' || value === 'full' || value === 'reduce';
}

export function readStoredPreference(): MotionPreference {
  if (typeof window === 'undefined') return 'system';
  try {
    const urlMotion = new URLSearchParams(window.location.search).get('motion');
    if (isPreference(urlMotion)) return urlMotion;
    const raw = window.localStorage.getItem(KEY);
    return isPreference(raw) ? raw : 'system';
  } catch {
    return 'system';
  }
}

export function systemPrefersReduced(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia(QUERY).matches;
}

export function resolveReducedMotion(preference: MotionPreference): boolean {
  if (preference === 'reduce') return true;
  if (preference === 'full') return false;
  return systemPrefersReduced();
}

export function applyMotionPreference(preference: MotionPreference): boolean {
  if (typeof document === 'undefined') return false;
  const reduced = resolveReducedMotion(preference);
  const root = document.documentElement;
  root.dataset.motion = preference;
  if (reduced) root.dataset.motionReduce = '';
  else delete root.dataset.motionReduce;
  return reduced;
}

export function setMotionPreference(preference: MotionPreference): boolean {
  if (typeof window !== 'undefined') {
    try {
      if (preference === 'system') window.localStorage.removeItem(KEY);
      else window.localStorage.setItem(KEY, preference);
      const url = new URL(window.location.href);
      if (preference === 'system') url.searchParams.delete('motion');
      else url.searchParams.set('motion', preference);
      window.history.replaceState(window.history.state, '', url);
    } catch {
      // Private-mode / storage-denied
    }
  }
  return applyMotionPreference(preference);
}

let teardownActive: (() => void) | null = null;

export function initMotionPreference(): () => void {
  if (typeof window === 'undefined') return () => {};
  if (teardownActive) {
    applyMotionPreference(readStoredPreference());
    return teardownActive;
  }

  const media = typeof window.matchMedia === 'function' ? window.matchMedia(QUERY) : null;
  const sync = () => applyMotionPreference(readStoredPreference());

  sync();

  media?.addEventListener('change', sync);
  window.addEventListener('storage', sync);
  document.addEventListener('astro:page-load', sync);

  teardownActive = () => {
    media?.removeEventListener('change', sync);
    window.removeEventListener('storage', sync);
    document.removeEventListener('astro:page-load', sync);
    teardownActive = null;
  };

  return teardownActive;
}
