import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Calendar, Calculator, ExternalLink, Search } from 'lucide-react';
import { COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import {
  INSTITUTION_DOCUMENT_LINKS,
  INSTITUTIONS_BY_SLUG,
  VERIFIED_CAMPUSES,
  VERIFIED_COURSES,
  VERIFIED_INSTITUTIONS,
} from '@/src/data/institutions';
import {
  getInstitutionAcademicCalendar2026,
  getInstitutionTuitionAndCostBreakdown,
} from '@/src/data/institutions/gscPriorityEnrichment';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { CITY_LIVING_COSTS } from '@/src/data/visaRules';
import { Link, useRouter } from '@/src/lib/router';
import { buildLocalizedEntitySeo, getEntityUiStrings } from '@/src/lib/i18n';
import { getUniversityAndCourseGuideLinks } from '@/src/lib/topicalCluster';
import { UNIVERSITY_SEO_OVERRIDES, UNIVERSITY_SNAPSHOTS } from '@/src/lib/gscStrikingDistance';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { SisterVisaNotice } from '@/src/components/SisterVisaNotice';
import { SnapshotCard } from '@/src/components/SnapshotCard';
import { QuickFactsCard } from '@/src/components/QuickFactsCard';
import { FaqSection } from '@/src/components/FaqSection';
import { buildUniversityQuickFacts } from '@/src/lib/quickFactsBuilder';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';

export function UniversityDetailPage({ slug }: { slug: string }) {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const institution = INSTITUTIONS_BY_SLUG[slug.toLowerCase()];
  const [courseSearch, setCourseSearch] = useState('');

  const country = institution ? COUNTRIES_BY_ID[institution.countryId] : undefined;

  const campuses = useMemo(
    () => (institution ? VERIFIED_CAMPUSES.filter((c) => c.institutionId === institution.id) : []),
    [institution]
  );

  const docLinks = useMemo(
    () =>
      institution
        ? INSTITUTION_DOCUMENT_LINKS.filter((d) => d.institutionId === institution.id)
        : [],
    [institution]
  );

  const courses = useMemo(() => {
    if (!institution) return [];
    const q = courseSearch.trim().toLowerCase();
    return VERIFIED_COURSES.filter(
      (c) =>
        c.institutionId === institution.id &&
        (!q || c.title.toLowerCase().includes(q) || c.fieldOfStudy.toLowerCase().includes(q))
    );
  }, [institution, courseSearch]);

  const scholarships = useMemo(
    () =>
      institution
        ? VERIFIED_SCHOLARSHIPS.filter((s) => s.countryId === institution.countryId)
        : [],
    [institution]
  );

  const siblingUniversities = useMemo(
    () =>
      institution
        ? VERIFIED_INSTITUTIONS.filter(
            (i) => i.countryId === institution.countryId && i.id !== institution.id
          )
        : [],
    [institution]
  );

  const contextualGuideLinks = useMemo(
    () =>
      institution ? getUniversityAndCourseGuideLinks(institution.countryId) : [],
    [institution]
  );

  const calendarSummary = useMemo(
    () =>
      institution ? getInstitutionAcademicCalendar2026(institution, country) : null,
    [institution, country]
  );

  const costBreakdown = useMemo(
    () =>
      institution
        ? getInstitutionTuitionAndCostBreakdown(institution, country, CITY_LIVING_COSTS)
        : null,
    [institution, country]
  );

  if (!institution) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <SeoHead
          title="University Not Found — StudyAbroadFinder.com"
          description="Requested university profile was not found."
        />
        <h1 className="font-display font-bold text-2xl text-slate-950">University Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          No institution matches the slug &ldquo;{slug}&rdquo;.
        </p>
        <Link
          to="/universities"
          className="mt-6 inline-flex items-center px-4 py-2 bg-blue-700 text-white rounded-lg text-sm font-semibold"
        >
          Browse All Universities
        </Link>
      </div>
    );
  }

  const gscOverride = getGscSeoOverride(`/universities/${institution.slug}`);
  const seoOverride = UNIVERSITY_SEO_OVERRIDES[institution.slug];
  const snapshot = UNIVERSITY_SNAPSHOTS[institution.slug];
  const quickFacts = buildUniversityQuickFacts(
    institution,
    country,
    costBreakdown
      ? { low: costBreakdown.annualTotalUsdLow, high: costBreakdown.annualTotalUsdHigh }
      : undefined
  );

  const uniFaqs = gscOverride
    ? gscOverride.faqs
    : [
        {
          question: `What are the tuition fees and 4-year total study costs at ${institution.name} for international and Indian students in 2026–2027?`,
          answer: costBreakdown
            ? `Estimated 1-year total cost (tuition + living in ${institution.city}): US$${costBreakdown.annualTotalUsdLow.toLocaleString()}–$${costBreakdown.annualTotalUsdHigh.toLocaleString()} (₹${costBreakdown.annualTotalInrLakhsLow}L–₹${costBreakdown.annualTotalInrLakhsHigh}L INR). Estimated 2-year Master’s total: US$${costBreakdown.twoYearMastersUsdLow.toLocaleString()}–$${costBreakdown.twoYearMastersUsdHigh.toLocaleString()} (₹${costBreakdown.twoYearMastersInrLakhsLow}L–₹${costBreakdown.twoYearMastersInrLakhsHigh}L). Estimated 4-year Bachelor’s total: US$${costBreakdown.fourYearTotalUsdLow.toLocaleString()}–$${costBreakdown.fourYearTotalUsdHigh.toLocaleString()} (₹${costBreakdown.fourYearTotalInrLakhsLow}L–₹${costBreakdown.fourYearTotalInrLakhsHigh}L). Verify exact programme fees on ${costBreakdown.officialTuitionSourceUrl}.`
            : `Verify official tuition fee schedules directly on ${institution.officialWebsite}.`,
        },
        {
          question: `What is the 2026–2027 academic calendar and application deadline for ${institution.name}?`,
          answer: calendarSummary
            ? `${calendarSummary.semesterStructure}. ${calendarSummary.term1Window}. ${calendarSummary.term2Window}. International application window: ${calendarSummary.internationalApplicationWindow}.`
            : `Check official intake windows on ${institution.admissionsPortalUrl ?? institution.officialWebsite}.`,
        },
        {
          question: `What are the admission requirements, English proficiency scores, and scholarships at ${institution.name}?`,
          answer: `${institution.name} evaluates recognized secondary diplomas (Bachelor's) or accredited undergraduate degrees (Master's/PhD) plus IELTS/TOEFL proficiency per programme. ${scholarships.length > 0 ? `Eligible international applicants can also apply for ${scholarships.slice(0, 3).map((s) => s.name).join(', ')}.` : `Check merit scholarships and financial aid on ${institution.admissionsPortalUrl ?? institution.officialWebsite}.`}`,
        },
        {
          question: `Is ${institution.name} officially accredited in ${country?.name ?? institution.countryId}, and what visa pathway applies?`,
          answer: `Yes. ${institution.name} (${institution.city}, established ${institution.establishmentYear}) is a ${institution.publicOrPrivate.toLowerCase()} ${institution.institutionType.toLowerCase()} accredited under ${institution.accreditationAuthority} (${institution.qualificationFrameworkLevel}). Admitted international students apply via ${country?.immigrationAuthority.name ?? 'the host national immigration authority'}.`,
        },
      ];

  const localizedSeo = buildLocalizedEntitySeo({
    kind: 'university',
    name: institution.name,
    locale,
    englishTitle:
      gscOverride?.title ??
      seoOverride?.title ??
      `${institution.name} Tuition Fees, Acceptance Rate, Deadlines & Scholarships (2026)`,
    englishDescription:
      gscOverride?.description ??
      seoOverride?.description ??
      `${institution.name} (${institution.city}, ${country?.name ?? ''}) 2026: ${costBreakdown ? `est. US$${costBreakdown.annualTotalUsdLow.toLocaleString()}–$${costBreakdown.annualTotalUsdHigh.toLocaleString()}/yr total (₹${costBreakdown.annualTotalInrLakhsLow}L–₹${costBreakdown.annualTotalInrLakhsHigh}L), ` : ''}${calendarSummary ? `${calendarSummary.internationalApplicationWindow}, ` : ''}holistic admission selectivity, scholarships & ${courses.length} verified courses.`,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={localizedSeo.title}
        description={localizedSeo.description}
        canonicalPath={`/universities/${institution.slug}`}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
              { '@type': 'ListItem', position: 2, name: 'Universities', item: 'https://www.studyabroadfinder.com/universities' },
              { '@type': 'ListItem', position: 3, name: institution.name, item: `https://www.studyabroadfinder.com/universities/${institution.slug}` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'EducationalOrganization',
            additionalType: 'https://schema.org/CollegeOrUniversity',
            name: institution.name,
            url: institution.officialWebsite,
            foundingDate: String(institution.establishmentYear),
            address: {
              '@type': 'PostalAddress',
              addressLocality: institution.city,
              addressRegion: institution.stateOrRegion,
              addressCountry: institution.countryId,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: uniFaqs.map((f) => ({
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
        <Link to="/universities" className="hover:underline">{ui.universities}</Link>
        <span className="mx-1.5">/</span>
        <span className="text-slate-900">{institution.name}</span>
      </nav>

      {/* Header */}
      <div className="mt-4 border-b border-slate-200 pb-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">
              {locale === 'en'
                ? (gscOverride?.h1 ??
                  seoOverride?.h1 ??
                  `${institution.name} Tuition Fees, Acceptance Rate, Deadlines & Scholarships (2026)`)
                : institution.name}
            </h1>
            <VerificationBadge status={institution.verificationStatus} />
          </div>
          {locale !== 'en' && (
            <p className="mt-1.5 text-sm font-medium text-blue-800">
              {ui.universitySubtitle(institution.name, institution.city, country?.name ?? institution.countryId)}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 font-mono tabular-nums">
            <span className="font-sans">
              {institution.city}, {institution.stateOrRegion} ({country?.name})
            </span>
            <span>·</span>
            <span>Est. {institution.establishmentYear}</span>
            <span>·</span>
            <span className="font-sans">{institution.publicOrPrivate} ({institution.institutionType})</span>
            <span>·</span>
            <span>Verified: {institution.lastVerifiedDate ?? 'Pending'}</span>
          </div>
          <p className="mt-4 text-sm sm:text-base text-slate-700 max-w-3xl leading-relaxed">
            {institution.overview}
          </p>
        </div>

        <div className="flex flex-col gap-2 shrink-0 min-w-[220px]">
          <a
            href={institution.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg"
          >
            <span>Official Website</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          {institution.admissionsPortalUrl && (
            <a
              href={institution.admissionsPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold rounded-lg"
            >
              <span>Admissions Portal</span>
              <ExternalLink className="w-4 h-4" />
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
        title={`${institution.name} — 2026 Cost & Visa Snapshot`}
        facts={quickFacts}
      />

      {snapshot && <SnapshotCard snapshot={snapshot} />}

      {/* Accreditation Evidence */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-slate-200 rounded-lg p-5 bg-white">
          <p className="text-xs font-semibold text-slate-500">Accreditation & Regulator Authority</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">{institution.accreditationAuthority}</p>
          {country?.educationRegulator.url && (
            <a
              href={country.educationRegulator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
            >
              <span>Verify on {country.name} national register</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>

        <div className="border border-slate-200 rounded-lg p-5 bg-white">
          <p className="text-xs font-semibold text-slate-500">Qualification Framework Level</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">{institution.qualificationFrameworkLevel}</p>
          {country && (
            <Link
              to={`/countries/${country.slug}`}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
            >
              <span>View {country.name} Visa & Study Guide →</span>
            </Link>
          )}
        </div>
      </section>

      {/* International & Indian Student Fee Breakdown + 4-Year Total Cost Estimator */}
      {costBreakdown && (
        <section className="mt-8 border border-slate-200 rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-semibold text-lg text-slate-950 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
                <span>
                  International &amp; Indian Student Fee Breakdown + 4-Year Total Cost Estimator (2026–2027)
                </span>
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Combined tuition + verified {institution.city} student living costs in USD and Indian Rupees (INR Lakhs), cross-referenced with official fee schedules.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={costBreakdown.officialTuitionSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-md"
              >
                <span>Official Tuition Schedule</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                to="/tools"
                className="inline-flex items-center gap-1 px-3 py-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-md"
              >
                <span>Open Interactive Budget Calculator →</span>
              </Link>
            </div>
          </div>

          <div className="p-5 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/70">
                <p className="text-xs font-mono font-semibold text-slate-500 uppercase">
                  1-Year Total (Tuition + Living)
                </p>
                <p className="mt-1.5 font-display font-bold text-xl text-slate-950 tabular-nums">
                  US${costBreakdown.annualTotalUsdLow.toLocaleString()} – ${costBreakdown.annualTotalUsdHigh.toLocaleString()}
                </p>
                <p className="mt-1 text-xs font-mono font-semibold text-blue-800 tabular-nums">
                  Indian Student Benchmark: ₹{costBreakdown.annualTotalInrLakhsLow}L – ₹{costBreakdown.annualTotalInrLakhsHigh}L INR / year
                </p>
              </div>

              <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/70">
                <p className="text-xs font-mono font-semibold text-slate-500 uppercase">
                  2-Year Master’s Total Cost Estimate
                </p>
                <p className="mt-1.5 font-display font-bold text-xl text-slate-950 tabular-nums">
                  US${costBreakdown.twoYearMastersUsdLow.toLocaleString()} – ${costBreakdown.twoYearMastersUsdHigh.toLocaleString()}
                </p>
                <p className="mt-1 text-xs font-mono font-semibold text-blue-800 tabular-nums">
                  Indian Student Benchmark: ₹{costBreakdown.twoYearMastersInrLakhsLow}L – ₹{costBreakdown.twoYearMastersInrLakhsHigh}L INR (2 yrs)
                </p>
              </div>

              <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/70">
                <p className="text-xs font-mono font-semibold text-slate-500 uppercase">
                  4-Year Bachelor’s Total Cost Estimate
                </p>
                <p className="mt-1.5 font-display font-bold text-xl text-slate-950 tabular-nums">
                  US${costBreakdown.fourYearTotalUsdLow.toLocaleString()} – ${costBreakdown.fourYearTotalUsdHigh.toLocaleString()}
                </p>
                <p className="mt-1 text-xs font-mono font-semibold text-blue-800 tabular-nums">
                  Indian Student Benchmark: ₹{costBreakdown.fourYearTotalInrLakhsLow}L – ₹{costBreakdown.fourYearTotalInrLakhsHigh}L INR (4 yrs)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm border-t border-slate-200 pt-4">
              <div>
                <p className="font-semibold text-slate-900">
                  Host Country Tuition Policy ({costBreakdown.currencyCode})
                </p>
                <p className="mt-1 text-slate-600 leading-relaxed">
                  {costBreakdown.annualTuitionRangeText}
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">
                  Verified Student Living Budget ({institution.city})
                </p>
                <p className="mt-1 text-slate-600 leading-relaxed">
                  {costBreakdown.annualLivingRangeLocalText}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2026–2027 Academic Calendar & Intake Timelines */}
      {calendarSummary && (
        <section className="mt-8 border border-slate-200 rounded-lg overflow-hidden bg-white">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-semibold text-lg text-slate-950 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
                <span>2026–2027 Academic Calendar &amp; International Intake Timeline</span>
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Official semester dates, application windows, and examination schedules for {institution.name}.
              </p>
            </div>
            <a
              href={calendarSummary.officialCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-xs font-semibold rounded-md shrink-0"
            >
              <span>Official Registrar Calendar &amp; Admissions</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <dl className="divide-y divide-slate-100 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
              <dt className="font-semibold text-slate-600">Academic Calendar Structure</dt>
              <dd className="sm:col-span-2 text-slate-900">{calendarSummary.semesterStructure}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
              <dt className="font-semibold text-slate-600">Term 1 / Main Intake Window</dt>
              <dd className="sm:col-span-2 text-slate-900">{calendarSummary.term1Window}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
              <dt className="font-semibold text-slate-600">Term 2 / Second Semester Window</dt>
              <dd className="sm:col-span-2 text-slate-900">{calendarSummary.term2Window}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
              <dt className="font-semibold text-slate-600">2026–2027 Application Deadlines</dt>
              <dd className="sm:col-span-2 text-slate-900 font-medium">{calendarSummary.internationalApplicationWindow}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3">
              <dt className="font-semibold text-slate-600">Exams, Breaks &amp; Visa Pre-Enrollment</dt>
              <dd className="sm:col-span-2 text-slate-700">{calendarSummary.examAndBreakNotes}</dd>
            </div>
          </dl>
        </section>
      )}

      {/* Campuses Table */}
      <section className="mt-8 border border-slate-200 rounded-lg overflow-hidden bg-white">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-display font-semibold text-lg text-slate-950">
            Campuses ({campuses.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-3 px-4">Campus Name</th>
                <th className="py-3 px-4">City / Location</th>
                <th className="py-3 px-4">Classification</th>
                <th className="py-3 px-4">Official Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {campuses.map((camp) => (
                <tr key={camp.id}>
                  <td className="py-3 px-4 font-medium text-slate-900">{camp.name}</td>
                  <td className="py-3 px-4 text-slate-600">{camp.city}</td>
                  <td className="py-3 px-4 text-xs text-slate-600">{camp.campusType}</td>
                  <td className="py-3 px-4">
                    <a
                      href={camp.officialCampusUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      <span>Campus Page</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Official Prospectus & Fee Schedule Links Table */}
      <section className="mt-8 border border-slate-200 rounded-lg overflow-hidden bg-white">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-display font-semibold text-lg text-slate-950">
            Official Prospectus, Fee Schedule & Calendar Links
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Direct external links to official university portals (no hosted PDFs).
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-3 px-4">Document / Portal Type</th>
                <th className="py-3 px-4">Academic Year</th>
                <th className="py-3 px-4">Link Status</th>
                <th className="py-3 px-4">Last Checked</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {docLinks.map((doc) => (
                <tr key={doc.id}>
                  <td className="py-3 px-4 font-medium text-slate-900">{doc.documentType}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-600">{doc.academicYear}</td>
                  <td className="py-3 px-4">
                    <VerificationBadge
                      status={doc.status === 'WORKING' ? 'OFFICIALLY_VERIFIED' : 'AWAITING_VERIFICATION'}
                      compact
                    />
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-500">{doc.lastCheckedDate}</td>
                  <td className="py-3 px-4 text-right">
                    {doc.externalUrl ? (
                      <a
                        href={doc.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                      >
                        <span>Open Official URL</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-xs text-amber-800">Awaiting Official Verification</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AdSlot slotId={`uni-${institution.id}-inline`} format="inline" />

      {/* Searchable Course Catalogue */}
      <section className="mt-8 border border-slate-200 rounded-lg overflow-hidden bg-white">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display font-semibold text-lg text-slate-950">
            Verified Course Catalogue ({courses.length})
          </h2>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute start-3 top-2.5 pointer-events-none" />
            <input
              type="search"
              value={courseSearch}
              onChange={(e) => setCourseSearch(e.target.value)}
              placeholder="Filter courses..."
              aria-label="Filter university courses"
              className="w-full h-9 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-xs"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-3 px-4">Programme Title</th>
                <th className="py-3 px-4">Level</th>
                <th className="py-3 px-4">Field</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">International Fee</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courses.map((crs) => (
                <tr key={crs.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-medium text-slate-950">
                    <Link to={`/courses/${crs.slug}`} className="hover:text-blue-700">
                      {crs.title}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600">{crs.degreeLevel} ({crs.awardType})</td>
                  <td className="py-3 px-4 text-xs text-slate-600">{crs.fieldOfStudy}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-600">{crs.durationLabel}</td>
                  <td className="py-3 px-4 text-xs text-slate-600">{crs.internationalFee}</td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      to={`/courses/${crs.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      <span>Course Guide</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Linked Host-Country Scholarships */}
      {scholarships.length > 0 && (
        <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-white">
          <h2 className="font-display font-semibold text-lg text-slate-950">
            Host-Country Scholarships ({country?.name})
          </h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {scholarships.map((s) => (
              <div key={s.id} className="border border-slate-200 rounded-md p-4 bg-slate-50/50">
                <div className="flex items-center justify-between gap-2">
                  <Link to={`/scholarships/${s.slug}`} className="font-semibold text-sm text-slate-950 hover:text-blue-700">
                    {s.name}
                  </Link>
                  <span className="text-xs font-mono text-slate-500">{s.fundingType.replace('_', ' ')}</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">{s.tuitionCoverage}</p>
                <div className="mt-2 flex items-center justify-between text-xs font-semibold">
                  <Link to={`/scholarships/${s.slug}`} className="text-blue-700 hover:underline">
                    View Scholarship →
                  </Link>
                  <a href={s.officialApplicationUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:underline inline-flex items-center gap-1">
                    <span>Official Site</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Cross-Linked Host Country Guides, Contextual Study Guides & Sibling Universities */}
      <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-slate-50 space-y-5">
        <div>
          <h2 className="font-display font-semibold text-base text-slate-950">
            Admissions, Tuition, Scholarships &amp; Visa Preparation Guides for {institution.name}
          </h2>
          <p className="mt-0.5 text-xs text-slate-600">
            Official-source preparation guides covering transcript evaluation, language waivers, tuition scholarships, and post-study work rules in {country?.name ?? institution.countryId}.
          </p>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {contextualGuideLinks.map((item) => (
              <Link
                key={item.guide.slug}
                to={`/guides/${item.guide.slug}`}
                className="p-3 rounded-md bg-white border border-slate-200 hover:border-blue-300 flex items-start justify-between gap-2"
              >
                <div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-blue-800">
                    <BookOpen className="w-3 h-3" aria-hidden="true" />
                    {item.sectionLabel} · Guide #{item.guide.number}
                  </span>
                  <p className="mt-0.5 font-semibold text-slate-950 hover:text-blue-700">
                    {item.anchorText}
                  </p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-1" />
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200">
          <h3 className="font-display font-semibold text-sm text-slate-950">
            Host Country Visa, Cost &amp; Post-Study Calculators ({country?.name ?? institution.countryId})
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2.5 text-xs font-semibold">
            {country && (
              <Link to={`/countries/${country.slug}`} className="px-3 py-1.5 rounded bg-white border border-slate-200 text-blue-700 hover:border-blue-300">
                Study in {country.name} Hub →
              </Link>
            )}
            <Link to="/visa/proof-of-funds" className="px-3 py-1.5 rounded bg-white border border-slate-200 text-blue-700 hover:border-blue-300">
              Proof of Funds Calculator →
            </Link>
            <Link to="/costs" className="px-3 py-1.5 rounded bg-white border border-slate-200 text-blue-700 hover:border-blue-300">
              Living Costs in {country?.name ?? institution.city} →
            </Link>
            <Link to="/post-study-work" className="px-3 py-1.5 rounded bg-white border border-slate-200 text-blue-700 hover:border-blue-300">
              Post-Study Work Rights →
            </Link>
          </div>
        </div>

        {siblingUniversities.length > 0 && (
          <div className="pt-3 border-t border-slate-200">
            <h3 className="font-display font-semibold text-sm text-slate-950">
              Other Accredited Universities in {country?.name}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
              {siblingUniversities.map((sib) => (
                <Link
                  key={sib.id}
                  to={`/universities/${sib.slug}`}
                  className="px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-800 hover:text-blue-700"
                >
                  {sib.name} ({sib.city}) →
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <FaqSection
        title={`Frequently Asked Questions — ${institution.name} (2026–2027)`}
        subtitle={`Verified answers on tuition fees, admission requirements, intake deadlines, scholarships, and accreditation for ${institution.name}.`}
        faqs={uniFaqs}
      />

      <SisterVisaNotice
        countryId={institution.countryId}
        countryName={country?.name ?? institution.countryId}
        className="mt-6"
      />
    </div>
  );
}
