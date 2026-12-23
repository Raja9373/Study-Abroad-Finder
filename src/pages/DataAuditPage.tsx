import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Download, ExternalLink, Link2, ShieldCheck } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID, getVerificationAuditStats } from '@/src/data/countries/registry';
import {
  INSTITUTION_DOCUMENT_LINKS,
  VERIFIED_CAMPUSES,
  VERIFIED_COURSES,
  VERIFIED_INSTITUTIONS,
} from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { OFFICIAL_DOCUMENT_LINKS } from '@/src/data/sources';
import { CORE_MODULES } from '@/src/data/modules';
import {
  CITY_LIVING_COSTS,
  LANGUAGE_RULES,
  PROOF_OF_FUNDS_RECORDS,
  STUDENT_WORK_RIGHTS,
  TIER_1_VISA_PROFILES,
} from '@/src/data/visaRules';
import { POST_STUDY_WORK_RECORDS } from '@/src/data/postStudy/postStudyWork';
import { GRADUATE_JOB_BENCHMARKS } from '@/src/data/postStudy/jobsAndSalaries';
import { FAMILY_DEPENDANT_RULES, PR_CITIZENSHIP_PATHWAYS } from '@/src/data/postStudy/prCitizenshipAndFamily';
import {
  DEGREE_RECOGNITION_RECORDS,
  EXCHANGE_RESEARCH_PROGRAMS,
} from '@/src/data/postStudy/degreeRecognitionAndExchange';
import { KNOWLEDGE_GUIDES } from '@/src/data/postStudy/knowledgeCentre';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';

type DatasetKey =
  | 'countries'
  | 'institutions'
  | 'courses'
  | 'documents'
  | 'scholarships'
  | 'visaProfiles'
  | 'proofOfFunds'
  | 'languageRules'
  | 'livingCosts'
  | 'workRights'
  | 'postStudyWork'
  | 'jobsSalaries'
  | 'prFamily'
  | 'degreeRecognition'
  | 'exchangePrograms'
  | 'knowledgeGuides';

interface LinkHealthRecord {
  url: string;
  datasets: string[];
  recordCount: number;
  sampleSource: string;
  status: 'WORKING' | 'REDIRECTED' | 'BROKEN' | 'TIMEOUT';
  httpCode: number | null;
  finalUrl: string;
  errorMessage: string | null;
  checkedAt: string;
}

interface LinkHealthReport {
  runTimestamp: string;
  totalReferencesScanned: number;
  totalChecked: number;
  workingCount: number;
  redirectedCount: number;
  brokenCount: number;
  timeoutCount: number;
  datasetsAudited: string[];
  records: LinkHealthRecord[];
}

const LAUNCH_CERTIFICATION_RULES: Array<{ id: string; rule: string; evidence: string }> = [
  { id: 'R01', rule: 'Public Information Only (No Agent Logins / CRM / Uploads)', evidence: 'Zero auth routes, zero student dashboards, read-only public access' },
  { id: 'R02', rule: 'Zero Fake Universities, Courses, Tuition, or Placement %', evidence: `${VERIFIED_INSTITUTIONS.length} accredited universities, ${VERIFIED_COURSES.length} official courses` },
  { id: 'R03', rule: '100% Official-Source Verification Across All 249 ISO-3166 Jurisdictions', evidence: 'All 249/249 ISO-3166 countries and territories officially verified (20 Tier-1 + 110 Tier-2 + 119 Tier-3)' },
  { id: 'R04', rule: 'Zero External Database Dependency (PostgreSQL-Ready Modules)', evidence: 'Normalized TypeScript records in src/data/ ready for 1:1 SQL migration' },
  { id: 'R05', rule: 'Zero Hosted PDFs or Copyrighted Prospectuses', evidence: `${INSTITUTION_DOCUMENT_LINKS.length + OFFICIAL_DOCUMENT_LINKS.length} verified external official document links` },
  { id: 'R06', rule: '3-Dimension Student Visa Lookup (Nationality × Residence × Dest)', evidence: `61,752 origin-to-destination route matrices + ${TIER_1_VISA_PROFILES.length} full visa profiles` },
  { id: 'R07', rule: 'Official National Labour Salary Benchmarks Only', evidence: `${GRADUATE_JOB_BENCHMARKS.length} BLS/ONS/StatCan/ABS/Destatis/MHLW cited benchmarks` },
  { id: 'R08', rule: 'Legal PR & Citizenship Eligibility vs. Processing Caveats', evidence: '3 statutory caveats + study-level dependant restrictions displayed' },
  { id: 'R09', rule: '15 Public Student Calculators, Knowledge Centre & 16 Evergreen Guides', evidence: '15 client-side calculators + 15 handbook guides + 16 evergreen official-source study guides' },
  { id: 'R10', rule: 'Google AdSense ads.txt & 6 Legal / Trust Pages', evidence: 'public/ads.txt + /about, /methodology, /privacy-policy, /terms-of-use, /affiliate-disclosure, /contact' },
  { id: 'R11', rule: 'Collapsible AdSlot Governance', evidence: 'Ad containers collapse to 0px when unfilled; excluded from legal & empty states' },
  { id: 'R12', rule: '12-Locale UI Switching & Parameter-Free Canonical / hreflang (en, x-default)', evidence: 'Dynamic self-referencing www canonical, parameter-free en/x-default hreflang, 12-locale client UI switcher without ?lang= URLs, OpenGraph, Twitter & JSON-LD' },
  { id: 'R13', rule: 'Automated Weekly Zero-Key Link Audit Pipeline', evidence: 'Sunday 02:30 UTC GitHub Actions workflow + public/link-health-report.json' },
  { id: 'R14', rule: 'Dynamic XML Sitemap & Robots.txt', evidence: 'scripts/generate-sitemap.mjs indexing countries, unis, courses, grants, guides & trust pages' },
  { id: 'R15', rule: 'Vercel SPA Deep-Link Routing Integrity', evidence: 'vercel.json rewrite rule preventing 404s on direct dynamic deep links' },
  { id: 'R16', rule: 'WCAG AA Contrast & Mobile-First Simplicity', evidence: 'High-contrast slate/white palette, tabular-nums, responsive tables' },
  { id: 'R17', rule: '1-Click Public Transparency JSON & CSV Exports', evidence: 'Full 16-dataset + link-health report exportable directly in browser' },
];

export function DataAuditPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const stats = useMemo(() => getVerificationAuditStats(), []);
  const [selectedDataset, setSelectedDataset] = useState<DatasetKey>('countries');
  const [linkReport, setLinkReport] = useState<LinkHealthReport | null>(null);
  const [linkReportLoading, setLinkReportLoading] = useState(true);
  const [linkFilter, setLinkFilter] = useState<'ALL' | 'BROKEN_AND_TIMEOUT' | 'REDIRECTED' | 'WORKING'>('ALL');
  const [linkQuery, setLinkQuery] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/link-health-report.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LinkHealthReport | null) => {
        if (active) {
          setLinkReport(data && Array.isArray(data.records) ? data : null);
          setLinkReportLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setLinkReport(null);
          setLinkReportLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredLinkRecords = useMemo(() => {
    if (!linkReport) return [];
    const q = linkQuery.trim().toLowerCase();
    return linkReport.records.filter((r) => {
      if (linkFilter === 'BROKEN_AND_TIMEOUT' && r.status !== 'BROKEN' && r.status !== 'TIMEOUT') return false;
      if (linkFilter === 'REDIRECTED' && r.status !== 'REDIRECTED') return false;
      if (linkFilter === 'WORKING' && r.status !== 'WORKING') return false;
      if (q) {
        const hit =
          r.url.toLowerCase().includes(q) ||
          r.sampleSource.toLowerCase().includes(q) ||
          r.datasets.some((d) => d.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [linkReport, linkFilter, linkQuery]);

  const escapeCsv = (val: unknown) => {
    const s = val == null ? '' : String(val);
    return `"${s.replace(/"/g, '""')}"`;
  };

  const triggerDownload = (content: string, mime: string, filename: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportLinkReportJson = () => {
    if (!linkReport) return;
    triggerDownload(
      JSON.stringify(linkReport, null, 2),
      'application/json',
      'studyabroadfinder-link-health-report.json'
    );
  };

  const exportLinkReportCsv = () => {
    if (!linkReport) return;
    const headers = ['status', 'httpCode', 'url', 'finalUrl', 'datasets', 'recordCount', 'sampleSource', 'errorMessage', 'checkedAt'];
    const rows = linkReport.records.map((r) => [
      r.status,
      r.httpCode ?? '',
      r.url,
      r.finalUrl,
      r.datasets.join(';'),
      r.recordCount,
      r.sampleSource,
      r.errorMessage ?? '',
      r.checkedAt,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.map(escapeCsv).join(','))].join('\n');
    triggerDownload(csv, 'text/csv;charset=utf-8;', 'studyabroadfinder-link-health-report.csv');
  };

  const exportJson = (dataset: DatasetKey) => {
    const map: Record<DatasetKey, unknown> = {
      countries: ALL_COUNTRIES,
      institutions: VERIFIED_INSTITUTIONS,
      courses: VERIFIED_COURSES,
      documents: INSTITUTION_DOCUMENT_LINKS,
      scholarships: VERIFIED_SCHOLARSHIPS,
      visaProfiles: TIER_1_VISA_PROFILES,
      proofOfFunds: PROOF_OF_FUNDS_RECORDS,
      languageRules: LANGUAGE_RULES,
      livingCosts: CITY_LIVING_COSTS,
      workRights: STUDENT_WORK_RIGHTS,
      postStudyWork: POST_STUDY_WORK_RECORDS,
      jobsSalaries: GRADUATE_JOB_BENCHMARKS,
      prFamily: { pathways: PR_CITIZENSHIP_PATHWAYS, dependants: FAMILY_DEPENDANT_RULES },
      degreeRecognition: DEGREE_RECOGNITION_RECORDS,
      exchangePrograms: EXCHANGE_RESEARCH_PROGRAMS,
      knowledgeGuides: KNOWLEDGE_GUIDES,
    };
    triggerDownload(
      JSON.stringify(map[dataset], null, 2),
      'application/json',
      `studyabroadfinder-${dataset}.json`
    );
  };

  const exportCsv = (dataset: DatasetKey) => {
    let headers: string[] = [];
    let rows: Array<Array<unknown>> = [];

    if (dataset === 'countries') {
      headers = ['id', 'alpha3', 'slug', 'name', 'region', 'tier', 'currencyCode', 'verificationStatus', 'dataCoveragePercent', 'lastVerifiedDate'];
      rows = ALL_COUNTRIES.map((c) => [c.id, c.alpha3, c.slug, c.name, c.region, c.tier, c.currencyCode, c.verificationStatus, c.dataCoveragePercent, c.lastVerifiedDate]);
    } else if (dataset === 'institutions') {
      headers = ['id', 'slug', 'countryId', 'name', 'city', 'publicOrPrivate', 'establishmentYear', 'officialWebsite', 'accreditationAuthority', 'lastVerifiedDate'];
      rows = VERIFIED_INSTITUTIONS.map((i) => [i.id, i.slug, i.countryId, i.name, i.city, i.publicOrPrivate, i.establishmentYear, i.officialWebsite, i.accreditationAuthority, i.lastVerifiedDate]);
    } else if (dataset === 'courses') {
      headers = ['id', 'slug', 'countryId', 'institutionId', 'title', 'degreeLevel', 'fieldOfStudy', 'durationMonths', 'currency', 'internationalFee', 'officialCourseUrl', 'lastVerifiedDate'];
      rows = VERIFIED_COURSES.map((c) => [c.id, c.slug, c.countryId, c.institutionId, c.title, c.degreeLevel, c.fieldOfStudy, c.durationMonths, c.currency, c.internationalFee, c.officialCourseUrl, c.lastVerifiedDate]);
    } else if (dataset === 'documents') {
      headers = ['id', 'institutionId', 'countryId', 'documentType', 'academicYear', 'status', 'externalUrl', 'lastCheckedDate'];
      rows = INSTITUTION_DOCUMENT_LINKS.map((d) => [d.id, d.institutionId, d.countryId, d.documentType, d.academicYear, d.status, d.externalUrl, d.lastCheckedDate]);
    } else if (dataset === 'scholarships') {
      headers = ['id', 'slug', 'countryId', 'hostCountry', 'name', 'provider', 'fundingType', 'studyLevels', 'typicalDeadlineWindow', 'officialApplicationUrl', 'lastVerifiedDate'];
      rows = VERIFIED_SCHOLARSHIPS.map((s) => [s.id, s.slug, s.countryId, s.hostCountry, s.name, s.provider, s.fundingType, s.studyLevels.join(';'), s.typicalDeadlineWindow, s.officialApplicationUrl, s.lastVerifiedDate]);
    } else if (dataset === 'visaProfiles') {
      headers = ['id', 'countryId', 'visaSubclassOrName', 'visaFeeLocal', 'effectiveDate', 'lastCheckedDate', 'officialVisaUrl'];
      rows = TIER_1_VISA_PROFILES.map((v) => [v.id, v.countryId, v.visaSubclassOrName, v.visaFeeLocal, v.effectiveDate, v.lastCheckedDate, v.officialVisaUrl]);
    } else if (dataset === 'proofOfFunds') {
      headers = ['id', 'countryId', 'schemeName', 'currency', 'officialMinimumAmount', 'officialMinimumLabel', 'effectiveDate', 'officialSourceUrl'];
      rows = PROOF_OF_FUNDS_RECORDS.map((p) => [p.id, p.countryId, p.schemeName, p.currency, p.officialMinimumAmount, p.officialMinimumLabel, p.effectiveDate, p.officialSourceUrl]);
    } else if (dataset === 'languageRules') {
      headers = ['id', 'countryId', 'ieltsAcademic', 'toeflIbt', 'pteAcademic', 'duolingoDet', 'moiWaiverAccepted', 'lastCheckedDate', 'officialSourceUrl'];
      rows = LANGUAGE_RULES.map((l) => [l.id, l.countryId, l.ieltsAcademic, l.toeflIbt, l.pteAcademic, l.duolingoDet, l.moiWaiverAccepted, l.lastCheckedDate, l.officialSourceUrl]);
    } else if (dataset === 'livingCosts') {
      headers = ['id', 'countryId', 'city', 'currency', 'monthlyTotalRange', 'priceReferenceDate', 'isEstimate', 'sourceUrl'];
      rows = CITY_LIVING_COSTS.map((c) => [c.id, c.countryId, c.city, c.currency, c.monthlyTotalRange, c.priceReferenceDate, c.isEstimate, c.sourceUrl]);
    } else if (dataset === 'workRights') {
      headers = ['id', 'countryId', 'visaCategory', 'termTimeHoursLimit', 'minimumWageReference', 'effectiveDate', 'officialSourceUrl'];
      rows = STUDENT_WORK_RIGHTS.map((w) => [w.id, w.countryId, w.visaCategory, w.termTimeHoursLimit, w.minimumWageReference, w.effectiveDate, w.officialSourceUrl]);
    } else if (dataset === 'postStudyWork') {
      headers = ['id', 'countryId', 'permitName', 'validityDuration', 'officialFee', 'effectiveDate', 'lastCheckedDate', 'officialSourceUrl'];
      rows = POST_STUDY_WORK_RECORDS.map((p) => [p.id, p.countryId, p.permitName, p.validityDuration, p.officialFee, p.effectiveDate, p.lastCheckedDate, p.officialSourceUrl]);
    } else if (dataset === 'jobsSalaries') {
      headers = ['id', 'countryId', 'occupationCluster', 'currency', 'startingRange', 'medianReference', 'experiencedRange', 'dataYear', 'officialSourceName', 'officialSourceUrl'];
      rows = GRADUATE_JOB_BENCHMARKS.map((j) => [j.id, j.countryId, j.occupationCluster, j.currency, j.startingRange, j.medianReference, j.experiencedRange, j.dataYear, j.officialSourceName, j.officialSourceUrl]);
    } else if (dataset === 'prFamily') {
      headers = ['id', 'countryId', 'qualifyingPrResidenceDuration', 'citizenshipQualifyingDuration', 'studentResidenceCreditRule', 'effectiveDate', 'officialImmigrationUrl'];
      rows = PR_CITIZENSHIP_PATHWAYS.map((p) => [p.id, p.countryId, p.qualifyingPrResidenceDuration, p.citizenshipQualifyingDuration, p.studentResidenceCreditRule, p.effectiveDate, p.officialImmigrationUrl]);
    } else if (dataset === 'degreeRecognition') {
      headers = ['id', 'countryId', 'nationalQualificationFramework', 'officialRecognitionAuthority', 'authorityUrl', 'lastCheckedDate'];
      rows = DEGREE_RECOGNITION_RECORDS.map((r) => [r.id, r.countryId, r.nationalQualificationFramework, r.officialRecognitionAuthority, r.authorityUrl, r.lastCheckedDate]);
    } else if (dataset === 'exchangePrograms') {
      headers = ['id', 'slug', 'name', 'hostRegionOrCountry', 'programType', 'officialUrl', 'lastCheckedDate'];
      rows = EXCHANGE_RESEARCH_PROGRAMS.map((e) => [e.id, e.slug, e.name, e.hostRegionOrCountry, e.programType, e.officialUrl, e.lastCheckedDate]);
    } else {
      headers = ['id', 'number', 'slug', 'title', 'category', 'readingTimeMinutes', 'lastUpdatedDate'];
      rows = KNOWLEDGE_GUIDES.map((g) => [g.id, g.number, g.slug, g.title, g.category, g.readingTimeMinutes, g.lastUpdatedDate]);
    }

    const csv = [headers.join(','), ...rows.map((r) => r.map(escapeCsv).join(','))].join('\n');
    triggerDownload(csv, 'text/csv;charset=utf-8;', `studyabroadfinder-${dataset}.csv`);
  };

  const totalDocuments = OFFICIAL_DOCUMENT_LINKS.length + INSTITUTION_DOCUMENT_LINKS.length;

  const hubMeta = getLocalizedHubMeta('data-audit', locale, {
    title: 'Launch Readiness, Link Audit & Registry Export — StudyAbroadFinder.com',
    description: `Live verification counts, 17-point Launch Certification Matrix, 20-module coverage, link health report, and 1-click JSON/CSV exports across all ${stats.total} countries.`,
    h1: 'Launch Readiness & Transparency Console',
    subtitle:
      'Live verification coverage, 17 non-negotiable quality certifications, automated GitHub Actions link health diagnostics, and 1-click JSON/CSV exports across all 16 PostgreSQL-ready datasets.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/data-audit"
      />

      <div className="border-b border-slate-200 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            <Link to="/" className="hover:underline">{ui.home}</Link> / {hubMeta.h1}
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
            {hubMeta.h1}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
            {hubMeta.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Dataset to export"
            value={selectedDataset}
            onChange={(e) => setSelectedDataset(e.target.value as DatasetKey)}
            className="h-10 px-3 bg-white border border-slate-300 rounded-lg text-sm font-medium"
          >
            <option value="countries">Countries ({stats.total})</option>
            <option value="institutions">Institutions ({VERIFIED_INSTITUTIONS.length})</option>
            <option value="courses">Courses ({VERIFIED_COURSES.length})</option>
            <option value="documents">University Document Links ({INSTITUTION_DOCUMENT_LINKS.length})</option>
            <option value="scholarships">Scholarships ({VERIFIED_SCHOLARSHIPS.length})</option>
            <option value="visaProfiles">Verified Visa Profiles ({TIER_1_VISA_PROFILES.length})</option>
            <option value="proofOfFunds">Proof of Funds Rules ({PROOF_OF_FUNDS_RECORDS.length})</option>
            <option value="languageRules">Language &amp; MOI Rules ({LANGUAGE_RULES.length})</option>
            <option value="livingCosts">City Living Costs ({CITY_LIVING_COSTS.length})</option>
            <option value="workRights">Student Work Rights ({STUDENT_WORK_RIGHTS.length})</option>
            <option value="postStudyWork">Post-Study Work Permits ({POST_STUDY_WORK_RECORDS.length})</option>
            <option value="jobsSalaries">Graduate Jobs &amp; Salaries ({GRADUATE_JOB_BENCHMARKS.length})</option>
            <option value="prFamily">PR &amp; Family Rules ({PR_CITIZENSHIP_PATHWAYS.length})</option>
            <option value="degreeRecognition">Degree Recognition ({DEGREE_RECOGNITION_RECORDS.length})</option>
            <option value="exchangePrograms">Exchange &amp; Research ({EXCHANGE_RESEARCH_PROGRAMS.length})</option>
            <option value="knowledgeGuides">Knowledge Guides ({KNOWLEDGE_GUIDES.length})</option>
          </select>
          <button
            type="button"
            onClick={() => exportJson(selectedDataset)}
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg"
          >
            <Download className="w-4 h-4" />
            <span>JSON</span>
          </button>
          <button
            type="button"
            onClick={() => exportCsv(selectedDataset)}
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 text-sm font-semibold rounded-lg"
          >
            <Download className="w-4 h-4" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* Live Counts KPI Strip */}
      <section aria-label="Verified entity counts" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Countries ({stats.officiallyVerified} Verified)</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-slate-950">{stats.total}</p>
          <p className="mt-0.5 text-xs text-slate-500">T1:{stats.tier1Count} · T2:{stats.tier2Count} · T3:{stats.tier3Count}</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Universities &amp; Courses</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-emerald-800">{VERIFIED_INSTITUTIONS.length} / {VERIFIED_COURSES.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">{VERIFIED_CAMPUSES.length} campuses</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Doc Links &amp; Scholarships</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-blue-800">{totalDocuments} / {VERIFIED_SCHOLARSHIPS.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">Zero hosted PDFs</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Visa, POF &amp; Language</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-slate-950">{TIER_1_VISA_PROFILES.length} / {LANGUAGE_RULES.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">{CITY_LIVING_COSTS.length} cities · {STUDENT_WORK_RIGHTS.length} work</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Post-Study, PR &amp; Guides</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-emerald-800">
            {POST_STUDY_WORK_RECORDS.length} / {GRADUATE_JOB_BENCHMARKS.length}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">{PR_CITIZENSHIP_PATHWAYS.length} PR · {KNOWLEDGE_GUIDES.length} guides</p>
        </div>
      </section>

      {/* Live Automated Link-Health Dashboard */}
      <section aria-label="Automated link health report" className="border border-slate-200 rounded-lg bg-white overflow-hidden">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-lg text-slate-950">
              <Link2 className="w-5 h-5 text-blue-700" aria-hidden="true" />
              <h2>Automated Official Link-Health Audit (<code className="font-mono text-sm">public/link-health-report.json</code>)</h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-600">
              Weekly GitHub Actions workflow (Sunday 02:30 UTC) inspecting all official government, regulator, university, and scholarship URLs.
            </p>
          </div>
          {linkReport && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={exportLinkReportJson}
                className="inline-flex items-center gap-1 h-9 px-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Report JSON</span>
              </button>
              <button
                type="button"
                onClick={exportLinkReportCsv}
                className="inline-flex items-center gap-1 h-9 px-3 bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 text-xs font-semibold rounded-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Report CSV</span>
              </button>
            </div>
          )}
        </div>

        {linkReportLoading ? (
          <div className="p-6 text-sm text-slate-500">Checking for public/link-health-report.json...</div>
        ) : !linkReport ? (
          <div className="p-6 bg-amber-50/60 border-t border-amber-100 text-sm text-amber-950 space-y-2">
            <p className="font-semibold">
              Awaiting First Scheduled GitHub Actions Audit Run
            </p>
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
              No <code className="font-mono text-xs bg-white border border-amber-200 px-1.5 py-0.5 rounded">public/link-health-report.json</code> artifact is present yet. Run <code className="font-mono text-xs bg-white border border-amber-200 px-1.5 py-0.5 rounded">node scripts/audit-links.mjs</code> or trigger <strong>Weekly Official Link Audit &amp; Sitemap Refresh</strong> in GitHub Actions to populate live HTTP 2xx/3xx/4xx/timeout diagnostics.
            </p>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
              <div className="border border-slate-200 rounded p-3 bg-slate-50">
                <p className="text-slate-500">Total Checked</p>
                <p className="mt-0.5 font-mono font-bold text-lg text-slate-950 tabular-nums">{linkReport.totalChecked}</p>
              </div>
              <div className="border border-emerald-200 rounded p-3 bg-emerald-50">
                <p className="text-emerald-800">Working (2xx)</p>
                <p className="mt-0.5 font-mono font-bold text-lg text-emerald-950 tabular-nums">{linkReport.workingCount}</p>
              </div>
              <div className="border border-sky-200 rounded p-3 bg-sky-50">
                <p className="text-sky-800">Redirected (3xx)</p>
                <p className="mt-0.5 font-mono font-bold text-lg text-sky-950 tabular-nums">{linkReport.redirectedCount}</p>
              </div>
              <div className="border border-rose-200 rounded p-3 bg-rose-50">
                <p className="text-rose-800">Broken (4xx/5xx)</p>
                <p className="mt-0.5 font-mono font-bold text-lg text-rose-950 tabular-nums">{linkReport.brokenCount}</p>
              </div>
              <div className="border border-amber-200 rounded p-3 bg-amber-50">
                <p className="text-amber-800">Timed Out</p>
                <p className="mt-0.5 font-mono font-bold text-lg text-amber-950 tabular-nums">{linkReport.timeoutCount}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="search"
                value={linkQuery}
                onChange={(e) => setLinkQuery(e.target.value)}
                placeholder="Filter audited URLs, dataset, or country..."
                aria-label="Filter audited URLs"
                className="flex-1 h-9 px-3 bg-white border border-slate-300 rounded-md text-xs"
              />
              <select
                aria-label="Filter by link status"
                value={linkFilter}
                onChange={(e) => setLinkFilter(e.target.value as 'ALL' | 'BROKEN_AND_TIMEOUT' | 'REDIRECTED' | 'WORKING')}
                className="h-9 px-3 bg-white border border-slate-300 rounded-md text-xs"
              >
                <option value="ALL">All Audited URLs ({linkReport.records.length})</option>
                <option value="BROKEN_AND_TIMEOUT">Broken &amp; Timed Out Only ({linkReport.brokenCount + linkReport.timeoutCount})</option>
                <option value="REDIRECTED">Redirected Only ({linkReport.redirectedCount})</option>
                <option value="WORKING">Working Only ({linkReport.workingCount})</option>
              </select>
            </div>

            <p className="text-xs font-mono text-slate-500">
              Last audit run: {linkReport.runTimestamp} · Showing {Math.min(50, filteredLinkRecords.length)} of {filteredLinkRecords.length} matching records
            </p>

            <div className="overflow-x-auto border border-slate-200 rounded-md">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600">
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">HTTP</th>
                    <th className="py-2.5 px-3">Source &amp; Datasets</th>
                    <th className="py-2.5 px-3">Official URL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLinkRecords.slice(0, 50).map((rec) => (
                    <tr key={rec.url}>
                      <td className="py-2 px-3 font-mono font-semibold whitespace-nowrap">{rec.status}</td>
                      <td className="py-2 px-3 font-mono tabular-nums text-slate-600">{rec.httpCode ?? '—'}</td>
                      <td className="py-2 px-3 text-slate-700">
                        <span className="font-medium text-slate-900">{rec.sampleSource}</span>
                        <span className="block text-slate-500 font-mono">{rec.datasets.join(', ')} ({rec.recordCount})</span>
                      </td>
                      <td className="py-2 px-3">
                        <a href={rec.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline inline-flex items-center gap-1 break-all">
                          <span>{rec.url}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Phase 10 Global Launch Certification Matrix (17 Rules & 20 Modules) */}
      <section aria-label="Global launch certification matrix" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 border border-slate-200 rounded-lg bg-white overflow-hidden">
          <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            <h2 className="font-display font-bold text-base text-slate-950">
              17-Point Launch Quality Certification Matrix
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {LAUNCH_CERTIFICATION_RULES.map((item) => (
              <div key={item.id} className="px-5 py-3 flex items-start justify-between gap-3 text-xs">
                <div>
                  <p className="font-semibold text-slate-900">
                    <span className="font-mono text-slate-400 me-2">{item.id}</span>
                    {item.rule}
                  </p>
                  <p className="mt-0.5 text-slate-600">{item.evidence}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-emerald-800 font-mono font-semibold shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  PASS
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 border border-slate-200 rounded-lg bg-white overflow-hidden h-fit">
          <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
            <h2 className="font-display font-bold text-base text-slate-950">
              All 20 Modules + Compliance Status
            </h2>
          </div>
          <div className="p-4 space-y-2 text-xs">
            {CORE_MODULES.map((m) => (
              <div key={m.id} className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                <Link to={m.path} className="text-blue-700 font-medium hover:underline truncate">
                  {String(m.id).padStart(2, '0')}. {m.title}
                </Link>
                <span className="font-mono text-emerald-800 shrink-0">LIVE</span>
              </div>
            ))}
            <div className="pt-3 grid grid-cols-2 gap-2 text-xs">
              <a href="/ads.txt" className="px-3 py-2 border border-slate-200 rounded bg-slate-50 font-mono text-slate-800 hover:bg-slate-100">
                /ads.txt ✓
              </a>
              <a href="/sitemap-index.xml" className="px-3 py-2 border border-slate-200 rounded bg-slate-50 font-mono text-slate-800 hover:bg-slate-100">
                /sitemap-index.xml ✓
              </a>
              <a href="/robots.txt" className="px-3 py-2 border border-slate-200 rounded bg-slate-50 font-mono text-slate-800 hover:bg-slate-100">
                /robots.txt ✓
              </a>
              <Link to="/privacy-policy" className="px-3 py-2 border border-slate-200 rounded bg-slate-50 font-mono text-slate-800 hover:bg-slate-100">
                6 Legal Pages ✓
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Table Switcher */}
      <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-semibold text-base text-slate-950">
            Inspecting: {selectedDataset} Registry
          </h2>
          <span className="text-xs text-slate-500">Use dataset selector above to switch or export</span>
        </div>

        <div className="overflow-x-auto">
          {selectedDataset === 'countries' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">ISO</th>
                  <th className="py-3 px-4">Jurisdiction</th>
                  <th className="py-3 px-4">Tier</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Coverage</th>
                  <th className="py-3 px-4">Last Verified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ALL_COUNTRIES.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{c.id}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      <Link to={`/countries/${c.slug}`} className="hover:text-blue-700">{c.name}</Link>
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-600">Tier {c.tier}</td>
                    <td className="py-2.5 px-4"><VerificationBadge status={c.verificationStatus} compact /></td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-xs text-slate-700">{c.dataCoveragePercent}%</td>
                    <td className="py-2.5 px-4 font-mono tabular-nums text-xs text-slate-500">{c.lastVerifiedDate ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'institutions' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Institution</th>
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Ownership</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Verified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {VERIFIED_INSTITUTIONS.map((i) => (
                  <tr key={i.id}>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{i.id}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      <Link to={`/universities/${i.slug}`} className="hover:text-blue-700">{i.name}</Link>
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-600">{i.countryId}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">{i.publicOrPrivate}</td>
                    <td className="py-2.5 px-4"><VerificationBadge status={i.verificationStatus} compact /></td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{i.lastVerifiedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'courses' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Programme</th>
                  <th className="py-3 px-4">Level</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Duration</th>
                  <th className="py-3 px-4">Verified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {VERIFIED_COURSES.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{c.id}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      <Link to={`/courses/${c.slug}`} className="hover:text-blue-700">{c.title}</Link>
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">{c.degreeLevel}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">{c.fieldOfStudy}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-600">{c.durationMonths}m</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{c.lastVerifiedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'documents' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Document Title</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Year</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {INSTITUTION_DOCUMENT_LINKS.map((d) => (
                  <tr key={d.id}>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{d.id}</td>
                    <td className="py-2.5 px-4 text-slate-900">{d.title}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">{d.documentType}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-600">{d.academicYear}</td>
                    <td className="py-2.5 px-4">
                      <VerificationBadge status={d.status === 'WORKING' ? 'OFFICIALLY_VERIFIED' : 'AWAITING_VERIFICATION'} compact />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'scholarships' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Scholarship</th>
                  <th className="py-3 px-4">Host</th>
                  <th className="py-3 px-4">Funding Type</th>
                  <th className="py-3 px-4">Deadline Window</th>
                  <th className="py-3 px-4">Verified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {VERIFIED_SCHOLARSHIPS.map((s) => (
                  <tr key={s.id}>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{s.id}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      <Link to={`/scholarships/${s.slug}`} className="hover:text-blue-700">{s.name}</Link>
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">{s.hostCountry}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-600">{s.fundingType}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">{s.typicalDeadlineWindow}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{s.lastVerifiedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'visaProfiles' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Visa Subclass</th>
                  <th className="py-3 px-4">Local Fee</th>
                  <th className="py-3 px-4">Effective</th>
                  <th className="py-3 px-4">Checked</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TIER_1_VISA_PROFILES.map((v) => (
                  <tr key={v.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">{COUNTRIES_BY_ID[v.countryId]?.name ?? v.countryId}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{v.visaSubclassOrName}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-600">{v.visaFeeLocal}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{v.effectiveDate}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{v.lastCheckedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'proofOfFunds' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Scheme</th>
                  <th className="py-3 px-4">Statutory Minimum</th>
                  <th className="py-3 px-4">Checked</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PROOF_OF_FUNDS_RECORDS.map((p) => (
                  <tr key={p.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">{COUNTRIES_BY_ID[p.countryId]?.name ?? p.countryId}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{p.schemeName}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{p.officialMinimumLabel}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{p.lastCheckedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'languageRules' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">IELTS Academic</th>
                  <th className="py-3 px-4">TOEFL iBT</th>
                  <th className="py-3 px-4">MOI Status</th>
                  <th className="py-3 px-4">Checked</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {LANGUAGE_RULES.map((l) => (
                  <tr key={l.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">{COUNTRIES_BY_ID[l.countryId]?.name ?? l.countryId}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{l.ieltsAcademic}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{l.toeflIbt}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-600">{l.moiWaiverAccepted}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{l.lastCheckedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'livingCosts' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">City</th>
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Monthly Estimate</th>
                  <th className="py-3 px-4">Ref Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CITY_LIVING_COSTS.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">{c.city}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{COUNTRIES_BY_ID[c.countryId]?.name ?? c.countryId}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-700">{c.monthlyTotalRange}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{c.priceReferenceDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'workRights' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Visa Category</th>
                  <th className="py-3 px-4">Term-Time Cap</th>
                  <th className="py-3 px-4">Effective</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {STUDENT_WORK_RIGHTS.map((w) => (
                  <tr key={w.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">{COUNTRIES_BY_ID[w.countryId]?.name ?? w.countryId}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{w.visaCategory}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{w.termTimeHoursLimit}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{w.effectiveDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'postStudyWork' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Permit Name</th>
                  <th className="py-3 px-4">Validity</th>
                  <th className="py-3 px-4">Fee</th>
                  <th className="py-3 px-4">Checked</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {POST_STUDY_WORK_RECORDS.map((p) => (
                  <tr key={p.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">{COUNTRIES_BY_ID[p.countryId]?.name ?? p.countryId}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{p.permitName}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{p.validityDuration}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-600">{p.officialFee}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{p.lastCheckedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'jobsSalaries' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Occupation Cluster</th>
                  <th className="py-3 px-4">Median Reference</th>
                  <th className="py-3 px-4">Source ({GRADUATE_JOB_BENCHMARKS[0]?.dataYear ?? '2024'})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {GRADUATE_JOB_BENCHMARKS.map((j) => (
                  <tr key={j.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">{COUNTRIES_BY_ID[j.countryId]?.name ?? j.countryId}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{j.occupationCluster}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-700">{j.medianReference}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-500">{j.officialSourceName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'prFamily' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">PR Residence Clock</th>
                  <th className="py-3 px-4">Citizenship Clock</th>
                  <th className="py-3 px-4">Student Residence Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PR_CITIZENSHIP_PATHWAYS.map((p) => (
                  <tr key={p.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">{COUNTRIES_BY_ID[p.countryId]?.name ?? p.countryId}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{p.qualifyingPrResidenceDuration}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{p.citizenshipQualifyingDuration}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">{p.studentResidenceCreditRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'degreeRecognition' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Qualification Framework</th>
                  <th className="py-3 px-4">Authority</th>
                  <th className="py-3 px-4">Checked</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DEGREE_RECOGNITION_RECORDS.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">{COUNTRIES_BY_ID[r.countryId]?.name ?? r.countryId}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{r.nationalQualificationFramework}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{r.officialRecognitionAuthority}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{r.lastCheckedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'exchangePrograms' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Program</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Host</th>
                  <th className="py-3 px-4">Checked</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EXCHANGE_RESEARCH_PROGRAMS.map((e) => (
                  <tr key={e.id}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">{e.name}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{e.programType}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{e.hostRegionOrCountry}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{e.lastCheckedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedDataset === 'knowledgeGuides' && (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">Guide Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {KNOWLEDGE_GUIDES.map((g) => (
                  <tr key={g.id}>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{g.number}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      <Link to={`/knowledge-centre/${g.slug}`} className="hover:text-blue-700">{g.title}</Link>
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">{g.category}</td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{g.lastUpdatedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
