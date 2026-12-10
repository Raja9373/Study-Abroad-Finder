import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, HelpCircle, XCircle } from 'lucide-react';
import { ALL_COUNTRIES } from '@/src/data/countries/registry';
import { LANGUAGE_RULES } from '@/src/data/immigration/languageRules';
import { VERIFIED_COURSES, VERIFIED_INSTITUTIONS } from '@/src/data/institutions';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';

type EligibilityResultStatus =
  | 'Potentially Eligible'
  | 'More Information Required'
  | 'Not Eligible'
  | 'Awaiting Verification';

type GradeBand = 'high' | 'upper_mid' | 'mid' | 'low';
type SubjectBg = 'stem' | 'business' | 'life_sciences' | 'humanities_law';
type EnglishStatus = 'score_ready' | 'planning_test' | 'moi_only';

export function AdmissionsEligibilityPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [targetSlug, setTargetSlug] = useState('germany');
  const [level, setLevel] = useState<'Bachelor' | 'Master' | 'Doctorate'>('Master');
  const [gradeBand, setGradeBand] = useState<GradeBand>('upper_mid');
  const [subjectBg, setSubjectBg] = useState<SubjectBg>('stem');
  const [studyGapYears, setStudyGapYears] = useState<'0-1' | '2-3' | '4+'>('0-1');
  const [backlogs, setBacklogs] = useState<'0' | '1-4' | '5+_active'>('0');
  const [englishStatus, setEnglishStatus] = useState<EnglishStatus>('score_ready');

  const country = useMemo(
    () => ALL_COUNTRIES.find((c) => c.slug === targetSlug) ?? ALL_COUNTRIES[0],
    [targetSlug]
  );

  const langRule = useMemo(
    () => LANGUAGE_RULES.find((l) => l.countryId === country.id) ?? null,
    [country.id]
  );

  const matchingCourses = useMemo(() => {
    const fieldMap: Record<SubjectBg, string[]> = {
      stem: ['Computer Science', 'Data Science & AI', 'Engineering', 'Renewable Energy'],
      business: ['Business / MBA', 'Finance'],
      life_sciences: ['Biotechnology', 'Public Health'],
      humanities_law: ['Law', 'Architecture', 'Humanities & Social Sciences'],
    };
    const allowedFields = fieldMap[subjectBg];
    return VERIFIED_COURSES.filter(
      (c) => c.countryId === country.id && c.degreeLevel === level && allowedFields.includes(c.fieldOfStudy)
    );
  }, [country.id, level, subjectBg]);

  const instMap = useMemo(
    () => Object.fromEntries(VERIFIED_INSTITUTIONS.map((i) => [i.id, i])),
    []
  );

  const evaluation = useMemo((): {
    status: EligibilityResultStatus;
    headline: string;
    reasons: string[];
  } => {
    if (country.verificationStatus !== 'OFFICIALLY_VERIFIED') {
      return {
        status: 'Awaiting Verification',
        headline: `${country.name} programme-level admission thresholds are Awaiting Official Verification.`,
        reasons: [
          `This destination does not yet carry verified degree-level eligibility screening rules in our active index.`,
          `Consult ${country.educationRegulator.name} directly for recognized university admission standards.`,
        ],
      };
    }

    const reasons: string[] = [];

    if (backlogs === '5+_active') {
      return {
        status: 'Not Eligible',
        headline: 'Active or excessive unresolved backlogs typically block unconditional degree admission.',
        reasons: [
          'Accredited universities require completion of prerequisite secondary or undergraduate degrees without active unresolved fail backlogs.',
          'Complete all pending examinations and obtain an official consolidated transcript before applying.',
        ],
      };
    }

    if (gradeBand === 'low' && (level === 'Master' || level === 'Doctorate')) {
      return {
        status: 'Not Eligible',
        headline: 'Below 60% / 2.6 GPA rarely satisfies flagship Master’s or Doctorate minimums.',
        reasons: [
          `Most verified ${country.name} postgraduate programmes require the equivalent of at least a 2:1 / B average (~65–75%+ or GPA 3.0+) or an accredited bridging diploma.`,
          'Consider accredited graduate diploma / qualifying year pathways or confirm institutional minimum GPA scales.',
        ],
      };
    }

    let needsInfo = false;

    if (gradeBand === 'mid') {
      needsInfo = true;
      reasons.push(
        `A 60%–69% (2.6–2.9 GPA) band sits near the lower cutoff for competitive ${country.name} universities; confirm exact grade conversion (e.g., German Bavarian formula, UK NARIC/Ecctis, or WES).`
      );
    } else if (gradeBand === 'low') {
      needsInfo = true;
      reasons.push(
        'Sub-60% secondary credentials typically require an accredited Foundation / Pathway year before direct Bachelor’s entry.'
      );
    } else {
      reasons.push(
        `Academic standing (${gradeBand === 'high' ? '85%+ / 3.7+ GPA' : '70%–84% / 3.0–3.6 GPA'}) aligns with typical ${country.name} ${level} admissions baselines.`
      );
    }

    if (backlogs === '1-4') {
      needsInfo = true;
      reasons.push(
        '1–4 cleared backlogs: accepted by many universities once cleared, though selective German, Dutch, and Swiss departments enforce strict credit/attempt limits.'
      );
    } else {
      reasons.push('Zero backlogs meets clean transcript screening across verified faculties.');
    }

    if (studyGapYears === '4+') {
      needsInfo = true;
      reasons.push(
        'A 4+ year study gap triggers mandatory genuine-student / work-experience documentation reviews for both university admissions and visa officers (especially AU, CA, UK, IE).'
      );
    } else if (studyGapYears === '2-3') {
      reasons.push(
        'A 2–3 year gap should be supported with continuous employment letters, tax records, or verified upskilling.'
      );
    }

    if (englishStatus === 'moi_only') {
      if (langRule?.moiWaiverAccepted === 'NOT_ACCEPTED_FOR_VISA' || langRule?.moiWaiverAccepted === 'LIMITED') {
        needsInfo = true;
        reasons.push(
          `MOI warning for ${country.name}: ${langRule.moiWaiverPolicy}`
        );
      } else {
        needsInfo = true;
        reasons.push(
          'MOI waivers are granted strictly case-by-case by individual faculties; obtain written confirmation before skipping IELTS/TOEFL.'
        );
      }
    } else if (englishStatus === 'planning_test') {
      needsInfo = true;
      reasons.push(
        langRule
          ? `Target official English score for ${country.name}: IELTS ${langRule.ieltsAcademic} or TOEFL iBT ${langRule.toeflIbt}.`
          : 'Complete an accepted standardized language test before unconditional offer issuance.'
      );
    } else {
      reasons.push('Holding an official standardized language test avoids conditional language holds.');
    }

    if (country.id === 'DE' && level === 'Bachelor') {
      reasons.push(
        'Germany Bachelor rule: Check Anabin H+ status and whether your secondary diploma grants direct entry (Direktzugang) or requires 1 year of Studienkolleg.'
      );
    }

    return {
      status: needsInfo ? 'More Information Required' : 'Potentially Eligible',
      headline: needsInfo
        ? `Conditional or additional verification required for ${country.name} (${level}).`
        : `Profile satisfies baseline ${country.name} ${level} screening criteria.`,
      reasons,
    };
  }, [backlogs, country, englishStatus, gradeBand, langRule, level, studyGapYears]);

  const statusMeta = {
    'Potentially Eligible': {
      cls: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      icon: CheckCircle2,
      iconCls: 'text-emerald-700',
    },
    'More Information Required': {
      cls: 'bg-amber-50 border-amber-200 text-amber-950',
      icon: HelpCircle,
      iconCls: 'text-amber-700',
    },
    'Not Eligible': {
      cls: 'bg-rose-50 border-rose-200 text-rose-950',
      icon: XCircle,
      iconCls: 'text-rose-700',
    },
    'Awaiting Verification': {
      cls: 'bg-slate-100 border-slate-300 text-slate-900',
      icon: AlertCircle,
      iconCls: 'text-slate-700',
    },
  }[evaluation.status];

  const StatusIcon = statusMeta.icon;

  const hubMeta = getLocalizedHubMeta('admissions-eligibility', locale, {
    title: 'Admission & Eligibility Checker (Module 04) — StudyAbroadFinder.com',
    description:
      'Deterministic academic eligibility screening across GPA bands, study gaps, backlogs, language tests, and verified Tier-1 national qualification frameworks.',
    h1: 'Admission & Eligibility Checker',
    subtitle:
      'Screen academic level, grade band, subject background, study gaps, backlogs, and English testing against verified national qualification rules — with transparent status flags and zero invented cutoffs.',
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/admissions/eligibility"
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

      {/* 7-Input Deterministic Checker */}
      <section className="mt-6 bg-slate-50 border border-slate-200 rounded-lg p-5">
        <h2 className="font-display font-semibold text-base text-slate-950">
          Applicant Profile Parameters
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="elig-dest" className="block text-xs font-semibold text-slate-700 mb-1">
              Target Country
            </label>
            <select
              id="elig-dest"
              value={targetSlug}
              onChange={(e) => setTargetSlug(e.target.value)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              {ALL_COUNTRIES.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name} (Tier {c.tier})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="elig-lvl" className="block text-xs font-semibold text-slate-700 mb-1">
              Target Degree Level
            </label>
            <select
              id="elig-lvl"
              value={level}
              onChange={(e) => setLevel(e.target.value as 'Bachelor' | 'Master' | 'Doctorate')}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="Bachelor">Bachelor / Undergraduate</option>
              <option value="Master">Master / Postgraduate</option>
              <option value="Doctorate">Doctorate / PhD</option>
            </select>
          </div>

          <div>
            <label htmlFor="elig-grade" className="block text-xs font-semibold text-slate-700 mb-1">
              Prior Percentage / GPA Band
            </label>
            <select
              id="elig-grade"
              value={gradeBand}
              onChange={(e) => setGradeBand(e.target.value as GradeBand)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="high">85%+ / 3.7+ GPA (First Class / Distinction)</option>
              <option value="upper_mid">70%–84% / 3.0–3.6 GPA (Upper Second / B+)</option>
              <option value="mid">60%–69% / 2.6–2.9 GPA (Lower Second / B-)</option>
              <option value="low">Below 60% / &lt; 2.6 GPA</option>
            </select>
          </div>

          <div>
            <label htmlFor="elig-subj" className="block text-xs font-semibold text-slate-700 mb-1">
              Subject Background
            </label>
            <select
              id="elig-subj"
              value={subjectBg}
              onChange={(e) => setSubjectBg(e.target.value as SubjectBg)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="stem">Computing, Engineering &amp; Energy</option>
              <option value="business">Business, MBA &amp; Finance</option>
              <option value="life_sciences">Biotechnology &amp; Public Health</option>
              <option value="humanities_law">Law &amp; Architecture</option>
            </select>
          </div>

          <div>
            <label htmlFor="elig-gap" className="block text-xs font-semibold text-slate-700 mb-1">
              Study Gap Since Last Qualification
            </label>
            <select
              id="elig-gap"
              value={studyGapYears}
              onChange={(e) => setStudyGapYears(e.target.value as '0-1' | '2-3' | '4+')}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="0-1">0 – 1 Years</option>
              <option value="2-3">2 – 3 Years (with work/activity proof)</option>
              <option value="4+">4+ Years</option>
            </select>
          </div>

          <div>
            <label htmlFor="elig-backlogs" className="block text-xs font-semibold text-slate-700 mb-1">
              Academic Backlogs / Resits
            </label>
            <select
              id="elig-backlogs"
              value={backlogs}
              onChange={(e) => setBacklogs(e.target.value as '0' | '1-4' | '5+_active')}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="0">0 Backlogs (Clean Record)</option>
              <option value="1-4">1 – 4 Cleared Backlogs</option>
              <option value="5+_active">5+ Backlogs or Active Uncleared Fails</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="elig-eng" className="block text-xs font-semibold text-slate-700 mb-1">
              English Proficiency Evidence
            </label>
            <select
              id="elig-eng"
              value={englishStatus}
              onChange={(e) => setEnglishStatus(e.target.value as EnglishStatus)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              <option value="score_ready">Official IELTS / TOEFL / PTE / Cambridge Score Ready</option>
              <option value="planning_test">Planning to Sit Official English Test Before Deadline</option>
              <option value="moi_only">Requesting Medium of Instruction (MOI) Waiver Only</option>
            </select>
          </div>
        </div>
      </section>

      {/* Output Verdict Banner */}
      <section className={`mt-6 border rounded-lg p-6 ${statusMeta.cls}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <StatusIcon className={`w-5 h-5 shrink-0 ${statusMeta.iconCls}`} aria-hidden="true" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              Screening Result: {evaluation.status}
            </span>
          </div>
          <VerificationBadge status={country.qualificationFramework.verificationStatus} compact />
        </div>
        <h2 className="mt-2 font-display font-bold text-xl">{evaluation.headline}</h2>
        <ul className="mt-3 space-y-1.5 text-sm list-disc ps-5">
          {evaluation.reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>

      {/* Qualification Framework + Official Links */}
      <section className="mt-6 border border-slate-200 rounded-lg p-6 bg-white space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-bold text-lg text-slate-950">
            {country.name} — Qualification Framework &amp; Regulator
          </h2>
          <span className="text-xs font-mono text-slate-500">
            Regulator: {country.educationRegulator.name}
          </span>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{country.qualificationFramework.summary}</p>
        <p className="text-sm text-slate-700 leading-relaxed">{country.educationSystem.summary}</p>
        <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
          {country.qualificationFramework.officialGuidanceUrl && (
            <a
              href={country.qualificationFramework.officialGuidanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline inline-flex items-center gap-1"
            >
              <span>Official Qualification Framework</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          <Link to="/language-requirements" className="text-blue-700 hover:underline">
            Check Language &amp; MOI Rules →
          </Link>
          <Link to={`/countries/${country.slug}`} className="text-slate-700 hover:underline">
            Full {country.name} Country Guide →
          </Link>
        </div>
      </section>

      {/* Matching Verified Courses */}
      <section className="mt-8">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display font-bold text-lg text-slate-950">
            Verified {level} Courses in {country.name} Matching Subject Background ({matchingCourses.length})
          </h2>
          <Link to="/courses" className="text-xs font-semibold text-blue-700 hover:underline">
            Browse All 120 Courses →
          </Link>
        </div>

        {matchingCourses.length === 0 ? (
          <div className="mt-3 border border-slate-200 rounded-lg p-5 bg-slate-50 text-sm text-slate-600">
            No {level} courses in that exact subject group are currently indexed for {country.name}. Explore all{' '}
            <Link to={`/countries/${country.slug}`} className="text-blue-700 font-semibold hover:underline">
              {country.name} universities
            </Link>{' '}
            or check the{' '}
            <Link to="/courses" className="text-blue-700 font-semibold hover:underline">
              full course directory
            </Link>
            .
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {matchingCourses.map((course) => {
              const inst = instMap[course.institutionId];
              return (
                <div key={course.id} className="border border-slate-200 rounded-lg p-4 bg-white flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono text-slate-500">
                      {inst?.name ?? course.institutionId} · {course.fieldOfStudy}
                    </p>
                    <Link
                      to={`/courses/${course.slug}`}
                      className="mt-1 block font-display font-semibold text-base text-slate-950 hover:text-blue-700"
                    >
                      {course.title}
                    </Link>
                    <p className="mt-2 text-xs text-slate-600">{course.academicEligibility}</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-500">{course.durationLabel}</span>
                    <Link to={`/courses/${course.slug}`} className="font-semibold text-blue-700 hover:underline">
                      Inspect Entry Rules →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
