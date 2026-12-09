import { ExternalLink, Globe2 } from 'lucide-react';
import {
  SISTER_SITE_NAME,
  getSisterStudentVisaUrl,
} from '@/src/config/site';

export function SisterVisaNotice({
  countryId,
  countryName,
  className = '',
}: {
  countryId?: string;
  countryName?: string;
  className?: string;
}) {
  const targetUrl = getSisterStudentVisaUrl(countryId);
  const isoLower = countryId ? countryId.trim().toLowerCase() : null;

  return (
    <aside
      aria-label="Official Student Visa & Immigration Pathway companion card"
      className={`border border-slate-200 bg-slate-50/90 rounded-lg p-4 sm:p-5 text-xs sm:text-sm text-slate-700 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Globe2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display font-bold text-slate-950 text-sm sm:text-base">
                Official Student Visa &amp; Immigration Pathway
                {countryName ? ` — ${countryName}` : ''}
              </p>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-blue-100 text-blue-900">
                {isoLower ? `/immigration/${isoLower}/student` : '/student-visa-university'}
              </span>
            </div>
            <p className="mt-1 text-slate-600 leading-relaxed">
              Check step-by-step student visa documents, embassy appointment fees, financial proof rules, and dependent visa policies on{' '}
              <a
                href={targetUrl}
                target="_blank"
                rel="noopener"
                className="font-semibold text-blue-700 hover:underline"
              >
                {SISTER_SITE_NAME}
              </a>
              . Always lodge formal study-permit applications through the primary national government immigration authority linked on this page.
            </p>
          </div>
        </div>
        <a
          href={targetUrl}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md border border-blue-200 bg-white text-blue-800 hover:bg-blue-50 font-semibold text-xs whitespace-nowrap shrink-0 self-start sm:self-center shadow-2xs"
        >
          <span>
            {countryName ? `${countryName} Student Visa Guide` : `Explore ${SISTER_SITE_NAME}`}
          </span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
