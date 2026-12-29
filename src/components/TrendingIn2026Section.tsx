import { useState } from 'react';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from '@/src/lib/router';
import { TRENDING_2026_ITEMS, type TrendingLinkItem } from '@/src/data/seoOverrides';

type TabKey = 'ALL' | TrendingLinkItem['category'];

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'ALL', label: `All Guides (${TRENDING_2026_ITEMS.length})` },
  {
    key: 'Scholarships',
    label: `Scholarships (${TRENDING_2026_ITEMS.filter((i) => i.category === 'Scholarships').length})`,
  },
  {
    key: 'Universities',
    label: `Universities (${TRENDING_2026_ITEMS.filter((i) => i.category === 'Universities').length})`,
  },
  {
    key: 'Courses',
    label: `Courses (${TRENDING_2026_ITEMS.filter((i) => i.category === 'Courses').length})`,
  },
  {
    key: 'Visa, Costs & Recognition',
    label: `Visa, Costs & Recognition (${TRENDING_2026_ITEMS.filter((i) => i.category === 'Visa, Costs & Recognition').length})`,
  },
  {
    key: 'Hubs & Guides',
    label: `Hubs & Guides (${TRENDING_2026_ITEMS.filter((i) => i.category === 'Hubs & Guides').length})`,
  },
];

export function TrendingIn2026Section() {
  const [activeTab, setActiveTab] = useState<TabKey>('ALL');

  const visibleItems =
    activeTab === 'ALL'
      ? TRENDING_2026_ITEMS
      : TRENDING_2026_ITEMS.filter((item) => item.category === activeTab);

  const batch7Items = visibleItems.filter((item) => item.batch === 7);
  const batch6Items = visibleItems.filter((item) => item.batch === 6);
  const batch5Items = visibleItems.filter((item) => item.batch === 5);
  const batch4Items = visibleItems.filter((item) => item.batch === 4);
  const batch3Items = visibleItems.filter((item) => item.batch === 3);
  const batch2Items = visibleItems.filter((item) => item.batch === 2);
  const batch1Items = visibleItems.filter((item) => item.batch === 1);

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
              Quick-answer guides across {TRENDING_2026_ITEMS.length} high-demand scholarships, universities, degree programmes, student visas, living costs, and degree recognition hubs.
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

        {/* Featured Tool: Global GPA Converter */}
        <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50/50 px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="text-xs sm:text-sm text-slate-900">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-emerald-800 me-2">
              New Tool · 2026
            </span>
            <Link to="/gpa-converter" className="font-semibold text-slate-950 hover:text-blue-700 hover:underline">
              Global GPA, CGPA &amp; Percentage Converter (10 Scales)
            </Link>
            <span className="hidden sm:inline text-slate-600"> — instant browser-only calculations with semester GPA mode.</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-blue-700 shrink-0">
            <Link to="/gpa-converter/india-cgpa-to-us-gpa" className="hover:underline">
              India CGPA → US 4.0
            </Link>
            <Link to="/gpa-converter/percentage-to-german-grade" className="hover:underline">
              % → German Grade
            </Link>
            <Link to="/gpa-converter" className="hover:underline inline-flex items-center gap-1">
              <span>Open Converter</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Clean underline category tabs */}
        <div
          role="tablist"
          aria-label="Filter Trending in 2026 guides"
          className="mt-4 flex items-center gap-4 overflow-x-auto border-b border-slate-200 pb-0"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`whitespace-nowrap shrink-0 pb-2.5 text-xs sm:text-sm font-medium border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-blue-700 ${
                  active
                    ? 'border-blue-700 text-slate-950 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-950 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 space-y-5">
          {batch7Items.length > 0 && (
            <div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wide text-blue-900 mb-2.5">
                Dec 29 Top Priorities: High-Intent Universities, AI &amp; MOI Guides ({batch7Items.length})
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-2">
                {batch7Items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group block border border-blue-200 rounded-md px-3 py-2 bg-blue-50/40 hover:border-blue-400 hover:bg-blue-50 transition-colors"
                    >
                      <span className="block text-xs sm:text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 leading-snug">
                        {item.label}
                      </span>
                      <span className="block mt-0.5 text-[11px] font-mono tabular-nums text-slate-600">
                        {item.meta}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {batch6Items.length > 0 && (
            <div className={batch7Items.length > 0 ? 'pt-4 border-t border-slate-100' : ''}>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wide text-blue-900 mb-2.5">
                Dec 27 Top Priorities: Scholarships, Flagship Degrees &amp; Costs ({batch6Items.length})
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-2">
                {batch6Items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group block border border-blue-200 rounded-md px-3 py-2 bg-blue-50/40 hover:border-blue-400 hover:bg-blue-50 transition-colors"
                    >
                      <span className="block text-xs sm:text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 leading-snug">
                        {item.label}
                      </span>
                      <span className="block mt-0.5 text-[11px] font-mono tabular-nums text-slate-600">
                        {item.meta}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {batch5Items.length > 0 && (
            <div className={batch6Items.length > 0 ? 'pt-4 border-t border-slate-100' : ''}>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wide text-blue-900 mb-2.5">
                Global Flagship Universities &amp; Chevening 2026 ({batch5Items.length})
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-2">
                {batch5Items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group block border border-blue-200 rounded-md px-3 py-2 bg-blue-50/40 hover:border-blue-400 hover:bg-blue-50 transition-colors"
                    >
                      <span className="block text-xs sm:text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 leading-snug">
                        {item.label}
                      </span>
                      <span className="block mt-0.5 text-[11px] font-mono tabular-nums text-slate-600">
                        {item.meta}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {batch4Items.length > 0 && (
            <div className={batch6Items.length > 0 || batch5Items.length > 0 ? 'pt-4 border-t border-slate-100' : ''}>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wide text-slate-800 mb-2.5">
                Top Search Priority Hubs, Guides, Countries &amp; Courses ({batch4Items.length})
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-2">
                {batch4Items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group block border border-blue-200 rounded-md px-3 py-2 bg-blue-50/40 hover:border-blue-400 hover:bg-blue-50 transition-colors"
                    >
                      <span className="block text-xs sm:text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 leading-snug">
                        {item.label}
                      </span>
                      <span className="block mt-0.5 text-[11px] font-mono tabular-nums text-slate-600">
                        {item.meta}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {batch3Items.length > 0 && (
            <div className={batch6Items.length > 0 || batch5Items.length > 0 || batch4Items.length > 0 ? 'pt-4 border-t border-slate-100' : ''}>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wide text-slate-800 mb-2.5">
                New 2026 Global University, Scholarship &amp; Visa Guides ({batch3Items.length})
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-2">
                {batch3Items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group block border border-slate-200 rounded-md px-3 py-2 bg-slate-50/70 hover:border-blue-300 hover:bg-blue-50/40 transition-colors"
                    >
                      <span className="block text-xs sm:text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 leading-snug">
                        {item.label}
                      </span>
                      <span className="block mt-0.5 text-[11px] font-mono tabular-nums text-slate-500">
                        {item.meta}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {batch2Items.length > 0 && (
            <div className={batch6Items.length > 0 || batch5Items.length > 0 || batch4Items.length > 0 || batch3Items.length > 0 ? 'pt-4 border-t border-slate-100' : ''}>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wide text-slate-700 mb-2.5">
                2026 Fee, Scholarship &amp; Visa Guides ({batch2Items.length})
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-2">
                {batch2Items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group block border border-slate-200 rounded-md px-3 py-2 bg-white hover:border-blue-300 hover:bg-blue-50/30 transition-colors"
                    >
                      <span className="block text-xs sm:text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 leading-snug">
                        {item.label}
                      </span>
                      <span className="block mt-0.5 text-[11px] font-mono tabular-nums text-slate-500">
                        {item.meta}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {batch1Items.length > 0 && (
            <div className={batch6Items.length > 0 || batch5Items.length > 0 || batch4Items.length > 0 || batch3Items.length > 0 || batch2Items.length > 0 ? 'pt-4 border-t border-slate-100' : ''}>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wide text-slate-600 mb-2.5">
                Core Scholarship, University &amp; Visa Destinations ({batch1Items.length})
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-2">
                {batch1Items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group block border border-slate-200 rounded-md px-3 py-2 bg-white hover:border-blue-300 hover:bg-blue-50/30 transition-colors"
                    >
                      <span className="block text-xs sm:text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 leading-snug">
                        {item.label}
                      </span>
                      <span className="block mt-0.5 text-[11px] font-mono tabular-nums text-slate-500">
                        {item.meta}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
