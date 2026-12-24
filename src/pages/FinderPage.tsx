import { useMemo, useState } from 'react';
import { ExternalLink, Filter, RotateCcw, Search } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import {
  INSTITUTIONS_BY_ID,
  VERIFIED_COURSES,
  VERIFIED_INSTITUTIONS,
} from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { LANGUAGE_RULES } from '@/src/data/immigration/languageRules';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { FaqSection } from '@/src/components/FaqSection';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import type { CourseRecord, LanguageRuleRecord, VerificationStatus } from '@/src/types/education';

type EntityTab = 'ALL' | 'COURSES' | 'UNIVERSITIES' | 'SCHOLARSHIPS' | 'COUNTRIES';
type TuitionFilter = 'ALL' | 'PUBLIC_LOW_OR_FREE' | 'SCHOLARSHIP_AVAILABLE';
type DurationFilter = 'ALL' | 'SHORT' | 'MEDIUM' | 'LONG';

const SUBJECTS: Array<CourseRecord['fieldOfStudy']> = [
  'Computer Science',
  'Data Science & AI',
  'Engineering',
  'Business / MBA',
  'Finance',
  'Public Health',
  'Biotechnology',
  'Renewable Energy',
  'Law',
  'Architecture',
  'Humanities & Social Sciences',
];

export function FinderPage() {
  const { search, locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const initialQ = new URLSearchParams(search).get('q') ?? '';

  const [q, setQ] = useState(initialQ);
  const [tab, setTab] = useState<EntityTab>('ALL');
  const [countryId, setCountryId] = useState('ALL');
  const [subject, setSubject] = useState<'ALL' | CourseRecord['fieldOfStudy']>('ALL');
  const [degreeLevel, setDegreeLevel] = useState<'ALL' | 'Bachelor' | 'Master' | 'Doctorate'>('ALL');
  const [tuitionFilter, setTuitionFilter] = useState<TuitionFilter>('ALL');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('ALL');
  const [moiFilter, setMoiFilter] = useState<'ALL' | LanguageRuleRecord['moiWaiverAccepted']>('ALL');
  const [intakeFilter, setIntakeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | VerificationStatus>('ALL');

  const languageByCountry = useMemo(
    () => Object.fromEntries(LANGUAGE_RULES.map((l) => [l.countryId, l])),
    []
  );

  const scholarshipCountryIds = useMemo(
    () => new Set(VERIFIED_SCHOLARSHIPS.map((s) => s.countryId)),
    []
  );

  const lowTuitionCountryIds = useMemo(() => new Set(['DE', 'FR', 'IT', 'ES', 'MY', 'CN', 'RU']), []);

  const matchesMoiCountry = (cId: string) => {
    if (moiFilter === 'ALL') return true;
    const langRule = languageByCountry[cId];
    return langRule ? langRule.moiWaiverAccepted === moiFilter : false;
  };

  const resetFilters = () => {
    setQ('');
    setCountryId('ALL');
    setSubject('ALL');
    setDegreeLevel('ALL');
    setTuitionFilter('ALL');
    setDurationFilter('ALL');
    setMoiFilter('ALL');
    setIntakeFilter('ALL');
    setStatusFilter('ALL');
  };

  const matchedCourses = useMemo(() => {
    const query = q.trim().toLowerCase();
    return VERIFIED_COURSES.filter((course) => {
      if (countryId !== 'ALL' && course.countryId !== countryId) return false;
      if (subject !== 'ALL' && course.fieldOfStudy !== subject) return false;
      if (degreeLevel !== 'ALL' && course.degreeLevel !== degreeLevel) return false;
      if (statusFilter !== 'ALL' && course.verificationStatus !== statusFilter) return false;
      if (!matchesMoiCountry(course.countryId)) return false;

      if (durationFilter === 'SHORT' && course.durationMonths > 12) return false;
      if (durationFilter === 'MEDIUM' && (course.durationMonths < 13 || course.durationMonths > 24)) return false;
      if (durationFilter === 'LONG' && course.durationMonths <= 24) return false;

      if (intakeFilter !== 'ALL') {
        const hitIntake = course.intakes.some((i) =>
          i.toLowerCase().includes(intakeFilter.toLowerCase())
        );
        if (!hitIntake) return false;
      }

      if (tuitionFilter === 'PUBLIC_LOW_OR_FREE') {
        const feeLower = course.internationalFee.toLowerCase();
        const isLow =
          lowTuitionCountryIds.has(course.countryId) ||
          feeLower.includes('€0') ||
          feeLower.includes('free') ||
          feeLower.includes('€170') ||
          feeLower.includes('€243') ||
          feeLower.includes('€377');
        if (!isLow) return false;
      }
      if (tuitionFilter === 'SCHOLARSHIP_AVAILABLE' && !scholarshipCountryIds.has(course.countryId)) {
        return false;
      }

      if (query) {
        const inst = INSTITUTIONS_BY_ID[course.institutionId];
        const country = COUNTRIES_BY_ID[course.countryId];
        const hit =
          course.title.toLowerCase().includes(query) ||
          course.fieldOfStudy.toLowerCase().includes(query) ||
          course.awardType.toLowerCase().includes(query) ||
          (inst?.name.toLowerCase().includes(query) ?? false) ||
          (country?.name.toLowerCase().includes(query) ?? false);
        if (!hit) return false;
      }
      return true;
    });
  }, [
    q,
    countryId,
    subject,
    degreeLevel,
    tuitionFilter,
    durationFilter,
    moiFilter,
    intakeFilter,
    statusFilter,
    lowTuitionCountryIds,
    scholarshipCountryIds,
  ]);

  const matchedUniversities = useMemo(() => {
    const query = q.trim().toLowerCase();
    return VERIFIED_INSTITUTIONS.filter((inst) => {
      if (countryId !== 'ALL' && inst.countryId !== countryId) return false;
      if (statusFilter !== 'ALL' && inst.verificationStatus !== statusFilter) return false;
      if (!matchesMoiCountry(inst.countryId)) return false;
      if (tuitionFilter === 'PUBLIC_LOW_OR_FREE' && (inst.publicOrPrivate !== 'Public' || !lowTuitionCountryIds.has(inst.countryId))) {
        return false;
      }
      if (tuitionFilter === 'SCHOLARSHIP_AVAILABLE' && !scholarshipCountryIds.has(inst.countryId)) {
        return false;
      }
      if (query) {
        const c = COUNTRIES_BY_ID[inst.countryId];
        const hit =
          inst.name.toLowerCase().includes(query) ||
          inst.city.toLowerCase().includes(query) ||
          inst.accreditationAuthority.toLowerCase().includes(query) ||
          (c?.name.toLowerCase().includes(query) ?? false);
        if (!hit) return false;
      }
      return true;
    });
  }, [q, countryId, tuitionFilter, moiFilter, statusFilter, lowTuitionCountryIds, scholarshipCountryIds]);

  const matchedScholarships = useMemo(() => {
    const query = q.trim().toLowerCase();
    return VERIFIED_SCHOLARSHIPS.filter((s) => {
      if (countryId !== 'ALL' && s.countryId !== countryId) return false;
      if (degreeLevel !== 'ALL' && !s.studyLevels.includes(degreeLevel)) return false;
      if (statusFilter !== 'ALL' && s.verificationStatus !== statusFilter) return false;
      if (!matchesMoiCountry(s.countryId)) return false;
      if (intakeFilter !== 'ALL' && !s.typicalDeadlineWindow.toLowerCase().includes(intakeFilter.toLowerCase())) {
        return false;
      }
      if (query) {
        const hit =
          s.name.toLowerCase().includes(query) ||
          s.provider.toLowerCase().includes(query) ||
          s.hostCountry.toLowerCase().includes(query);
        if (!hit) return false;
      }
      return true;
    });
  }, [q, countryId, degreeLevel, moiFilter, intakeFilter, statusFilter]);

  const matchedCountries = useMemo(() => {
    const query = q.trim().toLowerCase();
    return ALL_COUNTRIES.filter((c) => {
      if (countryId !== 'ALL' && c.id !== countryId) return false;
      if (statusFilter !== 'ALL' && c.verificationStatus !== statusFilter) return false;
      if (!matchesMoiCountry(c.id)) return false;
      if (tuitionFilter === 'PUBLIC_LOW_OR_FREE' && !lowTuitionCountryIds.has(c.id)) return false;
      if (tuitionFilter === 'SCHOLARSHIP_AVAILABLE' && !scholarshipCountryIds.has(c.id)) return false;
      if (query) {
        const hit =
          c.name.toLowerCase().includes(query) ||
          c.region.toLowerCase().includes(query) ||
          c.educationRegulator.name.toLowerCase().includes(query) ||
          c.id.toLowerCase().includes(query);
        if (!hit) return false;
      }
      return true;
    });
  }, [q, countryId, tuitionFilter, moiFilter, statusFilter, lowTuitionCountryIds, scholarshipCountryIds]);

  const totalMatches =
    matchedCourses.length +
    matchedUniversities.length +
    matchedScholarships.length +
    matchedCountries.length;

  const gscOverride = getGscSeoOverride('/finder');
  const hubMeta = getLocalizedHubMeta('finder', locale, {
    title: gscOverride?.title ?? 'Unified Global Study Abroad Search & Filter (Module 01) — StudyAbroadFinder.com',
    description: gscOverride?.description ?? `Search across ${ALL_COUNTRIES.length} countries, ${VERIFIED_INSTITUTIONS.length} verified universities, ${VERIFIED_COURSES.length} official degree courses, and ${VERIFIED_SCHOLARSHIPS.length} scholarships by subject, degree level, tuition model, duration, MOI waiver, and verification status.`,
    h1: gscOverride?.h1 ?? 'Unified Study Abroad Search & Discovery Engine',
    subtitle: `Filter all ${ALL_COUNTRIES.length} countries, ${VERIFIED_INSTITUTIONS.length} accredited universities, ${VERIFIED_COURSES.length} degree courses, and ${VERIFIED_SCHOLARSHIPS.length} scholarships in one verified search interface.`,
  });

  const jsonLd: Array<Record<string, unknown>> = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
        { '@type': 'ListItem', position: 2, name: 'Study Finder', item: 'https://www.studyabroadfinder.com/finder' },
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
        canonicalPath="/finder"
        jsonLd={jsonLd}
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> / Module 01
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
      </div>

      {/* Multi-Filter Grid */}
      <section aria-label="Search filters" className="mt-6 border border-slate-200 rounded-lg bg-slate-50 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Filter className="w-3.5 h-3.5" aria-hidden="true" />
            <span>9 Precision Filters (Zero Sponsored Ranking)</span>
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute start-3 top-3 pointer-events-none" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="University, course, country, scholarship..."
              aria-label="Keyword search"
              className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
            />
          </div>

          <select
            aria-label="Country"
            value={countryId}
            onChange={(e) => setCountryId(e.target.value)}
            className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All 249 Countries</option>
            {ALL_COUNTRIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
            ))}
          </select>

          <select
            aria-label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value as 'ALL' | CourseRecord['fieldOfStudy'])}
            className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Subjects / Disciplines</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            aria-label="Degree Level"
            value={degreeLevel}
            onChange={(e) => setDegreeLevel(e.target.value as 'ALL' | 'Bachelor' | 'Master' | 'Doctorate')}
            className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Degree Levels</option>
            <option value="Bachelor">Bachelor / Undergraduate</option>
            <option value="Master">Master / Postgraduate</option>
            <option value="Doctorate">Doctorate / PhD</option>
          </select>

          <select
            aria-label="Tuition or funding model"
            value={tuitionFilter}
            onChange={(e) => setTuitionFilter(e.target.value as TuitionFilter)}
            className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">Any Tuition / Budget Model</option>
            <option value="PUBLIC_LOW_OR_FREE">Low / Free Public Tuition Countries</option>
            <option value="SCHOLARSHIP_AVAILABLE">National Scholarships Indexed</option>
          </select>

          <select
            aria-label="Course duration"
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value as DurationFilter)}
            className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">Any Study Duration</option>
            <option value="SHORT">Up to 12 Months (1-Year Master’s)</option>
            <option value="MEDIUM">13–24 Months (2-Year Track)</option>
            <option value="LONG">Over 24 Months (Bachelor’s / PhD)</option>
          </select>

          <select
            aria-label="IELTS or MOI waiver policy"
            value={moiFilter}
            onChange={(e) => setMoiFilter(e.target.value as 'ALL' | LanguageRuleRecord['moiWaiverAccepted'])}
            className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">Any IELTS / MOI Policy</option>
            <option value="CASE_BY_CASE">MOI Waiver Case-by-Case</option>
            <option value="LIMITED">Limited MOI Acceptance</option>
            <option value="NOT_ACCEPTED_FOR_VISA">Test Mandatory (No Visa MOI Waiver)</option>
          </select>

          <select
            aria-label="Verification status and intake"
            value={`${statusFilter}::${intakeFilter}`}
            onChange={(e) => {
              const [st, ink] = e.target.value.split('::');
              setStatusFilter(st as 'ALL' | VerificationStatus);
              setIntakeFilter(ink);
            }}
            className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL::ALL">All Intakes &amp; Statuses</option>
            <option value="OFFICIALLY_VERIFIED::ALL">Officially Verified Records Only</option>
            <option value="ALL::September">September / Autumn Intake</option>
            <option value="ALL::January">January / Spring Intake</option>
            <option value="ALL::October">October Intake</option>
            <option value="AWAITING_VERIFICATION::ALL">Awaiting Official Verification (Tier-3)</option>
          </select>
        </div>
      </section>

      {/* Live Result Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        {(
          [
            ['ALL', `All Results (${totalMatches})`],
            ['COURSES', `Courses (${matchedCourses.length})`],
            ['UNIVERSITIES', `Universities (${matchedUniversities.length})`],
            ['SCHOLARSHIPS', `Scholarships (${matchedScholarships.length})`],
            ['COUNTRIES', `Countries (${matchedCountries.length})`],
          ] as Array<[EntityTab, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`px-3.5 py-2 rounded-md text-xs font-semibold tabular-nums whitespace-nowrap border ${
              tab === key
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {totalMatches > 0 && <AdSlot slotId="mod-01-inline" format="inline" />}

      <div className="mt-6 space-y-10">
        {/* Courses Block */}
        {(tab === 'ALL' || tab === 'COURSES') && matchedCourses.length > 0 && (
          <section>
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-slate-950">
                Verified Degree Courses ({matchedCourses.length})
              </h2>
              <Link to="/courses" className="text-xs font-semibold text-blue-700 hover:underline">
                Full Course Directory →
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchedCourses.slice(0, tab === 'ALL' ? 12 : 60).map((course) => {
                const inst = INSTITUTIONS_BY_ID[course.institutionId];
                const country = COUNTRIES_BY_ID[course.countryId];
                return (
                  <article key={course.id} className="border border-slate-200 rounded-lg p-4 bg-white flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-mono text-slate-500">
                          {course.degreeLevel} · {country?.name ?? course.countryId}
                        </span>
                        <VerificationBadge status={course.verificationStatus} compact />
                      </div>
                      <Link
                        to={`/courses/${course.slug}`}
                        className="mt-1.5 block font-display font-semibold text-base text-slate-950 hover:text-blue-700"
                      >
                        {course.title}
                      </Link>
                      <p className="mt-1 text-xs text-slate-600">
                        {inst?.name ?? course.institutionId} · {course.durationLabel}
                      </p>
                      <p className="mt-2 text-xs font-medium text-slate-800 tabular-nums">
                        Int’l Fee: {course.internationalFee} ({course.academicYear})
                      </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-mono text-slate-500">Checked {course.lastVerifiedDate}</span>
                      <Link to={`/courses/${course.slug}`} className="font-semibold text-blue-700 hover:underline">
                        Syllabus &amp; Fee →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Universities Block */}
        {(tab === 'ALL' || tab === 'UNIVERSITIES') && matchedUniversities.length > 0 && (
          <section>
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-slate-950">
                Accredited Universities ({matchedUniversities.length})
              </h2>
              <Link to="/universities" className="text-xs font-semibold text-blue-700 hover:underline">
                Full 60-University Directory →
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchedUniversities.slice(0, tab === 'ALL' ? 9 : 60).map((inst) => {
                const country = COUNTRIES_BY_ID[inst.countryId];
                return (
                  <article key={inst.id} className="border border-slate-200 rounded-lg p-4 bg-white flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-mono text-slate-500">
                          {inst.city}, {country?.name ?? inst.countryId}
                        </span>
                        <VerificationBadge status={inst.verificationStatus} compact />
                      </div>
                      <Link
                        to={`/universities/${inst.slug}`}
                        className="mt-1.5 block font-display font-semibold text-base text-slate-950 hover:text-blue-700"
                      >
                        {inst.name}
                      </Link>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2">{inst.overview}</p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-mono text-slate-500">{inst.publicOrPrivate}</span>
                      <Link to={`/universities/${inst.slug}`} className="font-semibold text-blue-700 hover:underline">
                        Profile &amp; Links →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Scholarships Block */}
        {(tab === 'ALL' || tab === 'SCHOLARSHIPS') && matchedScholarships.length > 0 && (
          <section>
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-slate-950">
                Verified Scholarships &amp; Grants ({matchedScholarships.length})
              </h2>
              <Link to="/scholarships" className="text-xs font-semibold text-blue-700 hover:underline">
                All Scholarships →
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchedScholarships.slice(0, tab === 'ALL' ? 6 : 30).map((s) => (
                <article key={s.id} className="border border-slate-200 rounded-lg p-4 bg-white flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-mono text-blue-800">{s.hostCountry} · {s.fundingType.replace('_', ' ')}</span>
                      <VerificationBadge status={s.verificationStatus} compact />
                    </div>
                    <Link
                      to={`/scholarships/${s.slug}`}
                      className="mt-1.5 block font-display font-semibold text-base text-slate-950 hover:text-blue-700"
                    >
                      {s.name}
                    </Link>
                    <p className="mt-1 text-xs text-slate-600">{s.tuitionCoverage} · {s.livingStipend}</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Deadline: {s.typicalDeadlineWindow}</span>
                    <Link to={`/scholarships/${s.slug}`} className="font-semibold text-blue-700 hover:underline">
                      Eligibility →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Countries Block */}
        {(tab === 'ALL' || tab === 'COUNTRIES') && matchedCountries.length > 0 && (
          <section>
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-slate-950">
                Countries &amp; Jurisdictions ({matchedCountries.length})
              </h2>
              <Link to="/countries" className="text-xs font-semibold text-blue-700 hover:underline">
                Full 249-Country Directory →
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchedCountries.slice(0, tab === 'ALL' ? 9 : 60).map((c) => (
                <article key={c.id} className="border border-slate-200 rounded-lg p-4 bg-white flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/countries/${c.slug}`} className="font-display font-semibold text-base text-slate-950 hover:text-blue-700">
                        {c.name} ({c.id})
                      </Link>
                      <VerificationBadge status={c.verificationStatus} compact />
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{c.educationSystem.summary}</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    {c.educationRegulator.url ? (
                      <a
                        href={c.educationRegulator.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-blue-700 hover:underline truncate max-w-[180px]"
                      >
                        <span>{c.educationRegulator.name}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-slate-500 truncate max-w-[180px]">{c.educationRegulator.name}</span>
                    )}
                    <Link to={`/countries/${c.slug}`} className="font-semibold text-blue-700 hover:underline">
                      Guide →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {totalMatches === 0 && (
          <div className="border border-slate-200 rounded-lg p-10 text-center bg-slate-50">
            <p className="font-display font-bold text-lg text-slate-950">No exact records match all selected filters</p>
            <p className="mt-1 text-sm text-slate-600">
              Try widening your subject, duration, or MOI filter to view verified options.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-4 py-2 bg-blue-700 text-white rounded-md text-xs font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {gscOverride && (
        <FaqSection
          title="Frequently Asked Questions — Study Abroad Finder"
          faqs={gscOverride.faqs}
        />
      )}
    </div>
  );
}
