/**
 * Lazy sound helper: avoids bundling the Web Audio synthesizer (~4.2 KB raw / 1.4 KB gz)
 * onto the critical path of pages where sound is muted by default.
 */
let cachedSound: typeof import('./sound-synthesizer')['sound'] | null = null;
let loadingPromise: Promise<void> | null = null;

function isSoundEnvEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const param = new URLSearchParams(window.location.search).get('sound');
    if (param === '1' || param === 'true') return true;
    if (param === '0' || param === 'false') return false;
    return window.localStorage.getItem('au_sound_muted') === 'false';
  } catch {
    return false;
  }
}

type PlayMethod = 'playClick' | 'playTick' | 'playSuccess' | 'playGoalCelebration' | 'playWarning';

function invoke(method: PlayMethod): void {
  if (cachedSound) {
    cachedSound[method]();
    return;
  }
  if (!isSoundEnvEnabled()) return;
  loadingPromise ??= import('./sound-synthesizer').then((m) => {
    cachedSound = m.sound;
  });
  void loadingPromise.then(() => {
    cachedSound?.[method]();
  });
}

export const soundLazy = {
  isSoundEnabled: () => (cachedSound ? cachedSound.isSoundEnabled() : isSoundEnvEnabled()),
  playClick: (freq?: number) => {
    if (cachedSound) {
      cachedSound.playClick(freq);
      return;
    }
    if (!isSoundEnvEnabled()) return;
    loadingPromise ??= import('./sound-synthesizer').then((m) => {
      cachedSound = m.sound;
    });
    void loadingPromise.then(() => {
      cachedSound?.playClick(freq);
    });
  },
  playTick: () => invoke('playTick'),
  playSuccess: () => invoke('playSuccess'),
  playGoalCelebration: () => invoke('playGoalCelebration'),
  playWarning: () => invoke('playWarning'),
};
