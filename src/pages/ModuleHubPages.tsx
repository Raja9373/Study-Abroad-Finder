import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID, REGIONS_LIST } from '@/src/data/countries/registry';
import { TIER_1_VISA_PROFILES } from '@/src/data/immigration/visaRules';
import { CORE_MODULES } from '@/src/data/modules';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta, type HubKey } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { SisterVisaNotice } from '@/src/components/SisterVisaNotice';
import type { WorldRegion } from '@/src/types/education';

const PATH_TO_HUB_KEY: Record<string, HubKey> = {
  '/finder': 'finder',
  '/visa': 'visa',
  '/exchange-research': 'exchange-research',
  '/knowledge-centre': 'knowledge-centre',
  '/visa/proof-of-funds': 'proof-of-funds',
  '/language-requirements': 'language-requirements',
  '/costs': 'costs',
  '/student-life': 'student-life',
  '/post-study-work': 'post-study-work',
  '/jobs-salaries': 'jobs-salaries',
  '/pr-pathways': 'pr-pathways',
  '/citizenship-family': 'citizenship-family',
  '/degree-recognition': 'degree-recognition',
};

function ModuleHeader({
  moduleId,
  title,
  description,
  canonicalPath,
}: {
  moduleId: number;
  title: string;
  description: string;
  canonicalPath: string;
}) {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const hubKey = PATH_TO_HUB_KEY[canonicalPath];
  const localized = hubKey
    ? getLocalizedHubMeta(hubKey, locale, {
        title: `${title} — StudyAbroadFinder.com`,
        description,
        h1: title,
        subtitle: description,
      })
    : {
        title: `${title} — StudyAbroadFinder.com`,
        description,
        h1: title,
        subtitle: description,
      };

  return (
    <div className="border-b border-slate-200 pb-6">
      <SeoHead
        title={localized.title}
        description={localized.description}
        canonicalPath={canonicalPath}
      />
      <p className="text-xs font-medium text-slate-500">
        <Link to="/" className="hover:underline">{ui.home}</Link> / Module {String(moduleId).padStart(2, '0')}
      </p>
      <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">{localized.h1}</h1>
      <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
        {localized.subtitle ?? description}
      </p>
    </div>
  );
}

/* 1. /finder */
export function FinderModulePage() {
  const { search } = useRouter();
  const initialQ = new URLSearchParams(search).get('q') ?? '';
  const [q, setQ] = useState(initialQ);
  const [region, setRegion] = useState<'ALL' | WorldRegion>('ALL');
  const [lang, setLang] = useState('ALL');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const verifiedCountryCount = useMemo(
    () => ALL_COUNTRIES.filter((c) => c.verificationStatus === 'OFFICIALLY_VERIFIED').length,
    []
  );

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    return ALL_COUNTRIES.filter((c) => {
      if (region !== 'ALL' && c.region !== region) return false;
      if (verifiedOnly && c.verificationStatus !== 'OFFICIALLY_VERIFIED') return false;
      if (lang !== 'ALL' && !c.officialLanguages.some((l) => l.toLowerCase().includes(lang.toLowerCase()))) {
        return false;
      }
      if (
        query &&
        !c.name.toLowerCase().includes(query) &&
        !c.educationRegulator.name.toLowerCase().includes(query) &&
        !c.subregion.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });
  }, [q, region, lang, verifiedOnly]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <ModuleHeader
        moduleId={1}
        title="Global Study Abroad Finder"
        description="Filter all 249 ISO-3166 countries and territories by region, language, and verification status."
        canonicalPath="/finder"
      />

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-3 pointer-events-none" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Keyword, country, regulator..."
            aria-label="Search destinations"
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>
        <select
          aria-label="Region"
          value={region}
          onChange={(e) => setRegion(e.target.value as 'ALL' | WorldRegion)}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">All Regions</option>
          {REGIONS_LIST.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <select
          aria-label="Official Language"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          <option value="ALL">Any Language</option>
          <option value="English">English</option>
          <option value="German">German</option>
          <option value="French">French</option>
          <option value="Spanish">Spanish</option>
          <option value="Arabic">Arabic</option>
        </select>
        <label className="flex items-center gap-2 px-3 h-10 bg-white border border-slate-300 rounded-md text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="rounded border-slate-300"
          />
          <span>Officially Verified Only ({verifiedCountryCount})</span>
        </label>
      </div>

      <p className="mt-4 text-xs font-mono tabular-nums text-slate-600">
        {results.length} matching jurisdictions
      </p>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.slice(0, 60).map((c) => (
          <div key={c.id} className="border border-slate-200 rounded-lg p-4 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Link to={`/countries/${c.slug}`} className="font-display font-semibold text-base text-slate-950 hover:text-blue-700">
                  {c.name}
                </Link>
                <span className="font-mono text-xs text-slate-500">{c.id} · Tier {c.tier}</span>
              </div>
              <div className="mt-2">
                <VerificationBadge status={c.verificationStatus} compact />
              </div>
              <p className="mt-2 text-xs text-slate-600 line-clamp-2">{c.educationSystem.summary}</p>
            </div>
            <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">{c.region}</span>
              <Link to={`/countries/${c.slug}`} className="font-semibold text-blue-700 hover:underline">
                View Guide →
              </Link>
            </div>
          </div>
        ))}
      </div>
      {results.length > 60 && (
        <p className="mt-4 text-xs text-slate-600">
          Showing first 60 matches. Refine your search or open the{' '}
          <Link to="/countries" className="text-blue-700 font-semibold hover:underline">
            full 249-country table
          </Link>
          .
        </p>
      )}
    </div>
  );
}

/* 9. /visa */
export function VisaModulePage() {
  const { navigate } = useRouter();
  const [origin, setOrigin] = useState('india');
  const [residence, setResidence] = useState('india');
  const [dest, setDest] = useState('germany');
  const [studyLevel, setStudyLevel] = useState<'Bachelor' | 'Master' | 'Doctorate' | 'Language / Foundation'>('Master');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <ModuleHeader
        moduleId={9}
        title="Global Student Visa Requirements, Bank Balance & Processing Guide"
        description="Three-dimension student visa lookup separating Nationality (Passport), Country of Current Residence, Study Destination, Proof of Funds, and Study Level across 61,752 routes."
        canonicalPath="/visa"
      />

      <div className="mt-6 border border-slate-200 rounded-lg bg-slate-50 p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="v-orig" className="block text-xs font-semibold text-slate-700 mb-1">
              1. Nationality (Citizenship)
            </label>
            <select id="v-orig" value={origin} onChange={(e) => setOrigin(e.target.value)} className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
              {ALL_COUNTRIES.map((c) => <option key={c.id} value={c.slug}>{c.name} ({c.id})</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="v-res" className="block text-xs font-semibold text-slate-700 mb-1">
              2. Country of Residence
            </label>
            <select id="v-res" value={residence} onChange={(e) => setResidence(e.target.value)} className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
              {ALL_COUNTRIES.map((c) => <option key={c.id} value={c.slug}>{c.name} ({c.id})</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="v-dest" className="block text-xs font-semibold text-slate-700 mb-1">
              3. Destination Country
            </label>
            <select id="v-dest" value={dest} onChange={(e) => setDest(e.target.value)} className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
              {ALL_COUNTRIES.filter((c) => c.slug !== origin).map((c) => <option key={c.id} value={c.slug}>{c.name} ({c.id})</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="v-lvl" className="block text-xs font-semibold text-slate-700 mb-1">
              4. Study Level
            </label>
            <select
              id="v-lvl"
              value={studyLevel}
              onChange={(e) => setStudyLevel(e.target.value as 'Bachelor' | 'Master' | 'Doctorate' | 'Language / Foundation')}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="Bachelor">Bachelor / Undergraduate</option>
              <option value="Master">Master / Postgraduate</option>
              <option value="Doctorate">Doctorate / PhD</option>
              <option value="Language / Foundation">Language / Foundation</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/routes/${origin}-to-${dest}`)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg"
        >
          <span>Inspect {studyLevel} Route Intelligence</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <h2 className="mt-8 font-display font-bold text-xl text-slate-950">
        All {TIER_1_VISA_PROFILES.length} Officially Verified Student Visa Routes
      </h2>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {TIER_1_VISA_PROFILES.map((profile) => {
          const c = COUNTRIES_BY_ID[profile.countryId] ?? ALL_COUNTRIES[0];
          return (
            <div key={profile.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Link to={`/routes/${origin}-to-${c.slug}`} className="font-display font-semibold text-base text-slate-950 hover:text-blue-700">
                    {c.name} — {profile.visaSubclassOrName}
                  </Link>
                  <VerificationBadge status={profile.verificationStatus} compact />
                </div>
                <p className="mt-2 text-xs font-mono text-blue-800">Fee: {profile.visaFeeLocal}</p>
                <p className="mt-2 text-xs text-slate-700 leading-relaxed">{profile.healthInsuranceRequirement}</p>
              </div>
              <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <Link to={`/routes/${origin}-to-${c.slug}`} className="font-semibold text-slate-700 hover:underline">
                  Full Route Checklist →
                </Link>
                <a href={profile.officialVisaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline">
                  <span>Official Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <SisterVisaNotice
        countryId={ALL_COUNTRIES.find((c) => c.slug === dest)?.id}
        countryName={ALL_COUNTRIES.find((c) => c.slug === dest)?.name}
        className="mt-6"
      />
    </div>
  );
}

/* Reusable Country Section Explorer for Modules 10-18 */
export function CountryDimensionModulePage({
  moduleId,
  title,
  description,
  canonicalPath,
  sectionKey,
}: {
  moduleId: number;
  title: string;
  description: string;
  canonicalPath: string;
  sectionKey:
    | 'tuitionOverview'
    | 'workRights'
    | 'postStudyWork'
    | 'prPathways'
    | 'visaSummary'
    | 'qualificationFramework'
    | 'educationSystem';
}) {
  const [q, setQ] = useState('');
  const [tierOnly, setTierOnly] = useState(false);

  const countries = useMemo(() => {
    const query = q.trim().toLowerCase();
    return ALL_COUNTRIES.filter((c) => {
      if (tierOnly && c.tier > 2) return false;
      if (query && !c.name.toLowerCase().includes(query) && !c.region.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });
  }, [q, tierOnly]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <ModuleHeader
        moduleId={moduleId}
        title={title}
        description={description}
        canonicalPath={canonicalPath}
      />

      <div className="mt-6 flex flex-col sm:flex-row gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter by country or region (all 249 verified jurisdictions)..."
          aria-label="Filter countries"
          className="flex-1 h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        />
        <label className="flex items-center gap-2 px-3 h-10 bg-white border border-slate-300 rounded-md text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={tierOnly}
            onChange={(e) => setTierOnly(e.target.checked)}
          />
          <span>Filter Tier 1 &amp; 2 only (130 major hubs; uncheck for all 249 verified)</span>
        </label>
      </div>

      <div className="mt-6">
        <AdSlot slotId={`mod-${moduleId}-inline`} format="inline" />
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {countries.map((c) => {
          const sec = c[sectionKey];
          return (
            <div key={c.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Link to={`/countries/${c.slug}`} className="font-display font-semibold text-base text-slate-950 hover:text-blue-700">
                    {c.name} ({c.currencyCode})
                  </Link>
                  <VerificationBadge status={sec.verificationStatus} compact />
                </div>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">{sec.summary}</p>
              </div>
              <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <Link to={`/countries/${c.slug}`} className="font-semibold text-slate-700 hover:underline">
                  Country Guide
                </Link>
                {sec.officialGuidanceUrl && (
                  <a href={sec.officialGuidanceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 hover:underline inline-flex items-center gap-1">
                    <span>Official Source</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 19. /exchange-research */
export function ExchangeResearchPage() {
  const programs = [
    {
      name: 'Erasmus+ & Erasmus Mundus (European Union)',
      desc: 'Short-term student exchange, traineeships, and fully funded joint master degrees across European partner universities.',
      url: 'https://erasmus-plus.ec.europa.eu/',
    },
    {
      name: 'Fulbright Visiting & Student Exchange (USA)',
      desc: 'Bilateral academic and research exchange administered by the U.S. Department of State and binational commissions.',
      url: 'https://foreign.fulbrightonline.org/',
    },
    {
      name: 'DAAD Research Grants & Short-Term Exchanges (Germany)',
      desc: 'Doctoral, postdoctoral, and summer exchange funding indexed in the official DAAD scholarship database.',
      url: 'https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/',
    },
    {
      name: 'Swiss Government Excellence Research Fellowships',
      desc: 'Research fellowships and doctoral tracks hosted by Swiss public universities, ETH Zurich, and EPFL.',
      url: 'https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <ModuleHeader
        moduleId={19}
        title="Exchange, Research & Alternative Education"
        description="Official academic mobility programs, bilateral research fellowships, and short-term university exchanges."
        canonicalPath="/exchange-research"
      />
      <div className="mt-6 space-y-4">
        {programs.map((p) => (
          <div key={p.name} className="border border-slate-200 rounded-lg p-5 bg-white">
            <h2 className="font-display font-semibold text-lg text-slate-950">{p.name}</h2>
            <p className="mt-2 text-sm text-slate-700">{p.desc}</p>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline">
              <span>Official Program Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 20. /knowledge-centre */
export function KnowledgeCentrePage() {
  const guides = [
    {
      title: '01. How to Verify a University Is Legally Accredited',
      body: 'Never rely solely on marketing brochures or third-party agent claims. Look up every university in its host country’s statutory register—such as DAPIP (USA), OfS (UK), CRICOS (Australia), IRCC DLI List (Canada), or Hochschulkompass (Germany).',
    },
    {
      title: '02. Understanding Nationality vs. Country of Residence for Visas',
      body: 'Your passport nationality determines visa eligibility and exemptions, while your current country of lawful residence determines which embassy or visa center processes your biometrics and local bank statements.',
    },
    {
      title: '03. Avoiding Scholarship & Visa Scams',
      body: 'Legitimate government scholarships (Fulbright, Chevening, DAAD, MEXT, Australia Awards) never charge processing fees through private agents or guarantee admission.',
    },
    {
      title: '04. Preparing Official Transcripts & Degree Recognition',
      body: 'Check early whether your target country requires ENIC-NARIC equivalency, German Anabin verification, or a NACES/WES credential evaluation.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <ModuleHeader
        moduleId={20}
        title="Student Knowledge & Application Centre"
        description="Plain-English guides to international admissions, accreditation checks, and safe application practices."
        canonicalPath="/knowledge-centre"
      />
      <div className="mt-6 space-y-4">
        {guides.map((g) => (
          <article key={g.title} className="border border-slate-200 rounded-lg p-5 bg-white">
            <h2 className="font-display font-semibold text-lg text-slate-950">{g.title}</h2>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">{g.body}</p>
          </article>
        ))}
      </div>

      <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-slate-50">
        <h2 className="font-display font-semibold text-base text-slate-950">All 20 Modules Quick Index</h2>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
          {CORE_MODULES.map((m) => (
            <Link key={m.id} to={m.path} className="text-blue-700 hover:underline">
              {String(m.id).padStart(2, '0')}. {m.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
