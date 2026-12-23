import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import {
  COUNTRIES_SEO_PATHS,
  buildStaticRouteMeta,
  getSeoManifestSummary,
} from '@/src/lib/seoManifestBuilder';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function run() {
  const outDir = path.join(ROOT, 'api', '_generated');
  fs.mkdirSync(outDir, { recursive: true });

  const routes = buildStaticRouteMeta();
  const countriesBySlug: Record<
    string,
    {
      id: string;
      name: string;
      slug: string;
      fullDepth: boolean;
      regulatorName: string;
      visaSummary: string;
      workSummary: string;
      pofNote: string;
    }
  > = {};

  for (const c of ALL_COUNTRIES) {
    countriesBySlug[c.slug] = {
      id: c.id,
      name: c.name,
      slug: c.slug,
      fullDepth: COUNTRIES_SEO_PATHS.has(c.id),
      regulatorName: c.educationRegulator.name,
      visaSummary: c.visaSummary.summary,
      workSummary: c.workRights.summary,
      pofNote: c.postStudyWork.summary,
    };
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    routeCount: Object.keys(routes).length,
    countryCount: Object.keys(countriesBySlug).length,
    routes,
    countriesBySlug,
  };

  fs.writeFileSync(
    path.join(outDir, 'seo-data.json'),
    JSON.stringify(payload),
    'utf8'
  );

  const summary = getSeoManifestSummary(routes);
  console.log(
    `[extract-seo-manifest] Generated api/_generated/seo-data.json: ${summary.total} routes ` +
      `(indexable=${summary.indexable}, noindex=${summary.noindex}, countries=${ALL_COUNTRIES.length}, sample=${Boolean(COUNTRIES_BY_ID.DE)})`
  );
}

run();
