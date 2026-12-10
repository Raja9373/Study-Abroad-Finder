import { useMemo, useState } from 'react';
import { ExternalLink, Info, Search } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { GRADUATE_JOB_BENCHMARKS, OCCUPATION_CLUSTERS } from '@/src/data/postStudy/jobsAndSalaries';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import type { OccupationCluster } from '@/src/types/education';

export function JobsSalariesPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [clusterFilter, setClusterFilter] = useState<'ALL' | OccupationCluster>('ALL');

  const benchmarkCountryIds = useMemo(
    () => new Set(GRADUATE_JOB_BENCHMARKS.map((b) => b.countryId)),
    []
  );

  const selectedUnverifiedCountry = useMemo(() => {
    if (countryFilter === 'ALL' || benchmarkCountryIds.has(countryFilter)) return null;
    return COUNTRIES_BY_ID[countryFilter] ?? null;
  }, [countryFilter, benchmarkCountryIds]);

  const filteredBenchmarks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GRADUATE_JOB_BENCHMARKS.filter((b) => {
      if (countryFilter !== 'ALL' && b.countryId !== countryFilter) return false;
      if (clusterFilter !== 'ALL' && b.occupationCluster !== clusterFilter) return false;
      if (q) {
        const c = COUNTRIES_BY_ID[b.countryId];
        const hitCountry = c && (c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q));
        const hitCluster = b.occupationCluster.toLowerCase().includes(q);
        const hitDegree = b.relevantDegrees.some((d) => d.toLowerCase().includes(q));
        const hitShortage = b.shortageListReference.toLowerCase().includes(q);
        if (!hitCountry && !hitCluster && !hitDegree && !hitShortage) return false;
      }
      return true;
    });
  }, [query, countryFilter, clusterFilter]);

  const hubMeta = getLocalizedHubMeta('jobs-salaries', locale, {
    title: 'Graduate Jobs & Official Salary Explorer (Module 15) — StudyAbroadFinder.com',
    description:
      'Official national labour statistics salary benchmarks, regulated profession licensing notes, and shortage list references across 20 Tier-1 destinations.',
    h1: 'Graduate Occupation & Salary Benchmark Explorer',
    subtitle:
      'Official national labour statistics salary ranges, statutory licensing rules, and occupation shortage classifications across 8 graduate clusters in 20 Tier-1 destinations.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/jobs-salaries"
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> / {hubMeta.h1}
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          {hubMeta.h1}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          {hubMeta.subtitle}
        </p>
      </div>

      {/* Zero Fabrication Notice */}
      <div className="mt-6 border border-sky-200 bg-sky-50 rounded-lg p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-sky-800 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-sky-950 leading-relaxed">
          <strong>Evidence Rule — Official Labour Data Only:</strong> Every benchmark below cites its national statistical authority (e.g., BLS, ONS, StatCan, ABS, Destatis, MOM, MHLW, FSO) and year. StudyAbroadFinder.com never publishes invented graduate placement rates or guaranteed salaries.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Role, degree, shortage list, country..."
            aria-label="Search graduate occupations"
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>

        <select
          aria-label="Filter by country"
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">All Tier-1 Countries (20 Verified)</option>
          {ALL_COUNTRIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.id}){benchmarkCountryIds.has(c.id) ? ' — Verified Benchmarks' : ' — Awaiting Verification'}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by occupation cluster"
          value={clusterFilter}
          onChange={(e) => setClusterFilter(e.target.value as 'ALL' | OccupationCluster)}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">All 8 Occupation Clusters</option>
          {OCCUPATION_CLUSTERS.map((cluster) => (
            <option key={cluster} value={cluster}>{cluster}</option>
          ))}
        </select>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <p className="font-mono tabular-nums">
          {filteredBenchmarks.length} occupation benchmark record{filteredBenchmarks.length === 1 ? '' : 's'}
        </p>
        <div className="flex items-center gap-4">
          <Link to="/post-study-work" className="font-semibold text-blue-700 hover:underline">
            Post-Study Work Permits →
          </Link>
          <Link to="/degree-recognition" className="font-semibold text-blue-700 hover:underline">
            Professional Licensing &amp; Equivalency →
          </Link>
        </div>
      </div>

      {!selectedUnverifiedCountry && filteredBenchmarks.length > 0 && (
        <div className="mt-6">
          <AdSlot slotId="mod-15-inline" format="inline" />
        </div>
      )}

      {selectedUnverifiedCountry ? (
        <div className="mt-6 border border-amber-200 bg-white rounded-lg p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-xl text-slate-950">
                {selectedUnverifiedCountry.name} ({selectedUnverifiedCountry.id})
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {selectedUnverifiedCountry.region} · Currency: {selectedUnverifiedCountry.currencyCode}
              </p>
            </div>
            <VerificationBadge status="AWAITING_VERIFICATION" />
          </div>
          <p className="mt-3 text-sm text-slate-700 leading-relaxed">
            National graduate salary micro-benchmarks for {selectedUnverifiedCountry.name} are awaiting primary verification from its national labour statistics agency. We do not extrapolate or estimate local wages.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs">
            {selectedUnverifiedCountry.immigrationAuthority.url && (
              <a
                href={selectedUnverifiedCountry.immigrationAuthority.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
              >
                <span>{selectedUnverifiedCountry.immigrationAuthority.name}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <Link to={`/countries/${selectedUnverifiedCountry.slug}`} className="font-semibold text-slate-700 hover:underline">
              Open Country Profile →
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredBenchmarks.map((item) => {
            const country = COUNTRIES_BY_ID[item.countryId];
            return (
              <article
                key={item.id}
                className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        to={`/countries/${country?.slug ?? ''}`}
                        className="text-xs font-semibold uppercase tracking-wide text-blue-700 hover:underline"
                      >
                        {country?.name ?? item.countryId} · {item.currency} ({item.dataYear})
                      </Link>
                      <h2 className="mt-1 font-display font-bold text-lg text-slate-950">
                        {item.occupationCluster}
                      </h2>
                    </div>
                    <VerificationBadge status={item.verificationStatus} compact />
                  </div>

                  {/* Salary Benchmark Grid */}
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border border-slate-200 rounded-md bg-slate-50 p-3 text-xs">
                    <div>
                      <p className="text-slate-500 font-medium">Entry / Starting</p>
                      <p className="mt-0.5 font-semibold text-slate-950 tabular-nums">{item.startingRange}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 font-medium">Official Median</p>
                      <p className="mt-0.5 font-semibold text-blue-900 tabular-nums">{item.medianReference}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 font-medium">Experienced Band</p>
                      <p className="mt-0.5 font-semibold text-slate-950 tabular-nums">{item.experiencedRange}</p>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2 text-xs text-slate-700">
                    <div>
                      <dt className="font-semibold text-slate-950">Relevant Degrees</dt>
                      <dd className="mt-0.5">{item.relevantDegrees.join(' · ')}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-950">Professional Licensing &amp; Registration</dt>
                      <dd className="mt-0.5 leading-relaxed">{item.licensingRequirements}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-950">Shortage List / Visa Occupation Reference</dt>
                      <dd className="mt-0.5 leading-relaxed">{item.shortageListReference}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono tabular-nums text-slate-500">
                    Data Year {item.dataYear} · Checked {item.lastCheckedDate}
                  </span>
                  <a
                    href={item.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                  >
                    <span>{item.officialSourceName}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
