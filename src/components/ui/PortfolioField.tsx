import { NavLink } from '@/lib/router';
import { memo } from 'react';

/**
 * Display for a field whose value is sourced from the Portfolio view,
 * with an optional local override button so users can still test scenarios/presets
 * without wiping their saved global Portfolio.
 */
export const PortfolioField = memo(function PortfolioField({
  label,
  value,
  prefix,
  suffix,
  decimals = 0,
  onOverride,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  onOverride?: () => void;
}) {
  const formatted = value.toLocaleString('en-AU', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <div className="flex flex-col gap-1.5">
      <div className="text-xs uppercase tracking-wide text-[var(--muted-foreground)] font-medium flex items-center justify-between gap-1.5">
        <span className="flex items-center gap-1.5">
          <span>{label}</span>
          <NavLink
            to="/portfolio"
            className="text-[9px] font-normal normal-case tracking-normal text-[var(--primary)] hover:underline"
          >
            ↗ Portfolio
          </NavLink>
        </span>
        {onOverride && (
          <button
            type="button"
            onClick={onOverride}
            className="text-[10px] font-semibold normal-case tracking-normal text-primary hover:underline cursor-pointer"
            title="Unlock this field locally to test custom values without erasing your Portfolio"
          >
            Override locally
          </button>
        )}
      </div>
      <div
        role="status"
        aria-label={`${label}: ${prefix ?? ''}${formatted}${suffix ?? ''} (linked from Portfolio)`}
        className="flex items-center gap-1 bg-[var(--background)] border border-dashed border-[var(--border)] rounded-md px-3 py-2"
      >
        {prefix && (
          <span className="text-sm text-[var(--muted-foreground)] font-mono select-none">{prefix}</span>
        )}
        <span className="flex-1 text-sm font-semibold font-mono text-[var(--foreground)]">
          {formatted}
        </span>
        {suffix && (
          <span className="text-sm text-[var(--muted-foreground)] font-mono select-none">{suffix}</span>
        )}
      </div>
    </div>
  );
});
