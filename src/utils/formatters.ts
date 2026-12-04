/**
 * Display formatting utilities for AusFinTools.
 * All functions are pure — no side effects.
 */

export function formatCompact(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs < 0.5) return '$0';
  const sign = value < 0 ? '-' : '';
  if (abs >= 999_500) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(0)}k`;
  return `${sign}$${Math.round(abs).toLocaleString('en-AU')}`;
}

export function formatCurrency(value: number | null | undefined, decimals = 0): string {
  if (value == null || !Number.isFinite(value)) return '—';
  const factor = Math.pow(10, Math.max(0, decimals));
  const rounded = Math.round(value * factor) / factor;
  if (Object.is(rounded, -0) || rounded === 0) {
    if (decimals > 0) {
      return `$${(0).toLocaleString('en-AU', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}`;
    }
    return '$0';
  }
  const sign = rounded < 0 ? '-' : '';
  if (decimals > 0) {
    return `${sign}$${Math.abs(rounded).toLocaleString('en-AU', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}`;
  }
  return `${sign}$${Math.abs(Math.round(rounded)).toLocaleString('en-AU')}`;
}

export function formatPercent(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return '0.0%';
  return `${(value * 100).toFixed(decimals)}%`;
}

export function formatPct(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return '0.0%';
  return `${value.toFixed(decimals)}%`;
}

export function formatYears(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return `${value.toFixed(1)} yrs`;
}

export function formatDiff(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const rounded = Math.round(value);
  if (rounded === 0) return '+$0';
  const prefix = rounded > 0 ? '+' : '';
  return `${prefix}${formatCurrency(rounded)}`;
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}
