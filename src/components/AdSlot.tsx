import { useEffect, useRef } from 'react';
import { useRouter } from '@/src/lib/router';
import { TRUST_LEGAL_PATHS } from '@/src/lib/seo';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

const EXCLUDED_AD_PATHS = new Set<string>([...TRUST_LEGAL_PATHS, '/data-audit']);

interface AdSlotProps {
  slotId: string;
  format?: 'leaderboard' | 'rectangle' | 'inline';
  className?: string;
}

/**
 * CLS-safe Google AdSense container.
 * Uses fixed minimum heights to prevent Cumulative Layout Shift (CLS) on mobile & desktop,
 * excludes trust/legal/audit routes, and guards adsbygoogle.push() against adblockers.
 */
export function AdSlot({ slotId, format = 'leaderboard', className = '' }: AdSlotProps) {
  const { pathname } = useRouter();
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  const pushedRef = useRef(false);

  const isExcluded = EXCLUDED_AD_PATHS.has(cleanPath);

  useEffect(() => {
    if (isExcluded || pushedRef.current || typeof window === 'undefined') return;
    const hasAdSenseScript = Boolean(
      document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')
    );
    if (!hasAdSenseScript) return;

    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // Silently ignore if blocked by browser extensions or ad blockers
    }
  }, [isExcluded, slotId]);

  if (isExcluded) return null;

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
      className={`w-full border border-slate-200 bg-slate-50/70 rounded-lg flex flex-col items-center justify-center px-4 py-3 text-center overflow-hidden ${heightClass} ${className}`}
    >
      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block w-full"
        data-ad-client="ca-pub-9048615701580913"
        data-ad-slot={slotId}
        data-ad-format={format === 'rectangle' ? 'rectangle' : 'auto'}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
