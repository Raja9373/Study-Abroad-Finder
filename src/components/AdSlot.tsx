import { useEffect, useRef, useState } from 'react';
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
 * AdSense container that stays completely collapsed (zero height, zero border, zero margin,
 * no visible "Advertisement" label) until an ad is actually filled by Google AdSense.
 */
export function AdSlot({ slotId, format = 'leaderboard', className = '' }: AdSlotProps) {
  const { pathname } = useRouter();
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  const pushedRef = useRef(false);
  const insRef = useRef<HTMLModElement | null>(null);
  const [isFilled, setIsFilled] = useState(false);

  const isExcluded = EXCLUDED_AD_PATHS.has(cleanPath);
  const [isNoindexPage, setIsNoindexPage] = useState(false);

  useEffect(() => {
    if (isExcluded || typeof window === 'undefined') return;
    const robotsMeta = document.querySelector('meta[name="robots"]');
    const content = robotsMeta?.getAttribute('content') || '';
    if (content.toLowerCase().includes('noindex')) {
      setIsNoindexPage(true);
      setIsFilled(false);
      return;
    }
    setIsNoindexPage(false);

    const insEl = insRef.current;
    if (!insEl) return;

    const evaluateFillState = () => {
      const status = insEl.getAttribute('data-ad-status');
      if (status === 'unfilled') {
        setIsFilled(false);
        return;
      }
      if (status === 'filled') {
        setIsFilled(true);
        return;
      }
      const iframe = insEl.querySelector('iframe');
      if (iframe && iframe.getBoundingClientRect().height > 10) {
        setIsFilled(true);
        return;
      }
      setIsFilled(false);
    };

    evaluateFillState();

    const mutationObserver = new MutationObserver(evaluateFillState);
    mutationObserver.observe(insEl, {
      attributes: true,
      attributeFilter: ['data-ad-status', 'style'],
      childList: true,
      subtree: true,
    });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(evaluateFillState);
      resizeObserver.observe(insEl);
    }

    const hasAdSenseScript = Boolean(
      document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')
    );
    if (hasAdSenseScript && !pushedRef.current) {
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        pushedRef.current = true;
      } catch {
        // Silently ignore if blocked by browser extensions or ad blockers
      }
    }

    return () => {
      mutationObserver.disconnect();
      resizeObserver?.disconnect();
    };
  }, [isExcluded, cleanPath, slotId]);

  if (isExcluded || isNoindexPage) return null;

  const heightClass =
    format === 'rectangle'
      ? 'min-h-[250px]'
      : format === 'inline'
        ? 'min-h-[120px]'
        : 'min-h-[90px]';

  return (
    <aside
      aria-label={isFilled ? 'Advertisement' : undefined}
      aria-hidden={!isFilled}
      data-ad-slot={slotId}
      data-ad-filled={isFilled ? 'true' : 'false'}
      className={
        isFilled
          ? `w-full my-6 border border-slate-200 bg-slate-50/70 rounded-lg flex flex-col items-center justify-center px-4 py-3 text-center overflow-hidden ${heightClass} ${className}`
          : 'w-full h-0! min-h-0! m-0! p-0! border-0! overflow-hidden opacity-0 pointer-events-none'
      }
    >
      {isFilled && (
        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Advertisement
        </span>
      )}
      <ins
        ref={insRef}
        className="adsbygoogle block w-full"
        data-ad-client="ca-pub-9048615701580913"
        data-ad-slot={slotId}
        data-ad-format={format === 'rectangle' ? 'rectangle' : 'auto'}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
