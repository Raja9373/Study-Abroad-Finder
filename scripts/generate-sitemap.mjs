#!/usr/bin/env node
/**
 * StudyAbroadFinder.com — Dynamic XML Sitemap & Sitemap Index Generator
 * Regenerates public/sitemap.xml and public/sitemap-index.xml directly from the
 * typed TypeScript registries via tsx:
 *  - Core static & legal trust routes (15, including /guides)
 *  - All 20 platform module hub routes (18 unique)
 *  - 50 Full-Depth Officially Verified country hubs (/countries/:slug) with visa & PoF rules
 *  - 350 verified university profiles (/universities/:slug)
 *  - 700 verified degree courses (/courses/:slug)
 *  - 150 verified scholarships (/scholarships/:slug)
 *  - 70 student city cost-of-living profiles (/costs/:cityId) covering the 50 full-depth hubs
 *  - 15 student knowledge centre guides (/knowledge-centre/:slug)
 *  - 16 evergreen official-source study guides (/guides/:slug)
 *  - Verified origin-to-destination visa route guides strictly to the 50 full-depth hubs
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const SITE_URL = 'https://www.studyabroadfinder.com';
const TODAY = new Date().toISOString().slice(0, 10);

function extractRegistryRoutes() {
  const code = `
import { ALL_COUNTRIES } from './src/data/countries/registry.ts';
import { VERIFIED_INSTITUTIONS, VERIFIED_COURSES } from './src/data/institutions.ts';
import { VERIFIED_SCHOLARSHIPS } from './src/data/scholarships.ts';
import { CITY_LIVING_COSTS } from './src/data/visaRules.ts';
import { TIER_1_VISA_BY_COUNTRY_ID } from './src/data/immigration/visaRules.ts';
import { PROOF_OF_FUNDS_BY_COUNTRY_ID } from './src/data/immigration/proofOfFunds.ts';
import { KNOWLEDGE_GUIDES } from './src/data/postStudy/knowledgeCentre.ts';
import { EVERGREEN_GUIDES } from './src/data/postStudy/evergreenGuides.ts';
import { CORE_MODULES } from './src/data/modules.ts';
import { GPA_MATRIX_SEO, GPA_PAIR_PAGES } from './src/data/gradeSystems.ts';

const verifiedCountries = ALL_COUNTRIES.filter(
  (c) =>
    c.verificationStatus === 'OFFICIALLY_VERIFIED' &&
    Boolean(TIER_1_VISA_BY_COUNTRY_ID[c.id]) &&
    Boolean(PROOF_OF_FUNDS_BY_COUNTRY_ID[c.id])
);
const verifiedCountryIds = new Set(verifiedCountries.map((c) => c.id));
const filteredCityCosts = CITY_LIVING_COSTS.filter((c) => verifiedCountryIds.has(c.countryId));

console.log(JSON.stringify({
  modulePaths: CORE_MODULES.map((m) => m.path),
  verifiedCountrySlugs: verifiedCountries.map((c) => c.slug),
  excludedCountryCount: ALL_COUNTRIES.length - verifiedCountries.length,
  excludedCityCount: CITY_LIVING_COSTS.length - filteredCityCosts.length,
  uniSlugs: VERIFIED_INSTITUTIONS.map((u) => u.slug),
  courseSlugs: VERIFIED_COURSES.map((c) => c.slug),
  scholarshipSlugs: VERIFIED_SCHOLARSHIPS.map((s) => s.slug),
  cityCostIds: filteredCityCosts.map((c) => c.id),
  guideSlugs: KNOWLEDGE_GUIDES.map((g) => g.slug),
  evergreenGuideSlugs: EVERGREEN_GUIDES.map((g) => g.slug),
  gpaPairPaths: [GPA_MATRIX_SEO.path, ...GPA_PAIR_PAGES.map((p) => p.path)],
}));
`;
  const stdout = execFileSync('npx', ['tsx', '-e', code], {
    cwd: ROOT,
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  });
  return JSON.parse(stdout.trim());
}

function buildSitemap() {
  const {
    modulePaths,
    verifiedCountrySlugs,
    excludedCountryCount,
    excludedCityCount,
    uniSlugs,
    courseSlugs,
    scholarshipSlugs,
    cityCostIds,
    guideSlugs,
    evergreenGuideSlugs,
    gpaPairPaths,
  } = extractRegistryRoutes();
  const verifiedCountrySlugSet = new Set(verifiedCountrySlugs);

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/countries', priority: '0.9', changefreq: 'weekly' },
    { path: '/compare', priority: '0.9', changefreq: 'monthly' },
    { path: '/tools', priority: '0.9', changefreq: 'monthly' },
    { path: '/gpa-converter', priority: '0.9', changefreq: 'monthly' },
    { path: '/guides', priority: '0.9', changefreq: 'weekly' },
    { path: '/data-audit', priority: '0.9', changefreq: 'weekly' },
    { path: '/scholarships/fully-funded', priority: '0.8', changefreq: 'weekly' },
    { path: '/scholarships/eligibility', priority: '0.8', changefreq: 'monthly' },
    { path: '/deadlines', priority: '0.9', changefreq: 'weekly' },
    { path: '/about', priority: '0.6', changefreq: 'monthly' },
    { path: '/methodology', priority: '0.6', changefreq: 'monthly' },
    { path: '/privacy-policy', priority: '0.6', changefreq: 'monthly' },
    { path: '/terms-of-use', priority: '0.6', changefreq: 'monthly' },
    { path: '/affiliate-disclosure', priority: '0.6', changefreq: 'monthly' },
    { path: '/contact', priority: '0.6', changefreq: 'monthly' },
  ];

  const topOrigins = ['india', 'nigeria', 'pakistan', 'bangladesh'];
  const routePaths = [];
  for (const orig of topOrigins) {
    for (const dest of verifiedCountrySlugs) {
      if (orig !== dest) {
        routePaths.push(`/routes/${orig}-to-${dest}`);
      }
    }
  }

  const additionalSendingOrigins = ['vietnam', 'brazil', 'china', 'philippines', 'ghana', 'kenya'];
  const top30DestSlugs = [
    'usa', 'united-kingdom', 'canada', 'australia', 'germany', 'france',
    'netherlands', 'ireland', 'sweden', 'finland', 'norway', 'denmark',
    'switzerland', 'italy', 'spain', 'austria', 'belgium', 'poland',
    'czechia', 'hungary', 'portugal', 'japan', 'south-korea', 'singapore',
    'malaysia', 'united-arab-emirates', 'saudi-arabia', 'new-zealand', 'china', 'india',
  ];
  for (const orig of additionalSendingOrigins) {
    for (const dest of top30DestSlugs) {
      if (orig !== dest && verifiedCountrySlugSet.has(dest)) {
        const corridor = `/routes/${orig}-to-${dest}`;
        if (!routePaths.includes(corridor)) {
          routePaths.push(corridor);
        }
      }
    }
  }

  const featuredGscCorridors = [
    '/routes/qatar-to-germany',
    '/routes/qatar-to-new-zealand',
    '/routes/qatar-to-ireland',
    '/routes/bangladesh-to-united-arab-emirates',
    '/routes/philippines-to-japan',
    '/routes/philippines-to-singapore',
    '/routes/pakistan-to-south-korea',
    '/routes/pakistan-to-australia',
    '/routes/india-to-spain',
    '/routes/india-to-germany',
    '/routes/brazil-to-netherlands',
    '/routes/pakistan-to-india',
  ];
  for (const corridorPath of featuredGscCorridors) {
    const destSlug = corridorPath.replace('/routes/', '').split('-to-').slice(1).join('-to-');
    if (verifiedCountrySlugSet.has(destSlug) && !routePaths.includes(corridorPath)) {
      routePaths.push(corridorPath);
    }
  }

  const seen = new Set();
  const chunks = {
    core: [],
    countries: [],
    universities: [],
    courses: [],
    scholarships: [],
    routes: [],
  };

  function addEntry(chunkName, urlPath, priority = '0.7', changefreq = 'monthly') {
    const cleanPath = urlPath.split('?')[0].split('#')[0] || '/';
    if (seen.has(cleanPath)) return;
    seen.add(cleanPath);
    chunks[chunkName].push({
      loc: `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`,
      lastmod: TODAY,
      changefreq,
      priority,
    });
  }

  for (const r of staticRoutes) addEntry('core', r.path, r.priority, r.changefreq);
  for (const p of modulePaths) addEntry('core', p, '0.9', p === '/scholarships' ? 'weekly' : 'monthly');
  for (const id of cityCostIds) addEntry('core', `/costs/${id}`, '0.7', 'monthly');
  for (const s of guideSlugs) addEntry('core', `/knowledge-centre/${s}`, '0.7', 'monthly');
  for (const s of evergreenGuideSlugs) addEntry('core', `/guides/${s}`, '0.8', 'weekly');
  for (const p of gpaPairPaths) addEntry('core', p, '0.8', 'monthly');

  for (const s of verifiedCountrySlugs) addEntry('countries', `/countries/${s}`, '0.8', 'weekly');
  for (const s of uniSlugs) addEntry('universities', `/universities/${s}`, '0.8', 'monthly');
  for (const s of courseSlugs) addEntry('courses', `/courses/${s}`, '0.7', 'monthly');
  for (const s of scholarshipSlugs) addEntry('scholarships', `/scholarships/${s}`, '0.8', 'weekly');
  for (const p of routePaths) addEntry('routes', p, '0.7', 'monthly');

  const renderUrlset = (items) =>
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...items.map(
        (e) =>
          `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
      ),
      '</urlset>',
      '',
    ].join('\n');

  const chunkFiles = [
    { name: 'core', file: 'sitemap-core.xml' },
    { name: 'countries', file: 'sitemap-countries.xml' },
    { name: 'universities', file: 'sitemap-universities.xml' },
    { name: 'courses', file: 'sitemap-courses.xml' },
    { name: 'scholarships', file: 'sitemap-scholarships.xml' },
    { name: 'routes', file: 'sitemap-routes.xml' },
  ];

  const allEntries = [];
  for (const { name, file } of chunkFiles) {
    const items = chunks[name];
    allEntries.push(...items);
    fs.writeFileSync(path.join(ROOT, 'public', file), renderUrlset(items), 'utf8');
  }

  fs.writeFileSync(path.join(ROOT, 'public/sitemap.xml'), renderUrlset(allEntries), 'utf8');

  const sitemapIndexXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...chunkFiles.map(
      ({ file }) =>
        `  <sitemap>\n    <loc>${SITE_URL}/${file}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </sitemap>`
    ),
    '</sitemapindex>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(ROOT, 'public/sitemap-index.xml'), sitemapIndexXml, 'utf8');

  console.log(
    `[generate-sitemap] Wrote ${allEntries.length} canonical URLs across 6 chunked sitemaps + sitemap-index.xml ` +
      `(core=${chunks.core.length}, countries=${chunks.countries.length}, universities=${chunks.universities.length}, ` +
      `courses=${chunks.courses.length}, scholarships=${chunks.scholarships.length}, routes=${chunks.routes.length}, ` +
      `excludedCountries=${excludedCountryCount}, excludedCities=${excludedCityCount})`
  );
}

buildSitemap();
