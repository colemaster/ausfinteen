import { useCallback, useEffect } from 'react';
import { Printer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { soundLazy as sound } from '@/lib/sound-lazy';

export const PRINT_SECTION_ATTR = 'data-print-section';
export const NO_PRINT_CLASS = 'no-print';
export const DEFAULT_PRINT_SELECTOR = `[${PRINT_SECTION_ATTR}]`;

const PRINT_STYLE_ID = 'ausfintools-print-styles';

export function cleanupPrintStyles(): void {
  if (typeof document === 'undefined') return;
  document.getElementById(PRINT_STYLE_ID)?.remove();
  document.documentElement.classList.remove('print-multi');
}

/**
 * Inject the `@media print` stylesheet that isolates `[data-print-section]`
 * elements and hides everything else when `[data-print-section]` exists on the page.
 * Automatically removes itself on `afterprint` and Astro `ClientRouter` route swaps
 * so printing non-calculator routes never produces blank pages.
 */
export function injectPrintStyles(): () => void {
  if (typeof document === 'undefined') return () => {};
  const sectionCount = document.querySelectorAll(`[${PRINT_SECTION_ATTR}]`).length;
  if (sectionCount === 0) {
    cleanupPrintStyles();
    return () => {};
  }

  let style = document.getElementById(PRINT_STYLE_ID) as HTMLStyleElement | null;
  document.documentElement.classList.toggle('print-multi', sectionCount > 1);

  if (!style) {
    style = document.createElement('style');
    style.id = PRINT_STYLE_ID;
    style.textContent = `
      @media print {
        @page { margin: 14mm; }
        html, body { background: #ffffff !important; color: #000000 !important; }
        body * { visibility: hidden !important; }
        [data-print-section],
        [data-print-section] * { visibility: visible !important; }
        html:not(.print-multi) [data-print-section] {
          position: absolute !important;
          left: 0 !important;
          top: 0 !important;
          width: 100% !important;
          max-width: none !important;
          box-shadow: none !important;
        }
        .no-print { display: none !important; }
        a { text-decoration: none !important; }
      }
    `;
    document.head.appendChild(style);
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('afterprint', cleanupPrintStyles, { once: true });
    document.addEventListener('astro:before-swap', cleanupPrintStyles, { once: true });
  }

  return cleanupPrintStyles;
}

export interface UsePrintOptions {
  soundTick?: boolean;
  onPrint?: () => void;
  intercept?: boolean;
}

export function usePrint(options: UsePrintOptions = {}): { print: () => void } {
  const { soundTick = true, onPrint, intercept = false } = options;

  const print = useCallback(() => {
    const cleanup = injectPrintStyles();
    if (soundTick && sound.isSoundEnabled()) sound.playTick();
    onPrint?.();
    if (typeof window !== 'undefined') {
      try {
        window.print();
      } catch {
        cleanup();
      }
    }
  }, [soundTick, onPrint]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'p') return;
      if (intercept) {
        e.preventDefault();
        print();
      } else {
        injectPrintStyles();
        if (soundTick && sound.isSoundEnabled()) sound.playTick();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      cleanupPrintStyles();
    };
  }, [print, intercept, soundTick]);

  return { print };
}

export interface PrintResultButtonProps {
  label?: string;
  className?: string;
  selector?: string;
  variant?: 'solid' | 'outline';
}

export function PrintResultButton({
  label = 'Print / Save PDF',
  className,
  selector,
  variant = 'outline',
}: PrintResultButtonProps) {
  const activeSelector = selector ?? DEFAULT_PRINT_SELECTOR;
  const { print } = usePrint({ intercept: true });

  const handleClick = () => {
    if (typeof document === 'undefined') return;
    if (!document.querySelector(activeSelector)) return;
    print();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        'no-print inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all',
        variant === 'solid'
          ? 'bg-primary text-primary-foreground hover:opacity-90 hover:shadow-lg hover:shadow-primary/20'
          : 'bg-card border border-border text-foreground hover:border-primary/40 hover:bg-card/80',
        className
      )}
    >
      <Printer className="w-3.5 h-3.5" />
      {label}
    </button>
  );
}
