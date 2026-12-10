import { useMemo, useState } from 'react';
import { Calculator, ExternalLink } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID, TIER_1_COUNTRIES } from '@/src/data/countries/registry';
import { INSTITUTIONS_BY_ID, VERIFIED_COURSES, VERIFIED_INSTITUTIONS } from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { TIER_1_VISA_PROFILES } from '@/src/data/immigration/visaRules';
import { PROOF_OF_FUNDS_RECORDS } from '@/src/data/immigration/proofOfFunds';
import { LANGUAGE_RULES } from '@/src/data/immigration/languageRules';
import { CITY_LIVING_COSTS } from '@/src/data/studentLife/livingCostsAndWork';
import { POST_STUDY_WORK_RECORDS } from '@/src/data/postStudy/postStudyWork';
import { CURRENCY_OPTIONS, getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { Link, useRouter } from '@/src/lib/router';
import { SeoHead } from '@/src/components/SeoHead';
import { AdSlot } from '@/src/components/AdSlot';
import { CiteDataBox } from '@/src/components/CiteDataBox';
import { SisterVisaNotice } from '@/src/components/SisterVisaNotice';
import type { PostStudyDegreeLevel } from '@/src/types/education';

type CalculatorKey =
  | 'study-abroad-budget'
  | 'tuition-fee'
  | 'living-cost'
  | 'currency-conversion'
  | 'country-comparison'
  | 'university-comparison'
  | 'course-comparison'
  | 'scholarship-eligibility'
  | 'visa-checklist'
  | 'proof-of-funds'
  | 'ielts-alternatives'
  | 'education-roi'
  | 'study-duration'
  | 'deadline-calendar'
  | 'post-study-work';

const CALCULATORS: Array<{ id: CalculatorKey; num: string; title: string; subtitle: string }> = [
  { id: 'study-abroad-budget', num: '01', title: 'Study Abroad Budget Calculator', subtitle: 'Annual tuition + 12-month living + mandatory health insurance + setup buffer' },
  { id: 'tuition-fee', num: '02', title: 'Tuition Fee Calculator', subtitle: 'Multi-year tuition minus awarded scholarships and annual fee inflation buffer' },
  { id: 'living-cost', num: '03', title: 'Living Cost Calculator', subtitle: `Select any of ${CITY_LIVING_COSTS.length} verified international student cities and adjust months` },
  { id: 'currency-conversion', num: '04', title: 'Currency Conversion Calculator', subtitle: 'Indicative reference rates as of 2026-12-01 — confirm bank transfer rates' },
  { id: 'country-comparison', num: '05', title: 'Country Comparison Tool', subtitle: 'Compare currency, work rights, post-study permit, and regulator side-by-side' },
  { id: 'university-comparison', num: '06', title: 'University Comparison Tool', subtitle: 'Compare accreditation, founding year, sector, and portal URLs for 2 universities' },
  { id: 'course-comparison', num: '07', title: 'Course Comparison Tool', subtitle: 'Compare duration, international tuition, English rules, and intakes for 2 degrees' },
  { id: 'scholarship-eligibility', num: '08', title: 'Scholarship Eligibility Checker', subtitle: `Instant count & matching list across all ${VERIFIED_SCHOLARSHIPS.length} verified scholarships` },
  { id: 'visa-checklist', num: '09', title: 'Student Visa Checklist Generator', subtitle: `Step-by-step official visa steps, fees, insurance, and biometrics for ${TIER_1_VISA_PROFILES.length} destinations` },
  { id: 'proof-of-funds', num: '10', title: 'Proof of Funds Calculator', subtitle: 'Statutory embassy financial minimum + tuition + family dependant buffer' },
  { id: 'ielts-alternatives', num: '11', title: 'IELTS Score & Alternatives Tool', subtitle: 'IELTS / TOEFL / PTE / Duolingo CEFR equivalency + country MOI rules' },
  { id: 'education-roi', num: '12', title: 'Education ROI Calculator', subtitle: 'Transparent tuition payback estimator (salary benchmarks vary and are not guaranteed)' },
  { id: 'study-duration', num: '13', title: 'Study Duration Calculator', subtitle: 'Program length in semesters/months plus eligible post-study stay runway' },
  { id: 'deadline-calendar', num: '14', title: 'Application Deadline Calendar', subtitle: 'Filter verified scholarship deadline windows by month and host country' },
  { id: 'post-study-work', num: '15', title: 'Post-Study Work Information Finder', subtitle: 'Look up official graduate work permit validity, fees, and conditions' },
];

export function ToolsPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [activeTool, setActiveTool] = useState<CalculatorKey>('study-abroad-budget');

  // 01 Study Abroad Budget
  const [bTuition, setBTuition] = useState(18500);
  const [bMonthlyLiving, setBMonthlyLiving] = useState(1300);
  const [bInsurance, setBInsurance] = useState(800);
  const [bFlightsSetup, setBFlightsSetup] = useState(2200);

  // 02 Tuition Fee
  const [tAnnualFee, setTAnnualFee] = useState(22000);
  const [tYears, setTYears] = useState(2);
  const [tScholarshipPerYear, setTScholarshipPerYear] = useState(5000);
  const [tAnnualIndexPct, setTAnnualIndexPct] = useState(3);

  // 03 Living Cost
  const [selectedCityId, setSelectedCityId] = useState(CITY_LIVING_COSTS[0]?.id ?? '');
  const [livingMonths, setLivingMonths] = useState(12);

  // 04 Currency Conversion
  const [convAmount, setConvAmount] = useState(15000);
  const [fromCurr, setFromCurr] = useState('USD');
  const [toCurr, setToCurr] = useState('EUR');

  // 05 Country Comparison
  const [compCountryA, setCompCountryA] = useState('DE');
  const [compCountryB, setCompCountryB] = useState('CA');

  // 06 University Comparison
  const [compUniA, setCompUniA] = useState(VERIFIED_INSTITUTIONS[0]?.id ?? '');
  const [compUniB, setCompUniB] = useState(VERIFIED_INSTITUTIONS[6]?.id ?? VERIFIED_INSTITUTIONS[1]?.id ?? '');

  // 07 Course Comparison
  const [compCourseA, setCompCourseA] = useState(VERIFIED_COURSES[0]?.id ?? '');
  const [compCourseB, setCompCourseB] = useState(VERIFIED_COURSES[10]?.id ?? VERIFIED_COURSES[1]?.id ?? '');

  // 08 Scholarship Eligibility
  const [scholLevel, setScholLevel] = useState<'Bachelor' | 'Master' | 'Doctorate'>('Master');
  const [scholGpa, setScholGpa] = useState(3.5);
  const [scholFunding, setScholFunding] = useState<'ALL' | 'FULLY_FUNDED'>('FULLY_FUNDED');

  // 09 Visa Checklist
  const [visaCountryId, setVisaCountryId] = useState('DE');

  // 10 Proof of Funds
  const [pofCountryId, setPofCountryId] = useState('DE');
  const [pofUnpaidTuition, setPofUnpaidTuition] = useState(0);
  const [pofDependants, setPofDependants] = useState(0);

  // 11 IELTS & Alternatives
  const [ieltsBand, setIeltsBand] = useState(6.5);
  const [langCountryId, setLangCountryId] = useState('GB');

  // 12 Education ROI
  const [roiTotalInvestment, setRoiTotalInvestment] = useState(45000);
  const [roiExpectedGrossSalary, setRoiExpectedGrossSalary] = useState(55000);
  const [roiNetSavingsPct, setRoiNetSavingsPct] = useState(25);

  // 13 Study Duration
  const [durMonths, setDurMonths] = useState(24);
  const [durCountryId, setDurCountryId] = useState('CA');

  // 14 Deadline Calendar
  const [calMonth, setCalMonth] = useState(11);

  // 15 Post-Study Work Finder
  const [pswCountryId, setPswCountryId] = useState('AU');
  const [pswLevel, setPswLevel] = useState<PostStudyDegreeLevel>('Taught Master');

  // Computed outputs
  const budgetTotal = bTuition + bMonthlyLiving * 12 + bInsurance + bFlightsSetup;

  const multiYearTuitionNet = useMemo(() => {
    let sum = 0;
    for (let y = 0; y < tYears; y++) {
      const yrFee = tAnnualFee * Math.pow(1 + tAnnualIndexPct / 100, y);
      sum += Math.max(0, yrFee - tScholarshipPerYear);
    }
    return Math.round(sum);
  }, [tAnnualFee, tYears, tScholarshipPerYear, tAnnualIndexPct]);

  const activeCity = CITY_LIVING_COSTS.find((c) => c.id === selectedCityId) ?? CITY_LIVING_COSTS[0];

  const fromRate = CURRENCY_OPTIONS.find((c) => c.code === fromCurr)?.approxPerUsd ?? 1;
  const toRate = CURRENCY_OPTIONS.find((c) => c.code === toCurr)?.approxPerUsd ?? 1;
  const convertedValue = (convAmount / fromRate) * toRate;

  const countryA = COUNTRIES_BY_ID[compCountryA] ?? TIER_1_COUNTRIES[0];
  const countryB = COUNTRIES_BY_ID[compCountryB] ?? TIER_1_COUNTRIES[1];

  const uniA = VERIFIED_INSTITUTIONS.find((u) => u.id === compUniA) ?? VERIFIED_INSTITUTIONS[0];
  const uniB = VERIFIED_INSTITUTIONS.find((u) => u.id === compUniB) ?? VERIFIED_INSTITUTIONS[1];

  const courseA = VERIFIED_COURSES.find((c) => c.id === compCourseA) ?? VERIFIED_COURSES[0];
  const courseB = VERIFIED_COURSES.find((c) => c.id === compCourseB) ?? VERIFIED_COURSES[1];

  const matchingScholarships = useMemo(() => {
    return VERIFIED_SCHOLARSHIPS.filter((s) => {
      if (!s.studyLevels.includes(scholLevel)) return false;
      if (scholFunding === 'FULLY_FUNDED' && s.fundingType !== 'FULLY_FUNDED') return false;
      if (s.minGpa4Scale !== null && scholGpa < s.minGpa4Scale) return false;
      return true;
    });
  }, [scholLevel, scholGpa, scholFunding]);

  const visaProfile = TIER_1_VISA_PROFILES.find((v) => v.countryId === visaCountryId) ?? TIER_1_VISA_PROFILES[0];
  const pofRecord = PROOF_OF_FUNDS_RECORDS.find((p) => p.countryId === pofCountryId) ?? PROOF_OF_FUNDS_RECORDS[0];
  const langRule = LANGUAGE_RULES.find((l) => l.countryId === langCountryId) ?? LANGUAGE_RULES[0];
  const pswDurationMatch = POST_STUDY_WORK_RECORDS.find((p) => p.countryId === durCountryId);
  const pswFinderRecord = POST_STUDY_WORK_RECORDS.find((p) => p.countryId === pswCountryId) ?? POST_STUDY_WORK_RECORDS[0];

  const cefrSummary =
    ieltsBand >= 8.5
      ? { cefr: 'C2 (Mastery)', toefl: '115–120', pte: '85+', det: '150–160' }
      : ieltsBand >= 7.0
        ? { cefr: 'C1 (Advanced)', toefl: '94–114', pte: '65–84', det: '125–145' }
        : ieltsBand >= 5.5
          ? { cefr: 'B2 (Upper Intermediate)', toefl: '72–93', pte: '50–64', det: '100–120' }
          : { cefr: 'B1 (Intermediate)', toefl: '42–71', pte: '36–49', det: '75–95' };

  const annualNetSavings = (roiExpectedGrossSalary * roiNetSavingsPct) / 100;
  const roiPaybackYears = annualNetSavings > 0 ? roiTotalInvestment / annualNetSavings : 0;

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const calendarScholarships = useMemo(
    () => VERIFIED_SCHOLARSHIPS.filter((s) => s.deadlineMonths.includes(calMonth)),
    [calMonth]
  );

  const hubMeta = getLocalizedHubMeta('tools', locale, {
    title: '15 Free Public Study Abroad Tools & Calculators — StudyAbroadFinder.com',
    description:
      '15 zero-login calculators for study abroad budgeting, tuition, city living costs, currency conversion, comparisons, visa checklists, proof of funds, IELTS equivalency, ROI, deadlines, and post-study work.',
    h1: '15 Public Study Abroad Calculators & Planning Tools',
    subtitle: `Fast, transparent calculators backed by our verified datasets across ${TIER_1_VISA_PROFILES.length} priority destinations—no sign-ups, no lead capture, and clear disclaimers on every estimate.`,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/tools"
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> / 15 Free Public Calculators
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          {hubMeta.h1}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          {hubMeta.subtitle}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Tool Picker */}
        <aside className="lg:col-span-4 border border-slate-200 rounded-lg bg-white p-3 h-fit">
          <h2 className="px-2 py-1.5 text-xs font-semibold text-slate-500">
            Select a Calculator (15)
          </h2>
          <div className="mt-1 space-y-1">
            {CALCULATORS.map((calc) => (
              <button
                key={calc.id}
                type="button"
                onClick={() => setActiveTool(calc.id)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                  activeTool === calc.id
                    ? 'bg-blue-50 text-blue-900 font-semibold border border-blue-200'
                    : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <span className="font-mono text-xs text-slate-400 me-2">{calc.num}</span>
                <span>{calc.title}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Active Calculator Stage */}
        <section className="lg:col-span-8 space-y-6">
          <div className="border border-slate-200 rounded-lg bg-white p-6">
            <div className="flex items-center gap-2 text-blue-700">
              <Calculator className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-display font-bold text-xl text-slate-950">
                {CALCULATORS.find((c) => c.id === activeTool)?.title}
              </h2>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {CALCULATORS.find((c) => c.id === activeTool)?.subtitle}
            </p>

            <div className="mt-6 pt-6 border-t border-slate-100">
              {/* 01 Study Abroad Budget */}
              {activeTool === 'study-abroad-budget' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <label className="block text-xs font-semibold text-slate-700">
                      Annual Tuition
                      <input type="number" min={0} value={bTuition} onChange={(e) => setBTuition(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Monthly Living Cost
                      <input type="number" min={0} value={bMonthlyLiving} onChange={(e) => setBMonthlyLiving(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Annual Insurance
                      <input type="number" min={0} value={bInsurance} onChange={(e) => setBInsurance(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Flights &amp; Arrival Buffer
                      <input type="number" min={0} value={bFlightsSetup} onChange={(e) => setBFlightsSetup(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="text-xs font-semibold text-slate-500">Estimated Total 1st-Year Budget</p>
                    <p className="mt-1 font-mono font-bold text-2xl text-slate-950 tabular-nums">
                      {budgetTotal.toLocaleString()} (in your selected currency)
                    </p>
                    <p className="mt-1 text-xs text-slate-600 tabular-nums">
                      Tuition {bTuition.toLocaleString()} + 12-Month Living {(bMonthlyLiving * 12).toLocaleString()} + Insurance {bInsurance.toLocaleString()} + Arrival {bFlightsSetup.toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              {/* 02 Tuition Fee Calculator */}
              {activeTool === 'tuition-fee' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <label className="block text-xs font-semibold text-slate-700">
                      Year-1 Official Tuition
                      <input type="number" min={0} value={tAnnualFee} onChange={(e) => setTAnnualFee(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Program Years (1–6)
                      <input type="number" min={1} max={6} value={tYears} onChange={(e) => setTYears(Math.min(6, Math.max(1, Number(e.target.value) || 1)))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Scholarship / Year
                      <input type="number" min={0} value={tScholarshipPerYear} onChange={(e) => setTScholarshipPerYear(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Annual Fee Rise %
                      <input type="number" min={0} max={15} step={0.5} value={tAnnualIndexPct} onChange={(e) => setTAnnualIndexPct(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="text-xs font-semibold text-slate-500">Projected Net Multi-Year Tuition</p>
                    <p className="mt-1 font-mono font-bold text-2xl text-slate-950 tabular-nums">
                      {multiYearTuitionNet.toLocaleString()} total across {tYears} academic year{tYears > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              )}

              {/* 03 Living Cost Calculator */}
              {activeTool === 'living-cost' && activeCity && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Select Verified Student City ({CITY_LIVING_COSTS.length} Cities)
                      <select value={selectedCityId} onChange={(e) => setSelectedCityId(e.target.value)} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                        {CITY_LIVING_COSTS.map((city) => (
                          <option key={city.id} value={city.id}>
                            {city.city} ({COUNTRIES_BY_ID[city.countryId]?.name ?? city.countryId}) — {city.currency}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Months Abroad
                      <input type="number" min={1} max={60} value={livingMonths} onChange={(e) => setLivingMonths(Math.max(1, Number(e.target.value) || 1))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
                    <p className="font-semibold text-slate-500">
                      {activeCity.city} Monthly Benchmark ({activeCity.currency}): <span className="text-slate-950">{activeCity.monthlyTotalRange}</span>
                    </p>
                    <p className="font-mono font-bold text-xl text-slate-950 tabular-nums">
                      {livingMonths}-Month Estimate: {(activeCity.monthlyMinNum * livingMonths).toLocaleString()} – {(activeCity.monthlyMaxNum * livingMonths).toLocaleString()} {activeCity.currency}
                    </p>
                    <p className="text-slate-600">
                      Accommodation: {activeCity.accommodationRange} · Food: {activeCity.foodRange} · Transport: {activeCity.transportRange}
                    </p>
                    <p className="text-slate-600">Source: {activeCity.sourceLabel} ({activeCity.priceReferenceDate})</p>
                  </div>
                </div>
              )}

              {/* 04 Currency Conversion Calculator */}
              {activeTool === 'currency-conversion' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Amount
                      <input type="number" min={0} value={convAmount} onChange={(e) => setConvAmount(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      From Currency
                      <select value={fromCurr} onChange={(e) => setFromCurr(e.target.value)} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                        {CURRENCY_OPTIONS.map((c) => (
                          <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
                        ))}
                      </select>
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      To Currency
                      <select value={toCurr} onChange={(e) => setToCurr(e.target.value)} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                        {CURRENCY_OPTIONS.map((c) => (
                          <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="font-mono font-bold text-2xl text-slate-950 tabular-nums">
                      {convAmount.toLocaleString()} {fromCurr} ≈ {convertedValue.toLocaleString(undefined, { maximumFractionDigits: 2 })} {toCurr}
                    </p>
                    <p className="mt-1 text-xs text-amber-900">
                      Disclaimer: Reference rates as of 2026-12-01 — indicative only. Always check central bank or remittance rates before paying university fees.
                    </p>
                  </div>
                </div>
              )}

              {/* 05 Country Comparison Tool */}
              {activeTool === 'country-comparison' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <select aria-label="Country A" value={compCountryA} onChange={(e) => setCompCountryA(e.target.value)} className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                      {ALL_COUNTRIES.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.id})</option>)}
                    </select>
                    <select aria-label="Country B" value={compCountryB} onChange={(e) => setCompCountryB(e.target.value)} className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                      {ALL_COUNTRIES.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.id})</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    {[countryA, countryB].map((c) => (
                      <div key={c.id} className="border border-slate-200 rounded-lg p-4 bg-slate-50 space-y-2">
                        <p className="font-display font-bold text-base text-slate-950">{c.name} ({c.currencyCode})</p>
                        <p><strong>Tuition:</strong> {c.tuitionOverview.summary}</p>
                        <p><strong>Work Rights:</strong> {c.workRights.summary}</p>
                        <p><strong>Post-Study:</strong> {c.postStudyWork.summary}</p>
                        <Link to={`/countries/${c.slug}`} className="inline-block font-semibold text-blue-700 hover:underline">Full Guide →</Link>
                      </div>
                    ))}
                  </div>
                  <Link to="/compare" className="inline-block text-xs font-semibold text-blue-700 hover:underline">
                    Open Full Multi-Country Matrix Comparator →
                  </Link>
                </div>
              )}

              {/* 06 University Comparison Tool */}
              {activeTool === 'university-comparison' && uniA && uniB && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <select aria-label="University A" value={compUniA} onChange={(e) => setCompUniA(e.target.value)} className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                      {VERIFIED_INSTITUTIONS.map((u) => <option key={u.id} value={u.id}>{u.name} ({u.countryId})</option>)}
                    </select>
                    <select aria-label="University B" value={compUniB} onChange={(e) => setCompUniB(e.target.value)} className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                      {VERIFIED_INSTITUTIONS.map((u) => <option key={u.id} value={u.id}>{u.name} ({u.countryId})</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    {[uniA, uniB].map((u) => (
                      <div key={u.id} className="border border-slate-200 rounded-lg p-4 bg-slate-50 space-y-1.5">
                        <p className="font-display font-bold text-base text-slate-950">{u.name}</p>
                        <p><strong>City / Country:</strong> {u.city}, {COUNTRIES_BY_ID[u.countryId]?.name ?? u.countryId}</p>
                        <p><strong>Sector &amp; Founded:</strong> {u.publicOrPrivate} · Est. {u.establishmentYear}</p>
                        <p><strong>Accreditation:</strong> {u.accreditationAuthority}</p>
                        <p><strong>Framework:</strong> {u.qualificationFrameworkLevel}</p>
                        <Link to={`/universities/${u.slug}`} className="inline-block pt-1 font-semibold text-blue-700 hover:underline">Open Profile →</Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 07 Course Comparison Tool */}
              {activeTool === 'course-comparison' && courseA && courseB && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <select aria-label="Course A" value={compCourseA} onChange={(e) => setCompCourseA(e.target.value)} className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                      {VERIFIED_COURSES.map((c) => <option key={c.id} value={c.id}>{c.title} — {INSTITUTIONS_BY_ID[c.institutionId]?.name ?? c.institutionId}</option>)}
                    </select>
                    <select aria-label="Course B" value={compCourseB} onChange={(e) => setCompCourseB(e.target.value)} className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                      {VERIFIED_COURSES.map((c) => <option key={c.id} value={c.id}>{c.title} — {INSTITUTIONS_BY_ID[c.institutionId]?.name ?? c.institutionId}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    {[courseA, courseB].map((c) => (
                      <div key={c.id} className="border border-slate-200 rounded-lg p-4 bg-slate-50 space-y-1.5">
                        <p className="font-display font-bold text-base text-slate-950">{c.title}</p>
                        <p><strong>University:</strong> {INSTITUTIONS_BY_ID[c.institutionId]?.name ?? c.institutionId}</p>
                        <p><strong>Duration:</strong> {c.durationLabel} ({c.degreeLevel})</p>
                        <p><strong>Int’l Fee ({c.academicYear}):</strong> {c.internationalFee}</p>
                        <p><strong>English Req:</strong> {c.englishRequirements}</p>
                        <p><strong>Intakes:</strong> {c.intakes.join(', ')}</p>
                        <Link to={`/courses/${c.slug}`} className="inline-block pt-1 font-semibold text-blue-700 hover:underline">Full Syllabus Link →</Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 08 Scholarship Eligibility Checker */}
              {activeTool === 'scholarship-eligibility' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Study Level
                      <select value={scholLevel} onChange={(e) => setScholLevel(e.target.value as 'Bachelor' | 'Master' | 'Doctorate')} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                        <option value="Bachelor">Bachelor</option>
                        <option value="Master">Master</option>
                        <option value="Doctorate">Doctorate</option>
                      </select>
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Estimated GPA (4.0 Scale)
                      <input type="number" min={2} max={4} step={0.1} value={scholGpa} onChange={(e) => setScholGpa(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Funding Preference
                      <select value={scholFunding} onChange={(e) => setScholFunding(e.target.value as 'ALL' | 'FULLY_FUNDED')} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                        <option value="FULLY_FUNDED">Fully Funded Only</option>
                        <option value="ALL">All Funding Tiers</option>
                      </select>
                    </label>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                    <p className="text-xs font-semibold text-slate-700 tabular-nums">
                      {matchingScholarships.length} Verified Scholarships Match Your Academic Baseline:
                    </p>
                    <ul className="space-y-1.5 text-xs">
                      {matchingScholarships.slice(0, 6).map((s) => (
                        <li key={s.id} className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1">
                          <Link to={`/scholarships/${s.slug}`} className="font-semibold text-blue-700 hover:underline">
                            {s.name} ({s.hostCountry})
                          </Link>
                          <span className="text-slate-600">{s.typicalDeadlineWindow}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/scholarships/eligibility" className="inline-block text-xs font-semibold text-blue-700 hover:underline">
                      Open Full Scholarship Eligibility Checker →
                    </Link>
                  </div>
                </div>
              )}

              {/* 09 Student Visa Checklist Generator */}
              {activeTool === 'visa-checklist' && (
                <div className="space-y-4">
                  <label className="block text-xs font-semibold text-slate-700">
                    Destination Country ({TIER_1_VISA_PROFILES.length} Officially Verified Visa Frameworks)
                    <select value={visaCountryId} onChange={(e) => setVisaCountryId(e.target.value)} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                      {TIER_1_VISA_PROFILES.map((v) => (
                        <option key={v.id} value={v.countryId}>
                          {COUNTRIES_BY_ID[v.countryId]?.name ?? v.countryId} — {v.visaSubclassOrName}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-xs">
                    <p className="font-display font-bold text-base text-slate-950">{visaProfile.visaSubclassOrName}</p>
                    <p><strong>Official Fee:</strong> {visaProfile.visaFeeLocal}</p>
                    <p><strong>Insurance:</strong> {visaProfile.healthInsuranceRequirement}</p>
                    <p><strong>Biometrics / Medical:</strong> {visaProfile.biometricsAndMedical}</p>
                    <ol className="list-decimal ps-4 space-y-1 text-slate-800 pt-1">
                      {visaProfile.stepByStepChecklist.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                    <a href={visaProfile.officialVisaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline pt-1">
                      <span>Official Visa Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <SisterVisaNotice
                    countryId={visaProfile.countryId}
                    countryName={COUNTRIES_BY_ID[visaProfile.countryId]?.name ?? visaProfile.countryId}
                  />
                </div>
              )}

              {/* 10 Proof of Funds Calculator */}
              {activeTool === 'proof-of-funds' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Destination Country
                      <select value={pofCountryId} onChange={(e) => setPofCountryId(e.target.value)} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                        {PROOF_OF_FUNDS_RECORDS.map((p) => (
                          <option key={p.id} value={p.countryId}>
                            {COUNTRIES_BY_ID[p.countryId]?.name ?? p.countryId} ({p.currency})
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Unpaid 1st-Yr Tuition ({pofRecord.currency})
                      <input type="number" min={0} value={pofUnpaidTuition} onChange={(e) => setPofUnpaidTuition(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Accompanying Dependants
                      <input type="number" min={0} max={5} value={pofDependants} onChange={(e) => setPofDependants(Math.max(0, Number(e.target.value) || 0))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
                    <p className="font-semibold text-slate-950">{pofRecord.schemeName}</p>
                    <p className="font-mono font-bold text-lg text-blue-900 tabular-nums">
                      {pofRecord.officialMinimumAmount !== null
                        ? `Estimated Statutory Target: ${(pofRecord.officialMinimumAmount + pofUnpaidTuition + pofDependants * 6000).toLocaleString()} ${pofRecord.currency} (incl. indicative dependant buffer)`
                        : pofRecord.officialMinimumLabel}
                    </p>
                    <p className="text-slate-700"><strong>Rule:</strong> {pofRecord.officialMinimumNote}</p>
                    <p className="text-slate-700"><strong>Holding Period:</strong> {pofRecord.holdingPeriodRule}</p>
                    <Link to="/visa/proof-of-funds" className="inline-block font-semibold text-blue-700 hover:underline">
                      Open All {PROOF_OF_FUNDS_RECORDS.length} Proof of Funds Guides →
                    </Link>
                  </div>
                </div>
              )}

              {/* 11 IELTS Score & Alternatives */}
              {activeTool === 'ielts-alternatives' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      IELTS Academic Overall Band
                      <input type="number" min={4.0} max={9.0} step={0.5} value={ieltsBand} onChange={(e) => setIeltsBand(Math.min(9, Math.max(4, Number(e.target.value) || 6.5)))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Inspect Country MOI &amp; Test Policy
                      <select value={langCountryId} onChange={(e) => setLangCountryId(e.target.value)} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                        {LANGUAGE_RULES.map((l) => (
                          <option key={l.id} value={l.countryId}>{COUNTRIES_BY_ID[l.countryId]?.name ?? l.countryId}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
                    <p className="font-mono font-bold text-lg text-slate-950 tabular-nums">
                      IELTS {ieltsBand.toFixed(1)} → CEFR {cefrSummary.cefr}
                    </p>
                    <p>Indicative Equivalents: TOEFL iBT {cefrSummary.toefl} · PTE Academic {cefrSummary.pte} · Duolingo DET {cefrSummary.det}</p>
                    <p className="pt-1 text-slate-800"><strong>{langRule.scopeLabel}:</strong> {langRule.moiWaiverPolicy}</p>
                    <Link to="/language-requirements" className="inline-block font-semibold text-blue-700 hover:underline">
                      Full Language &amp; MOI Rules →
                    </Link>
                  </div>
                </div>
              )}

              {/* 12 Education ROI Calculator */}
              {activeTool === 'education-roi' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Total Degree Cost (Tuition + Living)
                      <input type="number" min={0} value={roiTotalInvestment} onChange={(e) => setRoiTotalInvestment(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Expected Gross Annual Salary
                      <input type="number" min={0} value={roiExpectedGrossSalary} onChange={(e) => setRoiExpectedGrossSalary(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Annual Net Savings Rate (%)
                      <input type="number" min={1} max={80} value={roiNetSavingsPct} onChange={(e) => setRoiNetSavingsPct(Math.min(80, Math.max(1, Number(e.target.value) || 20)))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="text-xs font-semibold text-slate-500">Illustrative Cost-Recovery Horizon</p>
                    <p className="mt-1 font-mono font-bold text-2xl text-slate-950 tabular-nums">
                      {roiPaybackYears.toFixed(1)} years ({Math.round(annualNetSavings).toLocaleString()} saved/year)
                    </p>
                    <p className="mt-1 text-xs text-amber-900">
                      Disclaimer: Illustrative arithmetic only. Graduate employment and salaries are never guaranteed—check Module 15 for official national wage benchmarks.
                    </p>
                  </div>
                </div>
              )}

              {/* 13 Study Duration Calculator */}
              {activeTool === 'study-duration' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Course Length (Months)
                      <input type="number" min={6} max={72} value={durMonths} onChange={(e) => setDurMonths(Math.min(72, Math.max(6, Number(e.target.value) || 12)))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Destination Country (for Post-Study Timeline)
                      <select value={durCountryId} onChange={(e) => setDurCountryId(e.target.value)} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                        {POST_STUDY_WORK_RECORDS.map((p) => (
                          <option key={p.id} value={p.countryId}>{COUNTRIES_BY_ID[p.countryId]?.name ?? p.countryId}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs space-y-1.5">
                    <p className="font-mono font-bold text-xl text-slate-950 tabular-nums">
                      {(durMonths / 12).toFixed(1)} Academic Years ({Math.round(durMonths / 6)} Semesters)
                    </p>
                    {pswDurationMatch && (
                      <p className="text-slate-700">
                        <strong>Post-Study Permit Benchmark ({pswDurationMatch.permitName}):</strong> {pswDurationMatch.validityDuration}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* 14 Application Deadline Calendar */}
              {activeTool === 'deadline-calendar' && (
                <div className="space-y-4">
                  <label className="block text-xs font-semibold text-slate-700">
                    Inspect Scholarships Closing in Month
                    <select value={calMonth} onChange={(e) => setCalMonth(Number(e.target.value))} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                      {monthNames.map((m, i) => (
                        <option key={m} value={i + 1}>{m}</option>
                      ))}
                    </select>
                  </label>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
                    <p className="font-semibold text-slate-950">
                      {calendarScholarships.length} Verified Scholarship Windows Closing in {monthNames[calMonth - 1]}:
                    </p>
                    {calendarScholarships.length === 0 ? (
                      <p className="text-slate-600">No major scholarship windows close in {monthNames[calMonth - 1]} in our verified registry.</p>
                    ) : (
                      <ul className="space-y-1.5">
                        {calendarScholarships.map((s) => (
                          <li key={s.id} className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1">
                            <Link to={`/scholarships/${s.slug}`} className="font-semibold text-blue-700 hover:underline">
                              {s.name} ({s.hostCountry})
                            </Link>
                            <span className="text-slate-600">{s.typicalDeadlineWindow}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link to="/deadlines" className="inline-block font-semibold text-blue-700 hover:underline">
                      Open Full 12-Month Deadlines Calendar →
                    </Link>
                  </div>
                </div>
              )}

              {/* 15 Post-Study Work Information Finder */}
              {activeTool === 'post-study-work' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Destination Country
                      <select value={pswCountryId} onChange={(e) => setPswCountryId(e.target.value)} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                        {POST_STUDY_WORK_RECORDS.map((p) => (
                          <option key={p.id} value={p.countryId}>{COUNTRIES_BY_ID[p.countryId]?.name ?? p.countryId}</option>
                        ))}
                      </select>
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Your Qualification Level
                      <select value={pswLevel} onChange={(e) => setPswLevel(e.target.value as PostStudyDegreeLevel)} className="mt-1 w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm">
                        <option value="Bachelor">Bachelor</option>
                        <option value="Taught Master">Taught Master</option>
                        <option value="Research Master">Research Master</option>
                        <option value="Doctorate">Doctorate</option>
                      </select>
                    </label>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
                    <p className="font-display font-bold text-base text-slate-950">{pswFinderRecord.permitName}</p>
                    <p><strong>Validity:</strong> {pswFinderRecord.validityDuration}</p>
                    <p><strong>{pswLevel} Eligibility:</strong> {pswFinderRecord.eligibleQualificationLevels.includes(pswLevel) ? 'Eligible (verify course/institution conditions)' : 'Check permit rules'}</p>
                    <p><strong>Level Summary:</strong> {pswFinderRecord.validityByLevelSummary}</p>
                    <p><strong>Deadline:</strong> {pswFinderRecord.applicationDeadlineWindow}</p>
                    <p className="text-amber-900">{pswFinderRecord.guaranteeNotice}</p>
                    <Link to="/post-study-work" className="inline-block font-semibold text-blue-700 hover:underline">
                      Compare All {POST_STUDY_WORK_RECORDS.length} Post-Study Work Permits →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          <AdSlot slotId="tools-bottom" format="inline" />

          {/* Bidirectional Topic Cluster: Companion Evergreen Guides for Student Calculators */}
          <div className="border border-slate-200 rounded-lg p-5 bg-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-base text-slate-950">
                  Companion Official-Source Methodology &amp; Study Guides (/guides)
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  Deep-dive statutory formulas and regulatory rules backing our 15 public calculators.
                </p>
              </div>
              <Link to="/guides" className="text-xs font-semibold text-blue-700 hover:underline shrink-0">
                View All 16 Official-Source Guides →
              </Link>
            </div>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs font-semibold">
              <Link
                to="/guides/credit-transfer-ects-grading-scale-and-gpa-conversion-guide"
                className="p-3 border border-slate-200 rounded-md bg-slate-50 text-slate-900 hover:border-blue-300 hover:text-blue-700"
              >
                Guide #16: Credit Transfer, ECTS Grading Scale &amp; Bavarian GPA Conversion Formula →
              </Link>
              <Link
                to="/guides/study-in-canada-vs-germany-vs-uk-2026-2027-comparison"
                className="p-3 border border-slate-200 rounded-md bg-slate-50 text-slate-900 hover:border-blue-300 hover:text-blue-700"
              >
                Guide #11: Study in Canada vs. Germany vs. UK in 2026–2027 (Tuition, Proof of Funds &amp; PGWP) →
              </Link>
              <Link
                to="/guides/student-health-insurance-and-blocked-account-rules-germany-france-netherlands-australia"
                className="p-3 border border-slate-200 rounded-md bg-slate-50 text-slate-900 hover:border-blue-300 hover:text-blue-700"
              >
                Guide #14: Student Health Insurance &amp; Blocked Account Rules (DE, FR, NL &amp; AU) →
              </Link>
              <Link
                to="/guides/how-to-get-aps-certificate-for-germany-india-vietnam-china"
                className="p-3 border border-slate-200 rounded-md bg-slate-50 text-slate-900 hover:border-blue-300 hover:text-blue-700"
              >
                Guide #12: How to Get an APS Certificate for Germany (India, Vietnam &amp; China) →
              </Link>
            </div>
          </div>

          <CiteDataBox
            pageTitle="15 Free Study Abroad Calculators & International Student Planning Tools"
            canonicalPath="/tools"
            verifiedDate="2026-12-09"
          />
        </section>
      </div>
    </div>
  );
}
