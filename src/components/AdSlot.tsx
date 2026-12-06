interface AdSlotProps {
  slotId: string;
  format?: 'leaderboard' | 'rectangle' | 'inline';
  className?: string;
}

/**
 * Reserved CLS-safe ad container ready for Google AdSense.
 * Fixed minimum heights prevent Cumulative Layout Shift (CLS) on mobile & desktop.
 * Rendered exclusively on high-value directory, content, and calculator pages (never on legal/policy pages or empty states).
 */
export function AdSlot({ slotId, format = 'leaderboard', className = '' }: AdSlotProps) {
  const heightClass =
    format === 'rectangle'
      ? 'min-h-[250px]'
      : format === 'inline'
        ? 'min-h-[120px]'
        : 'min-h-[90px]';

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      className={`w-full border border-slate-200 bg-slate-50/70 rounded-lg flex flex-col items-center justify-center px-4 py-3 text-center ${heightClass} ${className}`}
    >
      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        Advertisement
      </span>
      <span className="text-xs text-slate-500 mt-0.5">
        Google AdSense reserved placement ({format}) · Non-intrusive CLS-safe container
      </span>
    </aside>
  );
}
