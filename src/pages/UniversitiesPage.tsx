import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { VERIFIED_COURSES, VERIFIED_INSTITUTIONS } from '@/src/data/institutions';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import { MostSearchedGrid } from '@/src/components/MostSearchedGrid';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { FaqSection } from '@/src/components/FaqSection';
import { getGscSeoOverride } from '@/src/data/seoOverrides';

export function UniversitiesPage() {
  const { search, locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const initialQ = new URLSearchParams(search).get('q') ?? '';
  const [q, setQ] = useState(initialQ);
  const [countryId, setCountryId] = useState('ALL');
  const [ownership, setOwnership] = useState<'ALL' | 'Public' | 'Private Non-Profit' | 'Private'>('ALL');
  const [subject, setSubject] = useState('ALL');

  const subjects = useMemo(
    () => Array.from(new Set(VERIFIED_COURSES.map((c) => c.fieldOfStudy))).sort(),
    []
  );

  const institutionCountries = useMemo(() => {
    const ids = new Set(VERIFIED_INSTITUTIONS.map((i) => i.countryId));
    return ALL_COUNTRIES.filter((c) => ids.has(c.id));
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return VERIFIED_INSTITUTIONS.filter((inst) => {
      if (countryId !== 'ALL' && inst.countryId !== countryId) return false;
      if (ownership !== 'ALL' && inst.publicOrPrivate !== ownership) return false;
      if (subject !== 'ALL') {
        const hasSubject = VERIFIED_COURSES.some(
          (c) => c.institutionId === inst.id && c.fieldOfStudy === subject
        );
        if (!hasSubject) return false;
      }
      if (
        query &&
        !inst.name.toLowerCase().includes(query) &&
        !inst.city.toLowerCase().includes(query) &&
        !inst.accreditationAuthority.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });
  }, [q, countryId, ownership, subject]);

  const gscOverride = getGscSeoOverride('/universities');
  const hubMeta = getLocalizedHubMeta('universities', locale, {
    title: gscOverride?.title ?? `Global University Directory (${VERIFIED_INSTITUTIONS.length} Verified Institutions) — StudyAbroadFinder.com`,
    description: gscOverride?.description ?? `Explore government-recognized universities across ${institutionCountries.length} priority countries with official accreditation authorities, campuses, prospectus links, and verified degree catalogs.`,
    h1: gscOverride?.h1 ?? `Global University Directory (${VERIFIED_INSTITUTIONS.length} Verified Institutions)`,
    subtitle: 'Every institution below is mapped to its statutory national regulator, campus directory, official external document links, and verified course catalog.',
  });

  const jsonLd: Array<Record<string, unknown>> = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
        { '@type': 'ListItem', position: 2, name: 'Universities', item: 'https://www.studyabroadfinder.com/universities' },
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
        canonicalPath="/universities"
        jsonLd={jsonLd}
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> / {ui.universities}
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

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative">
          <label htmlFor="uni-search" className="block text-xs font-semibold text-slate-700 mb-1">
            Search University or City
          </label>
          <Search className="w-4 h-4 text-slate-400 absolute start-3 bottom-3 pointer-events-none" />
          <input
            id="uni-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. Oxford, Toronto, TUM..."
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>

        <div>
          <label htmlFor="uni-country" className="block text-xs font-semibold text-slate-700 mb-1">
            Country
          </label>
          <select
            id="uni-country"
            value={countryId}
            onChange={(e) => setCountryId(e.target.value)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Indexed Countries ({institutionCountries.length})</option>
            {institutionCountries.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="uni-ownership" className="block text-xs font-semibold text-slate-700 mb-1">
            Public / Private Status
          </label>
          <select
            id="uni-ownership"
            value={ownership}
            onChange={(e) => setOwnership(e.target.value as typeof ownership)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Institution Types</option>
            <option value="Public">Public</option>
            <option value="Private Non-Profit">Private Non-Profit</option>
            <option value="Private">Private</option>
          </select>
        </div>

        <div>
          <label htmlFor="uni-subject" className="block text-xs font-semibold text-slate-700 mb-1">
            Indexed Subject Area
          </label>
          <select
            id="uni-subject"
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
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
        <span className="font-mono tabular-nums">
          Showing {filtered.length} of {VERIFIED_INSTITUTIONS.length} verified universities
        </span>
        <Link to="/compare" className="text-blue-700 font-semibold hover:underline">
          Compare Universities Side-by-Side →
        </Link>
      </div>

      <AdSlot slotId="universities-top-inline" format="inline" />

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((inst) => {
          const country = COUNTRIES_BY_ID[inst.countryId];
          const courseCount = VERIFIED_COURSES.filter((c) => c.institutionId === inst.id).length;
          return (
            <article key={inst.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-mono text-slate-500">
                    {country?.name} · Est. {inst.establishmentYear}
                  </span>
                  <VerificationBadge status={inst.verificationStatus} compact />
                </div>
                <h2 className="mt-2 font-display font-bold text-lg text-slate-950">
                  <Link to={`/universities/${inst.slug}`} className="hover:text-blue-700">
                    {inst.name}
                  </Link>
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {inst.city}, {inst.stateOrRegion} · {inst.publicOrPrivate}
                </p>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">{inst.overview}</p>
                <p className="mt-2 text-xs text-slate-500">
                  Regulator: {inst.accreditationAuthority}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <Link
                  to={`/universities/${inst.slug}`}
                  className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                >
                  <span>Profile & {courseCount} Courses</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={inst.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-950"
                >
                  <span>Official Site</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {/* National Accreditation Registers */}
      <section className="mt-10 border border-slate-200 rounded-lg p-5 bg-slate-50">
        <h2 className="font-display font-semibold text-lg text-slate-950">
          National Accreditation Registers (Verify Any University Worldwide)
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ALL_COUNTRIES.filter((c) => c.verificationStatus === 'OFFICIALLY_VERIFIED').map((c) => (
            <a
              key={c.id}
              href={c.educationRegulator.url ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white border border-slate-200 rounded-md hover:border-blue-300 text-xs"
            >
              <p className="font-semibold text-slate-950">{c.name}</p>
              <p className="text-slate-600 mt-0.5 truncate">{c.educationRegulator.name}</p>
            </a>
          ))}
        </div>
      </section>

      {gscOverride && (
        <FaqSection
          title="Frequently Asked Questions — Global Universities Directory"
          faqs={gscOverride.faqs}
        />
      )}

      <MostSearchedGrid className="mt-8" />
    </div>
  );
}
