import { useMemo, useState } from 'react';
import { ExternalLink, Search, ShieldAlert } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { POST_STUDY_WORK_RECORDS } from '@/src/data/postStudy/postStudyWork';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import type { PostStudyDegreeLevel } from '@/src/types/education';

const DEGREE_LEVELS: Array<'ALL' | PostStudyDegreeLevel> = [
  'ALL',
  'Bachelor',
  'Taught Master',
  'Research Master',
  'Doctorate',
];

export function PostStudyWorkPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [degreeLevel, setDegreeLevel] = useState<'ALL' | PostStudyDegreeLevel>('ALL');
  const [includeAwaiting, setIncludeAwaiting] = useState(false);

  const pswByCountryId = useMemo(
    () => Object.fromEntries(POST_STUDY_WORK_RECORDS.map((r) => [r.countryId, r])),
    []
  );

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_COUNTRIES.filter((country) => {
      const record = pswByCountryId[country.id];
      if (!includeAwaiting && countryFilter === 'ALL' && !record) return false;
      if (countryFilter !== 'ALL' && country.id !== countryFilter) return false;
      if (degreeLevel !== 'ALL') {
        if (!record || !record.eligibleQualificationLevels.includes(degreeLevel)) return false;
      }
      if (q) {
        const matchCountry =
          country.name.toLowerCase().includes(q) ||
          country.region.toLowerCase().includes(q) ||
          country.id.toLowerCase().includes(q);
        const matchPermit =
          record &&
          (record.permitName.toLowerCase().includes(q) ||
            record.publisher.toLowerCase().includes(q) ||
            record.validityDuration.toLowerCase().includes(q));
        if (!matchCountry && !matchPermit) return false;
      }
      return true;
    });
  }, [query, countryFilter, degreeLevel, includeAwaiting, pswByCountryId]);

  const hubMeta = getLocalizedHubMeta('post-study-work', locale, {
    title: 'Post-Study Work Permit Finder (Module 14) — StudyAbroadFinder.com',
    description: `Official post-graduation work visa durations, fees, deadlines, and conditions across ${POST_STUDY_WORK_RECORDS.length} officially verified destinations (OPT, Graduate Route, PGWP, Subclass 485, Zoekjaar, EU/Nordic & Asian permits) plus 249 global jurisdictions.`,
    h1: 'Post-Study Work Permit & Graduate Visa Finder',
    subtitle:
      'Official post-graduation stay-back permits, application deadline windows, government fees, and degree-level validity rules verified against primary immigration portals.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/post-study-work"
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

      {/* Statutory Non-Guarantee Notice */}
      <div className="mt-6 border border-amber-300 bg-amber-50 rounded-lg p-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
          <strong className="font-semibold">Important Legal Notice:</strong> Post-study work visa or job-seeker permit eligibility does <strong>not</strong> guarantee graduate employment, employer sponsorship, or permanent residence. Immigration fees and minimum thresholds change by statutory instrument—always confirm on the official government portal below before applying.
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Country or permit (e.g. PGWP, OPT)..."
            aria-label="Search post-study work permits"
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>

        <select
          aria-label="Filter by destination country"
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">All Countries (Verified First)</option>
          {ALL_COUNTRIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.id}){pswByCountryId[c.id] ? ' — Verified' : ''}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by qualification level"
          value={degreeLevel}
          onChange={(e) => setDegreeLevel(e.target.value as 'ALL' | PostStudyDegreeLevel)}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          {DEGREE_LEVELS.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl === 'ALL' ? 'All Qualification Levels' : lvl}
            </option>
          ))}
        </select>

        <label className="flex items-center gap-2 px-3 h-10 bg-white border border-slate-300 rounded-md text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={includeAwaiting}
            onChange={(e) => setIncludeAwaiting(e.target.checked)}
          />
          <span className="truncate">Include Tier-2/3 (249 Countries)</span>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <p className="font-mono tabular-nums">
          {filteredCountries.length} destination{filteredCountries.length === 1 ? '' : 's'} shown · {POST_STUDY_WORK_RECORDS.length} officially verified permit datasets
        </p>
        <div className="flex items-center gap-4">
          <Link to="/jobs-salaries" className="font-semibold text-blue-700 hover:underline">
            Explore Graduate Jobs &amp; Salaries →
          </Link>
          <Link to="/pr-pathways" className="font-semibold text-blue-700 hover:underline">
            Study-to-PR Pathways →
          </Link>
        </div>
      </div>

      {filteredCountries.length > 0 && (
        <div className="mt-6">
          <AdSlot slotId="mod-14-inline" format="inline" />
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredCountries.slice(0, 60).map((country) => {
          const psw = pswByCountryId[country.id];
          if (!psw) {
            return (
              <article
                key={country.id}
                className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        to={`/countries/${country.slug}`}
                        className="font-display font-bold text-lg text-slate-950 hover:text-blue-700"
                      >
                        {country.name}
                      </Link>
                      <p className="text-xs font-mono text-slate-500 mt-0.5">
                        {country.region} · {country.id} · Tier {country.tier}
                      </p>
                    </div>
                    <VerificationBadge status={country.postStudyWork.verificationStatus} compact />
                  </div>
                  <p className="mt-3 text-xs text-slate-700 leading-relaxed">
                    {country.postStudyWork.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link to={`/countries/${country.slug}`} className="font-semibold text-slate-700 hover:underline">
                    Country Profile →
                  </Link>
                  {country.immigrationAuthority.url && (
                    <a
                      href={country.immigrationAuthority.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                    >
                      <span>{country.immigrationAuthority.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            );
          }

          return (
            <article
              key={psw.id}
              className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      to={`/countries/${country.slug}`}
                      className="text-xs font-semibold uppercase tracking-wide text-blue-700 hover:underline"
                    >
                      {COUNTRIES_BY_ID[psw.countryId]?.name ?? psw.countryId} ({psw.countryId})
                    </Link>
                    <h2 className="mt-1 font-display font-bold text-lg text-slate-950 leading-snug">
                      {psw.permitName}
                    </h2>
                  </div>
                  <VerificationBadge status={psw.verificationStatus} compact />
                </div>

                {/* Key Metrics Strip */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 border border-slate-200 rounded-md bg-slate-50 p-3 text-xs">
                  <div>
                    <p className="text-slate-500 font-medium">Validity Duration</p>
                    <p className="mt-0.5 font-semibold text-slate-950 tabular-nums">{psw.validityDuration}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 font-medium">Official Government Fee</p>
                    <p className="mt-0.5 font-semibold text-slate-950 tabular-nums">{psw.officialFee}</p>
                  </div>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs text-slate-700">
                  <div>
                    <dt className="font-semibold text-slate-950">Eligible Qualification Levels</dt>
                    <dd className="mt-0.5">{psw.eligibleQualificationLevels.join(' · ')}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-950">Validity Breakdown by Level</dt>
                    <dd className="mt-0.5 leading-relaxed">{psw.validityByLevelSummary}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-950">Application Deadline Window</dt>
                    <dd className="mt-0.5 leading-relaxed">{psw.applicationDeadlineWindow}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-950">Work &amp; Employer Conditions</dt>
                    <dd className="mt-0.5 leading-relaxed">{psw.workAndEmployerConditions}</dd>
                  </div>
                </dl>

                <p className="mt-3 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded p-2.5">
                  {psw.guaranteeNotice}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono tabular-nums text-slate-500">
                  Effective {psw.effectiveDate} · Checked {psw.lastCheckedDate}
                </span>
                <a
                  href={psw.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                >
                  <span>{psw.publisher}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
