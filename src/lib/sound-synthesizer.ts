/**
 * Zero-dependency Procedural Web Audio UI Sound Synthesizer
 * Generates tactile clicks, slider ticks, celebratory arpeggios, and warning tones.
 */
const SOUND_URL_PARAM = 'sound';
const SOUND_STORAGE_KEY = 'au_sound_muted';

export { SOUND_URL_PARAM };

class SoundSynthesizer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isMuted: boolean = true;
  private volume: number = 0.25;
  private enabled: boolean = false;

  constructor() {
    if (typeof window === 'undefined') return;
    this.syncFromEnvironment();
    document.addEventListener('astro:page-load', () => this.syncFromEnvironment());
  }

  public syncFromEnvironment(): void {
    if (typeof window === 'undefined') return;
    try {
      const params = new URLSearchParams(window.location.search);
      const urlSound = params.get(SOUND_URL_PARAM);
      if (urlSound === '1' || urlSound === 'true') {
        this.enabled = true;
        this.isMuted = false;
        return;
      }
      if (urlSound === '0' || urlSound === 'false') {
        this.enabled = false;
        this.isMuted = true;
        return;
      }
      const savedMute = window.localStorage.getItem(SOUND_STORAGE_KEY);
      if (savedMute === 'false') {
        this.enabled = true;
        this.isMuted = false;
      } else {
        this.enabled = false;
        this.isMuted = true;
      }
    } catch {
      // Ignore SSR / storage restrictions
    }
  }

  public setSoundEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (enabled) {
      this.setMuted(false);
    } else {
      this.setMuted(true);
      if (this.ctx) {
        this.ctx.suspend().catch(() => {});
      }
    }
  }

  public isSoundEnabled(): boolean {
    return this.enabled && !this.isMuted;
  }

  private isReducedMotionActive(): boolean {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (root.dataset.motion === 'reduce' || root.hasAttribute('data-motion-reduce')) return true;
      if (root.dataset.motion === 'full') return false;
    }
    return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;
  }

  private init(): boolean {
    if (!this.enabled || this.isMuted) return false;
    if (this.isReducedMotionActive()) return false;

    if (!this.ctx) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxClass) return false;
      this.ctx = new AudioCtxClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return true;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    this.enabled = !muted;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(muted));
        const url = new URL(window.location.href);
        if (muted) url.searchParams.delete(SOUND_URL_PARAM);
        else url.searchParams.set(SOUND_URL_PARAM, '1');
        window.history.replaceState(window.history.state, '', url);
      } catch {}
    }
  }

  public toggleMute(): boolean {
    const nextMuted = !this.getIsMuted();
    this.setMuted(nextMuted);
    return nextMuted;
  }

  public getIsMuted(): boolean {
    return !this.enabled || this.isMuted;
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public playClick(freq = 800): void {
    try {
      if (!this.init() || !this.ctx || !this.masterGain) return;

      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(120, t + 0.04);

      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(t);
      osc.stop(t + 0.04);
    } catch {}
  }

  public playTick(): void {
    try {
      if (!this.init() || !this.ctx || !this.masterGain) return;

      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, t);
      osc.frequency.exponentialRampToValueAtTime(600, t + 0.015);

      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.015);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(t);
      osc.stop(t + 0.015);
    } catch {}
  }

  public playSuccess(): void {
    try {
      if (!this.init() || !this.ctx || !this.masterGain) return;

      const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
      const t = this.ctx.currentTime;

      notes.forEach((freq, idx) => {
        const noteTime = t + idx * 0.06;
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteTime);

        gain.gain.setValueAtTime(0.18, noteTime);
        gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.28);

        osc.connect(gain);
        gain.connect(this.masterGain!);

        osc.start(noteTime);
        osc.stop(noteTime + 0.28);
      });
    } catch {}
  }

  public playGoalCelebration(): void {
    try {
      if (!this.init() || !this.ctx || !this.masterGain) return;

      const chords = [
        [523.25, 659.25, 783.99],
        [587.33, 739.99, 880.0],
        [659.25, 830.61, 987.77, 1318.51],
      ];
      const t = this.ctx.currentTime;

      chords.forEach((chord, step) => {
        const stepTime = t + step * 0.14;
        chord.forEach(freq => {
          const osc = this.ctx!.createOscillator();
          const gain = this.ctx!.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, stepTime);

          const duration = step === chords.length - 1 ? 0.6 : 0.25;
          gain.gain.setValueAtTime(0.12, stepTime);
          gain.gain.exponentialRampToValueAtTime(0.001, stepTime + duration);

          osc.connect(gain);
          gain.connect(this.masterGain!);

          osc.start(stepTime);
          osc.stop(stepTime + duration);
        });
      });
    } catch {}
  }

  public playWarning(): void {
    try {
      if (!this.init() || !this.ctx || !this.masterGain) return;

      const t = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = 'sawtooth';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(320, t);
      osc2.frequency.setValueAtTime(360, t);

      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.masterGain);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 0.18);
      osc2.stop(t + 0.18);
    } catch {}
  }
}

export const sound = new SoundSynthesizer();
