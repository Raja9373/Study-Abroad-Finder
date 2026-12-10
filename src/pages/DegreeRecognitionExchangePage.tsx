import { useMemo, useState } from 'react';
import { Award, ExternalLink, Globe2, Search } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import {
  DEGREE_RECOGNITION_RECORDS,
  EXCHANGE_RESEARCH_PROGRAMS,
} from '@/src/data/postStudy/degreeRecognitionAndExchange';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import type { ExchangeProgramRecord } from '@/src/types/education';

/* Module 18: /degree-recognition */
export function DegreeRecognitionPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [includeAwaiting, setIncludeAwaiting] = useState(false);

  const recByCountryId = useMemo(
    () => Object.fromEntries(DEGREE_RECOGNITION_RECORDS.map((r) => [r.countryId, r])),
    []
  );

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_COUNTRIES.filter((c) => {
      const rec = recByCountryId[c.id];
      if (!includeAwaiting && countryFilter === 'ALL' && !rec) return false;
      if (countryFilter !== 'ALL' && c.id !== countryFilter) return false;
      if (q) {
        const hitC = c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q);
        const hitRec =
          rec &&
          (rec.nationalQualificationFramework.toLowerCase().includes(q) ||
            rec.officialRecognitionAuthority.toLowerCase().includes(q) ||
            rec.academicVsRegulatedProfessionNote.toLowerCase().includes(q));
        if (!hitC && !hitRec) return false;
      }
      return true;
    });
  }, [query, countryFilter, includeAwaiting, recByCountryId]);

  const hubMeta = getLocalizedHubMeta('degree-recognition', locale, {
    title: 'Degree Recognition & Qualification Equivalency (Module 18) — StudyAbroadFinder.com',
    description:
      'Official national qualification frameworks (AQF, FHEQ, DQR, NFQ, NZQCF), ENIC-NARIC / WES / ZAB credential evaluation steps, and regulated profession licensing notes across 20 Tier-1 destinations.',
    h1: 'Degree Recognition & Qualification Equivalency Guide',
    subtitle:
      'How to verify university accreditation, evaluate foreign diplomas through ENIC-NARIC / ZAB / WES / NZQA, and separate academic recognition from regulated profession licensure.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/degree-recognition"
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

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Country, ENIC, Anabin, WES, AQF..."
            aria-label="Search degree recognition authorities"
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>

        <select
          aria-label="Filter by country"
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">All Verified Tier-1 Frameworks (20)</option>
          {ALL_COUNTRIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.id}){recByCountryId[c.id] ? ' — Verified' : ''}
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

      <p className="mt-4 text-xs font-mono tabular-nums text-slate-600">
        {filteredCountries.length} destination{filteredCountries.length === 1 ? '' : 's'} shown
      </p>

      <div className="mt-6">
        <AdSlot slotId="mod-18-inline" format="inline" />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredCountries.slice(0, 60).map((country) => {
          const rec = recByCountryId[country.id];
          if (!rec) {
            return (
              <article key={country.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/countries/${country.slug}`} className="font-display font-bold text-lg text-slate-950 hover:text-blue-700">
                      {country.name} ({country.id})
                    </Link>
                    <VerificationBadge status={country.qualificationFramework.verificationStatus} compact />
                  </div>
                  <p className="mt-2 text-xs text-slate-700 leading-relaxed">
                    {country.qualificationFramework.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link to={`/countries/${country.slug}`} className="font-semibold text-slate-700 hover:underline">
                    Country Guide →
                  </Link>
                  {country.educationRegulator.url && (
                    <a
                      href={country.educationRegulator.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                    >
                      <span>{country.educationRegulator.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            );
          }

          return (
            <article key={rec.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link to={`/countries/${country.slug}`} className="font-display font-bold text-lg text-slate-950 hover:text-blue-700">
                      {COUNTRIES_BY_ID[rec.countryId]?.name ?? rec.countryId} ({rec.countryId})
                    </Link>
                    <p className="mt-0.5 text-xs font-medium text-blue-800">{rec.nationalQualificationFramework}</p>
                  </div>
                  <VerificationBadge status={rec.verificationStatus} compact />
                </div>

                <dl className="mt-4 space-y-2.5 text-xs text-slate-700">
                  <div>
                    <dt className="font-semibold text-slate-950">Official Recognition Authority</dt>
                    <dd className="mt-0.5">{rec.officialRecognitionAuthority}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-950">Academic Equivalence vs. Regulated Professions</dt>
                    <dd className="mt-0.5 leading-relaxed">{rec.academicVsRegulatedProfessionNote}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-950">Credential Evaluation Steps</dt>
                    <dd className="mt-1">
                      <ol className="list-decimal ps-4 space-y-1">
                        {rec.credentialEvaluationSteps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono tabular-nums text-slate-500">Checked {rec.lastCheckedDate}</span>
                <a
                  href={rec.authorityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                >
                  <span>Official Equivalency Portal</span>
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

/* Module 19: /exchange-research */
export function ExchangeResearchPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | ExchangeProgramRecord['programType']>('ALL');
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'Bachelor' | 'Master' | 'Doctorate'>('ALL');

  const filteredPrograms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXCHANGE_RESEARCH_PROGRAMS.filter((p) => {
      if (typeFilter !== 'ALL' && p.programType !== typeFilter) return false;
      if (levelFilter !== 'ALL' && !p.eligibleLevels.includes(levelFilter)) return false;
      if (q) {
        const hit =
          p.name.toLowerCase().includes(q) ||
          p.hostRegionOrCountry.toLowerCase().includes(q) ||
          p.fundingSummary.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [query, typeFilter, levelFilter]);

  const hubMeta = getLocalizedHubMeta('exchange-research', locale, {
    title: 'Exchange, Research Fellowships & Joint Degrees (Module 19) — StudyAbroadFinder.com',
    description:
      'Verified international academic exchange programs, Erasmus Mundus Joint Masters, DAAD RISE, Mitacs Globalink, MSCA Doctoral Networks, Fulbright, and JSPS fellowships.',
    h1: 'Exchange, Research Fellowships & Joint Degrees',
    subtitle:
      'Official cross-border academic exchanges, joint Erasmus Mundus degrees, and funded undergraduate/doctoral research fellowships indexed from statutory program agencies.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/exchange-research"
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

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Erasmus, DAAD, Mitacs, Fulbright..."
            aria-label="Search exchange and research programs"
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>

        <select
          aria-label="Filter by program type"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as 'ALL' | ExchangeProgramRecord['programType'])}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">All Program Types</option>
          <option value="Academic Exchange">Academic Exchange</option>
          <option value="Research Fellowship">Research Fellowship</option>
          <option value="Pathway / Joint Degree">Pathway / Joint Degree</option>
        </select>

        <select
          aria-label="Filter by study level"
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value as 'ALL' | 'Bachelor' | 'Master' | 'Doctorate')}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">All Eligible Levels</option>
          <option value="Bachelor">Bachelor / Undergraduate</option>
          <option value="Master">Master / Postgraduate</option>
          <option value="Doctorate">Doctorate / Postdoc</option>
        </select>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <p className="font-mono tabular-nums">{filteredPrograms.length} verified mobility &amp; research programs</p>
        <Link to="/scholarships" className="font-semibold text-blue-700 hover:underline">
          Browse Full Degree Scholarships (Module 05) →
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredPrograms.map((program) => (
          <article key={program.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-800">
                    {program.programType === 'Research Fellowship' ? (
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {program.programType} · {program.hostRegionOrCountry}
                  </span>
                  <h2 className="mt-1 font-display font-bold text-lg text-slate-950">{program.name}</h2>
                </div>
                <VerificationBadge status={program.verificationStatus} compact />
              </div>

              <div className="mt-3 text-xs text-slate-600">
                <strong className="text-slate-950">Eligible Levels:</strong> {program.eligibleLevels.join(' · ')}
              </div>
              <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">{program.fundingSummary}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-mono tabular-nums text-slate-500">Checked {program.lastCheckedDate}</span>
              <a
                href={program.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
              >
                <span>Official Program Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
