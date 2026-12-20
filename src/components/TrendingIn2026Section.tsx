import { ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from '@/src/lib/router';
import { TRENDING_2026_GROUPS } from '@/src/data/seoOverrides';

export function TrendingIn2026Section() {
  return (
    <section
      aria-label="Trending in 2026"
      className="max-w-7xl mx-auto px-4 sm:px-6 pb-10"
    >
      <div className="border border-slate-200 rounded-lg p-5 sm:p-6 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase text-blue-800">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Verified 2026–2027 Search Priorities</span>
            </p>
            <h2 className="mt-1 font-display font-bold text-xl sm:text-2xl text-slate-950">
              Trending in 2026
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Direct quick-answer guides for our most-searched scholarships, universities, degree programmes, and student visa destinations.
            </p>
          </div>
          <Link
            to="/scholarships"
            className="text-xs sm:text-sm font-semibold text-blue-700 hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>Explore all directories</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRENDING_2026_GROUPS.map((group) => (
            <div key={group.heading} className="space-y-2.5">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wide text-slate-700 pb-2 border-b border-slate-200">
                {group.heading} ({group.items.length})
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group block py-1.5 px-2.5 -mx-2.5 rounded-md hover:bg-slate-50 transition-colors"
                    >
                      <span className="block text-sm font-semibold text-slate-900 group-hover:text-blue-700 leading-snug">
                        {item.label}
                      </span>
                      <span className="block mt-0.5 text-xs font-mono text-slate-500">
                        {item.meta}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
