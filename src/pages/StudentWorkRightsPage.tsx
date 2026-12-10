import { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { TIER_1_VISA_BY_COUNTRY_ID } from '@/src/data/immigration/visaRules';
import { STUDENT_WORK_RIGHTS } from '@/src/data/studentLife/livingCostsAndWork';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';

export function StudentWorkRightsPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [query, setQuery] = useState('');
  const [showTier1Only, setShowTier1Only] = useState(true);

  const workByCountryId = useMemo(
    () => Object.fromEntries(STUDENT_WORK_RIGHTS.map((w) => [w.countryId, w])),
    []
  );

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_COUNTRIES.filter((c) => {
      if (showTier1Only && !workByCountryId[c.id]) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.region.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [query, showTier1Only, workByCountryId]);

  const hubMeta = getLocalizedHubMeta('student-life', locale, {
    title: 'Student Work Rights, Internships & Healthcare (Module 13) — StudyAbroadFinder.com',
    description: `Statutory term-time weekly hour limits, vacation work rules, mandatory internship rules, minimum wages, and student health insurance requirements across ${STUDENT_WORK_RIGHTS.length} officially verified destinations.`,
    h1: 'Student Work Rights, Internships & Healthcare',
    subtitle:
      'Statutory part-time work caps during academic terms and scheduled breaks, curriculum internship exemptions, minimum wage baselines, and mandatory health insurance rules.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/student-life"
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
      <div className="mt-6 flex flex-col sm:flex-row gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by country or region..."
          aria-label="Filter countries"
          className="flex-1 h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        />
        <label className="flex items-center gap-2 px-3 h-10 bg-white border border-slate-300 rounded-md text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={showTier1Only}
            onChange={(e) => setShowTier1Only(e.target.checked)}
          />
          <span>Show Verified Detailed Rules Only ({STUDENT_WORK_RIGHTS.length})</span>
        </label>
      </div>

      <p className="mt-4 text-xs font-mono tabular-nums text-slate-600">
        {filteredCountries.length} destinations displayed
      </p>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCountries.slice(0, 60).map((country) => {
          const work = workByCountryId[country.id];
          const visa = TIER_1_VISA_BY_COUNTRY_ID[country.id];
          return (
            <article key={country.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to={`/countries/${country.slug}`}
                      className="font-display font-bold text-lg text-slate-950 hover:text-blue-700"
                    >
                      {country.name}
                    </Link>
                    {work && (
                      <p className="text-xs font-mono text-slate-500 mt-0.5">{work.visaCategory}</p>
                    )}
                  </div>
                  <VerificationBadge
                    status={work ? work.verificationStatus : country.workRights.verificationStatus}
                    compact
                  />
                </div>

                {work ? (
                  <dl className="mt-4 space-y-2 text-xs text-slate-700">
                    <div>
                      <dt className="font-semibold text-slate-950">Term-Time Hours Limit</dt>
                      <dd className="mt-0.5 leading-relaxed">{work.termTimeHoursLimit}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-950">Vacation / Break Work Rules</dt>
                      <dd className="mt-0.5 leading-relaxed">{work.vacationWorkRules}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-950">Internships &amp; Co-ops</dt>
                      <dd className="mt-0.5 leading-relaxed">{work.internshipRules}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-950">Minimum Wage Reference</dt>
                      <dd className="mt-0.5 leading-relaxed">{work.minimumWageReference}</dd>
                    </div>
                    {visa && (
                      <div>
                        <dt className="font-semibold text-slate-950">Mandatory Health Insurance</dt>
                        <dd className="mt-0.5 leading-relaxed">{visa.healthInsuranceRequirement}</dd>
                      </div>
                    )}
                  </dl>
                ) : (
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {country.workRights.summary}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-mono text-slate-500">
                  {work ? `Effective: ${work.effectiveDate}` : `Tier ${country.tier}`}
                </span>
                <div className="flex items-center gap-3">
                  <Link to={`/countries/${country.slug}`} className="font-semibold text-slate-700 hover:underline">
                    Guide
                  </Link>
                  {(work?.officialSourceUrl ?? country.workRights.officialGuidanceUrl) && (
                    <a
                      href={work?.officialSourceUrl ?? country.workRights.officialGuidanceUrl ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Official Rule</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
