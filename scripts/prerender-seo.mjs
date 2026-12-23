#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function run() {
  const distIndexPath = path.join(ROOT, 'dist', 'index.html');
  if (!fs.existsSync(distIndexPath)) {
    throw new Error('dist/index.html not found — run vite build first');
  }

  const outDir = path.join(ROOT, 'api', '_generated');
  fs.mkdirSync(outDir, { recursive: true });

  const distHtml = fs.readFileSync(distIndexPath, 'utf8');
  fs.writeFileSync(path.join(outDir, 'shell.html'), distHtml, 'utf8');

  execFileSync('npx', ['tsx', 'scripts/extract-seo-manifest.ts'], {
    cwd: ROOT,
    stdio: 'inherit',
  });
}

run();
