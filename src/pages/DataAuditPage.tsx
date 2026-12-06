import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID, getVerificationAuditStats } from '@/src/data/countries/registry';
import {
  INSTITUTION_DOCUMENT_LINKS,
  VERIFIED_CAMPUSES,
  VERIFIED_COURSES,
  VERIFIED_INSTITUTIONS,
} from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { OFFICIAL_DOCUMENT_LINKS } from '@/src/data/sources';
import {
  CITY_LIVING_COSTS,
  LANGUAGE_RULES,
  PROOF_OF_FUNDS_RECORDS,
  STUDENT_WORK_RIGHTS,
  TIER_1_VISA_PROFILES,
} from '@/src/data/visaRules';
import { Link } from '@/src/lib/router';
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
  | 'workRights';

export function DataAuditPage() {
  const stats = useMemo(() => getVerificationAuditStats(), []);
  const [selectedDataset, setSelectedDataset] = useState<DatasetKey>('countries');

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
    } else {
      headers = ['id', 'countryId', 'visaCategory', 'termTimeHoursLimit', 'minimumWageReference', 'effectiveDate', 'officialSourceUrl'];
      rows = STUDENT_WORK_RIGHTS.map((w) => [w.id, w.countryId, w.visaCategory, w.termTimeHoursLimit, w.minimumWageReference, w.effectiveDate, w.officialSourceUrl]);
    }

    const csv = [headers.join(','), ...rows.map((r) => r.map(escapeCsv).join(','))].join('\n');
    triggerDownload(csv, 'text/csv;charset=utf-8;', `studyabroadfinder-${dataset}.csv`);
  };

  const totalDocuments = OFFICIAL_DOCUMENT_LINKS.length + INSTITUTION_DOCUMENT_LINKS.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title="Public Data Audit & Registry Export — StudyAbroadFinder.com"
        description={`Live verification counts and 1-click JSON/CSV exports for all ${stats.total} Countries, ${VERIFIED_INSTITUTIONS.length} Institutions, ${VERIFIED_COURSES.length} Courses, ${VERIFIED_SCHOLARSHIPS.length} Scholarships, Visa Rules, Proof of Funds, Language Rules, and ${CITY_LIVING_COSTS.length} Student Cities.`}
        canonicalPath="/data-audit"
      />

      <div className="border-b border-slate-200 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            <Link to="/" className="hover:underline">Home</Link> / Public Data Audit
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
            Public Transparency &amp; Data Verification Audit
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
            Live verification coverage across Countries, Universities, Courses, External Document Links, Scholarships, Visa Rules, Proof of Funds, Language Thresholds, City Living Costs, and Work Rights.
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
            <option value="visaProfiles">Tier-1 Visa Profiles ({TIER_1_VISA_PROFILES.length})</option>
            <option value="proofOfFunds">Proof of Funds Rules ({PROOF_OF_FUNDS_RECORDS.length})</option>
            <option value="languageRules">Language &amp; MOI Rules ({LANGUAGE_RULES.length})</option>
            <option value="livingCosts">City Living Costs ({CITY_LIVING_COSTS.length})</option>
            <option value="workRights">Student Work Rights ({STUDENT_WORK_RIGHTS.length})</option>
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
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Countries</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-slate-950">{stats.total}</p>
          <p className="mt-0.5 text-xs text-slate-500">T1:{stats.tier1Count} T2:{stats.tier2Count}</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Universities</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-emerald-800">{VERIFIED_INSTITUTIONS.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">{VERIFIED_CAMPUSES.length} campuses</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Courses</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-blue-800">{VERIFIED_COURSES.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">20 Tier-1 nations</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Doc Links</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-slate-950">{totalDocuments}</p>
          <p className="mt-0.5 text-xs text-slate-500">Zero hosted PDFs</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Scholarships</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-emerald-800">{VERIFIED_SCHOLARSHIPS.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">Official links</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Visa &amp; POF</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-blue-800">{TIER_1_VISA_PROFILES.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">61,752 routes</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Language Rules</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-slate-950">{LANGUAGE_RULES.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">IELTS + MOI rules</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-3.5 bg-white">
          <p className="text-xs text-slate-500">Cities &amp; Work</p>
          <p className="mt-1 text-xl font-mono tabular-nums font-bold text-slate-950">{CITY_LIVING_COSTS.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">{STUDENT_WORK_RIGHTS.length} work guides</p>
        </div>
      </div>

      {/* Table Switcher */}
      <div className="mt-8 border border-slate-200 rounded-lg overflow-hidden bg-white">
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
        </div>
      </div>
    </div>
  );
}
