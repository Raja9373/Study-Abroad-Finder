import fs from 'node:fs';

const SITE_URL = 'https://www.studyabroadfinder.com';

let cachedShellHtml = null;
let cachedSeoData = null;

function loadAssets() {
  if (!cachedShellHtml) {
    cachedShellHtml = fs.readFileSync(
      new URL('./_generated/shell.html', import.meta.url),
      'utf8'
    );
  }
  if (!cachedSeoData) {
    cachedSeoData = JSON.parse(
      fs.readFileSync(new URL('./_generated/seo-data.json', import.meta.url), 'utf8')
    );
  }
  return { shellHtml: cachedShellHtml, seoData: cachedSeoData };
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(payload) {
  return JSON.stringify(payload).replace(/</g, '\\u003c');
}

function sanitizePath(rawPath) {
  if (typeof rawPath !== 'string') return '/';
  const noCtrl = rawPath.replace(/[\x00-\x1f\x7f]/g, '').replace(/\\/g, '/').trim();
  if (!noCtrl || noCtrl === '/' || noCtrl.startsWith('//')) return '/';
  const pathOnly = noCtrl.split('?')[0].split('#')[0].replace(/\/{2,}/g, '/');
  const withLead = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  return withLead.length > 1 ? withLead.replace(/\/+$/, '') : '/';
}

function normalizeCountrySlugAlias(slug) {
  return slug === 'united-states' ? 'usa' : slug;
}

function normalizeAliasPath(cleanPath) {
  let normalized = cleanPath;
  if (normalized.startsWith('/country/')) normalized = `/countries/${normalized.slice('/country/'.length)}`;
  else if (normalized.startsWith('/university/')) normalized = `/universities/${normalized.slice('/university/'.length)}`;
  else if (normalized.startsWith('/course/')) normalized = `/courses/${normalized.slice('/course/'.length)}`;
  else if (normalized.startsWith('/scholarship/')) normalized = `/scholarships/${normalized.slice('/scholarship/'.length)}`;

  if (normalized === '/countries/united-states') {
    return '/countries/usa';
  }
  if (normalized.startsWith('/routes/')) {
    const slug = normalized.slice('/routes/'.length);
    const parts = slug.split('-to-');
    if (parts.length >= 2) {
      const originSlug = normalizeCountrySlugAlias(parts[0]);
      const destSlug = normalizeCountrySlugAlias(parts.slice(1).join('-to-'));
      return `/routes/${originSlug}-to-${destSlug}`;
    }
  }
  return normalized;
}

function resolveRouteEntry(cleanPath, seoData) {
  const normalizedPath = normalizeAliasPath(cleanPath);
  const exact = seoData.routes && seoData.routes[normalizedPath];
  if (exact) {
    return { status: 200, entry: exact };
  }

  // Dynamic fallback for all remaining /routes/:origin-to-:dest permutations
  if (normalizedPath.startsWith('/routes/')) {
    const slug = normalizedPath.slice('/routes/'.length);
    const parts = slug.split('-to-');
    if (parts.length >= 2) {
      const originSlug = parts[0];
      const destSlug = parts.slice(1).join('-to-');
      const origin = seoData.countriesBySlug && seoData.countriesBySlug[originSlug];
      const dest = seoData.countriesBySlug && seoData.countriesBySlug[destSlug];
      if (origin && dest && origin.slug !== dest.slug) {
        const robots = dest.fullDepth ? 'index, follow' : 'noindex, follow';
        const dynamicTitle = `${dest.name} Study Visa from ${origin.name} (2026) — Guide`;
        return {
          status: 200,
          entry: {
            canonicalPath: normalizedPath,
            title: dynamicTitle.length > 62 ? `${dest.name} Visa from ${origin.name} (2026)` : dynamicTitle,
            description: `Study in ${dest.name} from ${origin.name} (2026): student visa requirements, education regulator (${dest.regulatorName}), work rights, and post-study options.`,
            robots,
            h1: `Study in ${dest.name} from ${origin.name} (2026): Visa Checklist & Cost Guide`,
            lead: `Official student visa pathway for citizens and residents of ${origin.name} applying to study in ${dest.name}.`,
            facts: [
              { label: 'Education Regulator', value: dest.regulatorName },
              { label: 'Visa Overview', value: dest.visaSummary },
              { label: 'Student Work Rights', value: dest.workSummary },
            ],
            links: [
              { label: `${dest.name} Country Guide`, href: `/countries/${dest.slug}` },
              { label: 'Verified Visa & Route Finder', href: '/visa' },
              { label: 'All Verified Countries', href: '/countries' },
            ],
            jsonLd: [
              {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                  { '@type': 'ListItem', position: 2, name: 'Visa Finder', item: `${SITE_URL}/visa` },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: `${origin.name} to ${dest.name}`,
                    item: `${SITE_URL}${cleanPath}`,
                  },
                ],
              },
            ],
          },
        };
      }
    }
  }

  return {
    status: 404,
    entry: {
      canonicalPath: cleanPath,
      title: 'Page Not Found (404) — StudyAbroadFinder.com',
      description: 'The requested page does not exist on StudyAbroadFinder.com.',
      robots: 'noindex, nofollow',
      h1: 'Page Not Found (404)',
      lead: `The requested route (${cleanPath}) was not found. Explore our verified study abroad directories below.`,
      links: [
        { label: 'Home', href: '/' },
        { label: 'All 249 Countries', href: '/countries' },
        { label: '350 Verified Universities', href: '/universities' },
        { label: '150 Scholarships', href: '/scholarships' },
      ],
    },
  };
}

function buildSemanticRootHtml(entry, seoData) {
  const factsHtml =
    Array.isArray(entry.facts) && entry.facts.length > 0
      ? `<section aria-label="Verified key facts" style="padding:1.25rem 0;border-bottom:1px solid #e2e8f0;"><h2 style="font-size:1.125rem;font-weight:700;margin:0 0 0.75rem;">Verified 2026–2027 Facts</h2><dl style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.75rem 1.25rem;margin:0;">${entry.facts
          .map(
            (f) =>
              `<div><dt style="font-size:0.75rem;font-weight:700;text-transform:uppercase;color:#475569;">${escapeHtml(f.label)}</dt><dd style="margin:0.2rem 0 0;font-size:0.95rem;color:#0f172a;font-weight:600;">${escapeHtml(f.value)}</dd></div>`
          )
          .join('')}</dl></section>`
      : '';

  const quickAnswerHtml = entry.quickAnswer
    ? `<section aria-label="Quick answer" style="margin:1.25rem 0;padding:1rem 1.25rem;background:#eff6ff;border:1px solid #bfdbfe;border-radius:0.5rem;"><p style="margin:0;font-size:0.95rem;color:#1e293b;">${escapeHtml(entry.quickAnswer)}</p></section>`
    : '';

  const faqsHtml =
    Array.isArray(entry.faqs) && entry.faqs.length > 0
      ? `<section aria-label="Frequently asked questions" style="padding:1.25rem 0;border-bottom:1px solid #e2e8f0;"><h2 style="font-size:1.125rem;font-weight:700;margin:0 0 0.75rem;">Frequently Asked Questions</h2>${entry.faqs
          .map(
            (q) =>
              `<div style="margin-bottom:0.85rem;"><h3 style="font-size:0.98rem;font-weight:700;margin:0 0 0.25rem;color:#0f172a;">${escapeHtml(q.question)}</h3><p style="margin:0;font-size:0.92rem;color:#334155;">${escapeHtml(q.answer)}</p></div>`
          )
          .join('')}</section>`
      : '';

  const linksHtml =
    Array.isArray(entry.links) && entry.links.length > 0
      ? `<nav aria-label="Related verified directories" style="padding:1.25rem 0;"><ul style="display:flex;flex-wrap:wrap;gap:0.65rem 1.25rem;list-style:none;padding:0;margin:0;">${entry.links
          .map((l) => {
            const targetEntry = seoData && seoData.routes ? seoData.routes[l.href] : undefined;
            const isTargetNoindex = Boolean(targetEntry && String(targetEntry.robots || '').startsWith('noindex'));
            const relAttr = isTargetNoindex ? ' rel="nofollow"' : '';
            return `<li><a href="${SITE_URL}${escapeHtml(l.href)}"${relAttr} style="color:#1d4ed8;font-weight:600;">${escapeHtml(l.label)}</a></li>`;
          })
          .join('')}</ul></nav>`
      : '';

  return `<main style="max-width:960px;margin:0 auto;padding:2.5rem 1.25rem;font-family:system-ui,-apple-system,sans-serif;color:#0f172a;line-height:1.6;"><header style="border-bottom:1px solid #e2e8f0;padding-bottom:1.25rem;"><p style="font-size:0.75rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#1d4ed8;margin:0 0 0.5rem;">StudyAbroadFinder.com — Official Public Reference</p><h1 style="font-size:1.85rem;font-weight:800;margin:0 0 0.65rem;line-height:1.25;">${escapeHtml(entry.h1)}</h1><p style="font-size:1rem;color:#334155;margin:0;">${escapeHtml(entry.lead)}</p></header>${quickAnswerHtml}${factsHtml}${faqsHtml}${linksHtml}</main>`;
}

export function renderPageHtml(shellHtml, seoData, rawPath) {
  const cleanPath = sanitizePath(rawPath);
  const { status, entry } = resolveRouteEntry(cleanPath, seoData);
  const canonicalPath = entry.canonicalPath || cleanPath;
  const canonicalUrl = canonicalPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${canonicalPath}`;
  const isNoindex = entry.robots.startsWith('noindex');

  let html = shellHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(entry.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="description" content="${escapeHtml(entry.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="robots" content="${escapeHtml(entry.robots)}" />`
  );

  const hreflangTags = isNoindex
    ? ''
    : `\n    <link rel="alternate" hreflang="en" href="${escapeHtml(canonicalUrl)}" data-saf-hreflang="true" />\n    <link rel="alternate" hreflang="x-default" href="${escapeHtml(canonicalUrl)}" data-saf-hreflang="true" />`;

  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />${hreflangTags}`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:title" content="${escapeHtml(entry.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:description" content="${escapeHtml(entry.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(entry.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(entry.description)}" />`
  );

  const buildTypedPrimarySchema = () => {
    const orgRef = { '@id': `${SITE_URL}/#organization` };
    if (canonicalPath.startsWith('/guides/') || canonicalPath.startsWith('/knowledge-centre/')) {
      return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: entry.h1 || entry.title,
        description: entry.description,
        image: `${SITE_URL}/og-image.jpg`,
        dateModified: entry.dateModified || '2026-12-28',
        author: { '@type': 'Organization', name: 'StudyAbroadFinder Editorial Desk', url: `${SITE_URL}/methodology` },
        publisher: orgRef,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      };
    }
    if (canonicalPath === '/tools' || canonicalPath === '/gpa-converter' || canonicalPath.startsWith('/gpa-converter/')) {
      return {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: entry.h1 || '15 Free Study Abroad Calculators',
        url: canonicalUrl,
        description: entry.description,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: orgRef,
      };
    }
    if (canonicalPath.startsWith('/universities/')) {
      return {
        '@context': 'https://schema.org',
        '@type': 'CollegeOrUniversity',
        name: String(entry.h1 || entry.title).replace(/\s*\(2026.*$/, ''),
        url: canonicalUrl,
        description: entry.description,
      };
    }
    if (canonicalPath.startsWith('/courses/')) {
      return {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: entry.h1 || entry.title,
        description: entry.description,
        url: canonicalUrl,
        provider: orgRef,
      };
    }
    if (['/countries', '/universities', '/courses', '/scholarships', '/scholarships/fully-funded', '/guides', '/knowledge-centre', '/costs', '/visa'].includes(canonicalPath)) {
      return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: entry.h1 || entry.title,
        url: canonicalUrl,
        description: entry.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      };
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: entry.h1 || entry.title,
      url: canonicalUrl,
      description: entry.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    };
  };

  const hasFaqInEntryJsonLd =
    Array.isArray(entry.jsonLd) && entry.jsonLd.some((j) => j && j['@type'] === 'FAQPage');

  const dynamicJsonLd =
    Array.isArray(entry.jsonLd) && entry.jsonLd.length > 0
      ? [
          ...(entry.jsonLd.some((j) => j && ['Article', 'WebApplication', 'CollegeOrUniversity', 'Course', 'CollectionPage', 'WebPage'].includes(j['@type']))
            ? []
            : [buildTypedPrimarySchema()]),
          ...entry.jsonLd,
          ...(!hasFaqInEntryJsonLd && Array.isArray(entry.faqs) && entry.faqs.length > 0
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  mainEntity: entry.faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.question,
                    acceptedAnswer: { '@type': 'Answer', text: f.answer },
                  })),
                },
              ]
            : []),
        ]
      : [
          buildTypedPrimarySchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: entry.h1 || entry.title, item: canonicalUrl },
            ],
          },
          ...(Array.isArray(entry.faqs) && entry.faqs.length > 0
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  mainEntity: entry.faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.question,
                    acceptedAnswer: { '@type': 'Answer', text: f.answer },
                  })),
                },
              ]
            : []),
        ];

  html = html.replace(
    /<script id="saf-dynamic-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="saf-dynamic-jsonld" type="application/ld+json">${safeJsonLd(dynamicJsonLd)}</script>`
  );

  if (isNoindex) {
    html = html.replace(
      /<script\s+async\s+src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"]*"\s+crossorigin="anonymous"\s*><\/script>/i,
      ''
    );
  }

  const semanticRoot = buildSemanticRootHtml(entry, seoData);
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>\s*(?=<noscript>)/i,
    `<div id="root">${semanticRoot}</div>\n    `
  );

  return { status, robots: entry.robots, html };
}

export default function handler(req, res) {
  try {
    const rawPath =
      req && req.query && typeof req.query.__saf_path === 'string'
        ? req.query.__saf_path
        : req?.url || '/';
    const cleanPath = sanitizePath(rawPath);
    const canonicalAlias = normalizeAliasPath(cleanPath);
    if (canonicalAlias !== cleanPath) {
      const location = canonicalAlias === '/' ? `${SITE_URL}/` : `${SITE_URL}${canonicalAlias}`;
      res.setHeader('Location', location);
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
      res.status(301).end();
      return;
    }

    const { shellHtml, seoData } = loadAssets();
    const { status, robots, html } = renderPageHtml(shellHtml, seoData, cleanPath);

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('X-Robots-Tag', robots);
    res.setHeader(
      'Cache-Control',
      status === 404
        ? 'public, max-age=60, s-maxage=300'
        : 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800'
    );
    res.status(status).send(html);
  } catch (err) {
    console.error('[api/render] Fallback error:', err);
    res.status(500).send('Temporary rendering error');
  }
}
