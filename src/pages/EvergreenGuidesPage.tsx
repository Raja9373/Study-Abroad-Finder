import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  EVERGREEN_GUIDES,
  EVERGREEN_GUIDES_BY_SLUG,
  type EvergreenGuideRecord,
} from '@/src/data/postStudy/evergreenGuides';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { SisterVisaNotice } from '@/src/components/SisterVisaNotice';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import {
  GSC_EVERGREEN_GLOSSARY_FAQS,
  TrendingCorridorsAndGlossary,
} from '@/src/components/TrendingCorridorsAndGlossary';
import {
  getGuideRelatedUniversitiesAndScholarships,
  getGuideTopCountryHubs,
} from '@/src/lib/topicalCluster';

const GUIDE_CATEGORIES: Array<'ALL' | EvergreenGuideRecord['category']> = [
  'ALL',
  'Tuition & Admissions',
  'Post-Study Work & Visas',
  'Scholarships & Funding',
  'Language & Credentials',
];

export function EvergreenGuidesPage({ slug }: { slug?: string }) {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<
    'ALL' | EvergreenGuideRecord['category']
  >('ALL');

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EVERGREEN_GUIDES.filter((g) => {
      if (categoryFilter !== 'ALL' && g.category !== categoryFilter) {
        return false;
      }
      if (q) {
        const matches =
          g.title.toLowerCase().includes(q) ||
          g.summary.toLowerCase().includes(q) ||
          g.keyTakeaways.some((t) => t.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });
  }, [query, categoryFilter]);

  /* Detail Route: /guides/:slug */
  if (slug) {
    const guide = EVERGREEN_GUIDES_BY_SLUG[slug];
    if (!guide) {
      return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
          <SeoHead
            title="Study Guide Not Found — StudyAbroadFinder.com"
            description="The requested evergreen study-abroad guide could not be found."
            canonicalPath={`/guides/${slug}`}
            noindex
          />
          <h1 className="font-display font-bold text-2xl text-slate-950">
            Study Guide Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            We could not find an evergreen guide matching &ldquo;{slug}&rdquo;.
            Browse all 16 official-source study guides below.
          </p>
          <Link
            to="/guides"
            className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 bg-blue-700 text-white rounded-md text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All 16 Official-Source Study Guides</span>
          </Link>
        </div>
      );
    }

    const idx = EVERGREEN_GUIDES.findIndex((g) => g.slug === guide.slug);
    const prevGuide = idx > 0 ? EVERGREEN_GUIDES[idx - 1] : null;
    const nextGuide =
      idx < EVERGREEN_GUIDES.length - 1 ? EVERGREEN_GUIDES[idx + 1] : null;
    const {
      universities: relatedUniversities,
      scholarships: relatedScholarships,
    } = getGuideRelatedUniversitiesAndScholarships(guide.slug);

    const gscOverride = getGscSeoOverride(`/guides/${guide.slug}`);
    const effectiveTitle = gscOverride?.title ?? `${guide.title} | ${ui.guides} — StudyAbroadFinder.com`;
    const effectiveDescription = gscOverride?.description ?? guide.summary;
    const effectiveH1 = gscOverride?.h1 ?? guide.title;
    const visibleFaqs = gscOverride?.faqs ?? guide.faqs;

    const jsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: effectiveH1,
        description: effectiveDescription,
        datePublished: '2026-11-20',
        dateModified: guide.lastVerifiedDate,
        author: {
          '@type': 'Organization',
          name: 'StudyAbroadFinder.com Editorial & Compliance Desk',
          url: 'https://www.studyabroadfinder.com/methodology',
        },
        publisher: {
          '@type': 'Organization',
          name: 'StudyAbroadFinder.com',
          url: 'https://www.studyabroadfinder.com/',
        },
        mainEntityOfPage: `https://www.studyabroadfinder.com/guides/${guide.slug}`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: (gscOverride
          ? visibleFaqs
          : [
              ...guide.faqs,
              ...GSC_EVERGREEN_GLOSSARY_FAQS.map((g) => ({
                question: g.question,
                answer: g.answer,
              })),
            ]
        ).map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.studyabroadfinder.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Evergreen Study Guides',
            item: 'https://www.studyabroadfinder.com/guides',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: guide.title,
            item: `https://www.studyabroadfinder.com/guides/${guide.slug}`,
          },
        ],
      },
    ];

    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <SeoHead
          title={effectiveTitle}
          description={effectiveDescription}
          canonicalPath={`/guides/${guide.slug}`}
          jsonLd={jsonLd}
        />

        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium text-slate-500">
            <Link to="/" className="hover:underline">
              {ui.home}
            </Link>{' '}
            /{' '}
            <Link to="/guides" className="hover:underline">
              {ui.guides}
            </Link>{' '}
            / {ui.guidePrefix(guide.number)}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              OFFICIALLY VERIFIED · {guide.lastVerifiedDate}
            </span>
            <span className="text-blue-800 font-semibold">
              {guide.category}
            </span>
            <span className="text-slate-500">
              · {guide.readingTimeMinutes} min read
            </span>
          </div>
          <h1 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-slate-950 leading-tight">
            {effectiveH1}
          </h1>
          {gscOverride && (
            <QuickAnswerBox
              label={gscOverride.quickAnswerLabel}
              answer={gscOverride.quickAnswer}
            />
          )}
          <p className="mt-3 text-base text-slate-700 leading-relaxed">
            {guide.summary}
          </p>
        </div>

        {/* Key Takeaways */}
        <section className="mt-6 border border-slate-200 bg-slate-50 rounded-lg p-5">
          <h2 className="font-display font-bold text-sm uppercase tracking-wide text-slate-950">
            Executive Regulatory Takeaways
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-800">
            {guide.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Official Benchmark Comparison Table */}
        <section className="mt-8">
          <h2 className="font-display font-bold text-lg text-slate-950">
            {guide.comparisonTable.caption}
          </h2>
          <div className="mt-3 overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200 text-slate-900 font-semibold">
                  {guide.comparisonTable.headers.map((header) => (
                    <th key={header} className="py-2.5 px-3">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {guide.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-2.5 px-3 ${
                          cIdx === 0
                            ? 'font-semibold text-slate-900'
                            : 'text-slate-700'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Sections */}
        <div className="mt-8 space-y-6">
          {guide.sections.map((sec) => (
            <section
              key={sec.heading}
              className="border-b border-slate-100 pb-6"
            >
              <h2 className="font-display font-bold text-xl text-slate-950">
                {sec.heading}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* Official Sources & Credential Evaluators Citation Box */}
        <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-slate-50">
          <h2 className="font-display font-bold text-base text-slate-950">
            Official Ministries, Credential Evaluators &amp; Primary Sources
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            All statutory thresholds, language rules, and degree recognition
            benchmarks in this guide are cross-referenced against official
            government and accreditation portals:
          </p>
          <ul className="mt-3 divide-y divide-slate-200 border border-slate-200 rounded-md bg-white">
            {guide.officialSources.map((src) => (
              <li
                key={src.url}
                className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <p className="font-semibold text-slate-900">{src.label}</p>
                  <p className="text-slate-500">{src.authority}</p>
                </div>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 font-mono font-semibold text-blue-700 hover:underline shrink-0"
                >
                  <span>Verify Official Source</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Frequently Asked Questions (Backed by FAQPage JSON-LD) */}
        <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-white">
          <h2 className="font-display font-bold text-lg text-slate-950">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4">
            {visibleFaqs.map((faq) => (
              <div
                key={faq.question}
                className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0"
              >
                <h3 className="font-display font-semibold text-sm sm:text-base text-slate-950">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Top Destination Country Hubs for This Guide (Bidirectional Internal Link Cluster) */}
        <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <h2 className="font-display font-bold text-base text-slate-950">
                Top Destination Country Hubs for This Guide
              </h2>
              <p className="text-xs text-slate-600">
                Direct links to verified country hubs and student visa checklists covered in this guide.
              </p>
            </div>
            <Link
              to="/countries"
              className="text-xs font-semibold text-blue-700 hover:underline shrink-0"
            >
              Browse All 249 Country Hubs →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {getGuideTopCountryHubs(guide.slug).map((c) => (
              <div
                key={c.id}
                className="border border-slate-200 rounded-md p-3 bg-slate-50 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono text-slate-500 uppercase">
                    {c.id} · {c.region}
                  </span>
                  <Link
                    to={`/countries/${c.slug}`}
                    className="mt-0.5 block font-display font-bold text-sm text-slate-950 hover:text-blue-700"
                  >
                    Study in {c.name} →
                  </Link>
                </div>
                <div className="mt-2.5 pt-2 border-t border-slate-200 flex items-center justify-between gap-2 text-[11px]">
                  <Link
                    to={`/countries/${c.slug}`}
                    className="font-semibold text-blue-700 hover:underline"
                  >
                    Country Hub
                  </Link>
                  <a
                    href={`https://www.visaapply.org/immigration/${c.id.toLowerCase()}/student`}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-0.5 font-mono text-slate-600 hover:text-blue-700 hover:underline"
                  >
                    <span>VisaApply.org</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Modules, Featured Universities, Scholarships & Calculators */}
        <section className="mt-8 space-y-4">
          <div className="border border-slate-200 rounded-lg p-5 bg-white space-y-5">
            <div>
              <h2 className="font-display font-bold text-sm text-slate-950">
                Explore Related StudyAbroadFinder Directories &amp; Student Calculators
              </h2>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {guide.relatedModuleLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-blue-200 bg-blue-50 text-blue-900 rounded-md text-xs font-semibold hover:bg-blue-100"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 bg-slate-50 text-slate-800 rounded-md text-xs font-semibold hover:bg-blue-50 hover:text-blue-800"
                >
                  <span>15 Public Study-Abroad Calculators (GPA, ECTS, Proof of Funds &amp; ROI)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {relatedUniversities.length > 0 && (
              <div className="pt-4 border-t border-slate-100">
                <h3 className="font-display font-semibold text-xs text-slate-700 uppercase font-mono">
                  Featured Accredited Universities Covered in This Guide
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                  {relatedUniversities.map((u) => (
                    <Link
                      key={u.id}
                      to={`/universities/${u.slug}`}
                      className="px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 text-slate-800 hover:text-blue-700 hover:border-blue-300 font-medium"
                    >
                      {u.name} ({u.countryId}) →
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedScholarships.length > 0 && (
              <div className="pt-4 border-t border-slate-100">
                <h3 className="font-display font-semibold text-xs text-slate-700 uppercase font-mono">
                  Featured Government &amp; University Scholarships for These Destinations
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                  {relatedScholarships.map((s) => (
                    <Link
                      key={s.id}
                      to={`/scholarships/${s.slug}`}
                      className="px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 text-slate-800 hover:text-blue-700 hover:border-blue-300 font-medium"
                    >
                      {s.name} ({s.countryId}) →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8">
            <TrendingCorridorsAndGlossary />
          </div>

          <SisterVisaNotice />
        </section>

        {/* Prev / Next Guide Pagination */}
        <nav
          aria-label="Evergreen guide pagination"
          className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
        >
          {prevGuide ? (
            <Link
              to={`/guides/${prevGuide.slug}`}
              className="px-4 py-2.5 border border-slate-300 rounded-md text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              ← {prevGuide.number}. {prevGuide.title}
            </Link>
          ) : (
            <Link
              to="/guides"
              className="px-4 py-2.5 border border-slate-300 rounded-md text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              ← All 16 Official-Source Study Guides
            </Link>
          )}
          {nextGuide && (
            <Link
              to={`/guides/${nextGuide.slug}`}
              className="px-4 py-2.5 border border-slate-300 rounded-md text-xs font-semibold text-slate-800 hover:bg-slate-50 text-right"
            >
              {nextGuide.number}. {nextGuide.title} →
            </Link>
          )}
        </nav>
      </article>
    );
  }

  /* Index Route: /guides */
  const indexJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '16 Evergreen Official-Source Study-Abroad Guides — StudyAbroadFinder.com',
      description:
        'Deeply researched, factual study-abroad guides citing official higher-education ministries, ENIC-NARIC & WES credential evaluators, and national immigration authorities.',
      url: 'https://www.studyabroadfinder.com/guides',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.studyabroadfinder.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Evergreen Study Guides',
          item: 'https://www.studyabroadfinder.com/guides',
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: GSC_EVERGREEN_GLOSSARY_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ];

  const hubMeta = getLocalizedHubMeta('guides', locale, {
    title: '16 Official-Source Evergreen Study-Abroad Guides (2026–2027) — StudyAbroadFinder.com',
    description:
      '16 factual, citation-backed study-abroad guides covering Canada vs Germany vs UK, APS certificates (India, Vietnam, China), tuition-free European AI/Data Science Master\'s, health insurance & blocked accounts, DAAD/Chevening/Erasmus/Fulbright motivation letters, ECTS & Bavarian GPA conversion, and post-study work rules.',
    h1: '16 Evergreen Official-Source Study-Abroad Guides (2026–2027)',
    subtitle:
      'Deeply researched reference guides cross-checked against higher-education ministries, credential evaluators (ENIC-NARIC, WES, ZAB Anabin, WDOMS), and national visa authorities.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/guides"
        jsonLd={indexJsonLd}
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">
            {ui.home}
          </Link>{' '}
          / {ui.guides}
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          {hubMeta.h1}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          {hubMeta.subtitle}
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="mt-6 flex flex-col sm:flex-row gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search evergreen guides (Germany APS, PGWP, Chevening, MOI, WES, MBBS)..."
            aria-label="Search evergreen study guides"
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>
        <select
          aria-label="Filter evergreen guides by category"
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(
              e.target.value as 'ALL' | EvergreenGuideRecord['category']
            )
          }
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          {GUIDE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'ALL' ? 'All 4 Guide Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-4 text-xs font-mono tabular-nums text-slate-600">
        Showing {filteredGuides.length} of {EVERGREEN_GUIDES.length} verified
        evergreen guides
      </p>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredGuides.map((g) => (
          <article
            key={g.id}
            className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between hover:border-blue-300 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                <span className="inline-flex items-center gap-1 text-blue-800 font-semibold">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Guide #{g.number} · {g.category}
                </span>
                <span>{g.readingTimeMinutes} min read</span>
              </div>
              <Link
                to={`/guides/${g.slug}`}
                className="mt-2 block font-display font-bold text-lg text-slate-950 hover:text-blue-700 leading-snug"
              >
                {g.title}
              </Link>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {g.summary}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-mono text-slate-500">
                Verified {g.lastVerifiedDate} · {g.officialSources.length}{' '}
                official sources
              </span>
              <Link
                to={`/guides/${g.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10">
        <TrendingCorridorsAndGlossary />
      </div>

      <div className="mt-8">
        <SisterVisaNotice />
      </div>
    </div>
  );
}
