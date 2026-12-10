import { useMemo, useState } from 'react';
import { AlertTriangle, ExternalLink } from 'lucide-react';
import { COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { LANGUAGE_RULES } from '@/src/data/immigration/languageRules';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';

type TestFilter = 'ALL' | 'IELTS' | 'TOEFL' | 'PTE' | 'DUOLINGO' | 'CAMBRIDGE';
type MoiFilter = 'ALL' | 'CASE_BY_CASE' | 'LIMITED' | 'NOT_ACCEPTED_FOR_VISA';

export function LanguageRequirementsPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [countryId, setCountryId] = useState('ALL');
  const [moiFilter, setMoiFilter] = useState<MoiFilter>('ALL');
  const [testFocus, setTestFocus] = useState<TestFilter>('ALL');

  const filtered = useMemo(() => {
    return LANGUAGE_RULES.filter((rule) => {
      if (countryId !== 'ALL' && rule.countryId !== countryId) return false;
      if (moiFilter !== 'ALL' && rule.moiWaiverAccepted !== moiFilter) return false;
      return true;
    });
  }, [countryId, moiFilter]);

  const hubMeta = getLocalizedHubMeta('language-requirements', locale, {
    title: 'Language & IELTS Alternatives Finder (Module 11) — StudyAbroadFinder.com',
    description:
      'Compare IELTS Academic, TOEFL iBT, PTE Academic, Duolingo DET, Cambridge C1/C2, and Medium of Instruction (MOI) waiver policies across 20 Tier-1 destinations.',
    h1: 'Language & IELTS Alternatives Finder',
    subtitle:
      'Compare IELTS Academic, TOEFL iBT, PTE Academic, Duolingo English Test (DET), Cambridge C1/C2, and Medium of Instruction (MOI) acceptance across admissions and immigration authorities.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/language-requirements"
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

      {/* Explicit MOI Warning Banner */}
      <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
          <p className="font-semibold">Important Warning on Medium of Instruction (MOI) Waivers</p>
          <p className="mt-1">
            A university-wide MOI waiver policy NEVER guarantees acceptance across all degree programmes or student visa routes. Even when an admissions office accepts an English-taught bachelor&rsquo;s certificate, individual departments or immigration bodies (such as Australian Subclass 500 or UKVI below-degree SELT) may strictly require a standardized test.
          </p>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div>
          <label htmlFor="lang-country" className="block text-xs font-semibold text-slate-700 mb-1">
            Destination Country
          </label>
          <select
            id="lang-country"
            value={countryId}
            onChange={(e) => setCountryId(e.target.value)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All 20 Tier-1 Countries</option>
            {LANGUAGE_RULES.map((l) => {
              const c = COUNTRIES_BY_ID[l.countryId];
              return (
                <option key={l.id} value={l.countryId}>
                  {c?.name ?? l.countryId}
                </option>
              );
            })}
          </select>
        </div>

        <div>
          <label htmlFor="lang-test" className="block text-xs font-semibold text-slate-700 mb-1">
            Highlight Test Column
          </label>
          <select
            id="lang-test"
            value={testFocus}
            onChange={(e) => setTestFocus(e.target.value as TestFilter)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Standardized Tests</option>
            <option value="IELTS">IELTS Academic</option>
            <option value="TOEFL">TOEFL iBT</option>
            <option value="PTE">PTE Academic</option>
            <option value="DUOLINGO">Duolingo DET</option>
            <option value="CAMBRIDGE">Cambridge C1 / C2</option>
          </select>
        </div>

        <div>
          <label htmlFor="lang-moi" className="block text-xs font-semibold text-slate-700 mb-1">
            MOI Waiver Policy
          </label>
          <select
            id="lang-moi"
            value={moiFilter}
            onChange={(e) => setMoiFilter(e.target.value as MoiFilter)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Policies</option>
            <option value="CASE_BY_CASE">Case-by-Case Faculty Review</option>
            <option value="LIMITED">Limited / Native-System Exempt Only</option>
            <option value="NOT_ACCEPTED_FOR_VISA">Not Accepted for Visa</option>
          </select>
        </div>
      </div>

      {/* Cards */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((rule) => {
          const country = COUNTRIES_BY_ID[rule.countryId];
          return (
            <article key={rule.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to={`/countries/${country?.slug ?? ''}`}
                      className="font-display font-bold text-lg text-slate-950 hover:text-blue-700"
                    >
                      {country?.name ?? rule.countryId}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">{rule.scopeLabel}</p>
                  </div>
                  <VerificationBadge status={rule.verificationStatus} compact />
                </div>

                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {(testFocus === 'ALL' || testFocus === 'IELTS') && (
                    <div className="border border-slate-100 rounded p-2.5 bg-slate-50/70">
                      <dt className="font-semibold text-slate-900">IELTS Academic</dt>
                      <dd className="mt-1 text-slate-700">{rule.ieltsAcademic}</dd>
                    </div>
                  )}
                  {(testFocus === 'ALL' || testFocus === 'TOEFL') && (
                    <div className="border border-slate-100 rounded p-2.5 bg-slate-50/70">
                      <dt className="font-semibold text-slate-900">TOEFL iBT</dt>
                      <dd className="mt-1 text-slate-700">{rule.toeflIbt}</dd>
                    </div>
                  )}
                  {(testFocus === 'ALL' || testFocus === 'PTE') && (
                    <div className="border border-slate-100 rounded p-2.5 bg-slate-50/70">
                      <dt className="font-semibold text-slate-900">PTE Academic</dt>
                      <dd className="mt-1 text-slate-700">{rule.pteAcademic}</dd>
                    </div>
                  )}
                  {(testFocus === 'ALL' || testFocus === 'DUOLINGO') && (
                    <div className="border border-slate-100 rounded p-2.5 bg-slate-50/70">
                      <dt className="font-semibold text-slate-900">Duolingo DET</dt>
                      <dd className="mt-1 text-slate-700">{rule.duolingoDet}</dd>
                    </div>
                  )}
                  {(testFocus === 'ALL' || testFocus === 'CAMBRIDGE') && (
                    <div className="border border-slate-100 rounded p-2.5 bg-slate-50/70 sm:col-span-2">
                      <dt className="font-semibold text-slate-900">Cambridge English</dt>
                      <dd className="mt-1 text-slate-700">{rule.cambridgeEnglish}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-4 text-xs space-y-1.5 text-slate-700">
                  <p>
                    <span className="font-semibold text-slate-950">MOI Waiver ({rule.moiWaiverAccepted.replace(/_/g, ' ')}): </span>
                    {rule.moiWaiverPolicy}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-950">Visa Language Rule: </span>
                    {rule.visaLanguageNote}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-mono text-slate-500">Checked: {rule.lastCheckedDate}</span>
                <a
                  href={rule.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>Official Guidelines</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
