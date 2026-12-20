import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  ExternalLink,
  Globe2,
  GraduationCap,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { ALL_COUNTRIES, TIER_1_COUNTRIES, getVerificationAuditStats } from '@/src/data/countries/registry';
import { VERIFIED_COURSES, VERIFIED_INSTITUTIONS } from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { EVERGREEN_GUIDES } from '@/src/data/postStudy/evergreenGuides';
import { CORE_MODULES } from '@/src/data/modules';
import { Link, useRouter } from '@/src/lib/router';
import { getHomeSeoMeta, getUiStrings } from '@/src/lib/i18n';
import { usePageSeo } from '@/src/lib/seo';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import {
  GSC_EVERGREEN_GLOSSARY_FAQS,
  TrendingCorridorsAndGlossary,
} from '@/src/components/TrendingCorridorsAndGlossary';
import { MostSearchedGrid } from '@/src/components/MostSearchedGrid';
import { TrendingIn2026Section } from '@/src/components/TrendingIn2026Section';
import { HomeCalculatorsSection } from '@/src/components/HomeCalculatorsSection';
import { SITE_URL } from '@/src/config/site';

export function HomePage() {
  const { locale, navigate } = useRouter();
  const t = getUiStrings(locale);
  const homeSeo = useMemo(() => getHomeSeoMeta(locale), [locale]);
  const [query, setQuery] = useState('');

  const stats = useMemo(() => getVerificationAuditStats(), []);

  usePageSeo({
    title: homeSeo.title,
    description: homeSeo.description,
    canonicalPath: '/',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'StudyAbroadFinder.com',
        url: `${SITE_URL}/`,
        description: homeSeo.description,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/finder?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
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
    ],
  });

  const liveMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return null;

    const countries = ALL_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.id.toLowerCase() === q ||
        c.region.toLowerCase().includes(q)
    ).slice(0, 5);

    const institutions = VERIFIED_INSTITUTIONS.filter(
      (i) => i.name.toLowerCase().includes(q) || i.city.toLowerCase().includes(q)
    ).slice(0, 3);

    const courses = VERIFIED_COURSES.filter(
      (c) => c.title.toLowerCase().includes(q) || c.fieldOfStudy.toLowerCase().includes(q)
    ).slice(0, 3);

    const scholarships = VERIFIED_SCHOLARSHIPS.filter(
      (s) => s.name.toLowerCase().includes(q) || s.provider.toLowerCase().includes(q)
    ).slice(0, 3);

    return { countries, institutions, courses, scholarships };
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/finder?q=${encodeURIComponent(q)}` : '/finder');
  };

  const categories = [
    'Discovery & Institutions',
    'Scholarships & Deadlines',
    'Visas & Language',
    'Costs, Work & Long-Term',
  ] as const;

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-600 tracking-wide">
              {homeSeo.eyebrow}
            </p>
            <h1 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight text-slate-950 [text-wrap:balance]">
              {t.heroTitle}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t.heroSubtitle}
            </p>

            {/* Unified Quick Search */}
            <form onSubmit={handleSearchSubmit} className="mt-7 relative">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search
                    className="w-5 h-5 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label={t.searchPlaceholder}
                    className="w-full h-12 ps-11 pe-4 bg-white border border-slate-300 rounded-lg text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-blue-700"
                  />
                </div>
                <button
                  type="submit"
                  className="h-12 px-6 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  {t.searchAction}
                </button>
              </div>

              {liveMatches && (
                <div className="mt-2 bg-white border border-slate-200 rounded-lg p-4 shadow-sm space-y-3">
                  {liveMatches.countries.length === 0 &&
                  liveMatches.institutions.length === 0 &&
                  liveMatches.courses.length === 0 &&
                  liveMatches.scholarships.length === 0 ? (
                    <p className="text-sm text-slate-600">
                      No direct match found for &ldquo;{query}&rdquo;. Press Search to filter all 249 countries.
                    </p>
                  ) : (
                    <>
                      {liveMatches.countries.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-slate-500 mb-1.5">Countries</p>
                          <div className="flex flex-wrap gap-2">
                            {liveMatches.countries.map((c) => (
                              <Link
                                key={c.id}
                                to={`/countries/${c.slug}`}
                                className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 text-sm text-slate-900"
                              >
                                <span className="font-mono text-xs text-slate-500">{c.id}</span>
                                <span className="font-medium">{c.name}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {liveMatches.institutions.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-slate-500 mb-1.5">Universities</p>
                          <ul className="space-y-1">
                            {liveMatches.institutions.map((inst) => (
                              <li key={inst.id}>
                                <Link
                                  to={`/universities/${inst.slug}`}
                                  className="text-sm text-blue-700 hover:underline font-medium"
                                >
                                  {inst.name} — {inst.city}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {liveMatches.scholarships.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-slate-500 mb-1.5">Scholarships</p>
                          <ul className="space-y-1">
                            {liveMatches.scholarships.map((sch) => (
                              <li key={sch.id}>
                                <Link
                                  to={`/scholarships/${sch.slug}`}
                                  className="text-sm text-blue-700 hover:underline font-medium"
                                >
                                  {sch.name} ({sch.fundingType.replace('_', ' ')})
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {liveMatches.courses.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-slate-500 mb-1.5">Courses</p>
                          <ul className="space-y-1">
                            {liveMatches.courses.map((crs) => (
                              <li key={crs.id}>
                                <Link
                                  to={`/courses/${crs.slug}`}
                                  className="text-sm text-blue-700 hover:underline font-medium"
                                >
                                  {crs.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </form>

            {/* Clean quantitative summary strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 font-mono tabular-nums">
              <span>{stats.total} {homeSeo.countriesCountLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{stats.officiallyVerified} {homeSeo.verifiedDestLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{stats.totalRoutes.toLocaleString()} {homeSeo.routesCountLabel}</span>
              <span aria-hidden="true">·</span>
              <Link to="/data-audit" className="text-blue-700 hover:underline font-sans font-medium">
                {homeSeo.viewAuditLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Three Main Entry Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-slate-200 rounded-lg p-6 bg-white flex flex-col justify-between">
            <div>
              <GraduationCap className="w-6 h-6 text-blue-700" aria-hidden="true" />
              <h2 className="mt-4 font-display font-semibold text-lg text-slate-950">
                {t.entryUniversitiesTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.entryUniversitiesDesc}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm font-semibold">
              <Link
                to="/universities"
                className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-900"
              >
                <span>Universities</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/courses"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-950"
              >
                <span>Courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-6 bg-white flex flex-col justify-between">
            <div>
              <Award className="w-6 h-6 text-blue-700" aria-hidden="true" />
              <h2 className="mt-4 font-display font-semibold text-lg text-slate-950">
                {t.entryScholarshipsTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.entryScholarshipsDesc}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm font-semibold">
              <Link
                to="/scholarships"
                className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-900"
              >
                <span>All Scholarships</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/scholarships/fully-funded"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-950"
              >
                <span>Fully Funded</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-6 bg-white flex flex-col justify-between">
            <div>
              <Globe2 className="w-6 h-6 text-blue-700" aria-hidden="true" />
              <h2 className="mt-4 font-display font-semibold text-lg text-slate-950">
                {t.entryCountriesTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.entryCountriesDesc}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm font-semibold">
              <Link
                to="/countries"
                className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-900"
              >
                <span>Browse 249 Countries</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/visa"
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-950"
              >
                <span>Visa Finder</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 2026 Cost & Proof-of-Funds Calculator + International Grade / GPA Converter */}
      <HomeCalculatorsSection />

      {/* Top Searched 2026 Study Abroad Guides */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
        <MostSearchedGrid className="mt-0" />
      </div>

      {/* Trending in 2026 — 24 High-CTR GSC Priority Pages */}
      <TrendingIn2026Section />

      {/* Priority Destinations Grid (20 Tier 1) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-950">
              {t.priorityDestinationsTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              All 20 priority study destinations with verified national education regulators and immigration authorities.
            </p>
          </div>
          <Link
            to="/countries"
            className="text-sm font-semibold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>View all 249 countries</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TIER_1_COUNTRIES.map((country) => (
            <div
              key={country.id}
              className="border border-slate-200 rounded-lg p-4 bg-white hover:border-slate-300 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <Link
                    to={`/countries/${country.slug}`}
                    className="font-display font-semibold text-base text-slate-950 hover:text-blue-700 leading-snug"
                  >
                    {country.name}
                  </Link>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 shrink-0 pt-0.5">
                    <span>{country.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{country.currencyCode}</span>
                  </span>
                </div>

                <div className="mt-2.5">
                  <VerificationBadge status={country.verificationStatus} compact />
                </div>

                <p className="mt-3 text-xs text-slate-600 line-clamp-2">
                  Regulator: {country.educationRegulator.name}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-mono tabular-nums text-slate-500">
                  Coverage {country.dataCoveragePercent}%
                </span>
                <div className="flex items-center gap-3">
                  {country.educationRegulator.url && (
                    <a
                      href={country.educationRegulator.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-950"
                      title={`Official regulator for ${country.name}`}
                    >
                      <span>Official</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    to={`/countries/${country.slug}`}
                    className="font-semibold text-blue-700 hover:underline"
                  >
                    Guide
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Collapsible AdSense Container (zero height when unfilled) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AdSlot slotId="home-mid-leaderboard" format="leaderboard" />
      </div>

      {/* 20 Core Modules Hub */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-6">
          <h2 className="font-display font-bold text-2xl text-slate-950">
            {t.modulesHubTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Direct 1-click access to all 20 public directories, eligibility checkers, visa tools, and pathway guides.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => {
            const items = CORE_MODULES.filter((m) => m.category === cat);
            return (
              <div key={cat} className="border border-slate-200 rounded-lg p-5 bg-white">
                <h3 className="font-display font-semibold text-base text-slate-950 pb-3 border-b border-slate-100">
                  {cat}
                </h3>
                <ul className="mt-3 divide-y divide-slate-100">
                  {items.map((mod) => (
                    <li key={mod.id} className="py-2.5 first:pt-1 last:pb-0">
                      <Link
                        to={mod.path}
                        className="group flex items-start justify-between gap-3"
                      >
                        <div>
                          <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                            {String(mod.id).padStart(2, '0')}. {mod.title}
                          </span>
                          <p className="text-xs text-slate-600 mt-0.5">{mod.shortDescription}</p>
                        </div>
                        <ArrowRight
                          className="w-4 h-4 text-slate-400 group-hover:text-blue-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 16 Evergreen Official-Source Study-Abroad Guides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-950">
              16 Evergreen Official-Source Study-Abroad Guides
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Deeply researched reference guides citing higher-education ministries, ENIC-NARIC &amp; WES credential evaluators, and national immigration authorities.
            </p>
          </div>
          <Link
            to="/guides"
            className="text-sm font-semibold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Browse all 16 official-source guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EVERGREEN_GUIDES.map((g) => (
            <Link
              key={g.id}
              to={`/guides/${g.slug}`}
              className="group border border-slate-200 rounded-lg p-4 bg-white hover:border-blue-300 transition-colors flex items-start justify-between gap-3"
            >
              <div>
                <p className="text-xs font-mono font-semibold text-blue-800">
                  Guide #{g.number} · {g.category}
                </p>
                <h3 className="mt-1 font-display font-semibold text-sm sm:text-base text-slate-950 group-hover:text-blue-700 leading-snug">
                  {g.title}
                </h3>
              </div>
              <ArrowRight
                className="w-4 h-4 text-slate-400 group-hover:text-blue-700 shrink-0 mt-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Bilateral Student Visa Pathways & Regulatory Glossary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
        <TrendingCorridorsAndGlossary />
      </section>

      {/* Transparency & Trust Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
        <div className="border border-slate-200 rounded-lg bg-slate-50 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-slate-950">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                <h2 className="font-display font-bold text-lg">{t.trustBannerTitle}</h2>
              </div>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.trustBannerBody}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
              <Link
                to="/data-audit"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Inspect 249-Country Data Audit</span>
              </Link>
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm font-semibold hover:bg-slate-100 whitespace-nowrap"
              >
                <span>15 Free Calculators</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
