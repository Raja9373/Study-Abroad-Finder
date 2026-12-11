import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { INSTITUTIONS_BY_ID, VERIFIED_COURSES } from '@/src/data/institutions';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { MostSearchedGrid } from '@/src/components/MostSearchedGrid';

export function CoursesPage() {
  const { search, locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const initialQ = new URLSearchParams(search).get('q') ?? '';
  const [q, setQ] = useState(initialQ);
  const [countryId, setCountryId] = useState('ALL');
  const [level, setLevel] = useState<'ALL' | 'Bachelor' | 'Master' | 'Doctorate'>('ALL');
  const [subject, setSubject] = useState('ALL');
  const [durationFilter, setDurationFilter] = useState<'ALL' | 'SHORT' | 'MEDIUM' | 'LONG'>('ALL');
  const [studyMode, setStudyMode] = useState('ALL');

  const subjects = useMemo(
    () => Array.from(new Set(VERIFIED_COURSES.map((c) => c.fieldOfStudy))).sort(),
    []
  );

  const courseCountries = useMemo(() => {
    const ids = new Set(VERIFIED_COURSES.map((c) => c.countryId));
    return ALL_COUNTRIES.filter((c) => ids.has(c.id));
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return VERIFIED_COURSES.filter((c) => {
      if (countryId !== 'ALL' && c.countryId !== countryId) return false;
      if (level !== 'ALL' && c.degreeLevel !== level) return false;
      if (subject !== 'ALL' && c.fieldOfStudy !== subject) return false;
      if (studyMode !== 'ALL' && c.studyMode !== studyMode) return false;
      if (durationFilter === 'SHORT' && c.durationMonths > 12) return false;
      if (durationFilter === 'MEDIUM' && (c.durationMonths <= 12 || c.durationMonths > 24)) return false;
      if (durationFilter === 'LONG' && c.durationMonths <= 24) return false;

      if (query) {
        const inst = INSTITUTIONS_BY_ID[c.institutionId];
        const match =
          c.title.toLowerCase().includes(query) ||
          c.fieldOfStudy.toLowerCase().includes(query) ||
          c.awardType.toLowerCase().includes(query) ||
          (inst?.name.toLowerCase().includes(query) ?? false);
        if (!match) return false;
      }
      return true;
    });
  }, [q, countryId, level, subject, durationFilter, studyMode]);

  const hubMeta = getLocalizedHubMeta('courses', locale, {
    title: `Course & Degree Finder (${VERIFIED_COURSES.length} Verified Programmes) — StudyAbroadFinder.com`,
    description: "Search verified international Bachelor's, Master's, and PhD programmes by country, subject, duration, and study mode.",
    h1: `Course & Degree Finder (${VERIFIED_COURSES.length} Verified Programmes)`,
    subtitle: 'Browse verified degree programmes mapped to official university catalogues. Fees are never fabricated—click any course for full 24-field details and official tuition schedule links.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/courses"
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> / {ui.courses}
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          {hubMeta.h1}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          {hubMeta.subtitle}
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative lg:col-span-2">
          <label htmlFor="crs-q" className="block text-xs font-semibold text-slate-700 mb-1">
            Keyword or University
          </label>
          <Search className="w-4 h-4 text-slate-400 absolute start-3 bottom-3 pointer-events-none" />
          <input
            id="crs-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. Data Science, MBA, ETH..."
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>

        <div>
          <label htmlFor="crs-country" className="block text-xs font-semibold text-slate-700 mb-1">
            Country
          </label>
          <select
            id="crs-country"
            value={countryId}
            onChange={(e) => setCountryId(e.target.value)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Countries</option>
            {courseCountries.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="crs-lvl" className="block text-xs font-semibold text-slate-700 mb-1">
            Degree Level
          </label>
          <select
            id="crs-lvl"
            value={level}
            onChange={(e) => setLevel(e.target.value as typeof level)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Levels</option>
            <option value="Bachelor">Bachelor</option>
            <option value="Master">Master</option>
            <option value="Doctorate">Doctorate (PhD)</option>
          </select>
        </div>

        <div>
          <label htmlFor="crs-sub" className="block text-xs font-semibold text-slate-700 mb-1">
            Subject
          </label>
          <select
            id="crs-sub"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Subjects</option>
            {subjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="crs-dur" className="block text-xs font-semibold text-slate-700 mb-1">
            Duration & Mode
          </label>
          <div className="flex gap-1.5">
            <select
              id="crs-dur"
              aria-label="Duration"
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value as typeof durationFilter)}
              className="w-1/2 h-10 px-2 bg-white border border-slate-300 rounded-md text-xs"
            >
              <option value="ALL">Any Length</option>
              <option value="SHORT">≤ 12 mo</option>
              <option value="MEDIUM">13–24 mo</option>
              <option value="LONG">36+ mo</option>
            </select>
            <select
              aria-label="Study mode"
              value={studyMode}
              onChange={(e) => setStudyMode(e.target.value)}
              className="w-1/2 h-10 px-2 bg-white border border-slate-300 rounded-md text-xs"
            >
              <option value="ALL">Any Mode</option>
              <option value="Full-time">Full-time</option>
              <option value="Full-time / Part-time">Flex</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
        <span className="font-mono tabular-nums">
          Showing {filtered.length} of {VERIFIED_COURSES.length} programmes
        </span>
        <Link to="/compare" className="text-blue-700 font-semibold hover:underline">
          Compare Courses Side-by-Side →
        </Link>
      </div>

      <div className="mt-4">
        <AdSlot slotId="courses-top-inline" format="inline" />
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((crs) => {
          const inst = INSTITUTIONS_BY_ID[crs.institutionId];
          const country = COUNTRIES_BY_ID[crs.countryId];
          return (
            <article key={crs.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{crs.degreeLevel} · {crs.durationLabel}</span>
                  <VerificationBadge status={crs.verificationStatus} compact />
                </div>
                <h2 className="mt-2 font-display font-bold text-base text-slate-950">
                  <Link to={`/courses/${crs.slug}`} className="hover:text-blue-700">
                    {crs.title}
                  </Link>
                </h2>
                {inst && (
                  <p className="mt-1 text-xs font-medium text-slate-700">
                    <Link to={`/universities/${inst.slug}`} className="hover:underline">
                      {inst.name}
                    </Link>
                    {' · '}
                    {country?.name}
                  </p>
                )}
                <p className="mt-2 text-xs text-slate-500">
                  Field: {crs.fieldOfStudy} · Mode: {crs.studyMode} · Intakes: {crs.intakes.join(', ')}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Tuition ({crs.currency}): {crs.internationalFee}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <Link to={`/courses/${crs.slug}`} className="inline-flex items-center gap-1 text-blue-700 hover:underline">
                  <span>Full Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a href={crs.officialCourseUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-950">
                  <span>Official Page</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <MostSearchedGrid className="mt-10" />
    </div>
  );
}
