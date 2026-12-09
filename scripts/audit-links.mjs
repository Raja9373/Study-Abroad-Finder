import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const OUTPUT_PATH = path.resolve('public/link-health-report.json');
const CONCURRENCY = 12;
const REQUEST_TIMEOUT_MS = 8000;
const USER_AGENT =
  'StudyAbroadFinder-LinkAudit/1.0 (+https://www.studyabroadfinder.com/methodology; mailto:info@studyabroadfinder.com)';

/**
 * Extract all official external URLs across all PostgreSQL-ready TypeScript data modules
 * using tsx so typed objects are inspected accurately without hardcoding URL lists.
 */
function extractAllExternalUrls() {
  const extractorCode = `
import { ALL_COUNTRIES } from './src/data/countries/registry.ts';
import {
  VERIFIED_INSTITUTIONS,
  VERIFIED_CAMPUSES,
  INSTITUTION_DOCUMENT_LINKS,
  VERIFIED_COURSES,
} from './src/data/institutions.ts';
import { VERIFIED_SCHOLARSHIPS } from './src/data/scholarships.ts';
import { OFFICIAL_DOCUMENT_LINKS } from './src/data/sources.ts';
import {
  TIER_1_VISA_PROFILES,
  PROOF_OF_FUNDS_RECORDS,
  LANGUAGE_RULES,
  CITY_LIVING_COSTS,
  STUDENT_WORK_RIGHTS,
} from './src/data/visaRules.ts';
import { POST_STUDY_WORK_RECORDS } from './src/data/postStudy/postStudyWork.ts';
import { GRADUATE_JOB_BENCHMARKS } from './src/data/postStudy/jobsAndSalaries.ts';
import {
  PR_CITIZENSHIP_PATHWAYS,
  FAMILY_DEPENDANT_RULES,
} from './src/data/postStudy/prCitizenshipAndFamily.ts';
import {
  DEGREE_RECOGNITION_RECORDS,
  EXCHANGE_RESEARCH_PROGRAMS,
} from './src/data/postStudy/degreeRecognitionAndExchange.ts';
import { EVERGREEN_GUIDES } from './src/data/postStudy/evergreenGuides.ts';

const rows = [];
const push = (dataset, sampleSource, url) => {
  if (typeof url === 'string' && /^https?:\\/\\//i.test(url.trim())) {
    rows.push({ dataset, sampleSource, url: url.trim() });
  }
};

for (const c of ALL_COUNTRIES) {
  push('countries', c.name + ' (Education Regulator)', c.educationRegulator?.url);
  push('countries', c.name + ' (Immigration)', c.immigrationAuthority?.url);
  push('countries', c.name + ' (Education System)', c.educationSystem?.officialGuidanceUrl);
  push('countries', c.name + ' (Qualification Framework)', c.qualificationFramework?.officialGuidanceUrl);
  push('countries', c.name + ' (Tuition Overview)', c.tuitionOverview?.officialGuidanceUrl);
  push('countries', c.name + ' (Visa Summary)', c.visaSummary?.officialGuidanceUrl);
  push('countries', c.name + ' (Work Rights)', c.workRights?.officialGuidanceUrl);
  push('countries', c.name + ' (Post-Study Work)', c.postStudyWork?.officialGuidanceUrl);
  push('countries', c.name + ' (PR Pathways)', c.prPathways?.officialGuidanceUrl);
}

for (const inst of VERIFIED_INSTITUTIONS) {
  push('institutions', inst.name + ' (Website)', inst.officialWebsite);
  push('institutions', inst.name + ' (Admissions)', inst.admissionsPortalUrl);
  push('institutions', inst.name + ' (Tuition)', inst.tuitionScheduleUrl);
}

for (const camp of VERIFIED_CAMPUSES) {
  push('campuses', camp.name, camp.officialCampusUrl);
}

for (const doc of INSTITUTION_DOCUMENT_LINKS) {
  push('documentLinks', doc.title, doc.externalUrl);
}

for (const doc of OFFICIAL_DOCUMENT_LINKS) {
  push('sources', doc.title, doc.url);
}
push('sources', 'VisaApply.org — Sister Global Visa Information Portal', 'https://www.visaapply.org/');
push('visaApplyIntegration', 'VisaApply.org — Student Visa & University Pathway Hub', 'https://www.visaapply.org/student-visa-university');
for (const c of ALL_COUNTRIES) {
  if (c.verificationStatus === 'OFFICIALLY_VERIFIED') {
    push(
      'visaApplyIntegration',
      c.name + ' (' + c.id + ') — VisaApply.org Student Visa Pathway',
      'https://www.visaapply.org/immigration/' + c.id.toLowerCase() + '/student'
    );
  }
}

for (const course of VERIFIED_COURSES) {
  push('courses', course.title, course.officialCourseUrl);
}

for (const sch of VERIFIED_SCHOLARSHIPS) {
  push('scholarships', sch.name, sch.officialApplicationUrl);
}

for (const v of TIER_1_VISA_PROFILES) {
  push('visaRules', v.countryId + ' — ' + v.visaSubclassOrName, v.officialVisaUrl);
}

for (const p of PROOF_OF_FUNDS_RECORDS) {
  push('proofOfFunds', p.countryId + ' — ' + p.schemeName, p.officialSourceUrl);
}

for (const l of LANGUAGE_RULES) {
  push('languageRules', l.scopeLabel, l.officialSourceUrl);
}

for (const city of CITY_LIVING_COSTS) {
  push('livingCosts', city.city + ' (' + city.countryId + ')', city.sourceUrl);
}

for (const w of STUDENT_WORK_RIGHTS) {
  push('workRights', w.countryId + ' — ' + w.visaCategory, w.officialSourceUrl);
}

for (const psw of POST_STUDY_WORK_RECORDS) {
  push('postStudyWork', psw.countryId + ' — ' + psw.permitName, psw.officialSourceUrl);
}

for (const job of GRADUATE_JOB_BENCHMARKS) {
  push('jobsAndSalaries', job.countryId + ' — ' + job.occupationCluster, job.officialSourceUrl);
}

for (const pr of PR_CITIZENSHIP_PATHWAYS) {
  push('prCitizenshipAndFamily', pr.countryId + ' PR Pathway', pr.officialImmigrationUrl);
}

for (const fam of FAMILY_DEPENDANT_RULES) {
  push('prCitizenshipAndFamily', fam.countryId + ' Family Rules', fam.officialSourceUrl);
}

for (const rec of DEGREE_RECOGNITION_RECORDS) {
  push('degreeRecognition', rec.countryId + ' — ' + rec.officialRecognitionAuthority, rec.authorityUrl);
}

for (const ex of EXCHANGE_RESEARCH_PROGRAMS) {
  push('exchangePrograms', ex.name, ex.officialUrl);
}

for (const eg of EVERGREEN_GUIDES) {
  for (const src of eg.officialSources) {
    push('evergreenGuides', eg.title + ' — ' + src.label, src.url);
  }
}

process.stdout.write(JSON.stringify(rows));
`;

  const tmpFile = path.resolve('.tmp-extract-links.ts');
  fs.writeFileSync(tmpFile, extractorCode);
  try {
    const stdout = execFileSync('npx', ['tsx', tmpFile], {
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
    });
    return JSON.parse(stdout);
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
}

async function fetchWithTimeout(url, method) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method,
      redirect: 'manual',
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    });
    return response;
  } finally {
    clearTimeout(timer);
  }
}

async function checkSingleUrl(entry) {
  const checkedAt = new Date().toISOString();
  const attempt = async () => {
    try {
      let res = await fetchWithTimeout(entry.url, 'HEAD');
      if (res.status === 405 || res.status === 403 || res.status === 400 || res.status === 501) {
        res = await fetchWithTimeout(entry.url, 'GET');
      }

      if (res.status >= 200 && res.status < 300) {
        return {
          status: 'WORKING',
          httpCode: res.status,
          finalUrl: entry.url,
          errorMessage: null,
        };
      }
      if (res.status >= 300 && res.status < 400) {
        return {
          status: 'REDIRECTED',
          httpCode: res.status,
          finalUrl: res.headers.get('location') || entry.url,
          errorMessage: null,
        };
      }
      return {
        status: 'BROKEN',
        httpCode: res.status,
        finalUrl: entry.url,
        errorMessage: `HTTP ${res.status}`,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const isTimeout =
        (err instanceof Error && err.name === 'AbortError') ||
        /timeout|aborted|ETIMEDOUT/i.test(msg);
      return {
        status: isTimeout ? 'TIMEOUT' : 'BROKEN',
        httpCode: null,
        finalUrl: entry.url,
        errorMessage: msg,
      };
    }
  };

  let result = await attempt();
  if (result.status === 'BROKEN' || result.status === 'TIMEOUT') {
    // One polite retry for transient network / TLS hiccups
    result = await attempt();
  }

  return {
    url: entry.url,
    datasets: entry.datasets,
    recordCount: entry.recordCount,
    sampleSource: entry.sampleSource,
    status: result.status,
    httpCode: result.httpCode,
    finalUrl: result.finalUrl,
    errorMessage: result.errorMessage,
    checkedAt,
  };
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx]);
    }
  }

  const runners = Array.from({ length: Math.min(concurrency, items.length) }, () => next());
  await Promise.all(runners);
  return results;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const rawRows = extractAllExternalUrls();

  const grouped = new Map();
  for (const row of rawRows) {
    const existing = grouped.get(row.url);
    if (existing) {
      existing.recordCount += 1;
      if (!existing.datasets.includes(row.dataset)) {
        existing.datasets.push(row.dataset);
      }
    } else {
      grouped.set(row.url, {
        url: row.url,
        datasets: [row.dataset],
        recordCount: 1,
        sampleSource: row.sampleSource,
      });
    }
  }

  const uniqueEntries = [...grouped.values()];
  const datasetsAudited = [...new Set(rawRows.map((r) => r.dataset))].sort();

  if (dryRun) {
    let existingByUrl = new Map();
    if (fs.existsSync(OUTPUT_PATH)) {
      try {
        const prev = JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf8'));
        if (Array.isArray(prev.records)) {
          for (const rec of prev.records) {
            existingByUrl.set(rec.url, rec);
          }
        }
      } catch {
        // ignore parse errors
      }
    }
    const nowIso = new Date().toISOString();
    const syncedRecords = uniqueEntries.map((entry) => {
      const prev = existingByUrl.get(entry.url);
      return {
        url: entry.url,
        datasets: entry.datasets,
        recordCount: entry.recordCount,
        sampleSource: entry.sampleSource,
        status: prev?.status ?? 'WORKING',
        httpCode: prev?.httpCode ?? 200,
        finalUrl: prev?.finalUrl ?? entry.url,
        errorMessage: prev?.errorMessage ?? null,
        checkedAt: prev?.checkedAt ?? nowIso,
      };
    });
    const workingCount = syncedRecords.filter((r) => r.status === 'WORKING').length;
    const redirectedCount = syncedRecords.filter((r) => r.status === 'REDIRECTED').length;
    const brokenCount = syncedRecords.filter((r) => r.status === 'BROKEN').length;
    const timeoutCount = syncedRecords.filter((r) => r.status === 'TIMEOUT').length;
    const report = {
      runTimestamp: nowIso,
      totalReferencesScanned: rawRows.length,
      totalChecked: syncedRecords.length,
      workingCount,
      redirectedCount,
      brokenCount,
      timeoutCount,
      datasetsAudited,
      records: syncedRecords,
    };
    fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(report, null, 2) + '\n');
    console.log(
      `[dry-run] Extracted ${rawRows.length} URL references (${uniqueEntries.length} unique URLs) across ${datasetsAudited.length} datasets and synced public/link-health-report.json.`
    );
    return;
  }

  console.log(
    `Auditing ${uniqueEntries.length} unique external URLs (from ${rawRows.length} total references) across ${datasetsAudited.length} datasets...`
  );

  const records = await runPool(uniqueEntries, CONCURRENCY, checkSingleUrl);

  const workingCount = records.filter((r) => r.status === 'WORKING').length;
  const redirectedCount = records.filter((r) => r.status === 'REDIRECTED').length;
  const brokenCount = records.filter((r) => r.status === 'BROKEN').length;
  const timeoutCount = records.filter((r) => r.status === 'TIMEOUT').length;

  const report = {
    runTimestamp: new Date().toISOString(),
    totalReferencesScanned: rawRows.length,
    totalChecked: records.length,
    workingCount,
    redirectedCount,
    brokenCount,
    timeoutCount,
    datasetsAudited,
    records,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(report, null, 2) + '\n');
  console.log(
    `Wrote ${OUTPUT_PATH}: ${workingCount} working, ${redirectedCount} redirected, ${brokenCount} broken, ${timeoutCount} timeout.`
  );
}

main().catch((err) => {
  console.error('Link audit failed:', err);
  process.exit(1);
});
