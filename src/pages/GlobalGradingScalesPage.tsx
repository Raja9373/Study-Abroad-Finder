import { AlertCircle, ArrowRight, Globe2, Table2 } from 'lucide-react';
import {
  GLOBAL_GRADING_MATRIX_ROWS,
  GPA_DESTINATION_GROUPS,
  GPA_MATRIX_SEO,
  GPA_PAIRS_BY_SLUG,
} from '@/src/data/gradeSystems';
import { getGpaUiStrings } from '@/src/lib/gpaI18n';
import { Link, useRouter } from '@/src/lib/router';
import { SeoHead } from '@/src/components/SeoHead';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { FaqSection } from '@/src/components/FaqSection';
import { AdSlot } from '@/src/components/AdSlot';

const SITE_URL = 'https://www.studyabroadfinder.com';

export function GlobalGradingScalesPage() {
  const { locale } = useRouter();
  const ui = getGpaUiStrings(locale);

  const canonicalUrl = `${SITE_URL}${GPA_MATRIX_SEO.path}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: GPA_MATRIX_SEO.h1,
      url: canonicalUrl,
      description: GPA_MATRIX_SEO.description,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'GPA Converter', item: `${SITE_URL}/gpa-converter` },
        { '@type': 'ListItem', position: 3, name: GPA_MATRIX_SEO.navLabel, item: canonicalUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: GPA_MATRIX_SEO.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <SeoHead
        title={GPA_MATRIX_SEO.title}
        description={GPA_MATRIX_SEO.description}
        canonicalPath={GPA_MATRIX_SEO.path}
        jsonLd={jsonLd}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 print:hidden">
        <Link to="/" className="hover:underline">Home</Link>
        <span className="mx-1.5">/</span>
        <Link to="/gpa-converter" className="hover:underline">{ui.breadcrumbGpa}</Link>
        <span className="mx-1.5">/</span>
        <span className="text-slate-900">{ui.matrixBreadcrumb}</span>
      </nav>

      {/* Header */}
      <header className="mt-3 pb-5 border-b border-slate-200">
        <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wide text-blue-800">
          <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{ui.eyebrow}</span>
        </p>
        <h1 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-950 leading-tight">
          {GPA_MATRIX_SEO.h1}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          {GPA_MATRIX_SEO.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
          <Link
            to="/gpa-converter"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>{ui.matrixOpenHubCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/tools"
            className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-700 hover:underline"
          >
            {ui.allCalculatorsLink}
          </Link>
        </div>
      </header>

      {/* Quick Answer Box */}
      <QuickAnswerBox label={ui.quickAnswerLabel} answer={GPA_MATRIX_SEO.quickAnswer} />

      {/* Main 10-System Comparison Matrix */}
      <section className="mt-7 border border-slate-200 rounded-lg overflow-hidden bg-white">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-lg text-slate-950">
              {ui.matrixBannerTitle}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
              {ui.matrixBannerSubtitle}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-800">
            <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>10 Systems · 5 Tiers</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm min-w-[960px]">
            <thead>
              <tr className="border-b border-slate-200 bg-white text-[11px] uppercase tracking-wide text-slate-600">
                <th className="px-4 py-3 text-start font-semibold sticky start-0 bg-white z-10 border-e border-slate-100">
                  {ui.matrixColSystem}
                </th>
                <th className="px-3 py-3 text-start font-semibold">{ui.matrixColRange}</th>
                <th className="px-3 py-3 text-start font-semibold bg-emerald-50/70 text-emerald-950">
                  {ui.matrixColExceptional}
                </th>
                <th className="px-3 py-3 text-start font-semibold bg-blue-50/70 text-blue-950">
                  {ui.matrixColVeryGood}
                </th>
                <th className="px-3 py-3 text-start font-semibold bg-amber-50/60 text-amber-950">
                  {ui.matrixColGood}
                </th>
                <th className="px-3 py-3 text-start font-semibold bg-slate-50 text-slate-800">
                  {ui.matrixColPass}
                </th>
                <th className="px-3 py-3 text-start font-semibold bg-rose-50/60 text-rose-950">
                  {ui.matrixColFail}
                </th>
                <th className="px-3 py-3 text-end font-semibold print:hidden">
                  {ui.matrixColTool}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {GLOBAL_GRADING_MATRIX_ROWS.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70 align-top">
                  <td className="px-4 py-3.5 sticky start-0 bg-white z-10 border-e border-slate-100">
                    <p className="font-display font-bold text-slate-950 leading-snug">
                      {row.system}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{row.region}</p>
                    <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed max-w-[220px]">
                      {row.note}
                    </p>
                  </td>
                  <td className="px-3 py-3.5">
                    <p className="font-mono font-semibold text-slate-900 text-xs">{row.scaleRange}</p>
                    <span
                      className={`mt-1.5 inline-block text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${
                        row.direction === 'Lower is better'
                          ? 'bg-amber-50 border-amber-200 text-amber-900'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {row.direction}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 font-mono text-xs font-semibold text-emerald-950 bg-emerald-50/30">
                    {row.exceptional}
                  </td>
                  <td className="px-3 py-3.5 font-mono text-xs font-semibold text-blue-950 bg-blue-50/30">
                    {row.veryGood}
                  </td>
                  <td className="px-3 py-3.5 font-mono text-xs text-amber-950 bg-amber-50/20">
                    {row.good}
                  </td>
                  <td className="px-3 py-3.5 font-mono text-xs text-slate-700 bg-slate-50/40">
                    {row.pass}
                  </td>
                  <td className="px-3 py-3.5 font-mono text-xs text-rose-900 bg-rose-50/20">
                    {row.fail}
                  </td>
                  <td className="px-3 py-3.5 text-end whitespace-nowrap print:hidden">
                    <Link
                      to={row.converterPath}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      <span>{ui.matrixOpenTool}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* How to Read Legend */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border border-slate-200 rounded-lg bg-slate-50/70 p-4">
          <h3 className="font-display font-semibold text-sm text-slate-950">
            1. Inverted German Scale
          </h3>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            Germany is the only system here where smaller numbers indicate stronger grades (1.0 Sehr Gut → 4.0 Ausreichend pass → 5.0 Fail). Always use the Modified Bavarian Formula with your university’s exact Nmax and Nmin.
          </p>
        </div>
        <div className="border border-slate-200 rounded-lg bg-slate-50/70 p-4">
          <h3 className="font-display font-semibold text-sm text-slate-950">
            2. Different Passing Floors
          </h3>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            Passing thresholds shift sharply worldwide: 35–40% in the UK &amp; India, 50% in Australia &amp; France (10/20), and 60% in the US &amp; China. That is why raw percentage division distorts admissions equivalency.
          </p>
        </div>
        <div className="border border-slate-200 rounded-lg bg-slate-50/70 p-4">
          <h3 className="font-display font-semibold text-sm text-slate-950">
            3. Relative vs. Absolute Grading
          </h3>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            ECTS letters (A–E) measure percentile standing inside a passing cohort rather than fixed exam percentages, and are designed to sit beside national transcript marks rather than replace them.
          </p>
        </div>
      </section>

      {/* Official Disclaimer */}
      <aside className="mt-6 border border-amber-200 bg-amber-50/70 rounded-lg p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
          <strong>{ui.disclaimerTitle}</strong> {ui.disclaimerBody}
        </p>
      </aside>

      <div className="mt-6 print:hidden">
        <AdSlot slotId="gpa-matrix-inline" format="inline" />
      </div>

      {/* All 24 Pre-Configured Pair Converters */}
      <section className="mt-8 border border-slate-200 rounded-lg p-5 sm:p-6 bg-white print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-display font-bold text-lg text-slate-950">
              {ui.hubByDestinationTitle}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
              {ui.hubByDestinationSubtitle}
            </p>
          </div>
          <Link
            to="/gpa-converter"
            className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>{ui.matrixOpenHubCta}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
          {GPA_DESTINATION_GROUPS.map((group) => (
            <div key={group.heading}>
              <h3 className="font-display font-semibold text-sm text-slate-950">
                {group.heading}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 mb-2.5">{group.subtitle}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {group.slugs.map((s) => {
                  const item = GPA_PAIRS_BY_SLUG[s];
                  if (!item) return null;
                  return (
                    <li key={item.slug}>
                      <Link
                        to={item.path}
                        className="block border border-slate-200 bg-slate-50/50 rounded-md px-3 py-2 text-xs sm:text-[13px] font-semibold text-slate-900 hover:border-blue-300 hover:bg-blue-50/30 hover:text-blue-700 transition-colors"
                      >
                        {item.navLabel}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Visible FAQs matched to FAQPage JSON-LD */}
      <FaqSection
        title={ui.faqTitle}
        subtitle={ui.faqSubtitle}
        faqs={GPA_MATRIX_SEO.faqs}
      />
    </div>
  );
}
