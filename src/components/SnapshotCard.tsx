import { ExternalLink, ShieldCheck } from 'lucide-react';
import { Link } from '@/src/lib/router';
import type { StrikingDistanceSnapshot } from '@/src/lib/gscStrikingDistance';

interface SnapshotCardProps {
  snapshot: StrikingDistanceSnapshot;
  className?: string;
}

export function SnapshotCard({ snapshot, className = 'mt-6' }: SnapshotCardProps) {
  return (
    <section
      aria-label={snapshot.heading}
      className={`${className} border border-blue-200 rounded-lg overflow-hidden bg-white shadow-xs`}
    >
      <div className="px-5 py-4 border-b border-blue-100 bg-blue-50/60 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-blue-800 uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>{snapshot.badge}</span>
          </p>
          <h2 className="mt-1 font-display font-bold text-lg text-slate-950">
            {snapshot.heading}
          </h2>
          <p className="mt-0.5 text-xs text-slate-600 max-w-3xl">{snapshot.subheading}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {snapshot.officialCtaUrl && snapshot.officialCtaLabel && (
            <a
              href={snapshot.officialCtaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-md"
            >
              <span>{snapshot.officialCtaLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {snapshot.sisterVisaUrl && snapshot.sisterVisaLabel && (
            <a
              href={snapshot.sisterVisaUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-md"
            >
              <span>{snapshot.sisterVisaLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {snapshot.secondaryCtaTo && snapshot.secondaryCtaLabel && (
            <Link
              to={snapshot.secondaryCtaTo}
              className="inline-flex items-center gap-1 px-3 py-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-xs font-semibold rounded-md"
            >
              <span>{snapshot.secondaryCtaLabel}</span>
            </Link>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs text-slate-500">
              <th className="py-2.5 px-4 sm:w-1/3">Key Criteria</th>
              <th className="py-2.5 px-4">Verified 2026–2027 Benchmark &amp; Official Policy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {snapshot.rows.map((row) => (
              <tr key={row.label} className="hover:bg-slate-50/50">
                <th scope="row" className="py-3 px-4 font-semibold text-xs sm:text-sm text-slate-700 align-top">
                  {row.label}
                </th>
                <td className="py-3 px-4 align-top">
                  <p className="font-semibold text-xs sm:text-sm text-slate-950">{row.value}</p>
                  {row.note && (
                    <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">{row.note}</p>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
