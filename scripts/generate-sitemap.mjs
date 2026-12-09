#!/usr/bin/env node
/**
 * StudyAbroadFinder.com — Dynamic XML Sitemap & Sitemap Index Generator
 * Regenerates public/sitemap.xml and public/sitemap-index.xml directly from the
 * typed TypeScript registries via tsx:
 *  - Core static & legal trust routes (15, including /guides)
 *  - All 20 platform module hub routes (18 unique)
 *  - 249 Officially Verified country hubs (/countries/:slug) — 100% ISO-3166 coverage
 *  - 280 verified university profiles (/universities/:slug)
 *  - 560 verified degree courses (/courses/:slug)
 *  - 150 verified scholarships (/scholarships/:slug)
 *  - 269 student city cost-of-living profiles (/costs/:cityId) covering all 249 countries
 *  - 15 student knowledge centre guides (/knowledge-centre/:slug)
 *  - 10 evergreen official-source study guides (/guides/:slug)
 *  - 992 verified origin-to-destination visa route guides (/routes/:origin-to-:dest)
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
import { KNOWLEDGE_GUIDES } from './src/data/postStudy/knowledgeCentre.ts';
import { EVERGREEN_GUIDES } from './src/data/postStudy/evergreenGuides.ts';
import { CORE_MODULES } from './src/data/modules.ts';

const verifiedCountries = ALL_COUNTRIES.filter((c) => c.verificationStatus === 'OFFICIALLY_VERIFIED');

console.log(JSON.stringify({
  modulePaths: CORE_MODULES.map((m) => m.path),
  verifiedCountrySlugs: verifiedCountries.map((c) => c.slug),
  uniSlugs: VERIFIED_INSTITUTIONS.map((u) => u.slug),
  courseSlugs: VERIFIED_COURSES.map((c) => c.slug),
  scholarshipSlugs: VERIFIED_SCHOLARSHIPS.map((s) => s.slug),
  cityCostIds: CITY_LIVING_COSTS.map((c) => c.id),
  guideSlugs: KNOWLEDGE_GUIDES.map((g) => g.slug),
  evergreenGuideSlugs: EVERGREEN_GUIDES.map((g) => g.slug),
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
    uniSlugs,
    courseSlugs,
    scholarshipSlugs,
    cityCostIds,
    guideSlugs,
    evergreenGuideSlugs,
  } = extractRegistryRoutes();

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/countries', priority: '0.9', changefreq: 'weekly' },
    { path: '/compare', priority: '0.9', changefreq: 'monthly' },
    { path: '/tools', priority: '0.9', changefreq: 'monthly' },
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
    'united-states', 'united-kingdom', 'canada', 'australia', 'germany', 'france',
    'netherlands', 'ireland', 'sweden', 'finland', 'norway', 'denmark',
    'switzerland', 'italy', 'spain', 'austria', 'belgium', 'poland',
    'czechia', 'hungary', 'portugal', 'japan', 'south-korea', 'singapore',
    'malaysia', 'united-arab-emirates', 'saudi-arabia', 'new-zealand', 'china', 'india',
  ];
  for (const orig of additionalSendingOrigins) {
    for (const dest of top30DestSlugs) {
      if (orig !== dest) {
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
    if (!routePaths.includes(corridorPath)) {
      routePaths.push(corridorPath);
    }
  }

  const seen = new Set();
  const entries = [];

  function addEntry(urlPath, priority = '0.7', changefreq = 'monthly') {
    if (seen.has(urlPath)) return;
    seen.add(urlPath);
    entries.push({
      loc: `${SITE_URL}${urlPath === '/' ? '/' : urlPath}`,
      lastmod: TODAY,
      changefreq,
      priority,
    });
  }

  for (const r of staticRoutes) addEntry(r.path, r.priority, r.changefreq);
  for (const p of modulePaths) addEntry(p, '0.9', p === '/scholarships' ? 'weekly' : 'monthly');
  for (const s of verifiedCountrySlugs) addEntry(`/countries/${s}`, '0.8', 'weekly');
  for (const s of uniSlugs) addEntry(`/universities/${s}`, '0.8', 'monthly');
  for (const s of courseSlugs) addEntry(`/courses/${s}`, '0.7', 'monthly');
  for (const s of scholarshipSlugs) addEntry(`/scholarships/${s}`, '0.8', 'weekly');
  for (const id of cityCostIds) addEntry(`/costs/${id}`, '0.7', 'monthly');
  for (const s of guideSlugs) addEntry(`/knowledge-centre/${s}`, '0.7', 'monthly');
  for (const s of evergreenGuideSlugs) addEntry(`/guides/${s}`, '0.8', 'weekly');
  for (const p of routePaths) addEntry(p, '0.7', 'monthly');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (e) =>
        `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  const outPath = path.join(ROOT, 'public/sitemap.xml');
  fs.writeFileSync(outPath, xml, 'utf8');

  const sitemapIndexXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <sitemap>',
    `    <loc>${SITE_URL}/sitemap.xml</loc>`,
    `    <lastmod>${TODAY}</lastmod>`,
    '  </sitemap>',
    '</sitemapindex>',
    '',
  ].join('\n');

  const indexOutPath = path.join(ROOT, 'public/sitemap-index.xml');
  fs.writeFileSync(indexOutPath, sitemapIndexXml, 'utf8');

  console.log(
    `[generate-sitemap] Wrote ${entries.length} canonical URLs to public/sitemap.xml and public/sitemap-index.xml ` +
      `(verifiedCountries=${verifiedCountrySlugs.length}, universities=${uniSlugs.length}, courses=${courseSlugs.length}, ` +
      `scholarships=${scholarshipSlugs.length}, cities=${cityCostIds.length}, knowledgeGuides=${guideSlugs.length}, ` +
      `evergreenGuides=${evergreenGuideSlugs.length}, routes=${routePaths.length})`
  );
}

buildSitemap();
