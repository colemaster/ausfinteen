/**
 * Framework-free theme / accent / font-scale / contrast logic.
 *
 * Persists user appearance choices across client-side navigations & reloads via
 * `localStorage` while keeping explicit URL query params (`?theme=`, `?accent=`,
 * `?scale=`, `?contrast=`) as higher-priority shareable overrides.
 */

export type Theme = 'dark' | 'light';
export type Accent = 'emerald' | 'violet' | 'amber' | 'rose' | 'cyan' | 'default';
export type FontScale = 'sm' | 'md' | 'lg';
export type Contrast = 'normal' | 'high';

const ACCENT_STORAGE_KEY = 'aus_accent';
const SCALE_STORAGE_KEY = 'aus_scale';
const CONTRAST_STORAGE_KEY = 'aus_contrast';

export const ACCENT_OPTIONS: { value: Accent; label: string; swatch: string }[] = [
  { value: 'emerald', label: 'Emerald', swatch: '#059669' },
  { value: 'violet', label: 'Violet', swatch: '#8b5cf6' },
  { value: 'amber', label: 'Amber', swatch: '#f59e0b' },
  { value: 'rose', label: 'Rose', swatch: '#e11d48' },
  { value: 'cyan', label: 'Cyan', swatch: '#0891b2' },
  { value: 'default', label: 'Default', swatch: 'oklch(0.6 0.1 250)' },
];

export const FONT_SCALES: FontScale[] = ['sm', 'md', 'lg'];

function isValidAccent(val: unknown): val is Accent {
  return (
    val === 'emerald' ||
    val === 'violet' ||
    val === 'amber' ||
    val === 'rose' ||
    val === 'cyan' ||
    val === 'default'
  );
}

function isValidScale(val: unknown): val is FontScale {
  return val === 'sm' || val === 'md' || val === 'lg';
}

function isValidContrast(val: unknown): val is Contrast {
  return val === 'normal' || val === 'high';
}

/* ------------------------------------------------------------------ readers */

export function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const urlTheme = new URLSearchParams(window.location.search).get('theme');
    if (urlTheme === 'dark' || urlTheme === 'light') return urlTheme;
    const stored = window.localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'dark';
  }
}

export function getInitialAccent(): Accent {
  if (typeof window === 'undefined') return 'default';
  try {
    const urlAccent = new URLSearchParams(window.location.search).get('accent');
    if (urlAccent !== null) {
      if (isValidAccent(urlAccent)) return urlAccent;
    }
    const stored = window.localStorage.getItem(ACCENT_STORAGE_KEY);
    if (isValidAccent(stored)) return stored;
  } catch {}
  return 'default';
}

export function getInitialFontScale(): FontScale {
  if (typeof window === 'undefined') return 'sm';
  try {
    const urlScale = new URLSearchParams(window.location.search).get('scale');
    if (urlScale !== null) {
      if (isValidScale(urlScale)) return urlScale;
    }
    const stored = window.localStorage.getItem(SCALE_STORAGE_KEY);
    if (isValidScale(stored)) return stored;
  } catch {}
  return 'sm';
}

export function getInitialContrast(): Contrast {
  if (typeof window === 'undefined') return 'normal';
  try {
    const urlContrast = new URLSearchParams(window.location.search).get('contrast');
    if (urlContrast !== null) {
      if (isValidContrast(urlContrast)) return urlContrast;
    }
    const stored = window.localStorage.getItem(CONTRAST_STORAGE_KEY);
    if (isValidContrast(stored)) return stored;
  } catch {}
  return 'normal';
}

/** Current theme as reflected on `<html class>`, which is the source of truth at runtime. */
export function getCurrentTheme(): Theme {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

/* ------------------------------------------------------------------ writers */

/**
 * Update a URL search param via `history.replaceState`, preserving Astro's
 * ClientRouter `history.state` object rather than clobbering it with `null`.
 */
export function updateUrlParam(key: string, value: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    if (value === null) {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, value);
    }
    window.history.replaceState(window.history.state, '', url);
  } catch {}
}

export function applyDataAttribute(key: 'accent' | 'scale' | 'contrast', value: string | null): void {
  if (typeof document === 'undefined') return;
  const el = document.documentElement;
  if (value === null) {
    delete el.dataset[key];
  } else {
    el.dataset[key] = value;
  }
}

function applyThemeClass(theme: Theme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('theme', theme);
      // Clear any one-off ?theme= param so reload / route swap honours the user's new toggle
      if (new URLSearchParams(window.location.search).has('theme')) {
        updateUrlParam('theme', null);
      }
    }
  } catch {}
}

function isMotionReducedNow(): boolean {
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    if (root.dataset.motion === 'reduce' || root.hasAttribute('data-motion-reduce')) return true;
    if (root.dataset.motion === 'full') return false;
  }
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Toggle between dark and light, animating via the View Transitions API when the
 * browser supports it and reduced motion is not active.
 */
export function toggleTheme(): Theme {
  const next: Theme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
  const apply = () => applyThemeClass(next);

  if (typeof document !== 'undefined' && 'startViewTransition' in document) {
    try {
      if (isMotionReducedNow()) {
        apply();
        return next;
      }
      const root = document.documentElement;
      root.dataset.themeWipe = '';
      const transition = (
        document as unknown as { startViewTransition: (fn: () => void) => { finished?: Promise<void> } }
      ).startViewTransition(apply);
      if (transition && transition.finished) {
        transition.finished
          .catch(() => {})
          .finally(() => {
            delete root.dataset.themeWipe;
          });
      } else {
        delete root.dataset.themeWipe;
      }
      return next;
    } catch {
      delete document.documentElement.dataset.themeWipe;
      apply();
      return next;
    }
  }

  apply();
  return next;
}

export function setTheme(theme: Theme): void {
  applyThemeClass(theme);
}

export function setAccent(accent: Accent): void {
  const normalized = accent === 'default' ? null : accent;
  applyDataAttribute('accent', normalized);
  try {
    if (typeof window !== 'undefined') {
      if (normalized === null) window.localStorage.removeItem(ACCENT_STORAGE_KEY);
      else window.localStorage.setItem(ACCENT_STORAGE_KEY, normalized);
    }
  } catch {}
  updateUrlParam('accent', normalized);
}

export function setFontScale(scale: FontScale): void {
  const normalized = scale === 'sm' ? null : scale;
  applyDataAttribute('scale', normalized);
  try {
    if (typeof window !== 'undefined') {
      if (normalized === null) window.localStorage.removeItem(SCALE_STORAGE_KEY);
      else window.localStorage.setItem(SCALE_STORAGE_KEY, normalized);
    }
  } catch {}
  updateUrlParam('scale', normalized);
}

export function setContrast(contrast: Contrast): void {
  const normalized = contrast === 'normal' ? null : contrast;
  applyDataAttribute('contrast', normalized);
  try {
    if (typeof window !== 'undefined') {
      if (normalized === null) window.localStorage.removeItem(CONTRAST_STORAGE_KEY);
      else window.localStorage.setItem(CONTRAST_STORAGE_KEY, normalized);
    }
  } catch {}
  updateUrlParam('contrast', normalized);
}

export function resetAppearance(): void {
  setAccent('default');
  setFontScale('sm');
  setContrast('normal');
}
