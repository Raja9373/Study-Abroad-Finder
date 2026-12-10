import { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import type { ScholarshipFundingType } from '@/src/types/education';

const MONTHS = [
  { num: 1, name: 'January' },
  { num: 2, name: 'February' },
  { num: 3, name: 'March' },
  { num: 4, name: 'April' },
  { num: 5, name: 'May' },
  { num: 6, name: 'June' },
  { num: 7, name: 'July' },
  { num: 8, name: 'August' },
  { num: 9, name: 'September' },
  { num: 10, name: 'October' },
  { num: 11, name: 'November' },
  { num: 12, name: 'December' },
];

export function DeadlinesPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [selectedMonth, setSelectedMonth] = useState<number | 'ALL'>('ALL');
  const [hostCountry, setHostCountry] = useState('ALL');
  const [fundingType, setFundingType] = useState<'ALL' | ScholarshipFundingType>('ALL');

  const hostCountries = useMemo(
    () => Array.from(new Set(VERIFIED_SCHOLARSHIPS.map((s) => s.hostCountry))).sort(),
    []
  );

  const visibleMonths =
    selectedMonth === 'ALL' ? MONTHS : MONTHS.filter((m) => m.num === selectedMonth);

  const hubMeta = getLocalizedHubMeta('deadlines', locale, {
    title: `Admission & Scholarship Deadline Calendar (${VERIFIED_SCHOLARSHIPS.length} Awards) — StudyAbroadFinder.com`,
    description: `Monthly admission and scholarship deadline windows across ${VERIFIED_SCHOLARSHIPS.length} major global fellowships and national portals with official verification links.`,
    h1: 'Admission & Scholarship Deadline Calendar',
    subtitle: `All ${VERIFIED_SCHOLARSHIPS.length} verified scholarships grouped by typical annual application month. Because exact cutoff timestamps shift each academic cycle, always verify exact dates on the linked official portal.`,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/deadlines"
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> / Deadlines Calendar
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          {hubMeta.h1}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          {hubMeta.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedMonth('ALL')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold border ${
              selectedMonth === 'ALL'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            All 12 Months
          </button>
          {MONTHS.map((m) => (
            <button
              key={m.num}
              type="button"
              onClick={() => setSelectedMonth(m.num)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold border ${
                selectedMonth === m.num
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {m.name.slice(0, 3)}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label htmlFor="dl-host" className="block text-xs font-semibold text-slate-700 mb-1">
              Filter by Host Country
            </label>
            <select
              id="dl-host"
              value={hostCountry}
              onChange={(e) => setHostCountry(e.target.value)}
              className="w-full h-9 px-3 bg-white border border-slate-300 rounded-md text-xs"
            >
              <option value="ALL">All Host Countries ({hostCountries.length})</option>
              {hostCountries.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="dl-fund" className="block text-xs font-semibold text-slate-700 mb-1">
              Filter by Funding Type
            </label>
            <select
              id="dl-fund"
              value={fundingType}
              onChange={(e) => setFundingType(e.target.value as typeof fundingType)}
              className="w-full h-9 px-3 bg-white border border-slate-300 rounded-md text-xs"
            >
              <option value="ALL">All Funding Types</option>
              <option value="FULLY_FUNDED">Fully Funded Only</option>
              <option value="PARTIALLY_FUNDED">Partially Funded</option>
              <option value="TUITION_DISCOUNT">Tuition Discount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Monthly Scholarship Windows */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleMonths.map((month) => {
          const items = VERIFIED_SCHOLARSHIPS.filter(
            (s) =>
              s.deadlineMonths.includes(month.num) &&
              (hostCountry === 'ALL' || s.hostCountry === hostCountry) &&
              (fundingType === 'ALL' || s.fundingType === fundingType)
          );
          return (
            <section key={month.num} className="border border-slate-200 rounded-lg bg-white overflow-hidden flex flex-col">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h2 className="font-display font-bold text-base text-slate-950">{month.name}</h2>
                <span className="font-mono text-xs text-slate-500">{items.length} active windows</span>
              </div>
              <div className="p-4 space-y-3 flex-1">
                {items.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    No matching scholarship deadlines in {month.name}; adjust filters or check individual university intakes.
                  </p>
                ) : (
                  items.map((sch) => {
                    const host = COUNTRIES_BY_ID[sch.countryId];
                    return (
                      <div key={sch.id} className="border-b border-slate-100 pb-2.5 last:border-b-0 last:pb-0">
                        <Link to={`/scholarships/${sch.slug}`} className="text-sm font-semibold text-slate-950 hover:text-blue-700">
                          {sch.name}
                        </Link>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {host ? (
                            <Link to={`/countries/${host.slug}`} className="text-blue-700 hover:underline">
                              {sch.hostCountry}
                            </Link>
                          ) : (
                            sch.hostCountry
                          )}{' '}
                          · {sch.typicalDeadlineWindow}
                        </p>
                        <a
                          href={sch.officialApplicationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                        >
                          <span>Official Portal</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* National Admission Portals */}
      <section className="mt-10 border border-slate-200 rounded-lg overflow-hidden bg-white">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
          <h2 className="font-display font-semibold text-lg text-slate-950">
            Official National University Admission Portals
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-3 px-4">Country</th>
                <th className="py-3 px-4">Official Portal</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ALL_COUNTRIES.filter((c) => c.verificationStatus === 'OFFICIALLY_VERIFIED').map((c) => (
                <tr key={c.id}>
                  <td className="py-2.5 px-4 font-medium text-slate-900">{c.name}</td>
                  <td className="py-2.5 px-4 text-slate-600">{c.officialStudyPortal?.name ?? c.educationRegulator.name}</td>
                  <td className="py-2.5 px-4"><VerificationBadge status={c.verificationStatus} compact /></td>
                  <td className="py-2.5 px-4">
                    {(c.officialStudyPortal?.url ?? c.educationRegulator.url) && (
                      <a
                        href={(c.officialStudyPortal?.url ?? c.educationRegulator.url)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                      >
                        <span>Check Dates</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
