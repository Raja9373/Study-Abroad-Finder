import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID, COUNTRIES_BY_SLUG } from '@/src/data/countries/registry';
import {
  COURSES_BY_SLUG,
  INSTITUTIONS_BY_ID,
  INSTITUTIONS_BY_SLUG,
  VERIFIED_COURSES,
  VERIFIED_INSTITUTIONS,
} from '@/src/data/institutions';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';

type CompareMode = 'COUNTRIES' | 'UNIVERSITIES' | 'COURSES';

export function ComparePage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [mode, setMode] = useState<CompareMode>('COUNTRIES');

  // Countries
  const [cSlugA, setCSlugA] = useState('germany');
  const [cSlugB, setCSlugB] = useState('canada');
  const [cSlugC, setCSlugC] = useState('united-kingdom');

  // Universities
  const [uSlugA, setUSlugA] = useState('mit');
  const [uSlugB, setUSlugB] = useState('university-of-oxford');
  const [uSlugC, setUSlugC] = useState('technical-university-of-munich');

  // Courses
  const [crsSlugA, setCrsSlugA] = useState('tum-msc-informatics');
  const [crsSlugB, setCrsSlugB] = useState('imperial-msc-artificial-intelligence');
  const [crsSlugC, setCrsSlugC] = useState('tu-delft-msc-computer-science');

  const selectedCountries = [
    COUNTRIES_BY_SLUG[cSlugA],
    COUNTRIES_BY_SLUG[cSlugB],
    COUNTRIES_BY_SLUG[cSlugC],
  ].filter(Boolean);

  const selectedUnis = [
    INSTITUTIONS_BY_SLUG[uSlugA],
    INSTITUTIONS_BY_SLUG[uSlugB],
    INSTITUTIONS_BY_SLUG[uSlugC],
  ].filter(Boolean);

  const selectedCourses = [
    COURSES_BY_SLUG[crsSlugA],
    COURSES_BY_SLUG[crsSlugB],
    COURSES_BY_SLUG[crsSlugC],
  ].filter(Boolean);

  const hubMeta = getLocalizedHubMeta('compare', locale, {
    title: 'Compare Countries, Universities & Courses — StudyAbroadFinder.com',
    description:
      'Side-by-side comparison hub for up to 3 countries, 3 universities, or 3 degree programmes using verified official data.',
    h1: 'Side-by-Side Comparison Hub',
    subtitle: 'Compare up to three Countries, Universities, or Courses side-by-side.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/compare"
      />

      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            <Link to="/" className="hover:underline">{ui.home}</Link> / Compare Hub
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
            {hubMeta.h1}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            {hubMeta.subtitle}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-lg self-start">
          {(['COUNTRIES', 'UNIVERSITIES', 'COURSES'] as CompareMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mode === m
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {m === 'COUNTRIES' ? 'Countries' : m === 'UNIVERSITIES' ? 'Universities' : 'Courses'}
            </button>
          ))}
        </div>
      </div>

      {/* COUNTRY VS COUNTRY */}
      {mode === 'COUNTRIES' && (
        <>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 border border-slate-200 rounded-lg p-4">
            {[
              { id: 'cmp-c-a', label: 'Destination A', val: cSlugA, set: setCSlugA },
              { id: 'cmp-c-b', label: 'Destination B', val: cSlugB, set: setCSlugB },
              { id: 'cmp-c-c', label: 'Destination C', val: cSlugC, set: setCSlugC },
            ].map((slot) => (
              <div key={slot.id}>
                <label htmlFor={slot.id} className="block text-xs font-semibold text-slate-700 mb-1">
                  {slot.label}
                </label>
                <select
                  id={slot.id}
                  value={slot.val}
                  onChange={(e) => slot.set(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
                >
                  {ALL_COUNTRIES.map((c) => (
                    <option key={c.id} value={c.slug}>{c.name} (Tier {c.tier})</option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="py-3 px-4 font-semibold text-slate-700 w-48">Dimension</th>
                    {selectedCountries.map((c, idx) => (
                      <th key={`${c.id}-${idx}`} className="py-3 px-4 font-display font-bold text-slate-950 min-w-[240px]">
                        <Link to={`/countries/${c.slug}`} className="hover:text-blue-700">{c.name} ({c.id})</Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 align-top">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Verification</td>
                    {selectedCountries.map((c, idx) => (
                      <td key={`${c.id}-v-${idx}`} className="py-3 px-4">
                        <VerificationBadge status={c.verificationStatus} compact />
                        <p className="mt-1 text-xs font-mono text-slate-500">Coverage {c.dataCoveragePercent}%</p>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Currency & Languages</td>
                    {selectedCountries.map((c, idx) => (
                      <td key={`${c.id}-cur-${idx}`} className="py-3 px-4 text-slate-700">
                        <div>{c.currencyCode} ({c.currencySymbol})</div>
                        <div className="text-xs text-slate-500 mt-1">{c.officialLanguages.join(', ')}</div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Student Work Rights</td>
                    {selectedCountries.map((c, idx) => (
                      <td key={`${c.id}-wrk-${idx}`} className="py-3 px-4 text-slate-700">{c.workRights.summary}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Post-Study Work</td>
                    {selectedCountries.map((c, idx) => (
                      <td key={`${c.id}-psw-${idx}`} className="py-3 px-4 text-slate-700">{c.postStudyWork.summary}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">PR Pathways</td>
                    {selectedCountries.map((c, idx) => (
                      <td key={`${c.id}-pr-${idx}`} className="py-3 px-4 text-slate-700">{c.prPathways.summary}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* UNIVERSITY VS UNIVERSITY */}
      {mode === 'UNIVERSITIES' && (
        <>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 border border-slate-200 rounded-lg p-4">
            {[
              { id: 'cmp-u-a', label: 'University A', val: uSlugA, set: setUSlugA },
              { id: 'cmp-u-b', label: 'University B', val: uSlugB, set: setUSlugB },
              { id: 'cmp-u-c', label: 'University C', val: uSlugC, set: setUSlugC },
            ].map((slot) => (
              <div key={slot.id}>
                <label htmlFor={slot.id} className="block text-xs font-semibold text-slate-700 mb-1">
                  {slot.label}
                </label>
                <select
                  id={slot.id}
                  value={slot.val}
                  onChange={(e) => slot.set(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
                >
                  {VERIFIED_INSTITUTIONS.map((u) => (
                    <option key={u.id} value={u.slug}>{u.name} ({u.countryId})</option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="py-3 px-4 font-semibold text-slate-700 w-48">Dimension</th>
                    {selectedUnis.map((u, idx) => (
                      <th key={`${u.id}-${idx}`} className="py-3 px-4 font-display font-bold text-slate-950 min-w-[240px]">
                        <Link to={`/universities/${u.slug}`} className="hover:text-blue-700">{u.name}</Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 align-top">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Country & City</td>
                    {selectedUnis.map((u, idx) => (
                      <td key={`${u.id}-loc-${idx}`} className="py-3 px-4 text-slate-700">
                        {u.city}, {u.stateOrRegion} ({COUNTRIES_BY_ID[u.countryId]?.name})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Ownership & Founded</td>
                    {selectedUnis.map((u, idx) => (
                      <td key={`${u.id}-est-${idx}`} className="py-3 px-4 text-slate-700">
                        {u.publicOrPrivate} · Est. {u.establishmentYear}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Accreditation Authority</td>
                    {selectedUnis.map((u, idx) => (
                      <td key={`${u.id}-acc-${idx}`} className="py-3 px-4 text-slate-700">{u.accreditationAuthority}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Qualification Framework</td>
                    {selectedUnis.map((u, idx) => (
                      <td key={`${u.id}-qf-${idx}`} className="py-3 px-4 text-slate-700">{u.qualificationFrameworkLevel}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Official Tuition Link</td>
                    {selectedUnis.map((u, idx) => (
                      <td key={`${u.id}-fee-${idx}`} className="py-3 px-4">
                        {u.tuitionScheduleUrl ? (
                          <a href={u.tuitionScheduleUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1">
                            <span>View Fee Schedule</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="text-xs text-slate-500">Check official website</span>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* COURSE VS COURSE */}
      {mode === 'COURSES' && (
        <>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 border border-slate-200 rounded-lg p-4">
            {[
              { id: 'cmp-crs-a', label: 'Programme A', val: crsSlugA, set: setCrsSlugA },
              { id: 'cmp-crs-b', label: 'Programme B', val: crsSlugB, set: setCrsSlugB },
              { id: 'cmp-crs-c', label: 'Programme C', val: crsSlugC, set: setCrsSlugC },
            ].map((slot) => (
              <div key={slot.id}>
                <label htmlFor={slot.id} className="block text-xs font-semibold text-slate-700 mb-1">
                  {slot.label}
                </label>
                <select
                  id={slot.id}
                  value={slot.val}
                  onChange={(e) => slot.set(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
                >
                  {VERIFIED_COURSES.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.title} — {INSTITUTIONS_BY_ID[c.institutionId]?.name}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="py-3 px-4 font-semibold text-slate-700 w-48">Attribute</th>
                    {selectedCourses.map((c, idx) => (
                      <th key={`${c.id}-${idx}`} className="py-3 px-4 font-display font-bold text-slate-950 min-w-[240px]">
                        <Link to={`/courses/${c.slug}`} className="hover:text-blue-700">{c.title}</Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 align-top">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">University & Country</td>
                    {selectedCourses.map((c, idx) => (
                      <td key={`${c.id}-u-${idx}`} className="py-3 px-4 text-slate-700">
                        {INSTITUTIONS_BY_ID[c.institutionId]?.name} ({COUNTRIES_BY_ID[c.countryId]?.name})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Level & Award</td>
                    {selectedCourses.map((c, idx) => (
                      <td key={`${c.id}-lvl-${idx}`} className="py-3 px-4 text-slate-700">
                        {c.degreeLevel} · {c.awardType}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Duration & Intakes</td>
                    {selectedCourses.map((c, idx) => (
                      <td key={`${c.id}-dur-${idx}`} className="py-3 px-4 text-slate-700">
                        {c.durationLabel} · Intakes: {c.intakes.join(', ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Academic Eligibility</td>
                    {selectedCourses.map((c, idx) => (
                      <td key={`${c.id}-el-${idx}`} className="py-3 px-4 text-slate-700">{c.academicEligibility}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-slate-700">Official Page</td>
                    {selectedCourses.map((c, idx) => (
                      <td key={`${c.id}-url-${idx}`} className="py-3 px-4">
                        <a href={c.officialCourseUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1">
                          <span>Course Page</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <div className="mt-8">
        <AdSlot slotId="compare-bottom-leaderboard" format="leaderboard" />
      </div>
    </div>
  );
}
