import React, { useState, useEffect, useRef, useId } from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { soundLazy as sound } from '@/lib/sound-lazy';

export interface CurrencyInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  subtext?: string;
  quickIncrements?: number[];
  allowReset?: boolean;
  defaultValue?: number;
  disabled?: boolean;
  className?: string;
}

export const CurrencyInput = React.memo(function CurrencyInput({
  label,
  value,
  onChange,
  min = 0,
  max = 100_000_000,
  step,
  subtext,
  quickIncrements = [1000, 5000, 10000],
  allowReset = true,
  defaultValue,
  disabled = false,
  className,
}: CurrencyInputProps) {
  const inputId = useId();
  const [localStr, setLocalStr] = useState(value.toLocaleString('en-AU'));
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isFocused) {
      setLocalStr(value.toLocaleString('en-AU'));
    }
  }, [value, isFocused]);

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const isNeg = e.target.value.trim().startsWith('-');
    const raw = e.target.value.replace(/[^0-9]/g, '');
    const num = raw === '' ? 0 : parseInt(raw, 10) * (isNeg ? -1 : 1);
    const clamped = Math.max(min, Math.min(max, num));
    setLocalStr(raw === '' ? '' : clamped.toLocaleString('en-AU'));
    onChange(clamped);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    const bumpAmount = step ?? (quickIncrements[0] || 1000);
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      handleBump(bumpAmount);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      handleBump(-bumpAmount);
    }
  }

  function handleBump(delta: number) {
    const next = Math.max(min, Math.min(max, value + delta));
    onChange(next);
    setLocalStr(next.toLocaleString('en-AU'));
    sound.playClick();
  }

  function handleReset() {
    if (defaultValue !== undefined) {
      onChange(defaultValue);
      setLocalStr(defaultValue.toLocaleString('en-AU'));
      sound.playClick();
    }
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer">
          {label}
        </label>
        {allowReset && defaultValue !== undefined && value !== defaultValue && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            title="Reset to default"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="relative flex items-center">
        <div className="pointer-events-none absolute left-3 flex items-center text-muted-foreground font-mono font-bold text-sm">
          $
        </div>
        <input
          id={inputId}
          ref={inputRef}
          type="text"
          inputMode="numeric"
          role="spinbutton"
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-label={label}
          disabled={disabled}
          value={localStr}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            setLocalStr(value.toLocaleString('en-AU'));
          }}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className={cn(
            'w-full rounded-xl border border-border/80 bg-card/90 py-2.5 pl-8 pr-3 font-mono text-sm font-semibold tabular-nums text-foreground shadow-xs transition-all hover:border-border focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50'
          )}
        />
      </div>

      {subtext && (
        <div className="text-[11px] text-muted-foreground leading-tight">
          {subtext}
        </div>
      )}

      {quickIncrements && quickIncrements.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {quickIncrements.map((inc) => (
            <button
              key={inc}
              type="button"
              disabled={disabled || value + inc > max}
              onClick={() => handleBump(inc)}
              aria-label={`Add $${inc >= 1000 ? `${inc / 1000}k` : inc} to ${label}`}
              className="inline-flex items-center rounded-lg border border-border/70 bg-muted/40 px-2 py-1 text-[10px] font-semibold text-muted-foreground transition-all hover:bg-muted/70 hover:text-foreground hover:border-primary/30 active:scale-95 disabled:pointer-events-none disabled:opacity-40"
            >
              <Plus className="mr-0.5 h-2.5 w-2.5" />
              <span>${(inc >= 1000 ? `${inc / 1000}k` : inc)}</span>
            </button>
          ))}
          {quickIncrements.map((inc) => (
            <button
              key={`neg-${inc}`}
              type="button"
              disabled={disabled || value - inc < min}
              onClick={() => handleBump(-inc)}
              aria-label={`Subtract $${inc >= 1000 ? `${inc / 1000}k` : inc} from ${label}`}
              className="inline-flex items-center rounded-lg border border-border/70 bg-muted/40 px-2 py-1 text-[10px] font-semibold text-muted-foreground transition-all hover:bg-muted/70 hover:text-foreground hover:border-primary/30 active:scale-95 disabled:pointer-events-none disabled:opacity-40"
            >
              <Minus className="mr-0.5 h-2.5 w-2.5" />
              <span>${(inc >= 1000 ? `${inc / 1000}k` : inc)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
});
