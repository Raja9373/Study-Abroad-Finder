import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ExternalLink, Search } from 'lucide-react';
import { KNOWLEDGE_GUIDES, KNOWLEDGE_GUIDES_BY_SLUG } from '@/src/data/postStudy/knowledgeCentre';
import { CORE_MODULES } from '@/src/data/modules';
import { SISTER_SITE_NAME, SISTER_SITE_URL } from '@/src/config/site';
import { Link } from '@/src/lib/router';
import { SeoHead } from '@/src/components/SeoHead';
import type { KnowledgeGuideRecord } from '@/src/types/education';

const CATEGORIES: Array<'ALL' | KnowledgeGuideRecord['category']> = [
  'ALL',
  'Planning & Discovery',
  'Applications & Essays',
  'Visas & Rights',
  'Travel & Settlement',
];

export function KnowledgeCentrePage({ slug }: { slug?: string }) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | KnowledgeGuideRecord['category']>('ALL');

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_GUIDES.filter((g) => {
      if (categoryFilter !== 'ALL' && g.category !== categoryFilter) return false;
      if (q) {
        const hit =
          g.title.toLowerCase().includes(q) ||
          g.summary.toLowerCase().includes(q) ||
          g.keyTakeaways.some((t) => t.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [query, categoryFilter]);

  /* Article Detail Route: /knowledge-centre/:slug */
  if (slug) {
    const guide = KNOWLEDGE_GUIDES_BY_SLUG[slug];
    if (!guide) {
      return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
          <SeoHead
            title="Guide Not Found — StudyAbroadFinder.com"
            description="Requested student knowledge guide not found."
            canonicalPath={`/knowledge-centre/${slug}`}
          />
          <h1 className="font-display font-bold text-2xl text-slate-950">Guide Not Found</h1>
          <p className="mt-2 text-sm text-slate-600">
            We could not find an article matching "{slug}". Browse all 15 student guides below.
          </p>
          <Link
            to="/knowledge-centre"
            className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 bg-blue-700 text-white rounded-md text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All 15 Knowledge Guides</span>
          </Link>
        </div>
      );
    }

    const idx = KNOWLEDGE_GUIDES.findIndex((g) => g.slug === guide.slug);
    const prevGuide = idx > 0 ? KNOWLEDGE_GUIDES[idx - 1] : null;
    const nextGuide = idx < KNOWLEDGE_GUIDES.length - 1 ? KNOWLEDGE_GUIDES[idx + 1] : null;

    const jsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.summary,
        dateModified: guide.lastUpdatedDate,
        publisher: {
          '@type': 'Organization',
          name: 'StudyAbroadFinder.com',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
          { '@type': 'ListItem', position: 2, name: 'Knowledge Centre', item: 'https://www.studyabroadfinder.com/knowledge-centre' },
          { '@type': 'ListItem', position: 3, name: guide.title, item: `https://www.studyabroadfinder.com/knowledge-centre/${guide.slug}` },
        ],
      },
    ];

    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <SeoHead
          title={`${guide.number}. ${guide.title} — Knowledge Centre | StudyAbroadFinder.com`}
          description={guide.summary}
          canonicalPath={`/knowledge-centre/${guide.slug}`}
          jsonLd={jsonLd}
        />

        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium text-slate-500">
            <Link to="/" className="hover:underline">Home</Link> /{' '}
            <Link to="/knowledge-centre" className="hover:underline">Knowledge Centre</Link> / Guide {guide.number}
          </p>
          <p className="mt-3 text-xs font-mono text-blue-800">
            {guide.category} · {guide.readingTimeMinutes} min read · Updated {guide.lastUpdatedDate}
          </p>
          <h1 className="mt-1 font-display font-bold text-3xl text-slate-950">
            {guide.number}. {guide.title}
          </h1>
          <p className="mt-3 text-base text-slate-700 leading-relaxed">{guide.summary}</p>
        </div>

        {/* Key Takeaways */}
        <section className="mt-6 border border-slate-200 bg-slate-50 rounded-lg p-5">
          <h2 className="font-display font-bold text-sm uppercase tracking-wide text-slate-950">
            Key Practical Takeaways
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-800">
            {guide.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Sections */}
        <div className="mt-8 space-y-6">
          {guide.sections.map((sec) => (
            <section key={sec.heading} className="border-b border-slate-100 pb-6">
              <h2 className="font-display font-bold text-xl text-slate-950">{sec.heading}</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        {/* Related Official Tools & Modules */}
        {(guide.relatedModuleLinks.length > 0 ||
          guide.slug === 'visa-checklist' ||
          guide.slug === 'travel-preparation') && (
          <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-white space-y-4">
            {guide.relatedModuleLinks.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-sm text-slate-950">Related Tools &amp; Modules</h2>
                <div className="mt-3 flex flex-wrap gap-3">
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
                </div>
              </div>
            )}

            {(guide.slug === 'visa-checklist' || guide.slug === 'travel-preparation') && (
              <div className="pt-3 border-t border-slate-100 text-xs text-slate-700 leading-relaxed">
                <p className="font-semibold text-slate-900">
                  Travel &amp; Visitor Visa Preparation Resources (Sister Portal)
                </p>
                <p className="mt-1">
                  For parents accompanying students on short-stay visitor visas, transit rules, or non-study travel entry guidance, see{' '}
                  <a
                    href={SISTER_SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                  >
                    <span>{SISTER_SITE_NAME}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>{' '}
                  — our sister global visa information portal. Always submit student study-permit applications exclusively through the official national immigration portal for your destination.
                </p>
              </div>
            )}
          </section>
        )}

        {/* Prev / Next Navigation */}
        <nav aria-label="Guide pagination" className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {prevGuide ? (
            <Link
              to={`/knowledge-centre/${prevGuide.slug}`}
              className="px-4 py-2.5 border border-slate-300 rounded-md text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              ← {prevGuide.number}. {prevGuide.title}
            </Link>
          ) : (
            <Link
              to="/knowledge-centre"
              className="px-4 py-2.5 border border-slate-300 rounded-md text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              ← Back to All 15 Guides
            </Link>
          )}
          {nextGuide && (
            <Link
              to={`/knowledge-centre/${nextGuide.slug}`}
              className="px-4 py-2.5 border border-slate-300 rounded-md text-xs font-semibold text-slate-800 hover:bg-slate-50 text-right"
            >
              {nextGuide.number}. {nextGuide.title} →
            </Link>
          )}
        </nav>
      </article>
    );
  }

  /* Index View: /knowledge-centre */
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title="Student Knowledge & Application Centre — 15 Guides (Module 20) — StudyAbroadFinder.com"
        description="Plain-English handbook of 15 essential international student guides covering country selection, university accreditation checks, SOPs, LORs, CVs, visa interviews, scam prevention, housing, and pre-departure."
        canonicalPath="/knowledge-centre"
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">Home</Link> / Module 20 · Student Knowledge &amp; Application Centre
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          Student Knowledge &amp; Application Handbook (15 Guides)
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          Clear, practical advice written for first-time international applicants—from verifying government accreditation and writing SOPs to spotting education fraud and planning arrival registration.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col sm:flex-row gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides (SOP, LOR, fraud, visa interview, lease)..."
            aria-label="Search knowledge guides"
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>
        <select
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as 'ALL' | KnowledgeGuideRecord['category'])}
          className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'ALL' ? 'All 4 Handbook Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-4 text-xs font-mono tabular-nums text-slate-600">
        Showing {filteredGuides.length} of {KNOWLEDGE_GUIDES.length} official guides
      </p>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredGuides.map((g) => (
          <article key={g.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                <span className="inline-flex items-center gap-1 text-blue-800 font-semibold">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Guide {g.number} · {g.category}
                </span>
                <span>{g.readingTimeMinutes} min</span>
              </div>
              <Link
                to={`/knowledge-centre/${g.slug}`}
                className="mt-2 block font-display font-bold text-lg text-slate-950 hover:text-blue-700 leading-snug"
              >
                {g.title}
              </Link>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{g.summary}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-mono text-slate-500">Updated {g.lastUpdatedDate}</span>
              <Link
                to={`/knowledge-centre/${g.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
              >
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-10 border border-slate-200 rounded-lg p-5 bg-slate-50">
        <h2 className="font-display font-semibold text-base text-slate-950">All 20 Platform Modules Quick Index</h2>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs sm:text-sm">
          {CORE_MODULES.map((m) => (
            <Link key={m.id} to={m.path} className="text-blue-700 hover:underline">
              {String(m.id).padStart(2, '0')}. {m.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
