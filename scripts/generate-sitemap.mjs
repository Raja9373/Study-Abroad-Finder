import fs from 'node:fs';
import { execSync } from 'node:child_process';

// Generate public/sitemap.xml & public/robots.txt using tsx so TypeScript data modules load directly
const script = `
import fs from 'fs';
import { buildSitemapXml, buildRobotsTxt } from './src/lib/seo.ts';
fs.mkdirSync('public', { recursive: true });
const xml = buildSitemapXml();
fs.writeFileSync('public/sitemap.xml', xml);
fs.writeFileSync('public/robots.txt', buildRobotsTxt());
const count = (xml.match(/<url>/g) || []).length;
console.log('Generated public/sitemap.xml with ' + count + ' URLs and public/robots.txt');
`;

fs.writeFileSync('.tmp-gen-sitemap.ts', script);
try {
  execSync('npx tsx .tmp-gen-sitemap.ts', { stdio: 'inherit' });
} finally {
  if (fs.existsSync('.tmp-gen-sitemap.ts')) {
    fs.unlinkSync('.tmp-gen-sitemap.ts');
  }
}
