import { ExternalLink } from 'lucide-react';
import { COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { INSTITUTIONS_BY_ID, VERIFIED_INSTITUTIONS } from '@/src/data/institutions';
import { SCHOLARSHIPS_BY_SLUG } from '@/src/data/scholarships';
import { Link, useRouter } from '@/src/lib/router';
import { buildLocalizedEntitySeo, getEntityUiStrings } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { SnapshotCard } from '@/src/components/SnapshotCard';
import { QuickFactsCard } from '@/src/components/QuickFactsCard';
import { FaqSection } from '@/src/components/FaqSection';
import { SCHOLARSHIP_SEO_OVERRIDES, SCHOLARSHIP_SNAPSHOTS } from '@/src/lib/gscStrikingDistance';
import { buildScholarshipQuickFacts } from '@/src/lib/quickFactsBuilder';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';

export function ScholarshipDetailPage({ slug }: { slug: string }) {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const scholarship = SCHOLARSHIPS_BY_SLUG[slug.toLowerCase()];
  const country = scholarship ? COUNTRIES_BY_ID[scholarship.countryId] : undefined;

  if (!scholarship) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <SeoHead title="Scholarship Not Found — StudyAbroadFinder.com" description="Requested scholarship was not found." />
        <h1 className="font-display font-bold text-2xl text-slate-950">Scholarship Not Found</h1>
        <Link to="/scholarships" className="mt-6 inline-flex items-center px-4 py-2 bg-blue-700 text-white rounded-lg text-sm font-semibold">
          Browse All Scholarships
        </Link>
      </div>
    );
  }

  const linkedInstitutions = (scholarship.eligibleInstitutionIds?.length
    ? scholarship.eligibleInstitutionIds
        .map((id) => INSTITUTIONS_BY_ID[id])
        .filter((inst): inst is NonNullable<typeof inst> => Boolean(inst))
    : VERIFIED_INSTITUTIONS.filter((inst) => inst.countryId === scholarship.countryId)
  );

  const gscOverride = getGscSeoOverride(`/scholarships/${scholarship.slug}`);
  const seoOverride = SCHOLARSHIP_SEO_OVERRIDES[scholarship.slug];
  const snapshot = SCHOLARSHIP_SNAPSHOTS[scholarship.slug];
  const quickFacts = buildScholarshipQuickFacts(scholarship, country);

  const scholarshipFaqs = gscOverride
    ? gscOverride.faqs
    : [
        {
          question: `What does ${scholarship.name} cover for international students in ${scholarship.hostCountry}?`,
          answer: `${scholarship.name} (${scholarship.fundingType.replace('_', ' ')}) provided by ${scholarship.provider} covers: Tuition (${scholarship.tuitionCoverage}), Living Stipend (${scholarship.livingStipend}), and Travel/Insurance (${scholarship.travelAllowance}).`,
        },
        {
          question: `Who is eligible for ${scholarship.name} and which degree levels are supported?`,
          answer: `Eligible nationalities: ${scholarship.eligibleNationalitySummary} Supported study levels: ${scholarship.studyLevels.join(', ')}. ${scholarship.eligibleInstitutionsSummary ?? `Applicable across eligible accredited institutions in ${scholarship.hostCountry}.`}`,
        },
        {
          question: `What GPA, English test scores, and conditions apply to ${scholarship.name}?`,
          answer: `Academic criteria: ${scholarship.academicRequirements} English/language requirement: ${scholarship.englishRequirements} Key terms & renewal conditions: ${scholarship.conditions}`,
        },
        {
          question: `When is the ${scholarship.name} application deadline and how do recipients apply?`,
          answer: `Typical deadline window: ${scholarship.typicalDeadlineWindow}. Submit applications directly through the official portal (${scholarship.officialApplicationUrl})${linkedInstitutions.length > 0 ? ` alongside admission to participating institutions such as ${linkedInstitutions.slice(0, 3).map((i) => i.name).join(', ')}` : ''}.`,
        },
      ];

  const localizedSeo = buildLocalizedEntitySeo({
    kind: 'scholarship',
    name: scholarship.name,
    locale,
    englishTitle:
      gscOverride?.title ??
      seoOverride?.title ??
      `${scholarship.name} (2026): Full Coverage, Stipend Amount, Eligibility & How to Apply`,
    englishDescription:
      gscOverride?.description ??
      seoOverride?.description ??
      `${scholarship.name} (2026) in ${scholarship.hostCountry}: ${scholarship.tuitionCoverage}, stipend (${scholarship.livingStipend}), eligibility (${scholarship.studyLevels.join(', ')}), deadline (${scholarship.typicalDeadlineWindow}) & official portal.`,
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={localizedSeo.title}
        description={localizedSeo.description}
        canonicalPath={`/scholarships/${scholarship.slug}`}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
              { '@type': 'ListItem', position: 2, name: 'Scholarships', item: 'https://www.studyabroadfinder.com/scholarships' },
              { '@type': 'ListItem', position: 3, name: scholarship.name, item: `https://www.studyabroadfinder.com/scholarships/${scholarship.slug}` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'EducationalOrganization',
            name: scholarship.provider,
            url: scholarship.officialApplicationUrl,
            address: {
              '@type': 'PostalAddress',
              addressCountry: scholarship.countryId,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'MonetaryGrant',
            name: scholarship.name,
            funder: {
              '@type': 'EducationalOrganization',
              name: scholarship.provider,
            },
            url: scholarship.officialApplicationUrl,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: scholarshipFaqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer,
              },
            })),
          },
        ]}
      />

      <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
        <Link to="/" className="hover:underline">{ui.home}</Link>
        <span className="mx-1.5">/</span>
        <Link to="/scholarships" className="hover:underline">{ui.scholarships}</Link>
        <span className="mx-1.5">/</span>
        <span className="text-slate-900">{scholarship.name}</span>
      </nav>

      <div className="mt-4 border-b border-slate-200 pb-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">
              {locale === 'en'
                ? (gscOverride?.h1 ??
                  seoOverride?.h1 ??
                  `${scholarship.name} (2026): Full Coverage, Stipend Amount, Eligibility & How to Apply`)
                : scholarship.name}
            </h1>
            <VerificationBadge status={scholarship.verificationStatus} />
          </div>
          {locale !== 'en' && (
            <p className="mt-1.5 text-sm font-medium text-blue-800">
              {ui.scholarshipSubtitle(scholarship.name, scholarship.provider, scholarship.hostCountry)}
            </p>
          )}
          <p className="mt-2 text-sm text-slate-600">
            Provider: <span className="font-semibold text-slate-900">{scholarship.provider}</span> · Host:{' '}
            {country ? (
              <Link to={`/countries/${country.slug}`} className="text-blue-700 hover:underline font-semibold">
                {scholarship.hostCountry}
              </Link>
            ) : (
              scholarship.hostCountry
            )}
            {' · '}
            <span className="font-mono text-xs">{scholarship.fundingType.replace('_', ' ')}</span>
          </p>
        </div>

        <a
          href={scholarship.officialApplicationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg whitespace-nowrap shrink-0"
        >
          <span>Official Application Portal</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {gscOverride && (
        <QuickAnswerBox
          label={gscOverride.quickAnswerLabel}
          answer={gscOverride.quickAnswer}
        />
      )}

      <QuickFactsCard
        title={`${scholarship.name} — 2026 Cost & Visa Snapshot`}
        facts={quickFacts}
      />

      {snapshot && <SnapshotCard snapshot={snapshot} />}

      {/* Funding Breakdown */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border border-slate-200 rounded-lg p-4 bg-white">
          <p className="text-xs font-semibold text-slate-500">Tuition Coverage</p>
          <p className="mt-1 text-sm text-slate-900 font-medium">{scholarship.tuitionCoverage}</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-4 bg-white">
          <p className="text-xs font-semibold text-slate-500">Living Stipend</p>
          <p className="mt-1 text-sm text-slate-900 font-medium">{scholarship.livingStipend}</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-4 bg-white">
          <p className="text-xs font-semibold text-slate-500">Travel &amp; Insurance</p>
          <p className="mt-1 text-sm text-slate-900 font-medium">{scholarship.travelAllowance}</p>
        </div>
      </section>

      {/* Rules & Eligibility Table */}
      <section className="mt-6 border border-slate-200 rounded-lg overflow-hidden bg-white">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-display font-semibold text-lg text-slate-950">
            Eligibility, Requirements &amp; Conditions
          </h2>
        </div>
        <dl className="divide-y divide-slate-100 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
            <dt className="font-semibold text-slate-600">Eligible Nationalities</dt>
            <dd className="sm:col-span-2 text-slate-900">{scholarship.eligibleNationalitySummary}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
            <dt className="font-semibold text-slate-600">Study Levels</dt>
            <dd className="sm:col-span-2 text-slate-900">{scholarship.studyLevels.join(', ')}</dd>
          </div>
          {(scholarship.eligibleInstitutionsSummary || linkedInstitutions.length > 0) && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
              <dt className="font-semibold text-slate-600">Eligible Institutions</dt>
              <dd className="sm:col-span-2 text-slate-900 space-y-1.5">
                {scholarship.eligibleInstitutionsSummary && (
                  <p>{scholarship.eligibleInstitutionsSummary}</p>
                )}
                {linkedInstitutions.length > 0 && (
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold">
                    {linkedInstitutions.map((inst) => (
                      <Link
                        key={inst.id}
                        to={`/universities/${inst.slug}`}
                        className="text-blue-700 hover:underline"
                      >
                        {inst.name} →
                      </Link>
                    ))}
                  </div>
                )}
              </dd>
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
            <dt className="font-semibold text-slate-600">Academic Requirements</dt>
            <dd className="sm:col-span-2 text-slate-900">{scholarship.academicRequirements}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
            <dt className="font-semibold text-slate-600">English / Language</dt>
            <dd className="sm:col-span-2 text-slate-900">{scholarship.englishRequirements}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
            <dt className="font-semibold text-slate-600">Typical Deadline Window</dt>
            <dd className="sm:col-span-2 text-slate-900">{scholarship.typicalDeadlineWindow}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
            <dt className="font-semibold text-slate-600">Key Conditions &amp; Bonds</dt>
            <dd className="sm:col-span-2 text-slate-900">{scholarship.conditions}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
            <dt className="font-semibold text-slate-600">Last Verified Date</dt>
            <dd className="sm:col-span-2 font-mono text-slate-900">{scholarship.lastVerifiedDate}</dd>
          </div>
        </dl>
      </section>

      <AdSlot slotId={`scholarship-${scholarship.id}-inline`} format="inline" />

      {/* Bidirectional Topic Cluster: Scholarship Motivation Letter, GPA & Application Guides */}
      <section className="mt-6 border border-slate-200 rounded-lg p-5 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-semibold text-base text-slate-950">
              Official-Source Scholarship Essay, GPA Conversion &amp; Visa Guides
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Step-by-step motivation letter rubrics, Modified Bavarian / 4.0 GPA conversion formulas, and credential verification guides for {scholarship.name} applicants.
            </p>
          </div>
          <Link to="/guides" className="text-xs font-semibold text-blue-700 hover:underline shrink-0">
            All 16 Evergreen Guides →
          </Link>
        </div>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <Link
            to="/guides/how-to-write-winning-scholarship-motivation-letter-daad-erasmus-chevening-fulbright"
            className="p-3 border border-slate-200 rounded-md bg-slate-50 hover:border-blue-300 hover:bg-blue-50/40 font-semibold text-slate-900"
          >
            Guide #15: How to Write a Winning Scholarship Motivation Letter (DAAD, Erasmus Mundus, Chevening &amp; Fulbright) →
          </Link>
          <Link
            to="/guides/fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext"
            className="p-3 border border-slate-200 rounded-md bg-slate-50 hover:border-blue-300 hover:bg-blue-50/40 font-semibold text-slate-900"
          >
            Guide #3: Fully Funded Government Scholarships Guide (Stipends, Quotas &amp; Selection Timelines) →
          </Link>
          <Link
            to="/guides/credit-transfer-ects-grading-scale-and-gpa-conversion-guide"
            className="p-3 border border-slate-200 rounded-md bg-slate-50 hover:border-blue-300 hover:bg-blue-50/40 font-semibold text-slate-900"
          >
            Guide #16: Credit Transfer, ECTS Grading Scale &amp; GPA Conversion Guide →
          </Link>
          <Link
            to="/tools"
            className="p-3 border border-slate-200 rounded-md bg-slate-50 hover:border-blue-300 hover:bg-blue-50/40 font-semibold text-blue-800"
          >
            Interactive GPA, ECTS &amp; Scholarship Eligibility Calculators (/tools) →
          </Link>
        </div>
      </section>

      <FaqSection
        title={`Frequently Asked Questions — ${scholarship.name} (2026–2027)`}
        subtitle={`Verified answers on stipend amount, nationality eligibility, GPA/language rules, deadlines, and application steps.`}
        faqs={scholarshipFaqs}
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-slate-200 rounded-lg p-5 bg-slate-50 text-xs font-semibold">
        <Link to="/scholarships/eligibility" className="text-blue-700 hover:underline">
          Run Interactive Scholarship Eligibility Checker →
        </Link>
        {country && (
          <Link to={`/countries/${country.slug}`} className="text-slate-700 hover:underline">
            Explore {country.name} Study Guide →
          </Link>
        )}
        <Link to="/deadlines" className="text-slate-700 hover:underline">
          View Full Deadline Calendar →
        </Link>
      </div>
    </div>
  );
}
