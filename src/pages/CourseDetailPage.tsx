import { ArrowRight, BookOpen, ExternalLink } from 'lucide-react';
import { COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import {
  COURSES_BY_SLUG,
  INSTITUTIONS_BY_ID,
  VERIFIED_COURSES,
} from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { Link, useRouter } from '@/src/lib/router';
import { buildLocalizedCourseSeo, getEntityUiStrings } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { SisterVisaNotice } from '@/src/components/SisterVisaNotice';
import { getUniversityAndCourseGuideLinks } from '@/src/lib/topicalCluster';
import { COURSE_SEO_OVERRIDES, COURSE_SNAPSHOTS } from '@/src/lib/gscStrikingDistance';
import { SnapshotCard } from '@/src/components/SnapshotCard';
import { QuickFactsCard } from '@/src/components/QuickFactsCard';
import { FaqSection } from '@/src/components/FaqSection';
import { buildCourseQuickFacts } from '@/src/lib/quickFactsBuilder';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';

export function CourseDetailPage({ slug }: { slug: string }) {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const course = COURSES_BY_SLUG[slug.toLowerCase()];
  const institution = course ? INSTITUTIONS_BY_ID[course.institutionId] : undefined;
  const country = course ? COUNTRIES_BY_ID[course.countryId] : undefined;

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <SeoHead title="Course Not Found — StudyAbroadFinder.com" description="Requested course record was not found." />
        <h1 className="font-display font-bold text-2xl text-slate-950">Course Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">No course matches the slug &ldquo;{slug}&rdquo;.</p>
        <Link to="/courses" className="mt-6 inline-flex items-center px-4 py-2 bg-blue-700 text-white rounded-lg text-sm font-semibold">
          Browse All Courses
        </Link>
      </div>
    );
  }

  const fields: Array<{ label: string; value: string }> = [
    { label: 'Canonical Course ID', value: course.id },
    { label: 'Degree Level', value: course.degreeLevel },
    { label: 'Award Type', value: course.awardType },
    { label: 'Field of Study', value: course.fieldOfStudy },
    { label: 'Duration (Months)', value: `${course.durationMonths} months (${course.durationLabel})` },
    { label: 'Study Mode', value: course.studyMode },
    { label: 'Instruction Language', value: course.instructionLanguage },
    { label: 'Standard Intakes', value: course.intakes.join(', ') },
    { label: 'Academic Year', value: course.academicYear },
    { label: 'Campus Location', value: course.campusName },
    { label: 'Qualification Framework', value: course.qualificationFrameworkLevel },
    { label: 'Fee Currency', value: course.currency },
    { label: 'Domestic Fee Policy', value: course.domesticFee },
    { label: 'International Fee Policy', value: course.internationalFee },
    { label: 'English Requirements', value: course.englishRequirements },
    { label: 'Academic Eligibility', value: course.academicEligibility },
    { label: 'Last Verified Date', value: course.lastVerifiedDate ?? 'Awaiting Official Verification' },
  ];

  const siblingCourses = VERIFIED_COURSES.filter(
    (c) => c.institutionId === course.institutionId && c.id !== course.id
  );
  const countryScholarships = VERIFIED_SCHOLARSHIPS.filter(
    (s) => s.countryId === course.countryId
  );
  const contextualGuideLinks = getUniversityAndCourseGuideLinks(
    course.countryId,
    course.fieldOfStudy
  );

  const gscOverride = getGscSeoOverride(`/courses/${course.slug}`);
  const seoOverride = COURSE_SEO_OVERRIDES[course.slug];
  const snapshot = COURSE_SNAPSHOTS[course.slug];
  const quickFacts = buildCourseQuickFacts(course, institution, country);

  const courseFaqs = gscOverride
    ? gscOverride.faqs
    : [
        {
          question: `What are the tuition fees and intake windows for ${course.title} at ${institution?.name ?? 'this university'}?`,
          answer: `${course.title} (${course.degreeLevel} · ${course.awardType}, ${course.durationLabel}) lists international tuition as "${course.internationalFee}" with standard intakes in ${course.intakes.join(', ')}.`,
        },
        {
          question: `What are the English and academic requirements for ${course.title}?`,
          answer: `Academic eligibility: ${course.academicEligibility} English proficiency requirement: ${course.englishRequirements}`,
        },
        {
          question: `What student visa and part-time work rights apply while studying ${course.title} in ${country?.name ?? course.countryId}?`,
          answer: country
            ? `${country.visaSummary.summary} Work rights: ${country.workRights.summary}`
            : `Verify national student visa and work-hour regulations with the host country immigration authority before enrollment.`,
        },
        {
          question: `Are scholarships and post-study work pathways available for ${course.title} graduates?`,
          answer: `${countryScholarships.length > 0 ? `Eligible awards in ${country?.name ?? course.countryId} include ${countryScholarships.slice(0, 3).map((s) => s.name).join(', ')}. ` : ''}${country ? `Post-study work policy: ${country.postStudyWork.summary}` : 'Check institutional financial aid and host post-study work rules prior to application.'}`,
        },
      ];

  const localizedCourseSeo = buildLocalizedCourseSeo({
    title: course.title,
    institutionName: institution?.name ?? '',
    countryName: country?.name ?? course.countryId,
    locale,
    englishTitle:
      gscOverride?.title ??
      seoOverride?.title ??
      `${course.title} at ${institution?.name ?? country?.name ?? ''} (2026): Fees, Eligibility, Salary ROI & Admission`,
    englishDescription:
      gscOverride?.description ??
      seoOverride?.description ??
      `${course.title} (${course.awardType}, ${course.durationLabel}) at ${institution?.name ?? ''}, ${country?.name ?? ''}: tuition (${course.internationalFee}), English (${course.englishRequirements}), ${course.intakes.join('/')} intakes & post-study work ROI.`,
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={localizedCourseSeo.title}
        description={localizedCourseSeo.description}
        canonicalPath={`/courses/${course.slug}`}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
              { '@type': 'ListItem', position: 2, name: 'Courses', item: 'https://www.studyabroadfinder.com/courses' },
              { '@type': 'ListItem', position: 3, name: course.title, item: `https://www.studyabroadfinder.com/courses/${course.slug}` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Course',
            name: course.title,
            description: `${course.degreeLevel} (${course.awardType}) in ${course.fieldOfStudy}.`,
            provider: {
              '@type': 'EducationalOrganization',
              name: institution?.name ?? 'Verified Institution',
              sameAs: institution?.officialWebsite,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: courseFaqs.map((f) => ({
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
        <Link to="/courses" className="hover:underline">{ui.courses}</Link>
        <span className="mx-1.5">/</span>
        <span className="text-slate-900">{course.title}</span>
      </nav>

      <div className="mt-4 border-b border-slate-200 pb-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">
              {locale === 'en'
                ? (gscOverride?.h1 ??
                  seoOverride?.h1 ??
                  `${course.title} at ${institution?.name ?? country?.name ?? ''} (2026): Fees, Eligibility & Admission`)
                : course.title}
            </h1>
            <VerificationBadge status={course.verificationStatus} />
          </div>
          {locale !== 'en' && (
            <p className="mt-1.5 text-sm font-medium text-blue-800">
              {ui.courseSubtitle(course.title, institution?.name ?? '')}
            </p>
          )}
          <p className="mt-2 text-sm text-slate-600">
            {institution && (
              <Link to={`/universities/${institution.slug}`} className="font-semibold text-blue-700 hover:underline">
                {institution.name}
              </Link>
            )}
            {' · '}
            {country && (
              <Link to={`/countries/${country.slug}`} className="hover:underline">
                {country.name}
              </Link>
            )}
            {' · '}
            <span>{course.campusName}</span>
          </p>
        </div>

        <div className="flex flex-col gap-2 shrink-0">
          <a
            href={course.officialCourseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg whitespace-nowrap"
          >
            <span>Official University Course Page</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          {institution?.tuitionScheduleUrl && (
            <a
              href={institution.tuitionScheduleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-xs font-semibold rounded-lg whitespace-nowrap"
            >
              <span>Official Tuition Fee Schedule</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {gscOverride && (
        <QuickAnswerBox
          label={gscOverride.quickAnswerLabel}
          answer={gscOverride.quickAnswer}
        />
      )}

      <QuickFactsCard
        title={`${course.title} — 2026 Cost & Visa Snapshot`}
        facts={quickFacts}
      />

      {snapshot && <SnapshotCard snapshot={snapshot} />}

      {/* Complete Normalized Specifications Table */}
      <section className="mt-6 border border-slate-200 rounded-lg overflow-hidden bg-white">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-display font-semibold text-lg text-slate-950">
            Verified Programme Specification
          </h2>
        </div>
        <dl className="divide-y divide-slate-100 text-sm">
          {fields.map((f) => (
            <div key={f.label} className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
              <dt className="font-semibold text-slate-600">{f.label}</dt>
              <dd className="sm:col-span-2 text-slate-900">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Contextual Admissions, Tuition/Scholarships & Visa Preparation Guides */}
      <section className="mt-6 border border-slate-200 rounded-lg p-5 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h2 className="font-display font-semibold text-base text-slate-950">
              Admissions, Tuition &amp; Visa Preparation Guides for {course.title}
            </h2>
            <p className="text-xs text-slate-600">
              Matched official-source planning guides for {course.fieldOfStudy} applicants in {country?.name ?? course.countryId}.
            </p>
          </div>
          <Link to="/guides" className="text-xs font-semibold text-blue-700 hover:underline shrink-0">
            All 16 Study Guides →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          {contextualGuideLinks.map((item) => (
            <Link
              key={`${item.sectionLabel}-${item.guide.slug}`}
              to={`/guides/${item.guide.slug}`}
              className="border border-slate-200 rounded-md p-3.5 bg-slate-50 hover:border-blue-300 hover:bg-blue-50/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-blue-800 uppercase">
                  <BookOpen className="w-3 h-3" aria-hidden="true" />
                  {item.sectionLabel} · Guide #{item.guide.number}
                </span>
                <p className="mt-1.5 font-display font-bold text-xs sm:text-sm text-slate-950">
                  {item.anchorText}
                </p>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                  {item.guide.summary}
                </p>
              </div>
              <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                <span>Read Official-Source Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <AdSlot slotId={`course-${course.id}-inline`} format="inline" />

      <div className="mt-6 border border-slate-200 rounded-lg p-5 bg-slate-50 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            Explore visa requirements, living budgets, post-study work rules, and scholarships for {country?.name}:
          </p>
          <div className="flex flex-wrap gap-3 text-xs font-semibold shrink-0">
            {country && (
              <Link to={`/countries/${country.slug}`} className="text-blue-700 hover:underline">
                {country.name} Guide →
              </Link>
            )}
            <Link to="/visa/proof-of-funds" className="text-slate-800 hover:underline">Proof of Funds</Link>
            <Link to="/costs" className="text-slate-800 hover:underline">Living Costs</Link>
            <Link to="/post-study-work" className="text-slate-800 hover:underline">Career &amp; Work Visa</Link>
            <Link to="/compare" className="text-blue-700 hover:underline">Compare Courses</Link>
          </div>
        </div>

        {siblingCourses.length > 0 && (
          <div className="pt-3 border-t border-slate-200">
            <h2 className="font-display font-semibold text-sm text-slate-950">
              More Programmes at {institution?.name}
            </h2>
            <div className="mt-2 flex flex-wrap gap-2 text-xs font-medium">
              {siblingCourses.map((sib) => (
                <Link
                  key={sib.id}
                  to={`/courses/${sib.slug}`}
                  className="px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-800 hover:text-blue-700"
                >
                  {sib.title} ({sib.degreeLevel}) →
                </Link>
              ))}
            </div>
          </div>
        )}

        {countryScholarships.length > 0 && (
          <div className="pt-3 border-t border-slate-200">
            <h2 className="font-display font-semibold text-sm text-slate-950">
              Eligible {country?.name} Scholarships
            </h2>
            <div className="mt-2 flex flex-wrap gap-2 text-xs font-medium">
              {countryScholarships.slice(0, 4).map((sch) => (
                <Link
                  key={sch.id}
                  to={`/scholarships/${sch.slug}`}
                  className="px-2.5 py-1 rounded bg-white border border-slate-200 text-blue-700 hover:border-blue-300"
                >
                  {sch.name} →
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <FaqSection
        title={`Frequently Asked Questions — ${course.title} (2026–2027)`}
        subtitle={`Verified answers on tuition fees, eligibility, IELTS/GMAT thresholds, student visas, and post-study career options.`}
        faqs={courseFaqs}
      />

      <div className="mt-6">
        <SisterVisaNotice
          countryId={course.countryId}
          countryName={country?.name ?? course.countryId}
        />
      </div>
    </div>
  );
}
