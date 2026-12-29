import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Link, useRouter } from '@/src/lib/router';
import { CURRENCY_OPTIONS, getUiStrings, SUPPORTED_LOCALES } from '@/src/lib/i18n';
import { CONTACT_EMAIL } from '@/src/config/site';
import type { DisplayCurrency, SupportedLocale } from '@/src/types/education';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, locale, setLocale, currency, setCurrency } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = getUiStrings(locale);

  const navItems = [
    { label: t.navCountries, to: '/countries' },
    { label: t.navUniversities, to: '/universities' },
    { label: t.navCourses, to: '/courses' },
    { label: t.navScholarships, to: '/scholarships' },
    { label: t.navAdmissionsVisa, to: '/visa' },
    { label: t.navCostsWork, to: '/costs' },
    { label: t.navCompare, to: '/compare' },
    { label: 'GPA Converter', to: '/gpa-converter' },
    { label: t.navFreeTools, to: '/tools' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 font-display font-bold text-lg tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700 rounded"
          >
            <Globe className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
            <span>StudyAbroadFinder.com</span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-3 2xl:gap-4 text-sm font-medium text-slate-600"
          >
            {navItems.map((item) => {
              const active =
                pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 px-1.5 py-1.5 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    active
                      ? 'border-blue-700 text-slate-950 font-semibold'
                      : 'border-transparent hover:text-slate-950 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <label className="sr-only" htmlFor="header-locale-select">
              Language
            </label>
            <select
              id="header-locale-select"
              value={locale}
              onChange={(e) => setLocale(e.target.value as SupportedLocale)}
              className="h-9 px-2.5 text-xs font-medium bg-slate-50 border border-slate-300 rounded-md text-slate-800 focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              {SUPPORTED_LOCALES.map((loc) => (
                <option key={loc.code} value={loc.code}>
                  {loc.nativeLabel} · {loc.label}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="header-currency-select">
              Display Currency
            </label>
            <select
              id="header-currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as DisplayCurrency)}
              className="hidden sm:block h-9 px-2.5 text-xs font-mono font-medium bg-slate-50 border border-slate-300 rounded-md text-slate-800 focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              {CURRENCY_OPTIONS.map((curr) => (
                <option key={curr.code} value={curr.code}>
                  {curr.code} ({curr.symbol})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4">
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2.5">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-md text-sm font-medium border ${
                    pathname === item.to
                      ? 'bg-blue-50 border-blue-200 text-blue-900'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/finder"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-md text-sm font-medium bg-slate-50 border border-slate-200 text-slate-700"
              >
                Study Finder
              </Link>
              <Link
                to="/guides"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-md text-sm font-medium bg-slate-50 border border-slate-200 text-slate-700"
              >
                16 Study Guides
              </Link>
              <Link
                to="/data-audit"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-md text-sm font-medium bg-slate-50 border border-slate-200 text-slate-700"
              >
                Data Audit (249)
              </Link>
            </nav>
            <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs text-slate-600">Display Currency</span>
              <select
                aria-label="Mobile Currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as DisplayCurrency)}
                className="h-9 px-2.5 text-xs font-mono bg-slate-50 border border-slate-300 rounded-md"
              >
                {CURRENCY_OPTIONS.map((curr) => (
                  <option key={curr.code} value={curr.code}>
                    {curr.code} ({curr.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-200 bg-slate-50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="md:col-span-2">
              <p className="font-display font-bold text-base text-slate-950">
                StudyAbroadFinder.com
              </p>
              <p className="mt-2 text-sm text-slate-600 max-w-md leading-relaxed">
                {t.tagline} An independent, public-information international education index. No
                agency logins, no paid university rankings, and no fabricated fees.
              </p>
              <p className="mt-3 text-xs text-slate-500">
                Non-affiliation notice: StudyAbroadFinder.com is not affiliated with any government
                immigration department, university, or commercial education agency. Always confirm
                final requirements directly on official government portals.
              </p>
              <p className="mt-3 text-xs text-slate-700">
                Editorial &amp; Corrections:{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono font-semibold text-blue-700 hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900">Core Directories</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link to="/countries" className="hover:text-slate-950">
                    All 249 Countries &amp; Territories
                  </Link>
                </li>
                <li>
                  <Link to="/universities" className="hover:text-slate-950">
                    Global University Directory
                  </Link>
                </li>
                <li>
                  <Link to="/scholarships" className="hover:text-slate-950">
                    Government Scholarships
                  </Link>
                </li>
                <li>
                  <Link to="/visa" className="hover:text-slate-950">
                    Global Student Visa Finder
                  </Link>
                </li>
                <li>
                  <Link to="/compare" className="hover:text-slate-950">
                    Country Comparison Hub
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900">Transparency &amp; Tools</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link to="/guides" className="hover:text-slate-950">
                    16 Evergreen Official-Source Study-Abroad Guides
                  </Link>
                </li>
                <li>
                  <Link to="/gpa-converter" className="hover:text-slate-950">
                    Global GPA Converter
                  </Link>
                </li>
                <li>
                  <Link to="/gpa-converter/global-grading-scales-comparison" className="hover:text-slate-950">
                    10-Scale Grading Matrix
                  </Link>
                </li>
                <li>
                  <Link to="/tools" className="hover:text-slate-950">
                    15 Free Student Calculators
                  </Link>
                </li>
                <li>
                  <Link to="/data-audit" className="hover:text-slate-950">
                    Launch QA &amp; Link Audit
                  </Link>
                </li>
                <li>
                  <Link to="/knowledge-centre" className="hover:text-slate-950">
                    Student Knowledge Centre
                  </Link>
                </li>
                <li>
                  <a href="/sitemap-index.xml" className="hover:text-slate-950">
                    XML Sitemap Index
                  </a>
                </li>
                <li>
                  <a href="/robots.txt" className="hover:text-slate-950">
                    Robots.txt
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900">Trust &amp; Legal</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link to="/about" className="hover:text-slate-950">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/methodology" className="hover:text-slate-950">
                    Verification Methodology
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="hover:text-slate-950">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-of-use" className="hover:text-slate-950">
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link to="/affiliate-disclosure" className="hover:text-slate-950">
                    Advertising Disclosure
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-slate-950">
                    Contact &amp; Corrections
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} StudyAbroadFinder.com · Public Educational Reference</span>
            <span className="font-mono tabular-nums">
              249 ISO-3166 Jurisdictions · 61,752 Origin-to-Destination Routes
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
