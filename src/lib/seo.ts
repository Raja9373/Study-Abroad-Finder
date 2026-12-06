import { useEffect } from 'react';
import { ALL_COUNTRIES } from '@/src/data/countries/registry';
import { VERIFIED_COURSES, VERIFIED_INSTITUTIONS } from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { CORE_MODULES } from '@/src/data/modules';

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function usePageSeo({ title, description, canonicalPath, jsonLd }: SeoConfig) {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', description);

    if (canonicalPath) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `${window.location.origin}${canonicalPath}`);
    }

    const existingScript = document.getElementById('saf-dynamic-jsonld');
    if (existingScript) existingScript.remove();

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'saf-dynamic-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, jsonLd]);
}

export function buildSitemapXml(baseUrl = 'https://studyabroadfinder.com'): string {
  const staticPaths = [
    '/',
    '/countries',
    '/compare',
    '/tools',
    '/data-audit',
    ...CORE_MODULES.map((m) => m.path),
  ];

  const countryPaths = ALL_COUNTRIES.map((c) => `/countries/${c.slug}`);
  const universityPaths = VERIFIED_INSTITUTIONS.map((i) => `/universities/${i.slug}`);
  const coursePaths = VERIFIED_COURSES.map((c) => `/courses/${c.slug}`);
  const scholarshipPaths = VERIFIED_SCHOLARSHIPS.map((s) => `/scholarships/${s.slug}`);

  const allUrls = [
    ...new Set([
      ...staticPaths,
      ...countryPaths,
      ...universityPaths,
      ...coursePaths,
      ...scholarshipPaths,
    ]),
  ];

  const entries = allUrls
    .map(
      (path) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <changefreq>${path === '/' || path === '/countries' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${path === '/' ? '1.0' : path.startsWith('/countries/') || path.startsWith('/universities/') ? '0.8' : '0.9'}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

export function buildRobotsTxt(baseUrl = 'https://studyabroadfinder.com'): string {
  return `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
}
