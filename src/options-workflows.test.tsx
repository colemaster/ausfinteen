// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import {
  getInitialTheme,
  setTheme,
  toggleTheme,
  getCurrentTheme,
  getInitialAccent,
  setAccent,
  getInitialFontScale,
  setFontScale,
  getInitialContrast,
  setContrast,
  resetAppearance,
} from '@/lib/theme-core';
import {
  readStoredPreference,
  setMotionPreference,
  initMotionPreference,
} from '@/lib/motion-core';
import { sound } from '@/lib/sound-synthesizer';
import {
  getWakeLockPreference,
  setWakeLockPreference,
} from '@/lib/wakelock-core';
import { withBasePath, stripBasePath } from '@/lib/router';
import {
  openCommandPalette,
  isOverlayHostMounted,
  ensureToastHostMounted,
} from '@/lib/overlay-loader';
import {
  injectPrintStyles,
  cleanupPrintStyles,
  PRINT_SECTION_ATTR,
} from '@/components/shared/PrintResultButton';
import { usePortfolio } from '@/context/PortfolioContext';
import { useTeenProfile } from '@/context/TeenProfileContext';
import {
  encodePlanToHash,
  decodePlanFromHash,
  writePlanToUrlHash,
  generateSimpleQRCodeSVG,
} from '@/lib/share-state';
import { Landing } from '@/views/Landing';

function mockMatchMedia(prefersDark = false, prefersReducedMotion = false) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes('dark')
      ? prefersDark
      : query.includes('reduced-motion')
        ? prefersReducedMotion
        : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = '';
  delete document.documentElement.dataset.accent;
  delete document.documentElement.dataset.scale;
  delete document.documentElement.dataset.contrast;
  delete document.documentElement.dataset.motion;
  delete document.documentElement.dataset.motionReduce;
  document.documentElement.removeAttribute('data-wakelock');
  cleanupPrintStyles();
  window.history.replaceState({ index: 0 }, '', '/');
  mockMatchMedia(false, false);
});

afterEach(() => {
  cleanup();
  cleanupPrintStyles();
  vi.unstubAllEnvs();
  document.dispatchEvent(new Event('astro:before-swap'));
  document.getElementById('overlay-host')?.remove();
  document.getElementById('toast-host')?.remove();
});

describe('E2E User Options (8 options) & Workflows', () => {
  it('1. Theme: honors ?theme= over localStorage, clears ?theme= on toggle, and persists', () => {
    localStorage.setItem('theme', 'dark');
    window.history.replaceState({ index: 1 }, '', '/?theme=light');
    expect(getInitialTheme()).toBe('light');

    setTheme('dark');
    expect(getCurrentTheme()).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(window.location.search).not.toContain('theme=');
    expect(window.history.state).toEqual({ index: 1 });

    const next = toggleTheme();
    expect(next).toBe('light');
    expect(getCurrentTheme()).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('2–4. Accent, Font Scale & High Contrast: URL override, LS persistence, resetAppearance, and history.state', () => {
    window.history.replaceState({ index: 2 }, '', '/calculators/?tab=all');

    setAccent('emerald');
    setFontScale('lg');
    setContrast('high');

    expect(document.documentElement.dataset.accent).toBe('emerald');
    expect(document.documentElement.dataset.scale).toBe('lg');
    expect(document.documentElement.dataset.contrast).toBe('high');
    expect(localStorage.getItem('aus_accent')).toBe('emerald');
    expect(localStorage.getItem('aus_scale')).toBe('lg');
    expect(localStorage.getItem('aus_contrast')).toBe('high');
    expect(window.location.search).toContain('accent=emerald');
    expect(window.location.search).toContain('scale=lg');
    expect(window.location.search).toContain('contrast=high');
    expect(window.history.state).toEqual({ index: 2 });

    // URL takes precedence over localStorage
    localStorage.setItem('aus_accent', 'rose');
    window.history.replaceState({ index: 2 }, '', '/?accent=cyan&scale=md&contrast=normal');
    expect(getInitialAccent()).toBe('cyan');
    expect(getInitialFontScale()).toBe('md');
    expect(getInitialContrast()).toBe('normal');

    resetAppearance();
    expect(document.documentElement.dataset.accent).toBeUndefined();
    expect(document.documentElement.dataset.scale).toBeUndefined();
    expect(document.documentElement.dataset.contrast).toBeUndefined();
    expect(localStorage.getItem('aus_accent')).toBeNull();
    expect(localStorage.getItem('aus_scale')).toBeNull();
    expect(localStorage.getItem('aus_contrast')).toBeNull();
    expect(window.history.state).toEqual({ index: 2 });
  });

  it('5. Motion: supports system/full/reduce, ?motion= priority, and preserves history.state', () => {
    mockMatchMedia(false, true);
    window.history.replaceState({ index: 3 }, '', '/');
    const teardown = initMotionPreference();
    expect(readStoredPreference()).toBe('system');
    expect(document.documentElement.dataset.motion).toBe('system');
    expect(document.documentElement.hasAttribute('data-motion-reduce')).toBe(true);

    setMotionPreference('full');
    expect(document.documentElement.dataset.motion).toBe('full');
    expect(document.documentElement.hasAttribute('data-motion-reduce')).toBe(false);
    expect(localStorage.getItem('aus_motion')).toBe('full');
    expect(window.history.state).toEqual({ index: 3 });

    window.history.replaceState({ index: 3 }, '', '/?motion=reduce');
    expect(readStoredPreference()).toBe('reduce');
    teardown();
  });

  it('6. Sound: syncFromEnvironment resets enabled state when LS cleared and respects ?sound=0/1', () => {
    window.history.replaceState({}, '', '/?sound=1');
    sound.syncFromEnvironment();
    expect(sound.isSoundEnabled()).toBe(true);

    // Clearing URL & LS must revert enabled back to false (no stale true state)
    window.history.replaceState({}, '', '/');
    localStorage.clear();
    sound.syncFromEnvironment();
    expect(sound.isSoundEnabled()).toBe(false);

    sound.setSoundEnabled(true);
    expect(sound.isSoundEnabled()).toBe(true);
    window.history.replaceState({}, '', '/?sound=0');
    sound.syncFromEnvironment();
    expect(sound.isSoundEnabled()).toBe(false);
  });

  it('7. WakeLock: toggles data-wakelock, LS, ?wakelock=1 and preserves history.state', async () => {
    window.history.replaceState({ index: 4 }, '', '/?wakelock=1');
    expect(getWakeLockPreference()).toBe(true);

    await setWakeLockPreference(true);
    expect(document.documentElement.hasAttribute('data-wakelock')).toBe(true);
    expect(localStorage.getItem('aus_wakelock')).toBe('1');
    expect(window.history.state).toEqual({ index: 4 });

    await setWakeLockPreference(false);
    expect(document.documentElement.hasAttribute('data-wakelock')).toBe(false);
    expect(localStorage.getItem('aus_wakelock')).toBeNull();
    expect(window.location.search).not.toContain('wakelock=');
  });

  it('8. Compact mode: Landing view persists aus_compact in localStorage with aria-pressed', () => {
    render(<Landing />);
    const toggleBtn = screen.getByRole('button', { name: /switch to (compact|detailed)/i });
    expect(toggleBtn.getAttribute('aria-pressed')).toBe('false');
    expect(localStorage.getItem('aus_compact')).not.toBe('1');

    fireEvent.click(toggleBtn);
    expect(toggleBtn.getAttribute('aria-pressed')).toBe('true');
    expect(localStorage.getItem('aus_compact')).toBe('1');

    cleanup();
    render(<Landing />);
    const reloadedBtn = screen.getByRole('button', { name: /switch to (compact|detailed)/i });
    expect(reloadedBtn.getAttribute('aria-pressed')).toBe('true');
  });

  it('VITE_BASE subpath helpers: prefixes internal routes once and strips cleanly', () => {
    vi.stubEnv('BASE_URL', '/PersonalFinanceToolkit/');
    expect(withBasePath('/cgt-engine/')).toBe('/PersonalFinanceToolkit/cgt-engine/');
    expect(withBasePath('/PersonalFinanceToolkit/cgt-engine/')).toBe('/PersonalFinanceToolkit/cgt-engine/');
    expect(withBasePath('https://ato.gov.au')).toBe('https://ato.gov.au');
    expect(withBasePath('#section')).toBe('#section');
    expect(stripBasePath('/PersonalFinanceToolkit/calculators/')).toBe('/calculators');
    expect(stripBasePath('/PersonalFinanceToolkit/')).toBe('/');
  });

  it('Overlay loader: deduplicates concurrent mounts and tears down on astro:before-swap', async () => {
    expect(isOverlayHostMounted()).toBe(false);
    await Promise.all([openCommandPalette(), openCommandPalette(), ensureToastHostMounted()]);
    expect(isOverlayHostMounted()).toBe(true);
    expect(document.querySelectorAll('#overlay-host').length).toBe(1);
    expect(document.querySelectorAll('#toast-host').length).toBe(1);

    document.dispatchEvent(new Event('astro:before-swap'));
    expect(isOverlayHostMounted()).toBe(false);
  });

  it('PrintResultButton styles: isolates [data-print-section] and cleans up on swap', () => {
    const section = document.createElement('div');
    section.setAttribute(PRINT_SECTION_ATTR, 'true');
    document.body.appendChild(section);

    injectPrintStyles();
    expect(document.getElementById('ausfintools-print-styles')).not.toBeNull();
    expect(document.documentElement.classList.contains('print-multi')).toBe(false);

    document.dispatchEvent(new Event('astro:before-swap'));
    expect(document.getElementById('ausfintools-print-styles')).toBeNull();
    section.remove();
  });

  it('Cross-island sync: PortfolioContext & TeenProfileContext synchronize across sibling consumers', () => {
    function PortfolioWriter() {
      const { setPortfolio } = usePortfolio();
      return (
        <button type="button" onClick={() => setPortfolio({ grossSalary: 125000 })}>
          Update Salary
        </button>
      );
    }
    function PortfolioReader() {
      const { portfolio } = usePortfolio();
      return <span data-testid="salary-read">{portfolio.grossSalary}</span>;
    }
    function TeenWriter() {
      const { updateProfile } = useTeenProfile();
      return (
        <button type="button" onClick={() => updateProfile({ name: 'Alex', age: 17 })}>
          Update Teen
        </button>
      );
    }
    function TeenReader() {
      const { profile } = useTeenProfile();
      return <span data-testid="teen-read">{`${profile.name}:${profile.age}`}</span>;
    }

    render(
      <>
        <PortfolioWriter />
        <PortfolioReader />
        <TeenWriter />
        <TeenReader />
      </>,
    );

    act(() => {
      fireEvent.click(screen.getByText('Update Salary'));
      fireEvent.click(screen.getByText('Update Teen'));
    });

    expect(screen.getByTestId('salary-read').textContent).toBe('125000');
    expect(screen.getByTestId('teen-read').textContent).toBe('Alex:17');
  });

  it('#plan= share-state roundtrip preserves search & history.state, and generates QR SVG', async () => {
    window.history.replaceState({ index: 5 }, '', '/cgt-engine/?theme=dark');
    const payload = { asset: 'VAS', costBase: 25000, saleProceeds: 42000, heldOver12Months: true };
    const encoded = await encodePlanToHash(payload);
    const decoded = await decodePlanFromHash<typeof payload>(`#plan=${encoded}`);
    expect(decoded).toEqual(payload);

    const shareUrl = await writePlanToUrlHash(payload);
    expect(shareUrl).toContain('?theme=dark#plan=');
    expect(window.location.search).toBe('?theme=dark');
    expect(window.location.hash).toMatch(/^#plan=/);
    expect(window.history.state).toEqual({ index: 5 });

    const svg = generateSimpleQRCodeSVG(shareUrl, 160);
    expect(svg).toContain('<svg');
    expect(svg).toContain('viewBox="0 0');
    expect(svg).toContain('<path fill="#0f172a"');
  });
});
