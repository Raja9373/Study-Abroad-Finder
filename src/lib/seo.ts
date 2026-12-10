import { useEffect } from 'react';
import { ALL_COUNTRIES } from '@/src/data/countries/registry';
import { VERIFIED_COURSES, VERIFIED_INSTITUTIONS } from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { CITY_LIVING_COSTS } from '@/src/data/studentLife/livingCostsAndWork';
import { CORE_MODULES } from '@/src/data/modules';
import { KNOWLEDGE_GUIDES } from '@/src/data/postStudy/knowledgeCentre';
import { EVERGREEN_GUIDES } from '@/src/data/postStudy/evergreenGuides';
import { SUPPORTED_LOCALES, getLocaleConfig } from '@/src/lib/i18n';
import { useRouter } from '@/src/lib/router';
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '@/src/config/site';
import type { SupportedLocale } from '@/src/types/education';

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export const TRUST_LEGAL_PATHS = [
  '/about',
  '/methodology',
  '/privacy-policy',
  '/terms-of-use',
  '/affiliate-disclosure',
  '/contact',
] as const;

const OG_LOCALE_MAP: Record<SupportedLocale, string> = {
  en: 'en_US',
  'zh-CN': 'zh_CN',
  'zh-TW': 'zh_TW',
  es: 'es_ES',
  de: 'de_DE',
  ar: 'ar_AR',
  pt: 'pt_PT',
  fr: 'fr_FR',
  no: 'nb_NO',
  da: 'da_DK',
  sv: 'sv_SE',
  hi: 'hi_IN',
};

export function buildCanonicalUrl(path: string, locale: SupportedLocale = 'en'): string {
  const cleanPath = path.length > 1 ? path.replace(/\/+$/, '') : '/';
  const baseEnglishUrl = cleanPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`;
  return locale !== 'en' ? `${baseEnglishUrl}?lang=${locale}` : baseEnglishUrl;
}

function upsertMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function usePageSeo({ title, description, canonicalPath, noindex = false, jsonLd }: SeoConfig) {
  const { locale } = useRouter();

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const localeCfg = getLocaleConfig(locale);
    document.documentElement.lang = localeCfg.code;
    document.documentElement.dir = localeCfg.dir;
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', OG_LOCALE_MAP[locale] ?? 'en_US');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const resolvedPath = canonicalPath ?? window.location.pathname;
    const cleanPath = resolvedPath.length > 1 ? resolvedPath.replace(/\/+$/, '') : '/';
    const baseEnglishUrl = cleanPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`;
    const canonicalUrl =
      locale !== 'en' ? `${baseEnglishUrl}?lang=${locale}` : baseEnglishUrl;

    upsertMeta('property', 'og:url', canonicalUrl);

    // Ensure a single self-referencing canonical <link> element
    const existingCanonicals = document.querySelectorAll('link[rel="canonical"]');
    existingCanonicals.forEach((node, idx) => {
      if (idx > 0) node.remove();
    });
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Emit reciprocal multilingual hreflang alternates for all 12 supported locales + x-default
    document
      .querySelectorAll('link[rel="alternate"][data-saf-hreflang="true"], link[rel="alternate"][hreflang]')
      .forEach((el) => {
        el.remove();
      });
    if (!noindex) {
      for (const loc of SUPPORTED_LOCALES) {
        const alt = document.createElement('link');
        alt.setAttribute('rel', 'alternate');
        alt.setAttribute('hreflang', loc.code);
        alt.setAttribute(
          'href',
          loc.code === 'en' ? baseEnglishUrl : `${baseEnglishUrl}?lang=${loc.code}`
        );
        alt.setAttribute('data-saf-hreflang', 'true');
        document.head.appendChild(alt);
      }
      const xDefault = document.createElement('link');
      xDefault.setAttribute('rel', 'alternate');
      xDefault.setAttribute('hreflang', 'x-default');
      xDefault.setAttribute('href', baseEnglishUrl);
      xDefault.setAttribute('data-saf-hreflang', 'true');
      document.head.appendChild(xDefault);
    }

    // Site-wide Schema.org Organization JSON-LD with verified contactPoint
    const existingOrgScript = document.getElementById('saf-org-jsonld');
    if (existingOrgScript) existingOrgScript.remove();
    const orgScript = document.createElement('script');
    orgScript.id = 'saf-org-jsonld';
    orgScript.type = 'application/ld+json';
    orgScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      description: 'Independent public reference directory for global higher education.',
      contactPoint: {
        '@type': 'ContactPoint',
        email: CONTACT_EMAIL,
        contactType: 'editorial and user support',
      },
    });
    document.head.appendChild(orgScript);

    // Single route-specific dynamic JSON-LD payload
    const existingScript = document.getElementById('saf-dynamic-jsonld');
    if (existingScript) existingScript.remove();

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'saf-dynamic-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, noindex, jsonLd, locale]);
}

const TOP_ORIGIN_SLUGS = [
  'india',
  'nigeria',
  'pakistan',
  'bangladesh',
  'vietnam',
  'philippines',
  'brazil',
  'united-arab-emirates',
  'china',
  'south-korea',
];

export function buildSitemapXml(baseUrl = SITE_URL): string {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const staticPaths = [
    '/',
    '/countries',
    '/compare',
    '/tools',
    '/guides',
    '/data-audit',
    '/scholarships/fully-funded',
    '/scholarships/eligibility',
    '/deadlines',
    ...TRUST_LEGAL_PATHS,
    ...CORE_MODULES.map((m) => m.path),
  ];

  const verifiedCountries = ALL_COUNTRIES.filter(
    (c) => c.verificationStatus === 'OFFICIALLY_VERIFIED'
  );
  const countryPaths = verifiedCountries.map((c) => `/countries/${c.slug}`);
  const universityPaths = VERIFIED_INSTITUTIONS.map((i) => `/universities/${i.slug}`);
  const coursePaths = VERIFIED_COURSES.map((c) => `/courses/${c.slug}`);
  const scholarshipPaths = VERIFIED_SCHOLARSHIPS.map((s) => `/scholarships/${s.slug}`);
  const cityCostPaths = CITY_LIVING_COSTS.map((c) => `/costs/${c.id}`);
  const guidePaths = KNOWLEDGE_GUIDES.map((g) => `/knowledge-centre/${g.slug}`);
  const evergreenGuidePaths = EVERGREEN_GUIDES.map((g) => `/guides/${g.slug}`);

  const topOrigins = ['india', 'nigeria', 'pakistan', 'bangladesh'];
  const topRoutePaths: string[] = [];
  for (const originSlug of topOrigins) {
    for (const dest of verifiedCountries) {
      if (dest.slug !== originSlug) {
        topRoutePaths.push(`/routes/${originSlug}-to-${dest.slug}`);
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
        if (!topRoutePaths.includes(corridor)) {
          topRoutePaths.push(corridor);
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
    if (!topRoutePaths.includes(corridorPath)) {
      topRoutePaths.push(corridorPath);
    }
  }

  const allUrls = [
    ...new Set([
      ...staticPaths,
      ...countryPaths,
      ...universityPaths,
      ...coursePaths,
      ...scholarshipPaths,
      ...cityCostPaths,
      ...guidePaths,
      ...evergreenGuidePaths,
      ...topRoutePaths,
    ]),
  ];

  const lastModDate = '2026-12-09';

  const entries = allUrls
    .map((path) => {
      const changefreq = path === '/' || path === '/countries' || path === '/scholarships' ? 'weekly' : 'monthly';
      const priority =
        path === '/'
          ? '1.0'
          : path.startsWith('/countries/') || path.startsWith('/scholarships/') || path.startsWith('/universities/')
            ? '0.8'
            : TRUST_LEGAL_PATHS.includes(path as (typeof TRUST_LEGAL_PATHS)[number])
              ? '0.6'
              : '0.9';
      return `  <url>
    <loc>${normalizedBase}${path}</loc>
    <lastmod>${lastModDate}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

export function buildRobotsTxt(baseUrl = SITE_URL): string {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  return `User-agent: *
Allow: /

Sitemap: ${normalizedBase}/sitemap.xml
`;
}
