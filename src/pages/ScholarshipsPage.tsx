import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, RotateCcw, Search } from 'lucide-react';
import { COUNTRIES_BY_ID, REGIONS_LIST } from '@/src/data/countries/registry';
import { INSTITUTIONS_BY_ID } from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { MostSearchedGrid } from '@/src/components/MostSearchedGrid';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { FaqSection } from '@/src/components/FaqSection';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import type {
  ScholarshipEligibilityGroup,
  ScholarshipFundingType,
  WorldRegion,
} from '@/src/types/education';

type IntakeQuarter = 'ALL' | 'Q1' | 'Q2' | 'Q3' | 'Q4';

const QUARTER_MONTHS: Record<Exclude<IntakeQuarter, 'ALL'>, number[]> = {
  Q1: [1, 2, 3],
  Q2: [4, 5, 6],
  Q3: [7, 8, 9],
  Q4: [10, 11, 12],
};

export function ScholarshipsPage({ fullyFundedOnly = false }: { fullyFundedOnly?: boolean }) {
  const { search, locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const initialQ = new URLSearchParams(search).get('q') ?? '';
  const [q, setQ] = useState(initialQ);
  const [region, setRegion] = useState<'ALL' | WorldRegion>('ALL');
  const [hostCountry, setHostCountry] = useState('ALL');
  const [fundingType, setFundingType] = useState<'ALL' | ScholarshipFundingType>(
    fullyFundedOnly ? 'FULLY_FUNDED' : 'ALL'
  );
  const [studyLevel, setStudyLevel] = useState<'ALL' | 'Bachelor' | 'Master' | 'Doctorate' | 'Research'>('ALL');
  const [nationalityGroup, setNationalityGroup] = useState<'ALL' | ScholarshipEligibilityGroup>('ALL');
  const [intakeQuarter, setIntakeQuarter] = useState<IntakeQuarter>('ALL');

  const activeRegions = useMemo(
    () => REGIONS_LIST.filter((r) => r !== 'Antarctica'),
    []
  );

  const hostCountries = useMemo(() => {
    const relevant = VERIFIED_SCHOLARSHIPS.filter((s) => {
      if (region === 'ALL') return true;
      return COUNTRIES_BY_ID[s.countryId]?.region === region;
    });
    return Array.from(new Set(relevant.map((s) => s.hostCountry))).sort();
  }, [region]);

  const effectiveFunding = fullyFundedOnly ? 'FULLY_FUNDED' : fundingType;

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return VERIFIED_SCHOLARSHIPS.filter((s) => {
      const cRegion = COUNTRIES_BY_ID[s.countryId]?.region;
      if (region !== 'ALL' && cRegion !== region) return false;
      if (hostCountry !== 'ALL' && s.hostCountry !== hostCountry) return false;
      if (effectiveFunding !== 'ALL' && s.fundingType !== effectiveFunding) return false;
      if (studyLevel !== 'ALL' && !s.studyLevels.includes(studyLevel)) return false;
      if (nationalityGroup !== 'ALL' && s.eligibleNationalities !== nationalityGroup) return false;
      if (
        intakeQuarter !== 'ALL' &&
        !s.deadlineMonths.some((m) => QUARTER_MONTHS[intakeQuarter].includes(m))
      ) {
        return false;
      }
      if (query) {
        const instNames = (s.eligibleInstitutionIds ?? [])
          .map((id) => INSTITUTIONS_BY_ID[id]?.name ?? '')
          .join(' ')
          .toLowerCase();
        const hit =
          s.name.toLowerCase().includes(query) ||
          s.provider.toLowerCase().includes(query) ||
          s.hostCountry.toLowerCase().includes(query) ||
          (s.eligibleInstitutionsSummary?.toLowerCase().includes(query) ?? false) ||
          instNames.includes(query);
        if (!hit) return false;
      }
      return true;
    });
  }, [q, region, hostCountry, effectiveFunding, studyLevel, nationalityGroup, intakeQuarter]);

  const resetFilters = () => {
    setQ('');
    setRegion('ALL');
    setHostCountry('ALL');
    if (!fullyFundedOnly) setFundingType('ALL');
    setStudyLevel('ALL');
    setNationalityGroup('ALL');
    setIntakeQuarter('ALL');
  };

  const hasActiveFilter =
    q !== '' ||
    region !== 'ALL' ||
    hostCountry !== 'ALL' ||
    (!fullyFundedOnly && fundingType !== 'ALL') ||
    studyLevel !== 'ALL' ||
    nationalityGroup !== 'ALL' ||
    intakeQuarter !== 'ALL';

  const fullyFundedCount = VERIFIED_SCHOLARSHIPS.filter((s) => s.fundingType === 'FULLY_FUNDED').length;
  const gscOverride = fullyFundedOnly ? undefined : getGscSeoOverride('/scholarships');
  const hubMeta = getLocalizedHubMeta(
    fullyFundedOnly ? 'scholarships-fully-funded' : 'scholarships',
    locale,
    {
      title: fullyFundedOnly
        ? `Fully Funded Scholarships for International Students 2026–2027 (${fullyFundedCount} Awards) | StudyAbroadFinder.com`
        : (gscOverride?.title ?? `Fully Funded & Government Scholarships 2026–2027 (${VERIFIED_SCHOLARSHIPS.length} Programs) | StudyAbroadFinder.com`),
      description:
        gscOverride?.description ??
        `Explore ${VERIFIED_SCHOLARSHIPS.length} fully funded scholarships for international students 2026–2027, government scholarships without IELTS options, stipends, and official portals.`,
      h1: fullyFundedOnly
        ? `Fully Funded Scholarships for International Students 2026–2027 (${fullyFundedCount} Awards)`
        : (gscOverride?.h1 ?? `Global Scholarships & Government Fellowships 2026–2027 (${VERIFIED_SCHOLARSHIPS.length} Verified Awards)`),
      subtitle:
        'Verified government, bilateral, and university scholarships—including programmes without separate IELTS where university MOI rules apply. Fully funded scholarships (tuition + living stipend) are explicitly separated from partial stipends and tuition discounts.',
    }
  );

  const jsonLd: Array<Record<string, unknown>> = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
        { '@type': 'ListItem', position: 2, name: 'Scholarships', item: `https://www.studyabroadfinder.com${fullyFundedOnly ? '/scholarships/fully-funded' : '/scholarships'}` },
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath={fullyFundedOnly ? '/scholarships/fully-funded' : '/scholarships'}
        jsonLd={jsonLd}
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> / {ui.scholarships}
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

        <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
          <Link
            to="/scholarships"
            className={!fullyFundedOnly ? 'text-blue-700 underline' : 'text-slate-600 hover:text-slate-950'}
          >
            All Scholarships ({VERIFIED_SCHOLARSHIPS.length})
          </Link>
          <span aria-hidden="true">·</span>
          <Link
            to="/scholarships/fully-funded"
            className={fullyFundedOnly ? 'text-blue-700 underline' : 'text-slate-600 hover:text-slate-950'}
          >
            Fully Funded Only ({VERIFIED_SCHOLARSHIPS.filter((s) => s.fundingType === 'FULLY_FUNDED').length})
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/scholarships/eligibility" className="text-slate-700 hover:text-blue-700">
            Scholarships by Degree Level (UG / Masters / PhD) &amp; Eligibility →
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/deadlines" className="text-slate-700 hover:text-blue-700">
            Deadline Calendar →
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative sm:col-span-2">
            <label htmlFor="sch-q" className="block text-xs font-semibold text-slate-700 mb-1">
              Keyword, Provider, or University
            </label>
            <Search className="w-4 h-4 text-slate-400 absolute start-3 bottom-3 pointer-events-none" />
            <input
              id="sch-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. Chevening, Stipendium Hungaricum, ETH Zurich, HKPFS..."
              className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
            />
          </div>

          <div>
            <label htmlFor="sch-region" className="block text-xs font-semibold text-slate-700 mb-1">
              Host Region
            </label>
            <select
              id="sch-region"
              value={region}
              onChange={(e) => {
                setRegion(e.target.value as 'ALL' | WorldRegion);
                setHostCountry('ALL');
              }}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="ALL">All Regions</option>
              {activeRegions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sch-host" className="block text-xs font-semibold text-slate-700 mb-1">
              Host Country
            </label>
            <select
              id="sch-host"
              value={hostCountry}
              onChange={(e) => setHostCountry(e.target.value)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="ALL">All Host Countries ({hostCountries.length})</option>
              {hostCountries.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label htmlFor="sch-fund" className="block text-xs font-semibold text-slate-700 mb-1">
              Funding Type
            </label>
            <select
              id="sch-fund"
              disabled={fullyFundedOnly}
              value={effectiveFunding}
              onChange={(e) => setFundingType(e.target.value as typeof fundingType)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm disabled:opacity-60"
            >
              <option value="ALL">All Funding Types</option>
              <option value="FULLY_FUNDED">Fully Funded</option>
              <option value="PARTIALLY_FUNDED">Partially Funded</option>
              <option value="TUITION_DISCOUNT">Tuition Discount</option>
            </select>
          </div>

          <div>
            <label htmlFor="sch-lvl" className="block text-xs font-semibold text-slate-700 mb-1">
              Study Level
            </label>
            <select
              id="sch-lvl"
              value={studyLevel}
              onChange={(e) => setStudyLevel(e.target.value as typeof studyLevel)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="ALL">All Study Levels</option>
              <option value="Bachelor">Bachelor</option>
              <option value="Master">Master</option>
              <option value="Doctorate">Doctorate</option>
              <option value="Research">Research</option>
            </select>
          </div>

          <div>
            <label htmlFor="sch-nat" className="block text-xs font-semibold text-slate-700 mb-1">
              Nationality Group
            </label>
            <select
              id="sch-nat"
              value={nationalityGroup}
              onChange={(e) => setNationalityGroup(e.target.value as typeof nationalityGroup)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="ALL">All Eligibility Groups</option>
              <option value="ALL_INTERNATIONAL">All International</option>
              <option value="DEVELOPING_AND_PARTNER">Partner / Developing Countries</option>
              <option value="DEVELOPING_COUNTRIES">Developing Countries Only</option>
              <option value="COMMONWEALTH">Commonwealth Citizens</option>
              <option value="NON_EEA">Non-EEA Nationals</option>
              <option value="ASEAN">ASEAN Nationals</option>
            </select>
          </div>

          <div>
            <label htmlFor="sch-win" className="block text-xs font-semibold text-slate-700 mb-1">
              Application Window
            </label>
            <select
              id="sch-win"
              value={intakeQuarter}
              onChange={(e) => setIntakeQuarter(e.target.value as IntakeQuarter)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="ALL">All Application Windows</option>
              <option value="Q1">Jan – Mar (Q1 Deadlines)</option>
              <option value="Q2">Apr – Jun (Q2 Deadlines)</option>
              <option value="Q3">Jul – Sep (Q3 Deadlines)</option>
              <option value="Q4">Oct – Dec (Q4 Deadlines)</option>
            </select>
          </div>
        </div>

        {hasActiveFilter && (
          <div className="pt-1 flex justify-end">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset Scholarship Filters</span>
            </button>
          </div>
        )}
      </div>

      <p className="mt-4 text-xs font-mono tabular-nums text-slate-600">
        Showing {filtered.length} of {VERIFIED_SCHOLARSHIPS.length} verified scholarships
      </p>

      <AdSlot slotId="scholarships-top-inline" format="inline" />

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((sch) => {
          const country = COUNTRIES_BY_ID[sch.countryId];
          const linkedInstitutions = (sch.eligibleInstitutionIds ?? [])
            .map((id) => INSTITUTIONS_BY_ID[id])
            .filter((inst): inst is NonNullable<typeof inst> => Boolean(inst));

          return (
            <article key={sch.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-mono text-slate-600">
                    {country ? (
                      <Link to={`/countries/${country.slug}`} className="text-blue-700 hover:underline font-semibold">
                        {sch.hostCountry}
                      </Link>
                    ) : (
                      sch.hostCountry
                    )}{' '}
                    · {sch.fundingType.replace('_', ' ')}
                  </span>
                  <VerificationBadge status={sch.verificationStatus} compact />
                </div>
                <h2 className="mt-2 font-display font-bold text-lg text-slate-950">
                  <Link to={`/scholarships/${sch.slug}`} className="hover:text-blue-700">
                    {sch.name}
                  </Link>
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-600">Provider: {sch.provider}</p>
                <dl className="mt-3 space-y-1 text-xs text-slate-700">
                  <div>
                    <dt className="inline font-semibold">Tuition: </dt>
                    <dd className="inline">{sch.tuitionCoverage}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Stipend: </dt>
                    <dd className="inline">{sch.livingStipend}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Typical Window: </dt>
                    <dd className="inline">{sch.typicalDeadlineWindow}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Levels: </dt>
                    <dd className="inline">{sch.studyLevels.join(', ')}</dd>
                  </div>
                  {linkedInstitutions.length > 0 && (
                    <div>
                      <dt className="inline font-semibold">Eligible Universities: </dt>
                      <dd className="inline">
                        {linkedInstitutions.slice(0, 3).map((inst, idx) => (
                          <span key={inst.id}>
                            {idx > 0 && ', '}
                            <Link to={`/universities/${inst.slug}`} className="text-blue-700 hover:underline">
                              {inst.name}
                            </Link>
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <Link to={`/scholarships/${sch.slug}`} className="inline-flex items-center gap-1 text-blue-700 hover:underline">
                  <span>Full Rules &amp; Breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={sch.officialApplicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-950"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {gscOverride && (
        <FaqSection
          title="Frequently Asked Questions — Global Scholarships 2026–2027"
          faqs={gscOverride.faqs}
        />
      )}

      <MostSearchedGrid className="mt-10" />
    </div>
  );
}
