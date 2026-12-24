import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, HelpCircle } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { MostSearchedGrid } from '@/src/components/MostSearchedGrid';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { FaqSection } from '@/src/components/FaqSection';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import type { ScholarshipFundingType, ScholarshipRecord } from '@/src/types/education';

const HOST_CITIZEN_EXCLUSIONS: Record<string, string> = {
  'sch-us-fulbright': 'US',
  'sch-gb-chevening': 'GB',
  'sch-gb-commonwealth': 'GB',
  'sch-gb-gates-cambridge': 'GB',
  'sch-gb-great': 'GB',
  'sch-ca-pearson': 'CA',
  'sch-ca-ubc-imes': 'CA',
  'sch-au-awards': 'AU',
  'sch-fr-eiffel': 'FR',
  'sch-fr-boutmy': 'FR',
  'sch-ie-goi': 'IE',
  'sch-nz-manaaki': 'NZ',
  'sch-nl-scholarship': 'NL',
  'sch-nl-okp-msp': 'NL',
  'sch-sg-asean': 'SG',
  'sch-ch-eskas': 'CH',
  'sch-jp-mext': 'JP',
  'sch-jp-jasso': 'JP',
  'sch-kr-gks': 'KR',
  'sch-kr-snu-gsfs': 'KR',
  'sch-kr-kaist-intl': 'KR',
  'sch-se-sisgp': 'SE',
  'sch-de-daad-epos': 'DE',
  'sch-de-daad-stem': 'DE',
  'sch-it-maeci': 'IT',
  'sch-es-becas-aecid': 'ES',
  'sch-at-ernst-mach': 'AT',
  'sch-fi-edufi': 'FI',
  'sch-dk-gov': 'DK',
  'sch-no-norstIP': 'NO',
  'sch-pl-banach': 'PL',
  'sch-cz-gov': 'CZ',
  'sch-hu-stipendium': 'HU',
  'sch-gr-iky': 'GR',
  'sch-cn-csc': 'CN',
  'sch-ru-opendoors': 'RU',
  'sch-my-mis': 'MY',
  'sch-tw-moe': 'TW',
  'sch-tw-icdf': 'TW',
  'sch-tr-turkiye-burslari': 'TR',
  'sch-in-iccr': 'IN',
  'sch-id-knb': 'ID',
  'sch-ma-amci': 'MA',
  'sch-br-pec-pg': 'BR',
  'sch-mx-amexcid': 'MX',
};

const EEA_AND_SWISS_UK_CODES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS',
  'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI',
  'ES', 'SE', 'CH', 'GB',
]);

const ASEAN_CODES = new Set(['BN', 'KH', 'ID', 'LA', 'MY', 'MM', 'PH', 'SG', 'TH', 'VN']);

const COMMONWEALTH_CODES = new Set([
  'AU', 'BD', 'BB', 'BZ', 'BW', 'BN', 'CM', 'CA', 'CY', 'FJ', 'GM', 'GH', 'GD', 'GY',
  'IN', 'JM', 'KE', 'KI', 'LS', 'MW', 'MY', 'MV', 'MT', 'MU', 'MZ', 'NA', 'NR', 'NZ',
  'NG', 'PK', 'PG', 'RW', 'KN', 'LC', 'VC', 'WS', 'SC', 'SL', 'SG', 'SB', 'ZA', 'LK',
  'SZ', 'TZ', 'TO', 'TT', 'TV', 'UG', 'GB', 'VU', 'ZM',
]);

type AssessmentOutcome = 'Potentially Eligible' | 'More Information Required' | 'Not Eligible';

interface EvaluatedScholarship {
  scholarship: ScholarshipRecord;
  outcome: AssessmentOutcome;
  reasons: string[];
}

export function ScholarshipEligibilityPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [nationalityId, setNationalityId] = useState('IN');
  const [targetCountryId, setTargetCountryId] = useState('ALL');
  const [fundingFilter, setFundingFilter] = useState<'ALL' | ScholarshipFundingType>('ALL');
  const [studyLevel, setStudyLevel] = useState<'Bachelor' | 'Master' | 'Doctorate' | 'Research'>('Master');
  const [gpa4, setGpa4] = useState(3.4);
  const [englishStatus, setEnglishStatus] = useState<'MET' | 'PENDING' | 'MOI'>('MET');

  const evaluated: EvaluatedScholarship[] = useMemo(() => {
    return VERIFIED_SCHOLARSHIPS.filter(
      (s) =>
        (targetCountryId === 'ALL' || s.countryId === targetCountryId) &&
        (fundingFilter === 'ALL' || s.fundingType === fundingFilter)
    ).map((sch) => {
      const reasons: string[] = [];
      let hardFail = false;
      let needsInfo = false;

      // 1. Study level check
      if (!sch.studyLevels.includes(studyLevel)) {
        hardFail = true;
        reasons.push(`Only supports ${sch.studyLevels.join(', ')} (you selected ${studyLevel}).`);
      } else {
        reasons.push(`Supports ${studyLevel} level.`);
      }

      // 2. Host citizenship exclusion (foreign student scholarships exclude host citizens where specified)
      if (HOST_CITIZEN_EXCLUSIONS[sch.id] === nationalityId) {
        hardFail = true;
        reasons.push('Restricted to non-host-country citizens.');
      }

      // 3. Nationality group check
      if (!hardFail) {
        if (sch.eligibleNationalities === 'COMMONWEALTH' && !COMMONWEALTH_CODES.has(nationalityId)) {
          hardFail = true;
          reasons.push('Restricted to citizens/refugees of eligible Commonwealth countries.');
        } else if (sch.eligibleNationalities === 'ASEAN' && !ASEAN_CODES.has(nationalityId)) {
          hardFail = true;
          reasons.push('Restricted to ASEAN member-state citizens.');
        } else if (sch.eligibleNationalities === 'NON_EEA' && EEA_AND_SWISS_UK_CODES.has(nationalityId)) {
          hardFail = true;
          reasons.push('Restricted to non-EEA / non-EU applicants.');
        } else if (
          sch.eligibleNationalities === 'DEVELOPING_AND_PARTNER' ||
          sch.eligibleNationalities === 'DEVELOPING_COUNTRIES'
        ) {
          needsInfo = true;
          reasons.push('Check annual bilateral partner-country list on official portal for your exact passport.');
        } else {
          reasons.push('Nationality aligns with broad international eligibility criteria.');
        }
      }

      // 4. GPA threshold check
      if (sch.minGpa4Scale !== null) {
        if (gpa4 < sch.minGpa4Scale - 0.3) {
          hardFail = true;
          reasons.push(`Entered GPA (${gpa4.toFixed(2)}) is significantly below typical ~${sch.minGpa4Scale.toFixed(1)}/4.0 benchmark.`);
        } else if (gpa4 < sch.minGpa4Scale) {
          needsInfo = true;
          reasons.push(`Entered GPA (${gpa4.toFixed(2)}) is slightly below typical ~${sch.minGpa4Scale.toFixed(1)}/4.0 benchmark; holistic review may apply.`);
        } else {
          reasons.push(`GPA (${gpa4.toFixed(2)}) meets indicative academic benchmark (~${sch.minGpa4Scale.toFixed(1)}+).`);
        }
      }

      // 5. English test status
      if (englishStatus === 'PENDING') {
        needsInfo = true;
        reasons.push('English test is still pending; verify deadline to submit IELTS/TOEFL.');
      } else if (englishStatus === 'MOI') {
        needsInfo = true;
        reasons.push('Medium of Instruction (MOI) waivers vary strictly by host university and scholarship board.');
      } else {
        reasons.push('English proficiency requirement marked as met.');
      }

      const outcome: AssessmentOutcome = hardFail
        ? 'Not Eligible'
        : needsInfo
          ? 'More Information Required'
          : 'Potentially Eligible';

      return { scholarship: sch, outcome, reasons };
    });
  }, [nationalityId, targetCountryId, fundingFilter, studyLevel, gpa4, englishStatus]);

  const outcomeCounts = useMemo(() => {
    let potentiallyEligible = 0;
    let needsInfo = 0;
    let notEligible = 0;
    for (const item of evaluated) {
      if (item.outcome === 'Potentially Eligible') potentiallyEligible += 1;
      else if (item.outcome === 'More Information Required') needsInfo += 1;
      else notEligible += 1;
    }
    return { potentiallyEligible, needsInfo, notEligible };
  }, [evaluated]);

  const targetCountries = useMemo(() => {
    const ids = new Set(VERIFIED_SCHOLARSHIPS.map((s) => s.countryId));
    return ALL_COUNTRIES.filter((c) => ids.has(c.id));
  }, []);

  const degreeLevelBreakdown = useMemo(() => {
    const levels: Array<{
      level: 'Bachelor' | 'Master' | 'Doctorate' | 'Research';
      label: string;
      summary: string;
    }> = [
      {
        level: 'Bachelor',
        label: 'Undergraduate / Bachelor’s',
        summary: 'Merit & need-based awards for high-school graduates entering 3–4 yr degrees.',
      },
      {
        level: 'Master',
        label: 'Postgraduate / Master’s',
        summary: 'Chevening, Fulbright, DAAD, Erasmus Mundus & MEXT full tuition + stipend awards.',
      },
      {
        level: 'Doctorate',
        label: 'Doctoral / PhD',
        summary: 'Fully funded salaried fellowships, research stipends & national tuition waivers.',
      },
      {
        level: 'Research',
        label: 'Research Fellowships',
        summary: 'Postdoctoral, visiting & bilateral research mobility grants worldwide.',
      },
    ];
    return levels.map((item) => {
      const matching = VERIFIED_SCHOLARSHIPS.filter((s) => s.studyLevels.includes(item.level));
      const fullyFunded = matching.filter((s) => s.fundingType === 'FULLY_FUNDED').length;
      return {
        ...item,
        total: matching.length,
        fullyFunded,
      };
    });
  }, []);

  const hubMeta = getLocalizedHubMeta('scholarships-eligibility', locale, {
    title: 'Study Abroad Scholarships by Degree Level (2026): Undergraduate, Masters & PhD Eligibility Guide',
    description:
      'Compare 2026–2027 study abroad scholarships by degree level (Undergraduate, Masters, PhD & Research) and screen eligibility by nationality, GPA, and IELTS/MOI status.',
    h1: 'Study Abroad Scholarships by Degree Level (2026): Undergraduate, Masters & PhD Eligibility Guide',
    subtitle: `Compare verified awards across Bachelor, Master, PhD, and Research fellowships and screen all ${VERIFIED_SCHOLARSHIPS.length} scholarships against your nationality and GPA profile.`,
  });

  const gscOverride = getGscSeoOverride('/scholarships/eligibility');
  const effectiveTitle = gscOverride?.title ?? hubMeta.title;
  const effectiveDescription = gscOverride?.description ?? hubMeta.description;
  const effectiveH1 = gscOverride?.h1 ?? hubMeta.h1;
  const jsonLd: Array<Record<string, unknown>> = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
        { '@type': 'ListItem', position: 2, name: 'Scholarships', item: 'https://www.studyabroadfinder.com/scholarships' },
        { '@type': 'ListItem', position: 3, name: 'Eligibility Checker', item: 'https://www.studyabroadfinder.com/scholarships/eligibility' },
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
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={effectiveTitle}
        description={effectiveDescription}
        canonicalPath="/scholarships/eligibility"
        jsonLd={jsonLd}
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> /{' '}
          <Link to="/scholarships" className="hover:underline">{ui.scholarships}</Link>
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          {effectiveH1}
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

      {/* Above-the-Fold 2026 Scholarships by Degree Level Quick Summary */}
      <section aria-label="Scholarships by Degree Level 2026" className="mt-6">
        <h2 className="font-display font-semibold text-base text-slate-950">
          Scholarships by Degree Level (2026–2027) — Select Level to Filter
        </h2>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {degreeLevelBreakdown.map((item) => {
            const active = studyLevel === item.level;
            return (
              <button
                key={item.level}
                type="button"
                onClick={() => setStudyLevel(item.level)}
                className={`text-left border rounded-lg p-4 transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-50/70'
                    : 'border-slate-200 bg-white hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-sm text-slate-950">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs font-semibold text-blue-800 tabular-nums">
                    {item.total} awards
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.summary}</p>
                <p className="mt-2 text-[11px] font-mono text-emerald-800 font-semibold">
                  {item.fullyFunded} Fully Funded · Click to screen
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Inputs */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-50 border border-slate-200 rounded-lg p-5">
        <div>
          <label htmlFor="se-nat" className="block text-xs font-semibold text-slate-700 mb-1">
            Nationality (Passport)
          </label>
          <select
            id="se-nat"
            value={nationalityId}
            onChange={(e) => setNationalityId(e.target.value)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            {ALL_COUNTRIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="se-dest" className="block text-xs font-semibold text-slate-700 mb-1">
            Target Host Country
          </label>
          <select
            id="se-dest"
            value={targetCountryId}
            onChange={(e) => setTargetCountryId(e.target.value)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Host Countries ({targetCountries.length})</option>
            {targetCountries.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="se-fund" className="block text-xs font-semibold text-slate-700 mb-1">
            Funding Coverage
          </label>
          <select
            id="se-fund"
            value={fundingFilter}
            onChange={(e) => setFundingFilter(e.target.value as typeof fundingFilter)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Funding Tiers</option>
            <option value="FULLY_FUNDED">Fully Funded Only</option>
            <option value="PARTIALLY_FUNDED">Partially Funded</option>
            <option value="TUITION_DISCOUNT">Tuition Discount</option>
          </select>
        </div>

        <div>
          <label htmlFor="se-lvl" className="block text-xs font-semibold text-slate-700 mb-1">
            Target Study Level
          </label>
          <select
            id="se-lvl"
            value={studyLevel}
            onChange={(e) => setStudyLevel(e.target.value as typeof studyLevel)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="Bachelor">Bachelor</option>
            <option value="Master">Master</option>
            <option value="Doctorate">Doctorate (PhD)</option>
            <option value="Research">Research Fellowship</option>
          </select>
        </div>

        <div>
          <label htmlFor="se-gpa" className="block text-xs font-semibold text-slate-700 mb-1">
            Current GPA (4.0 Scale)
          </label>
          <input
            id="se-gpa"
            type="number"
            min={1.0}
            max={4.0}
            step="0.1"
            value={gpa4}
            onChange={(e) => setGpa4(Math.min(4.0, Math.max(1.0, Number(e.target.value) || 3.0)))}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm font-mono"
          />
        </div>

        <div>
          <label htmlFor="se-eng" className="block text-xs font-semibold text-slate-700 mb-1">
            English Test Status
          </label>
          <select
            id="se-eng"
            value={englishStatus}
            onChange={(e) => setEnglishStatus(e.target.value as typeof englishStatus)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="MET">Met (IELTS 6.5+ / TOEFL 90+)</option>
            <option value="PENDING">Pending / Not Yet Taken</option>
            <option value="MOI">Prior Degree in English (MOI)</option>
          </select>
        </div>
      </div>

      {/* Outcome Summary Bar */}
      <div className="mt-4 grid grid-cols-3 gap-3 text-xs font-mono">
        <div className="border border-emerald-200 bg-emerald-50 text-emerald-900 rounded-md px-3 py-2">
          Potentially Eligible: <strong className="tabular-nums">{outcomeCounts.potentiallyEligible}</strong>
        </div>
        <div className="border border-amber-200 bg-amber-50 text-amber-900 rounded-md px-3 py-2">
          More Info Needed: <strong className="tabular-nums">{outcomeCounts.needsInfo}</strong>
        </div>
        <div className="border border-rose-200 bg-rose-50 text-rose-900 rounded-md px-3 py-2">
          Not Eligible: <strong className="tabular-nums">{outcomeCounts.notEligible}</strong>
        </div>
      </div>

      {/* Results */}
      <div className="mt-6 space-y-4">
        {evaluated.map(({ scholarship, outcome, reasons }) => {
          const badgeStyle =
            outcome === 'Potentially Eligible'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : outcome === 'More Information Required'
                ? 'bg-amber-50 text-amber-900 border-amber-200'
                : 'bg-rose-50 text-rose-900 border-rose-200';

          const Icon =
            outcome === 'Potentially Eligible'
              ? CheckCircle2
              : outcome === 'More Information Required'
                ? HelpCircle
                : AlertCircle;

          const host = COUNTRIES_BY_ID[scholarship.countryId];

          return (
            <div key={scholarship.id} className="border border-slate-200 rounded-lg p-5 bg-white">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <Link to={`/scholarships/${scholarship.slug}`} className="font-display font-bold text-lg text-slate-950 hover:text-blue-700">
                    {scholarship.name}
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {host ? (
                      <Link to={`/countries/${host.slug}`} className="text-blue-700 hover:underline font-medium">
                        {scholarship.hostCountry}
                      </Link>
                    ) : (
                      scholarship.hostCountry
                    )}{' '}
                    · {scholarship.provider} · {scholarship.fundingType.replace('_', ' ')}
                  </p>
                </div>
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded border whitespace-nowrap shrink-0 ${badgeStyle}`}>
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{outcome}</span>
                </span>
              </div>

              <ul className="mt-3 space-y-1 text-xs text-slate-700 list-disc ps-5">
                {reasons.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>

              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <Link to={`/scholarships/${scholarship.slug}`} className="text-slate-700 hover:underline">
                  Full Scholarship Rules
                </Link>
                <a href={scholarship.officialApplicationUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline inline-flex items-center gap-1">
                  <span>Verify on Official Site</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {gscOverride && (
        <FaqSection
          title="Frequently Asked Questions — Scholarship Eligibility"
          faqs={gscOverride.faqs}
        />
      )}

      <MostSearchedGrid className="mt-10" />
    </div>
  );
}
