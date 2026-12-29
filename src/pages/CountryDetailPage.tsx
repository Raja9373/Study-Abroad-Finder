import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ExternalLink, ShieldAlert } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID, getCountryBySlug } from '@/src/data/countries/registry';
import {
  getCountryDepthProfile,
  MAJOR_SENDING_CORRIDOR_ORIGINS,
} from '@/src/data/countries/top30CountryDepth';
import { VERIFIED_COURSES, VERIFIED_INSTITUTIONS } from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { OFFICIAL_SOURCES } from '@/src/data/sources';
import { CITY_LIVING_COSTS } from '@/src/data/visaRules';
import { Link, useRouter } from '@/src/lib/router';
import { buildLocalizedEntitySeo, getCountryDetailStrings } from '@/src/lib/i18n';
import { isFullDepthVerifiedCountry, usePageSeo } from '@/src/lib/seo';
import { buildCountryPaaFaqs } from '@/src/lib/seoContent';
import { getCountryRelevantGuides } from '@/src/lib/topicalCluster';
import { COUNTRY_SEO_OVERRIDES, COUNTRY_SNAPSHOTS } from '@/src/lib/gscStrikingDistance';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { CiteDataBox } from '@/src/components/CiteDataBox';
import { SisterVisaNotice } from '@/src/components/SisterVisaNotice';
import { SnapshotCard } from '@/src/components/SnapshotCard';
import { QuickFactsCard } from '@/src/components/QuickFactsCard';
import { FaqSection } from '@/src/components/FaqSection';
import { buildCountryQuickFacts, buildCountrySeoSnippetFacts } from '@/src/lib/quickFactsBuilder';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import { buildCountryProgrammaticSeo } from '@/src/utils/programmaticSeo';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { GpaEligibilityWidget } from '@/src/components/GpaEligibilityWidget';
import type { CountrySectionSummary } from '@/src/types/education';

export function CountryDetailPage({ slug }: { slug: string }) {
  const { navigate, locale } = useRouter();
  const cStrings = useMemo(() => getCountryDetailStrings(locale), [locale]);
  const country = getCountryBySlug(slug);
  const [originSlug, setOriginSlug] = useState('india');
  const isVerifiedCountry = country?.verificationStatus === 'OFFICIALLY_VERIFIED';
  const isFullDepthCountry = country ? isFullDepthVerifiedCountry(country) : false;

  const institutions = useMemo(
    () => (country ? VERIFIED_INSTITUTIONS.filter((i) => i.countryId === country.id) : []),
    [country]
  );

  const courses = useMemo(
    () => (country ? VERIFIED_COURSES.filter((c) => c.countryId === country.id) : []),
    [country]
  );

  const scholarships = useMemo(
    () => (country ? VERIFIED_SCHOLARSHIPS.filter((s) => s.countryId === country.id) : []),
    [country]
  );

  const sources = useMemo(
    () => (country ? OFFICIAL_SOURCES.filter((s) => s.countryId === country.id) : []),
    [country]
  );

  const countryCities = useMemo(
    () => (country ? CITY_LIVING_COSTS.filter((c) => c.countryId === country.id) : []),
    [country]
  );

  const relevantGuides = useMemo(
    () =>
      country
        ? getCountryRelevantGuides(country, {
            hasScholarships: scholarships.length > 0,
          })
        : [],
    [country, scholarships.length]
  );

  const gscOverride = useMemo(
    () => (country ? getGscSeoOverride(`/countries/${country.slug}`) : undefined),
    [country]
  );

  const effectiveSeo = useMemo(() => {
    if (!country || !isFullDepthCountry) return gscOverride ?? null;
    return gscOverride ?? buildCountryProgrammaticSeo(country);
  }, [country, isFullDepthCountry, gscOverride]);

  const paaFaqs = useMemo(
    () =>
      !isFullDepthCountry
        ? []
        : effectiveSeo
          ? effectiveSeo.faqs
          : country
            ? buildCountryPaaFaqs(country).slice(0, 3)
            : [],
    [country, effectiveSeo, isFullDepthCountry]
  );

  const depthProfile = useMemo(
    () => (country ? getCountryDepthProfile(country) : null),
    [country]
  );

  const peerProfiles = useMemo(() => {
    if (!depthProfile) return [];
    return depthProfile.peerComparisonIds
      .map((pid) => {
        const peerCountry = COUNTRIES_BY_ID[pid];
        if (!peerCountry) return null;
        return {
          country: peerCountry,
          profile: getCountryDepthProfile(peerCountry),
        };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [depthProfile]);

  const seoOverride = country ? COUNTRY_SEO_OVERRIDES[country.slug] : undefined;
  const snapshot = country ? COUNTRY_SNAPSHOTS[country.slug] : undefined;
  const quickFacts = useMemo(
    () => (country ? buildCountryQuickFacts(country) : []),
    [country]
  );
  const seoFactSnippets = useMemo(
    () => (country ? buildCountrySeoSnippetFacts(country) : null),
    [country]
  );

  const localizedSeo = useMemo(() => {
    if (!country) {
      return {
        title: 'Country Not Found — StudyAbroadFinder.com',
        description: 'Requested country record was not found in the ISO-3166 registry.',
      };
    }
    return buildLocalizedEntitySeo({
      kind: 'country',
      name: country.name,
      locale,
      englishTitle:
        effectiveSeo?.title ??
        seoOverride?.title ??
        `Study in ${country.name} (2026): Tuition Fees, Student Visa Cost, Work Rights & Scholarships`,
      englishDescription:
        effectiveSeo?.description ??
        seoOverride?.description ??
        (isFullDepthCountry && seoFactSnippets
          ? `Study in ${country.name} (2026): ${seoFactSnippets.tuitionShort}. Proof of funds: ${seoFactSnippets.pofShort}; Visa fee: ${seoFactSnippets.visaShort}; Work: ${seoFactSnippets.workShort}; PSW: ${seoFactSnippets.pswShort}.`
          : `Study in ${country.name} (${country.id}) for 2026: verified national education regulator, student visa portal, and official study resources.`),
    });
  }, [country, locale, effectiveSeo, seoOverride, seoFactSnippets, isFullDepthCountry]);

  usePageSeo({
    title: localizedSeo.title,
    description: localizedSeo.description,
    canonicalPath: country ? `/countries/${country.slug}` : '/countries',
    noindex: !country || !isFullDepthCountry,
    robots: !country ? 'noindex, nofollow' : isFullDepthCountry ? 'index, follow' : 'noindex, follow',
    jsonLd: country
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: `Study in ${country.name} for International Students (2026–2027)`,
            url: `https://www.studyabroadfinder.com/countries/${country.slug}`,
            description: `Verified higher education regulator, international tuition benchmarks, student visa pathway, work rights, and cost of living guide for ${country.name} (${country.id}).`,
            dateModified: country.lastVerifiedDate ?? '2026-12-09',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
              { '@type': 'ListItem', position: 2, name: 'Countries', item: 'https://www.studyabroadfinder.com/countries' },
              { '@type': 'ListItem', position: 3, name: country.name, item: `https://www.studyabroadfinder.com/countries/${country.slug}` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'EducationalOrganization',
            name: country.educationRegulator.name,
            url: country.educationRegulator.url || `https://www.studyabroadfinder.com/countries/${country.slug}`,
            description: `Official higher education quality assurance and regulatory authority for international study in ${country.name}.`,
            address: {
              '@type': 'PostalAddress',
              addressCountry: country.id,
            },
          },
          ...(paaFaqs.length > 0
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  mainEntity: paaFaqs.map((f) => ({
                    '@type': 'Question',
                    name: f.question,
                    acceptedAnswer: { '@type': 'Answer', text: f.answer },
                  })),
                },
              ]
            : []),
        ]
      : undefined,
  });

  if (!country) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display font-bold text-2xl text-slate-950">Country record not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested jurisdiction slug (&ldquo;{slug}&rdquo;) does not match our 249-country ISO-3166 directory.
        </p>
        <Link
          to="/countries"
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-semibold"
        >
          Browse All 249 Countries
        </Link>
      </div>
    );
  }

  const sections: Array<{ title: string; data: CountrySectionSummary }> = [
    { title: cStrings.sectionTitles[0], data: country.educationSystem },
    { title: cStrings.sectionTitles[1], data: country.qualificationFramework },
    { title: cStrings.sectionTitles[2], data: country.tuitionOverview },
    { title: cStrings.sectionTitles[3], data: country.visaSummary },
    { title: cStrings.sectionTitles[4], data: country.workRights },
    { title: cStrings.sectionTitles[5], data: country.postStudyWork },
    { title: cStrings.sectionTitles[6], data: country.prPathways },
  ];

  const availableOrigins = ALL_COUNTRIES.filter((c) => c.slug !== country.slug);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
        <Link to="/" className="hover:underline">{cStrings.home}</Link>
        <span className="mx-1.5">/</span>
        <Link to="/countries" className="hover:underline">{cStrings.countries}</Link>
        <span className="mx-1.5">/</span>
        <span className="text-slate-900">{country.name}</span>
      </nav>

      {/* Country Header */}
      <div className="mt-4 border-b border-slate-200 pb-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-slate-950">
              {locale === 'en'
                ? (effectiveSeo?.h1 ??
                  seoOverride?.h1 ??
                  `Study in ${country.name} (2026): Tuition Fees, Student Visa Cost, Work Rights & Scholarships`)
                : cStrings.h1(country.name)}
            </h1>
            <VerificationBadge status={country.verificationStatus} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 font-mono tabular-nums">
            <span>ISO: {country.id} / {country.alpha3}</span>
            <span>·</span>
            <span className="font-sans">{country.region} ({country.subregion})</span>
            <span>·</span>
            <span>Currency: {country.currencyCode} ({country.currencySymbol})</span>
            <span>·</span>
            <span className="font-sans">Languages: {country.officialLanguages.join(', ')}</span>
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 min-w-[240px]">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>{cStrings.dataCoverage}</span>
            <span className="font-mono tabular-nums font-semibold text-slate-950">
              {country.dataCoveragePercent}%
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-700"
              style={{ width: `${country.dataCoveragePercent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-500 font-mono tabular-nums">
            {cStrings.lastVerified}: {country.lastVerifiedDate ?? cStrings.pendingInitialAudit}
          </p>
        </div>
      </div>

      {effectiveSeo && isFullDepthCountry && (
        <QuickAnswerBox
          label={effectiveSeo.quickAnswerLabel}
          answer={effectiveSeo.quickAnswer}
        />
      )}

      {quickFacts.length > 0 && (
        <QuickFactsCard
          title={`${country.name} — 2026 Cost & Visa Snapshot`}
          facts={quickFacts}
          showCalculatorLinks
        />
      )}

      {country.verificationStatus === 'AWAITING_VERIFICATION' && (
        <div className="mt-6 border border-amber-200 bg-amber-50 rounded-lg p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-amber-950">
            <p className="font-semibold">{cStrings.awaitingVerificationTitle}</p>
            <p className="mt-1 text-amber-900">
              {cStrings.awaitingVerificationBody}
            </p>
          </div>
        </div>
      )}

      {snapshot && <SnapshotCard snapshot={snapshot} />}

      {/* Official Authorities Box */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border border-slate-200 rounded-lg p-4 bg-white">
          <p className="text-xs font-semibold text-slate-500">{cStrings.officialRegulator}</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">{country.educationRegulator.name}</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <VerificationBadge status={country.educationRegulator.verificationStatus} compact />
            {country.educationRegulator.url && (
              <a
                href={country.educationRegulator.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>{cStrings.officialSite}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg p-4 bg-white">
          <p className="text-xs font-semibold text-slate-500">{cStrings.officialImmigration}</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">{country.immigrationAuthority.name}</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <VerificationBadge status={country.immigrationAuthority.verificationStatus} compact />
            {country.immigrationAuthority.url && (
              <a
                href={country.immigrationAuthority.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>{cStrings.visaPortal}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg p-4 bg-white">
          <p className="text-xs font-semibold text-slate-500">{cStrings.nationalStudyPortal}</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">
            {country.officialStudyPortal?.name ?? cStrings.awaitingVerificationTitle}
          </p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <VerificationBadge
              status={country.officialStudyPortal?.verificationStatus ?? 'AWAITING_VERIFICATION'}
              compact
            />
            {country.officialStudyPortal?.url && (
              <a
                href={country.officialStudyPortal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>{cStrings.openPortal}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Route Quick Launcher */}
      <section className="mt-6 border border-slate-200 rounded-lg p-5 bg-slate-50">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex-1">
            <h2 className="font-display font-semibold text-base text-slate-950">
              {cStrings.checkRouteTitle(country.name)}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Select your citizenship country to open the dedicated nationality-to-destination route intelligence page.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <select
              aria-label="Your Nationality"
              value={originSlug}
              onChange={(e) => setOriginSlug(e.target.value)}
              className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              {availableOrigins.map((o) => (
                <option key={o.id} value={o.slug}>
                  From: {o.name} ({o.id})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => navigate(`/routes/${originSlug}-to-${country.slug}`)}
              className="h-10 px-4 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-md inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <span>Open Route</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 2026–2027 Intake Timelines, Proof of Funds, Work Rights & Post-Study Work Benchmarks */}
      {depthProfile && (
        <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-mono font-semibold text-blue-800 uppercase">
                {depthProfile.isTop30Flagship
                  ? 'Top-30 Flagship Destination Benchmark · 2026–2027'
                  : 'Verified Statutory Academic & Visa Benchmark · 2026–2027'}
              </p>
              <h2 className="mt-1 font-display font-bold text-xl text-slate-950">
                {country.name} 2026–2027 Academic Intakes, Proof of Funds &amp; Post-Study Work Summary
              </h2>
            </div>
            <Link
              to="/compare"
              className="text-xs font-semibold text-blue-700 hover:underline shrink-0"
            >
              Compare Side-by-Side →
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/70">
              <p className="text-xs font-mono font-semibold text-slate-500 uppercase">
                Primary &amp; Secondary Intakes
              </p>
              <p className="mt-1.5 text-xs font-semibold text-slate-950 leading-relaxed">
                Primary: {depthProfile.primaryIntake2026}
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Secondary: {depthProfile.secondaryIntake2027}
              </p>
              <p className="mt-1.5 text-[11px] font-mono text-blue-800">
                Deadlines: {depthProfile.applicationWindow2026}
              </p>
            </div>

            <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/70">
              <p className="text-xs font-mono font-semibold text-slate-500 uppercase">
                Proof of Funds Threshold
              </p>
              <p className="mt-1.5 text-xs font-semibold text-slate-950 leading-relaxed">
                {depthProfile.proofOfFundsThreshold}
              </p>
              <p className="mt-1.5 text-[11px] text-slate-600">
                Visa Lead Time: {depthProfile.visaFilingLeadTime}
              </p>
            </div>

            <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/70">
              <p className="text-xs font-mono font-semibold text-slate-500 uppercase">
                International Tuition Band
              </p>
              <p className="mt-1.5 text-xs font-semibold text-slate-950 leading-relaxed">
                {depthProfile.tuitionBandBenchmark}
              </p>
              <p className="mt-1.5 text-[11px] text-slate-600">
                Part-Time Work: {depthProfile.partTimeWorkBenchmark}
              </p>
            </div>

            <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/70">
              <p className="text-xs font-mono font-semibold text-slate-500 uppercase">
                Post-Study Work Duration
              </p>
              <p className="mt-1.5 text-xs font-semibold text-slate-950 leading-relaxed">
                {depthProfile.postStudyWorkBenchmark}
              </p>
              <Link
                to="/post-study-work"
                className="mt-2 inline-block text-[11px] font-semibold text-blue-700 hover:underline"
              >
                Full Post-Study Work Directory →
              </Link>
            </div>
          </div>

          {/* Direct Comparison Matrix Against Peer Destinations */}
          {peerProfiles.length > 0 && (
            <div className="mt-6 pt-5 border-t border-slate-200">
              <h3 className="font-display font-semibold text-base text-slate-950">
                Direct Comparison Matrix: {country.name} vs. Peer Study Destinations (2026–2027)
              </h3>
              <p className="mt-0.5 text-xs text-slate-600">
                Side-by-side benchmark of international tuition bands, statutory proof-of-funds thresholds, student work hours, and post-study work duration against peer study hubs.
              </p>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-mono">
                      <th className="py-2.5 pe-3">Benchmark Metric</th>
                      <th className="py-2.5 pe-3 bg-blue-50/70 text-blue-950 font-semibold px-2">
                        {country.name} ({country.id})
                      </th>
                      {peerProfiles.map((p) => (
                        <th key={p.country.id} className="py-2.5 pe-3 font-semibold text-slate-900">
                          <Link
                            to={`/countries/${p.country.slug}`}
                            className="text-blue-700 hover:underline"
                          >
                            {p.country.name} ({p.country.id})
                          </Link>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-2.5 pe-3 font-semibold text-slate-800">Primary 2026 Intake</td>
                      <td className="py-2.5 pe-3 bg-blue-50/40 px-2 font-medium text-slate-950">
                        {depthProfile.primaryIntake2026}
                      </td>
                      {peerProfiles.map((p) => (
                        <td key={p.country.id} className="py-2.5 pe-3 text-slate-700">
                          {p.profile.primaryIntake2026}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 pe-3 font-semibold text-slate-800">Annual Tuition Band</td>
                      <td className="py-2.5 pe-3 bg-blue-50/40 px-2 font-medium text-slate-950">
                        {depthProfile.tuitionBandBenchmark}
                      </td>
                      {peerProfiles.map((p) => (
                        <td key={p.country.id} className="py-2.5 pe-3 text-slate-700">
                          {p.profile.tuitionBandBenchmark}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 pe-3 font-semibold text-slate-800">Proof of Funds (2026–2027)</td>
                      <td className="py-2.5 pe-3 bg-blue-50/40 px-2 font-medium text-slate-950">
                        {depthProfile.proofOfFundsThreshold}
                      </td>
                      {peerProfiles.map((p) => (
                        <td key={p.country.id} className="py-2.5 pe-3 text-slate-700">
                          {p.profile.proofOfFundsThreshold}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 pe-3 font-semibold text-slate-800">Part-Time Work Rights</td>
                      <td className="py-2.5 pe-3 bg-blue-50/40 px-2 font-medium text-slate-950">
                        {depthProfile.partTimeWorkBenchmark}
                      </td>
                      {peerProfiles.map((p) => (
                        <td key={p.country.id} className="py-2.5 pe-3 text-slate-700">
                          {p.profile.partTimeWorkBenchmark}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-2.5 pe-3 font-semibold text-slate-800">Post-Study Work Permit</td>
                      <td className="py-2.5 pe-3 bg-blue-50/40 px-2 font-medium text-slate-950">
                        {depthProfile.postStudyWorkBenchmark}
                      </td>
                      {peerProfiles.map((p) => (
                        <td key={p.country.id} className="py-2.5 pe-3 text-slate-700">
                          {p.profile.postStudyWorkBenchmark}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Structured 7 Sections */}
      <section className="mt-8 space-y-4">
        <h2 className="font-display font-bold text-xl text-slate-950">
          {cStrings.structuredIntelligenceTitle}
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {sections.map((sec) => (
            <details
              key={sec.title}
              open
              className="border border-slate-200 rounded-lg bg-white p-5"
            >
              <summary className="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2 font-display font-semibold text-base text-slate-950">
                <span>{sec.title}</span>
                <VerificationBadge status={sec.data.verificationStatus} compact />
              </summary>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">{sec.data.summary}</p>
              {sec.data.officialGuidanceUrl && (
                <a
                  href={sec.data.officialGuidanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <span>Verify on official authority portal</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </details>
          ))}
        </div>
      </section>

      <GpaEligibilityWidget
        countryIdOrSlug={country.slug}
        contextLabel={country.name}
        className="mt-8"
      />

      {isFullDepthCountry && sources.length > 0 && (
        <AdSlot slotId={`country-${country.id}-inline`} format="inline" />
      )}

      {/* Verified Universities & Scholarships in this country */}
      {(institutions.length > 0 || scholarships.length > 0) && (
        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {institutions.length > 0 && (
            <div className="border border-slate-200 rounded-lg p-5 bg-white">
              <h2 className="font-display font-semibold text-lg text-slate-950">
                {cStrings.verifiedInstitutionsTitle}
              </h2>
              <ul className="mt-3 divide-y divide-slate-100">
                {institutions.map((inst) => (
                  <li key={inst.id} className="py-3">
                    <Link
                      to={`/universities/${inst.slug}`}
                      className="font-semibold text-sm text-slate-950 hover:text-blue-700"
                    >
                      {inst.name}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {inst.city} · {inst.publicOrPrivate}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold">
                      <Link to={`/universities/${inst.slug}`} className="text-blue-700 hover:underline">
                        Profile & Courses →
                      </Link>
                      <a
                        href={inst.officialWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-700 hover:underline inline-flex items-center gap-1"
                      >
                        <span>Official Site</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      {inst.tuitionScheduleUrl && (
                        <a
                          href={inst.tuitionScheduleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-700 hover:underline inline-flex items-center gap-1"
                        >
                          <span>Tuition Schedule</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {scholarships.length > 0 && (
            <div className="border border-slate-200 rounded-lg p-5 bg-white">
              <h2 className="font-display font-semibold text-lg text-slate-950">
                {cStrings.officialScholarshipsTitle}
              </h2>
              <ul className="mt-3 divide-y divide-slate-100">
                {scholarships.map((sch) => (
                  <li key={sch.id} className="py-3">
                    <Link
                      to={`/scholarships/${sch.slug}`}
                      className="font-semibold text-sm text-slate-950 hover:text-blue-700"
                    >
                      {sch.name}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {sch.provider} · {sch.fundingType.replace('_', ' ')}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">{sch.tuitionCoverage}</p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold">
                      <Link to={`/scholarships/${sch.slug}`} className="text-blue-700 hover:underline">
                        Rules & Eligibility →
                      </Link>
                      <a
                        href={sch.officialApplicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-700 hover:underline"
                      >
                        <span>Official Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Official Sources Table */}
      <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-white">
        <h2 className="font-display font-semibold text-lg text-slate-950">
          {cStrings.officialCitationsTitle}
        </h2>
        {sources.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">
            Awaiting Official Verification — external primary source URLs will be added once verified by editorial audit.
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2 pe-4">Authority / Publisher</th>
                  <th className="py-2 pe-4">Scope</th>
                  <th className="py-2 pe-4">Status</th>
                  <th className="py-2">Verified Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sources.map((src) => (
                  <tr key={src.id}>
                    <td className="py-2.5 pe-4 font-medium text-slate-900">{src.publisherName}</td>
                    <td className="py-2.5 pe-4 text-slate-600">{src.scope}</td>
                    <td className="py-2.5 pe-4">
                      <VerificationBadge status={src.verificationStatus} compact />
                    </td>
                    <td className="py-2.5">
                      <a
                        href={src.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                      >
                        <span>Visit</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {isVerifiedCountry && (
        <SisterVisaNotice
          countryId={country.id}
          countryName={country.name}
          className="mt-6"
        />
      )}

      {/* Topical Cluster: Essential Study-Abroad Planning Guides (/guides/:slug) */}
      {relevantGuides.length > 0 && (
        <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-display font-semibold text-lg text-slate-950">
                Essential Study-Abroad Planning Guides for {country.name}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Curated official-source guides covering tuition policies, language waivers, credential verification, and student work rights relevant to {country.name}.
              </p>
            </div>
            <Link
              to="/guides"
              className="text-xs font-semibold text-blue-700 hover:underline shrink-0"
            >
              All 16 Official-Source Guides →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {relevantGuides.map((g) => (
              <Link
                key={g.id}
                to={`/guides/${g.slug}`}
                className="group border border-slate-200 rounded-lg p-4 bg-slate-50/70 hover:bg-blue-50/50 hover:border-blue-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                    <span className="inline-flex items-center gap-1 text-blue-800 font-semibold">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Guide #{g.number} · {g.category}
                    </span>
                    <span>{g.readingTimeMinutes} min read</span>
                  </div>
                  <h3 className="mt-1.5 font-display font-semibold text-sm text-slate-950 group-hover:text-blue-700 leading-snug">
                    {g.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                    {g.summary}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                  <span>Read Official-Source Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Internal Linking Graph: Modules, City Cost Profiles, Courses & Top Origin Student Visa Routes */}
      <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-white space-y-5">
        <div>
          <h2 className="font-display font-semibold text-lg text-slate-950">
            {country.name} Cost of Living, Work Rights &amp; Visa Calculators
          </h2>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs font-semibold">
            <Link to="/visa/proof-of-funds" className="px-3 py-2.5 border border-slate-200 rounded-md bg-slate-50 text-blue-700 hover:bg-blue-50">
              {country.name} Proof of Funds &amp; Bank Balance →
            </Link>
            <Link to="/language-requirements" className="px-3 py-2.5 border border-slate-200 rounded-md bg-slate-50 text-blue-700 hover:bg-blue-50">
              Study in {country.name} Without IELTS / MOI →
            </Link>
            <Link to="/costs" className="px-3 py-2.5 border border-slate-200 rounded-md bg-slate-50 text-blue-700 hover:bg-blue-50">
              Cost of Studying &amp; Living in {country.name} →
            </Link>
            <Link to="/student-life" className="px-3 py-2.5 border border-slate-200 rounded-md bg-slate-50 text-blue-700 hover:bg-blue-50">
              {country.name} Student Work Rights &amp; Hours →
            </Link>
            <Link to="/post-study-work" className="px-3 py-2.5 border border-slate-200 rounded-md bg-slate-50 text-blue-700 hover:bg-blue-50">
              Post-Study Work Visa in {country.name} →
            </Link>
            <Link to="/pr-pathways" className="px-3 py-2.5 border border-slate-200 rounded-md bg-slate-50 text-blue-700 hover:bg-blue-50">
              Permanent Residency &amp; Citizenship Pathways →
            </Link>
            <Link to="/#cost-pof-calculator" className="px-3 py-2.5 border border-blue-200 rounded-md bg-blue-50/60 text-blue-800 hover:bg-blue-100/70">
              2026 Cost &amp; Proof-of-Funds Calculator →
            </Link>
            <Link to="/#gpa-converter" className="px-3 py-2.5 border border-blue-200 rounded-md bg-blue-50/60 text-blue-800 hover:bg-blue-100/70">
              International Grade / GPA Converter →
            </Link>
          </div>
        </div>

        {countryCities.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <h3 className="font-display font-semibold text-sm text-slate-950">
              Student City Cost-of-Living Profiles in {country.name} ({countryCities.length})
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
              {countryCities.map((city) => (
                <Link
                  key={city.id}
                  to={`/costs/${city.id}`}
                  className="px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 text-slate-800 hover:text-blue-700 hover:border-blue-300 font-medium"
                >
                  {city.city} Monthly Budget ({city.monthlyTotalRange}) →
                </Link>
              ))}
            </div>
          </div>
        )}

        {courses.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <h3 className="font-display font-semibold text-sm text-slate-950">
              Verified Degree Programmes in {country.name} ({courses.length})
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
              {courses.slice(0, 8).map((crs) => (
                <Link
                  key={crs.id}
                  to={`/courses/${crs.slug}`}
                  className="px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 text-slate-800 hover:text-blue-700 hover:border-blue-300 font-medium"
                >
                  {crs.title} ({crs.degreeLevel})
                </Link>
              ))}
              {courses.length > 8 && (
                <Link to="/courses" className="px-2.5 py-1.5 text-blue-700 font-semibold hover:underline">
                  View all {courses.length} courses →
                </Link>
              )}
            </div>
          </div>
        )}

        {isFullDepthCountry ? (
          <div className="pt-4 border-t border-slate-100">
            <h3 className="font-display font-semibold text-sm text-slate-950">
              Bilateral Student Visa Pathways from Major Sending Countries to {country.name}
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              Country-specific credential attestation, APS/Apostille, proof-of-funds, and embassy student visa filing pathways paired with VisaApply.org immigration corridors.
            </p>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {MAJOR_SENDING_CORRIDOR_ORIGINS.filter((o) => o.id !== country.id).map((orig) => (
                <div
                  key={orig.id}
                  className="border border-slate-200 rounded-md p-3 bg-slate-50/70 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-950">
                        {orig.name} ({orig.id}) → {country.name} ({country.id})
                      </span>
                      <span className="font-mono text-[11px] text-blue-800">2026–2027 Corridor</span>
                    </div>
                    <p className="mt-1 text-slate-600 leading-relaxed">
                      {orig.complianceHighlight(country.id, country.name)}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 font-semibold">
                    <Link
                      to={`/routes/${orig.slug}-to-${country.slug}`}
                      className="text-blue-700 hover:underline"
                    >
                      {orig.name} to {country.name} Route Guide →
                    </Link>
                    <a
                      href={`https://www.visaapply.org/immigration/${country.id.toLowerCase()}/student`}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-700 hover:underline"
                    >
                      <span>VisaApply.org ({orig.id}→{country.id})</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <p className="text-slate-600">
              Explore full-depth student visa corridors and statutory proof-of-funds rules across our 50 verified core study destinations.
            </p>
            <div className="flex flex-wrap gap-3 font-semibold">
              <Link to="/visa" className="text-blue-700 hover:underline">
                Verified Visa &amp; Route Finder →
              </Link>
              <Link to="/countries" className="text-slate-700 hover:underline">
                All Verified Destinations →
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* People Also Ask (PAA) Accordion + FAQPage Schema */}
      <FaqSection
        title={`Frequently Asked Questions (People Also Ask) — Study in ${country.name}`}
        subtitle={`Verified answers on ${country.name} tuition costs, student visa proof of funds, English waivers, part-time work, and post-study permits.`}
        faqs={paaFaqs}
      />

      <CiteDataBox
        pageTitle={`Study in ${country.name} for International Students (2026–2027)`}
        canonicalPath={`/countries/${country.slug}`}
        verifiedDate={country.lastVerifiedDate}
      />
    </div>
  );
}
