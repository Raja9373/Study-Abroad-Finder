import { useMemo, useState } from 'react';
import { CheckSquare, ExternalLink, Info } from 'lucide-react';
import { ALL_COUNTRIES } from '@/src/data/countries/registry';
import { resolveRouteIntelligence } from '@/src/data/visaRules';
import { Link, useRouter } from '@/src/lib/router';
import { buildLocalizedRouteSeo, getEntityUiStrings } from '@/src/lib/i18n';
import { isFullDepthVerifiedCountry, usePageSeo } from '@/src/lib/seo';
import { buildRoutePaaFaqs } from '@/src/lib/seoContent';
import { COUNTRY_SNAPSHOTS, ROUTE_SEO_OVERRIDES } from '@/src/lib/gscStrikingDistance';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { CiteDataBox } from '@/src/components/CiteDataBox';
import { SisterVisaNotice } from '@/src/components/SisterVisaNotice';
import { SnapshotCard } from '@/src/components/SnapshotCard';
import { QuickFactsCard } from '@/src/components/QuickFactsCard';
import { FaqSection } from '@/src/components/FaqSection';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import { buildRouteProgrammaticSeo } from '@/src/utils/programmaticSeo';
import { buildCountrySeoSnippetFacts, buildRouteQuickFacts } from '@/src/lib/quickFactsBuilder';

type StudyLevelOption = 'Bachelor' | 'Master' | 'Doctorate' | 'Language / Foundation';

export function RoutePage({ routeSlug }: { routeSlug: string }) {
  const { navigate, locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const parts = routeSlug.split('-to-');
  const originSlug = parts[0] || '';
  const destinationSlug = parts.slice(1).join('-to-') || '';

  const [residenceSlug, setResidenceSlug] = useState(originSlug);
  const [studyLevel, setStudyLevel] = useState<StudyLevelOption>('Master');

  const resolved = useMemo(
    () => resolveRouteIntelligence(originSlug, destinationSlug, residenceSlug),
    [originSlug, destinationSlug, residenceSlug]
  );

  const isFullDepthDest = resolved ? isFullDepthVerifiedCountry(resolved.destination) : false;
  const gscOverride = getGscSeoOverride(`/routes/${routeSlug.toLowerCase()}`);
  const effectiveSeo = useMemo(() => {
    if (!resolved || !isFullDepthDest) return null;
    return gscOverride ?? buildRouteProgrammaticSeo(resolved);
  }, [resolved, isFullDepthDest, gscOverride]);

  const routeFaqs = useMemo(
    () =>
      !isFullDepthDest
        ? []
        : effectiveSeo
          ? effectiveSeo.faqs
          : resolved
            ? buildRoutePaaFaqs(resolved).slice(0, 3)
            : [],
    [resolved, isFullDepthDest, effectiveSeo]
  );

  const routeOverride = ROUTE_SEO_OVERRIDES[routeSlug.toLowerCase()];
  const destFacts = resolved ? buildCountrySeoSnippetFacts(resolved.destination) : null;

  const localizedRouteSeo = resolved
    ? buildLocalizedRouteSeo({
        originName: resolved.origin.name,
        destinationName: resolved.destination.name,
        locale,
        englishTitle:
          effectiveSeo?.title ??
          routeOverride?.title ??
          `Study in ${resolved.destination.name} from ${resolved.origin.name} (2026): Total Cost, Visa Checklist & Post-Study Work Visa`,
        englishDescription:
          effectiveSeo?.description ??
          routeOverride?.description ??
          `Study in ${resolved.destination.name} from ${resolved.origin.name} (2026): ${destFacts?.pofShort ?? 'verified proof of funds'}, visa cost (${destFacts?.visaShort ?? 'official fee'}), ${destFacts?.workShort ?? 'work rights'} & ${destFacts?.pswShort ?? 'post-study work'}.`,
      })
    : {
        title: 'Route Lookup — StudyAbroadFinder.com',
        description: 'Explore all 61,752 origin-to-destination study abroad routes across 249 ISO-3166 countries.',
      };

  usePageSeo({
    title: localizedRouteSeo.title,
    description: localizedRouteSeo.description,
    canonicalPath: `/routes/${routeSlug}`,
    noindex: !resolved || !isFullDepthDest,
    robots: !resolved ? 'noindex, nofollow' : isFullDepthDest ? 'index, follow' : 'noindex, follow',
    jsonLd: resolved
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
              { '@type': 'ListItem', position: 2, name: 'Visa Finder', item: 'https://www.studyabroadfinder.com/visa' },
              { '@type': 'ListItem', position: 3, name: `${resolved.origin.name} to ${resolved.destination.name}`, item: `https://www.studyabroadfinder.com/routes/${routeSlug}` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'EducationalOrganization',
            name: resolved.destination.educationRegulator.name,
            url:
              resolved.destination.educationRegulator.url ||
              `https://www.studyabroadfinder.com/countries/${resolved.destination.slug}`,
            address: {
              '@type': 'PostalAddress',
              addressCountry: resolved.destination.id,
            },
          },
          ...(routeFaqs.length > 0
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  mainEntity: routeFaqs.map((f) => ({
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

  if (!resolved) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display font-bold text-2xl text-slate-950">
          Invalid Origin-to-Destination Route
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Select a valid citizenship country and a different destination country to inspect visa dimensions.
        </p>
        <Link
          to="/visa"
          className="mt-6 inline-flex items-center px-4 py-2 bg-blue-700 text-white rounded-lg text-sm font-semibold"
        >
          Open Global Student Visa Finder
        </Link>
      </div>
    );
  }

  const { origin, destination, residence, rule, tier1Profile, proofOfFunds } = resolved;
  const routeQuickFacts = buildRouteQuickFacts(destination);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
        <Link to="/" className="hover:underline">{ui.home}</Link>
        <span className="mx-1.5">/</span>
        <Link to="/visa" className="hover:underline">{ui.visaFinder}</Link>
        <span className="mx-1.5">/</span>
        <span className="text-slate-900">{origin.name} to {destination.name}</span>
      </nav>

      <div className="mt-4 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">
            {locale === 'en'
              ? (effectiveSeo?.h1 ??
                routeOverride?.h1 ??
                `Study in ${destination.name} from ${origin.name} (2026): Total Cost, Visa Checklist & Post-Study Work Visa`)
              : ui.routeH1(origin.name, destination.name)}
          </h1>
          <VerificationBadge status={rule.verificationStatus} />
        </div>
        <p className="mt-2 text-sm text-slate-600">
          {ui.routeSubtitle}
        </p>
      </div>

      {effectiveSeo && isFullDepthDest && (
        <QuickAnswerBox
          label={effectiveSeo.quickAnswerLabel}
          answer={effectiveSeo.quickAnswer}
        />
      )}

      <QuickFactsCard
        title={`${origin.name} → ${destination.name}: 2026 Cost & Visa Snapshot`}
        facts={routeQuickFacts}
        showCalculatorLinks
      />

      {routeSlug.toLowerCase() === 'india-to-australia' && COUNTRY_SNAPSHOTS.australia && (
        <SnapshotCard snapshot={COUNTRY_SNAPSHOTS.australia} />
      )}

      {/* 3-Dimension + Study Level Selector */}
      <section className="mt-6 border border-slate-200 rounded-lg bg-slate-50 p-5">
        <h2 className="font-display font-semibold text-base text-slate-950">
          Three-Dimension Visa Jurisdiction &amp; Study Level Selector
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="route-origin" className="block text-xs font-semibold text-slate-700 mb-1">
              1. Nationality (Passport)
            </label>
            <select
              id="route-origin"
              value={origin.slug}
              onChange={(e) => navigate(`/routes/${e.target.value}-to-${destination.slug}`)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              {ALL_COUNTRIES.filter((c) => c.slug !== destination.slug).map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name} ({c.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="route-residence" className="block text-xs font-semibold text-slate-700 mb-1">
              2. Current Residence
            </label>
            <select
              id="route-residence"
              value={residence.slug}
              onChange={(e) => setResidenceSlug(e.target.value)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              {ALL_COUNTRIES.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name} ({c.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="route-destination" className="block text-xs font-semibold text-slate-700 mb-1">
              3. Study Destination
            </label>
            <select
              id="route-destination"
              value={destination.slug}
              onChange={(e) => navigate(`/routes/${origin.slug}-to-${e.target.value}`)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              {ALL_COUNTRIES.filter((c) => c.slug !== origin.slug).map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name} ({c.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="route-level" className="block text-xs font-semibold text-slate-700 mb-1">
              4. Study Level
            </label>
            <select
              id="route-level"
              value={studyLevel}
              onChange={(e) => setStudyLevel(e.target.value as StudyLevelOption)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="Bachelor">Bachelor / Undergraduate</option>
              <option value="Master">Master / Postgraduate</option>
              <option value="Doctorate">Doctorate / PhD</option>
              <option value="Language / Foundation">Language / Foundation</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 text-xs text-slate-700 bg-white border border-slate-200 rounded-md p-3">
          <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{rule.processingNote}</p>
        </div>
      </section>

      {/* Primary Visa Summary */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-slate-200 rounded-lg p-5 bg-white">
          <h2 className="font-display font-semibold text-base text-slate-950">
            Visa Subclass, Fee &amp; Official Portal
          </h2>
          <p className="mt-2 text-sm font-semibold text-slate-900">{rule.visaCategoryName}</p>
          {tier1Profile && (
            <p className="mt-1.5 text-xs font-mono text-blue-800">
              Official Visa Fee: {tier1Profile.visaFeeLocal} · Study Level ({studyLevel}):{' '}
              {tier1Profile.studyLevelsSupported.includes(studyLevel)
                ? 'Supported under main study route'
                : 'Check direct embassy rules for pre-degree/language track'}
            </p>
          )}
          <p className="mt-2 text-xs text-slate-500">
            Authority: {destination.immigrationAuthority.name}
          </p>
          {rule.officialVisaPortalUrl ? (
            <a
              href={rule.officialVisaPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
            >
              <span>Check official visa rules for {origin.id} citizens</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : (
            <p className="mt-3 text-xs font-medium text-amber-800">Awaiting Official Verification</p>
          )}
        </div>

        <div className="border border-slate-200 rounded-lg p-5 bg-white">
          <h2 className="font-display font-semibold text-base text-slate-950">
            Destination Education &amp; Work Context
          </h2>
          <p className="mt-2 text-sm text-slate-700">{rule.workPermissionNote}</p>
          <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
            <Link to={`/countries/${destination.slug}`} className="text-blue-700 hover:underline">
              Open {destination.name} Country Guide →
            </Link>
            <Link to="/student-life" className="text-slate-700 hover:underline">
              Full Work Rights Directory →
            </Link>
          </div>
        </div>
      </section>

      <SisterVisaNotice
        countryId={destination.id}
        countryName={destination.name}
        className="mt-5"
      />

      {/* Tier-1 Detailed Checklist, Health Insurance, Biometrics & Police Clearance */}
      {tier1Profile && (
        <section className="mt-6 border border-slate-200 rounded-lg p-6 bg-white space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-bold text-lg text-slate-950">
              {destination.name} Verified Visa Compliance &amp; Step-by-Step Checklist
            </h2>
            <span className="font-mono text-xs text-slate-500">
              Effective: {tier1Profile.effectiveDate} · Checked: {tier1Profile.lastCheckedDate}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-700">
            <div className="border border-slate-100 rounded-md p-3.5 bg-slate-50/70">
              <h3 className="font-semibold text-slate-950 mb-1">Mandatory Health Insurance</h3>
              <p className="leading-relaxed">{tier1Profile.healthInsuranceRequirement}</p>
            </div>
            <div className="border border-slate-100 rounded-md p-3.5 bg-slate-50/70">
              <h3 className="font-semibold text-slate-950 mb-1">Biometrics &amp; Medical Screening</h3>
              <p className="leading-relaxed">{tier1Profile.biometricsAndMedical}</p>
            </div>
            <div className="border border-slate-100 rounded-md p-3.5 bg-slate-50/70">
              <h3 className="font-semibold text-slate-950 mb-1">Police Clearance &amp; Background</h3>
              <p className="leading-relaxed">{tier1Profile.policeClearanceRule}</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-slate-950 mb-2">
              Official Application Sequence ({studyLevel})
            </h3>
            <ol className="space-y-2 text-sm text-slate-700">
              {tier1Profile.stepByStepChecklist.map((step, idx) => (
                <li key={step} className="flex items-start gap-2.5">
                  <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-mono text-xs text-slate-500 me-1.5">
                      0{idx + 1}.
                    </strong>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {isFullDepthDest && Boolean(tier1Profile) && Boolean(rule.officialVisaPortalUrl) && (
        <AdSlot slotId="route-detail-inline" format="inline" />
      )}

      {/* Proof of Funds */}
      <section className="mt-6 border border-slate-200 rounded-lg p-5 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-semibold text-base text-slate-950">
            Financial Proof &amp; Maintenance Rules
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            {proofOfFunds && (
              <Link to="/visa/proof-of-funds" className="text-blue-700 hover:underline">
                Open Proof of Funds Directory →
              </Link>
            )}
            <Link to="/#cost-pof-calculator" className="text-blue-700 hover:underline">
              2026 Cost &amp; PoF Calculator →
            </Link>
            <Link to="/#gpa-converter" className="text-slate-700 hover:underline">
              GPA / CGPA Converter →
            </Link>
          </div>
        </div>
        <p className="mt-2 text-sm text-slate-700">{rule.financialRequirementNote}</p>
        {proofOfFunds && (
          <p className="mt-2 text-xs text-slate-600">
            <strong className="text-slate-900">Holding Period:</strong> {proofOfFunds.holdingPeriodRule} ·{' '}
            <strong className="text-slate-900">Sponsors:</strong> {proofOfFunds.sponsorRules}
          </p>
        )}
        <p className="mt-2 text-xs text-slate-500 font-mono tabular-nums">
          Destination currency: {destination.currencyCode} ({destination.currencySymbol}) · Last verified:{' '}
          {rule.lastVerifiedDate ?? 'Awaiting Official Verification'}
        </p>
      </section>

      <FaqSection
        className="mt-6"
        title={`Frequently Asked Questions: ${origin.name} to ${destination.name} Student Visa`}
        faqs={routeFaqs}
      />

      <CiteDataBox
        pageTitle={`${origin.name} to ${destination.name} Student Visa Requirements, Bank Balance & Processing Guide`}
        canonicalPath={`/routes/${routeSlug}`}
        verifiedDate={rule.lastVerifiedDate}
      />
    </div>
  );
}
