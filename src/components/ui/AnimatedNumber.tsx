import { useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export type AnimatedNumberFormat =
  | 'currency'
  | 'percent'
  | 'number'
  | ((v: number) => string);

export interface AnimatedNumberProps {
  value: number;
  format?: AnimatedNumberFormat;
  duration?: number;
  className?: string;
}

function motionIsReduced(): boolean {
  if (typeof document === 'undefined') return false;
  const root = document.documentElement;
  if (root.dataset.motion === 'reduce' || root.dataset.motionReduce !== undefined) return true;
  if (root.dataset.motion === 'full') return false;
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
}

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

export function AnimatedNumber({
  value,
  format = 'number',
  duration = 1000,
  className,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const frame = useRef<number | null>(null);
  const current = useRef(value);
  const [display, setDisplay] = useState(value);

  const formatter = useMemo(() => {
    if (typeof format === 'function') return format;
    if (format === 'currency') {
      return new Intl.NumberFormat('en-AU', {
        style: 'currency',
        currency: 'AUD',
        maximumFractionDigits: 0,
      }).format;
    }
    if (format === 'percent') {
      return (v: number) =>
        new Intl.NumberFormat('en-AU', {
          style: 'percent',
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(v / 100);
    }
    return new Intl.NumberFormat('en-AU').format;
  }, [format]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const snapToFinal = () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      current.current = value;
      setDisplay(value);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('beforeprint', snapToFinal);
    }

    if (motionIsReduced() || duration <= 0) {
      snapToFinal();
      return () => {
        if (typeof window !== 'undefined') window.removeEventListener('beforeprint', snapToFinal);
      };
    }

    const run = (from: number) => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      const start = performance.now();
      const delta = value - from;
      if (Math.abs(delta) < 0.001) {
        snapToFinal();
        return;
      }

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const next = from + delta * easeOutCubic(progress);
        current.current = next;
        setDisplay(next);
        if (progress < 1) {
          frame.current = requestAnimationFrame(tick);
        } else {
          current.current = value;
          setDisplay(value);
          frame.current = null;
        }
      };

      frame.current = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      run(current.current);
      return () => {
        if (frame.current !== null) cancelAnimationFrame(frame.current);
        if (typeof window !== 'undefined') window.removeEventListener('beforeprint', snapToFinal);
      };
    }

    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || started) return;
        started = true;
        observer.disconnect();
        run(current.current);
      },
      { rootMargin: '-10px' },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      if (typeof window !== 'undefined') window.removeEventListener('beforeprint', snapToFinal);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)} data-numeric="">
      {formatter(display)}
    </span>
  );
}
