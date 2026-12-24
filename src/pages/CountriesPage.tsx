import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { ALL_COUNTRIES, REGIONS_LIST, getVerificationAuditStats } from '@/src/data/countries/registry';
import { Link, useRouter } from '@/src/lib/router';
import { getCountryDetailStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { usePageSeo } from '@/src/lib/seo';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { MostSearchedGrid } from '@/src/components/MostSearchedGrid';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { FaqSection } from '@/src/components/FaqSection';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import type { CountryTier, VerificationStatus, WorldRegion } from '@/src/types/education';

export function CountriesPage() {
  const { locale } = useRouter();
  const cStrings = getCountryDetailStrings(locale);
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<'ALL' | WorldRegion>('ALL');
  const [tierFilter, setTierFilter] = useState<'ALL' | CountryTier>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | VerificationStatus>('ALL');

  const stats = useMemo(() => getVerificationAuditStats(), []);
  const gscOverride = getGscSeoOverride('/countries');
  const hubMeta = useMemo(
    () =>
      getLocalizedHubMeta('countries', locale, {
        title: gscOverride?.title ?? 'All 249 Countries & Territories — StudyAbroadFinder.com',
        description:
          gscOverride?.description ??
          'Search and filter all 249 ISO-3166 countries and territories by region, priority tier, currency, and official verification status.',
        h1: gscOverride?.h1 ?? `Global Countries & Territories Directory (${stats.total})`,
        subtitle: `Every ISO-3166 country and territory indexed transparently. Tier 1 (${stats.tier1Count}) and Tier 2 (${stats.tier2Count}) include verified baseline regulators; Tier 3 (${stats.tier3Count}) are explicitly labeled Awaiting Official Verification until primary audit.`,
      }),
    [locale, stats.tier1Count, stats.tier2Count, stats.tier3Count, stats.total, gscOverride]
  );

  usePageSeo({
    title: hubMeta.title,
    description: hubMeta.description,
    canonicalPath: '/countries',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
          { '@type': 'ListItem', position: 2, name: 'Countries', item: 'https://www.studyabroadfinder.com/countries' },
        ],
      },
      ...(gscOverride
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: gscOverride.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_COUNTRIES.filter((c) => {
      if (regionFilter !== 'ALL' && c.region !== regionFilter) return false;
      if (tierFilter !== 'ALL' && c.tier !== tierFilter) return false;
      if (statusFilter !== 'ALL' && c.verificationStatus !== statusFilter) return false;
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.id.toLowerCase().includes(q) &&
        !c.alpha3.toLowerCase().includes(q) &&
        !c.subregion.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, regionFilter, tierFilter, statusFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{cStrings.home}</Link> / {cStrings.countries}
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          {hubMeta.h1}
        </h1>
        {gscOverride && (
          <QuickAnswerBox
            label={gscOverride.quickAnswerLabel}
            answer={gscOverride.quickAnswer}
          />
        )}
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          {hubMeta.subtitle}
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative">
          <label htmlFor="countries-search" className="block text-xs font-medium text-slate-700 mb-1">
            Search Name or ISO Code
          </label>
          <Search className="w-4 h-4 text-slate-400 absolute start-3 bottom-3 pointer-events-none" aria-hidden="true" />
          <input
            id="countries-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="e.g. Germany, JP, Brazil..."
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>

        <div>
          <label htmlFor="countries-region" className="block text-xs font-medium text-slate-700 mb-1">
            World Region
          </label>
          <select
            id="countries-region"
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value as 'ALL' | WorldRegion)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Regions ({stats.total})</option>
            {REGIONS_LIST.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="countries-tier" className="block text-xs font-medium text-slate-700 mb-1">
            Coverage Tier
          </label>
          <select
            id="countries-tier"
            value={String(tierFilter)}
            onChange={(e) =>
              setTierFilter(e.target.value === 'ALL' ? 'ALL' : (Number(e.target.value) as CountryTier))
            }
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Tiers ({stats.total})</option>
            <option value="1">Tier 1 — Priority ({stats.tier1Count})</option>
            <option value="2">Tier 2 — Secondary ({stats.tier2Count})</option>
            <option value="3">Tier 3 — Registry Baseline ({stats.tier3Count})</option>
          </select>
        </div>

        <div>
          <label htmlFor="countries-status" className="block text-xs font-medium text-slate-700 mb-1">
            Verification Status
          </label>
          <select
            id="countries-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'ALL' | VerificationStatus)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Statuses</option>
            <option value="OFFICIALLY_VERIFIED">Officially Verified ({stats.officiallyVerified})</option>
            <option value="SECONDARY_VERIFIED">Secondary Verified ({stats.secondaryVerified})</option>
            <option value="AWAITING_VERIFICATION">Awaiting Official Verification ({stats.awaitingVerification})</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
        <span className="font-mono tabular-nums">
          Showing {filtered.length} of {stats.total} jurisdictions
        </span>
        {(search || regionFilter !== 'ALL' || tierFilter !== 'ALL' || statusFilter !== 'ALL') && (
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setRegionFilter('ALL');
              setTierFilter('ALL');
              setStatusFilter('ALL');
            }}
            className="text-blue-700 font-semibold hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      <AdSlot slotId="countries-top-inline" format="inline" />

      {/* Results Table */}
      <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">ISO</th>
                <th className="py-3 px-4">Country / Territory</th>
                <th className="py-3 px-4">Region</th>
                <th className="py-3 px-4">Tier</th>
                <th className="py-3 px-4">Currency</th>
                <th className="py-3 px-4">Verification Status</th>
                <th className="py-3 px-4 text-right">Coverage</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 px-4 text-center text-slate-500">
                    No countries or territories match your current filter selection.
                  </td>
                </tr>
              ) : (
                filtered.map((country) => (
                  <tr key={country.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap">
                      {country.id} / {country.alpha3}
                    </td>
                    <td className="py-3 px-4">
                      <Link
                        to={`/countries/${country.slug}`}
                        className="font-semibold text-slate-950 hover:text-blue-700"
                      >
                        {country.name}
                      </Link>
                      {country.educationRegulator.url && (
                        <div className="mt-0.5 text-xs text-slate-500 flex items-center gap-1">
                          <span className="truncate max-w-xs">{country.educationRegulator.name}</span>
                          <a
                            href={country.educationRegulator.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Official regulator for ${country.name}`}
                            className="text-blue-700 hover:text-blue-900 shrink-0"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                      {country.region}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                      Tier {country.tier}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                      {country.currencyCode} ({country.currencySymbol})
                    </td>
                    <td className="py-3 px-4">
                      <VerificationBadge status={country.verificationStatus} compact />
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-xs text-slate-700">
                      {country.dataCoveragePercent}%
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <Link
                        to={`/countries/${country.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                      >
                        <span>Open Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {gscOverride && (
        <FaqSection
          title="Frequently Asked Questions — Study Abroad Countries Directory"
          faqs={gscOverride.faqs}
        />
      )}

      <MostSearchedGrid className="mt-8" />
    </div>
  );
}
