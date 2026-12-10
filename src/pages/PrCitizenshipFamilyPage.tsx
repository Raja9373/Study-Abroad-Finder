import { useMemo, useState } from 'react';
import { ExternalLink, Scale, Search, Users } from 'lucide-react';
import { ALL_COUNTRIES } from '@/src/data/countries/registry';
import {
  FAMILY_DEPENDANT_RULES,
  PR_CITIZENSHIP_PATHWAYS,
  PR_LEGAL_CAVEATS,
} from '@/src/data/postStudy/prCitizenshipAndFamily';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { SisterVisaNotice } from '@/src/components/SisterVisaNotice';

/* Module 16: /pr-pathways */
export function PrPathwaysPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [includeAwaiting, setIncludeAwaiting] = useState(false);

  const prByCountryId = useMemo(
    () => Object.fromEntries(PR_CITIZENSHIP_PATHWAYS.map((r) => [r.countryId, r])),
    []
  );

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_COUNTRIES.filter((c) => {
      const record = prByCountryId[c.id];
      if (!includeAwaiting && countryFilter === 'ALL' && !record) return false;
      if (countryFilter !== 'ALL' && c.id !== countryFilter) return false;
      if (q) {
        const hitC =
          c.name.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q);
        const hitPr =
          record &&
          (record.skilledWorkTransitionPathways.toLowerCase().includes(q) ||
            record.salaryOrPointsThresholdReference.toLowerCase().includes(q) ||
            record.studentResidenceCreditRule.toLowerCase().includes(q));
        if (!hitC && !hitPr) return false;
      }
      return true;
    });
  }, [query, countryFilter, includeAwaiting, prByCountryId]);

  const hubMeta = getLocalizedHubMeta('pr-pathways', locale, {
    title: 'Study-to-PR & Skilled Settlement Pathways (Module 16) — StudyAbroadFinder.com',
    description:
      'Official skilled work-to-permanent-residence rules, employer sponsorship requirements, qualifying years, and student residence credit rules across 20 Tier-1 destinations.',
    h1: 'Study-to-Permanent Residence (PR) Pathways',
    subtitle:
      'Official long-term immigration pathways from post-study work permits to skilled work sponsorship and permanent residency across 20 verified destinations.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/pr-pathways"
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

      {/* 3 Legal Caveats Box */}
      <section aria-label="Critical immigration caveats" className="mt-6 border border-amber-300 bg-amber-50 rounded-lg p-5">
        <div className="flex items-center gap-2 text-amber-950 font-display font-bold text-sm">
          <Scale className="w-4 h-4 text-amber-800 shrink-0" aria-hidden="true" />
          <h2>Essential Legal Caveats on PR &amp; Citizenship Calculations</h2>
        </div>
        <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-amber-950 list-disc ps-5">
          {PR_LEGAL_CAVEATS.map((caveat) => (
            <li key={caveat}>{caveat}</li>
          ))}
        </ul>
      </section>

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Country, Express Entry, Blue Card..."
            aria-label="Search PR pathways"
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>
        <select
          aria-label="Filter by country"
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">All Verified Tier-1 Destinations (20)</option>
          {ALL_COUNTRIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.id}){prByCountryId[c.id] ? ' — Verified' : ''}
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
        <p className="font-mono tabular-nums">{filteredCountries.length} destinations displayed</p>
        <Link to="/citizenship-family" className="font-semibold text-blue-700 hover:underline">
          View Citizenship Rules &amp; Family / Dependant Visas (Module 17) →
        </Link>
      </div>

      <div className="mt-6">
        <AdSlot slotId="mod-16-inline" format="inline" />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredCountries.slice(0, 60).map((country) => {
          const pr = prByCountryId[country.id];
          if (!pr) {
            return (
              <article key={country.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/countries/${country.slug}`} className="font-display font-bold text-lg text-slate-950 hover:text-blue-700">
                      {country.name} ({country.id})
                    </Link>
                    <VerificationBadge status={country.prPathways.verificationStatus} compact />
                  </div>
                  <p className="mt-2 text-xs text-slate-700 leading-relaxed">{country.prPathways.summary}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link to={`/countries/${country.slug}`} className="font-semibold text-slate-700 hover:underline">
                    Country Guide →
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
            <article key={pr.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link to={`/countries/${country.slug}`} className="font-display font-bold text-lg text-slate-950 hover:text-blue-700">
                      {country.name} ({country.id})
                    </Link>
                    <p className="mt-0.5 text-xs font-medium text-blue-800">{pr.skilledWorkTransitionPathways}</p>
                  </div>
                  <VerificationBadge status={pr.verificationStatus} compact />
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 border border-slate-200 rounded-md bg-slate-50 p-3 text-xs">
                  <div>
                    <p className="text-slate-500 font-medium">Qualifying PR Residence</p>
                    <p className="mt-0.5 font-semibold text-slate-950">{pr.qualifyingPrResidenceDuration}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 font-medium">Citizenship Qualifying Clock</p>
                    <p className="mt-0.5 font-semibold text-slate-950">{pr.citizenshipQualifyingDuration}</p>
                  </div>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs text-slate-700">
                  <div>
                    <dt className="font-semibold text-slate-950">Employer Sponsorship Rules</dt>
                    <dd className="mt-0.5 leading-relaxed">{pr.employerSponsorshipRules}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-950">Salary / Points Threshold Reference</dt>
                    <dd className="mt-0.5 leading-relaxed">{pr.salaryOrPointsThresholdReference}</dd>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded p-2.5 text-amber-950">
                    <dt className="font-semibold">Student Residence Credit Rule</dt>
                    <dd className="mt-0.5 leading-relaxed">{pr.studentResidenceCreditRule}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono tabular-nums text-slate-500">
                  Effective {pr.effectiveDate} · Checked {pr.lastCheckedDate}
                </span>
                <a
                  href={pr.officialImmigrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                >
                  <span>{pr.publisher}</span>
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

/* Module 17: /citizenship-family */
export function CitizenshipFamilyPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [spouseWorkFilter, setSpouseWorkFilter] = useState<'ALL' | 'WORK_ALLOWED' | 'PHD_OR_RESTRICTED'>('ALL');
  const [includeAwaiting, setIncludeAwaiting] = useState(false);

  const familyByCountryId = useMemo(
    () => Object.fromEntries(FAMILY_DEPENDANT_RULES.map((f) => [f.countryId, f])),
    []
  );
  const prByCountryId = useMemo(
    () => Object.fromEntries(PR_CITIZENSHIP_PATHWAYS.map((p) => [p.countryId, p])),
    []
  );

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_COUNTRIES.filter((c) => {
      const fam = familyByCountryId[c.id];
      const pr = prByCountryId[c.id];
      if (!includeAwaiting && countryFilter === 'ALL' && !fam) return false;
      if (countryFilter !== 'ALL' && c.id !== countryFilter) return false;
      if (spouseWorkFilter !== 'ALL') {
        if (!fam) return false;
        const lowerWork = fam.spouseWorkRights.toLowerCase();
        const restricted =
          lowerWork.includes('prohibited') ||
          lowerWork.includes('not permitted') ||
          lowerWork.includes('cannot work') ||
          lowerWork.includes('no student dependant');
        if (spouseWorkFilter === 'WORK_ALLOWED' && restricted) return false;
        if (spouseWorkFilter === 'PHD_OR_RESTRICTED' && !restricted && !fam.studyLevelCaveat.toLowerCase().includes('phd')) {
          return false;
        }
      }
      if (q) {
        const hitC = c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q);
        const hitFam =
          fam &&
          (fam.studyLevelCaveat.toLowerCase().includes(q) ||
            fam.spouseWorkRights.toLowerCase().includes(q) ||
            fam.spousePartnerEligibility.toLowerCase().includes(q));
        const hitCit = pr && pr.citizenshipQualifyingDuration.toLowerCase().includes(q);
        if (!hitC && !hitFam && !hitCit) return false;
      }
      return true;
    });
  }, [query, countryFilter, spouseWorkFilter, includeAwaiting, familyByCountryId, prByCountryId]);

  const hubMeta = getLocalizedHubMeta('citizenship-family', locale, {
    title: 'Citizenship Rules, Student Dependants & Family Rights (Module 17) — StudyAbroadFinder.com',
    description:
      'Official rules on bringing a spouse or children on a student visa, spouse work authorization, child public schooling access, and naturalization residence clocks across 20 Tier-1 destinations.',
    h1: 'Citizenship Continuity & Student Family / Dependant Rules',
    subtitle:
      'Verify before enrolling whether Bachelor’s, Taught Master’s, or PhD students may bring dependants, whether spouses may legally work, and how student years affect naturalization clocks.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/citizenship-family"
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

      {/* Caveat Banner */}
      <div className="mt-6 border border-sky-200 bg-sky-50 rounded-lg p-4 flex items-start gap-3">
        <Users className="w-5 h-5 text-sky-800 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm text-sky-950 leading-relaxed">
          <strong>Study-Level Dependant Restrictions:</strong> Several destinations (including the UK, Ireland, New Zealand, Malaysia, and Canada for short diplomas/undergraduates) sharply restrict dependent visas and spousal open work permits to PhD, Research Master’s, or long graduate programs.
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
            placeholder="Search country, F-2, SOWP, PhD..."
            aria-label="Search family and citizenship rules"
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>

        <select
          aria-label="Filter by country"
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">All Verified Tier-1 Destinations (20)</option>
          {ALL_COUNTRIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.id}){familyByCountryId[c.id] ? ' — Verified' : ''}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by spouse work rights"
          value={spouseWorkFilter}
          onChange={(e) => setSpouseWorkFilter(e.target.value as 'ALL' | 'WORK_ALLOWED' | 'PHD_OR_RESTRICTED')}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">All Dependant Policies</option>
          <option value="WORK_ALLOWED">Spouse Work Rights Possible</option>
          <option value="PHD_OR_RESTRICTED">Study-Level Restricted / No Work</option>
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

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredCountries.slice(0, 60).map((country) => {
          const fam = familyByCountryId[country.id];
          const pr = prByCountryId[country.id];

          if (!fam) {
            return (
              <article key={country.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/countries/${country.slug}`} className="font-display font-bold text-lg text-slate-950 hover:text-blue-700">
                      {country.name} ({country.id})
                    </Link>
                    <VerificationBadge status="AWAITING_VERIFICATION" compact />
                  </div>
                  <p className="mt-2 text-xs text-slate-700 leading-relaxed">
                    Detailed student dependant visa rules, spouse work permissions, and child schooling policies for {country.name} are awaiting official verification from the national immigration portal.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link to={`/countries/${country.slug}`} className="font-semibold text-slate-700 hover:underline">
                    Country Guide →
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
            <article key={fam.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link to={`/countries/${country.slug}`} className="font-display font-bold text-lg text-slate-950 hover:text-blue-700">
                      {country.name} ({country.id})
                    </Link>
                    {pr && (
                      <p className="mt-0.5 text-xs font-mono text-slate-600">
                        Citizenship Timeline: {pr.citizenshipQualifyingDuration}
                      </p>
                    )}
                  </div>
                  <VerificationBadge status={fam.verificationStatus} compact />
                </div>

                {/* Highlight Study-Level Caveat */}
                <div className="mt-3 border border-amber-200 bg-amber-50 rounded p-2.5 text-xs text-amber-950">
                  <strong>Study-Level Eligibility Caveat:</strong> {fam.studyLevelCaveat}
                </div>

                <dl className="mt-4 space-y-2.5 text-xs text-slate-700">
                  <div>
                    <dt className="font-semibold text-slate-950">Spouse / Partner Visa Eligibility</dt>
                    <dd className="mt-0.5 leading-relaxed">{fam.spousePartnerEligibility}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-950">Spouse Work Rights</dt>
                    <dd className="mt-0.5 leading-relaxed">{fam.spouseWorkRights}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-950">Dependant Children Eligibility &amp; Schooling</dt>
                    <dd className="mt-0.5 leading-relaxed">
                      {fam.childrenEligibility} — {fam.childrenPublicSchoolingRules}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-950">Additional Financial Proof (Proof of Funds)</dt>
                    <dd className="mt-0.5 leading-relaxed">{fam.additionalProofOfFundsRules}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono tabular-nums text-slate-500">
                  Effective {fam.effectiveDate} · Checked {fam.lastCheckedDate}
                </span>
                <a
                  href={fam.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                >
                  <span>Official Dependant Guidance</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <SisterVisaNotice className="mt-6" />
    </div>
  );
}
