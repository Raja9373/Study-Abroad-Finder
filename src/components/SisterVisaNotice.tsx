import { ExternalLink, Globe } from 'lucide-react';
import { SISTER_SITE_NAME, SISTER_SITE_URL } from '@/src/config/site';

export function SisterVisaNotice({ className = '' }: { className?: string }) {
  return (
    <aside
      aria-label="Related Travel and Visitor Visa Guide"
      className={`border border-slate-200 bg-slate-50/80 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <Globe className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs text-slate-700 leading-relaxed">
          <p className="font-semibold text-slate-900">Related Travel &amp; Visitor Visa Guide</p>
          <p className="mt-0.5">
            Need tourist, parent visitor, or short-stay visa information alongside student visa rules? Explore{' '}
            <strong className="font-semibold text-slate-900">{SISTER_SITE_NAME}</strong> — our sister global visa information portal. Official student visa applications must still follow the national immigration authority links above.
          </p>
        </div>
      </div>
      <a
        href={SISTER_SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 hover:border-blue-400 hover:text-blue-700 rounded-md text-xs font-semibold text-slate-800 shrink-0 self-start sm:self-center"
      >
        <span>Visit {SISTER_SITE_NAME}</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </aside>
  );
}
