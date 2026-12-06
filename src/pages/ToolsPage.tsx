import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { CURRENCY_OPTIONS } from '@/src/lib/i18n';
import { Link } from '@/src/lib/router';
import { usePageSeo } from '@/src/lib/seo';
import { AdSlot } from '@/src/components/AdSlot';

type CalculatorKey =
  | 'total-cost'
  | 'currency-ref'
  | 'blocked-account'
  | 'gpa-converter'
  | 'ects-credits'
  | 'part-time-income'
  | 'scholarship-net'
  | 'loan-emi'
  | 'intake-timeline'
  | 'ielts-cefr'
  | 'housing-split'
  | 'psw-planner'
  | 'family-buffer'
  | 'application-fees'
  | 'relocation-buffer';

const CALCULATORS: Array<{ id: CalculatorKey; num: string; title: string; subtitle: string }> = [
  { id: 'total-cost', num: '01', title: 'Tuition & Living Total Cost Estimator', subtitle: 'Annual tuition + 12-month living + health cover' },
  { id: 'currency-ref', num: '02', title: 'Display Currency Reference Converter', subtitle: 'Indicative cross-currency reference (check bank rates)' },
  { id: 'blocked-account', num: '03', title: 'Proof of Funds Monthly Split', subtitle: 'Divide annual immigration deposit by 12 months' },
  { id: 'gpa-converter', num: '04', title: 'GPA / Percentage Scale Converter', subtitle: 'Convert % or 10-point GPA to 4.0 US / German Bavarian scale' },
  { id: 'ects-credits', num: '05', title: 'ECTS to U.S. Credit-Hour Estimator', subtitle: 'Approximate academic credit transfer conversion' },
  { id: 'part-time-income', num: '06', title: 'Part-Time Work Income Estimator', subtitle: 'Weekly legal hours × hourly wage × term weeks' },
  { id: 'scholarship-net', num: '07', title: 'Scholarship Net Cost Reduction', subtitle: 'Calculate remaining out-of-pocket cost after award' },
  { id: 'loan-emi', num: '08', title: 'Education Loan Monthly EMI Estimator', subtitle: 'Principal, annual rate %, and repayment months' },
  { id: 'intake-timeline', num: '09', title: 'Intake & Document Countdown Planner', subtitle: 'Work backward from target term start month' },
  { id: 'ielts-cefr', num: '10', title: 'IELTS / TOEFL / CEFR Equivalency', subtitle: 'Map English test bands to CEFR B1/B2/C1/C2' },
  { id: 'housing-split', num: '11', title: 'Shared Accommodation Cost Split', subtitle: 'Rent, utilities, and deposit divided by roommates' },
  { id: 'psw-planner', num: '12', title: 'Post-Study Runway Calculator', subtitle: 'Months of living buffer required after graduation' },
  { id: 'family-buffer', num: '13', title: 'Dependent / Family Budget Buffer', subtitle: 'Estimate additional living reserve per dependent' },
  { id: 'application-fees', num: '14', title: 'Application & Test Fee Budgeter', subtitle: 'Sum university fees, language tests, and transcripts' },
  { id: 'relocation-buffer', num: '15', title: 'Flights & Initial Arrival Reserve', subtitle: 'One-off relocation costs for month one abroad' },
];

export function ToolsPage() {
  const [activeTool, setActiveTool] = useState<CalculatorKey>('total-cost');

  // Interactive calculator states
  const [tuition, setTuition] = useState(18000);
  const [monthlyLiving, setMonthlyLiving] = useState(1200);
  const [insurance, setInsurance] = useState(650);

  const [convAmount, setConvAmount] = useState(10000);
  const [fromCurr, setFromCurr] = useState('USD');
  const [toCurr, setToCurr] = useState('EUR');

  const [proofTotal, setProofTotal] = useState(11904);
  const [proofMonths, setProofMonths] = useState(12);

  const [percentScore, setPercentScore] = useState(82);

  const [ectsCredits, setEctsCredits] = useState(60);

  const [hoursWeek, setHoursWeek] = useState(20);
  const [hourlyWage, setHourlyWage] = useState(14);
  const [weeksYear, setWeeksYear] = useState(40);

  const [grossCost, setGrossCost] = useState(28000);
  const [scholarshipAmt, setScholarshipAmt] = useState(12000);

  const [loanPrincipal, setLoanPrincipal] = useState(30000);
  const [loanRate, setLoanRate] = useState(8.5);
  const [loanYears, setLoanYears] = useState(10);

  const [intakeMonth, setIntakeMonth] = useState(9);

  const [ieltsBand, setIeltsBand] = useState(6.5);

  const [rentTotal, setRentTotal] = useState(1800);
  const [utilities, setUtilities] = useState(220);
  const [roommates, setRoommates] = useState(3);

  const [pswMonths, setPswMonths] = useState(6);
  const [pswBurn, setPswBurn] = useState(1400);

  const [dependents, setDependents] = useState(1);
  const [depMonthly, setDepMonthly] = useState(650);

  const [appCount, setAppCount] = useState(5);
  const [avgAppFee, setAvgAppFee] = useState(75);
  const [testFees, setTestFees] = useState(250);

  const [flightCost, setFlightCost] = useState(900);
  const [depositCost, setDepositCost] = useState(1500);
  const [setupCost, setSetupCost] = useState(500);

  usePageSeo({
    title: '15 Free Public Study Abroad Calculators — StudyAbroadFinder.com',
    description:
      'Free, zero-login student calculators for tuition costs, GPA conversion, proof of funds, part-time work income, loan EMI, and IELTS/CEFR bands.',
    canonicalPath: '/tools',
  });

  const fromRate = CURRENCY_OPTIONS.find((c) => c.code === fromCurr)?.approxPerUsd ?? 1;
  const toRate = CURRENCY_OPTIONS.find((c) => c.code === toCurr)?.approxPerUsd ?? 1;
  const convertedValue = (convAmount / fromRate) * toRate;

  const monthlyRate = loanRate / 100 / 12;
  const totalMonths = loanYears * 12;
  const emi =
    monthlyRate === 0
      ? loanPrincipal / totalMonths
      : (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const germanBavarian = Math.min(5, Math.max(1, 1 + (3 * (100 - percentScore)) / 50));
  const usGpa4 = Math.min(4, Math.max(0, (percentScore / 100) * 4));

  const cefrLabel =
    ieltsBand >= 8.5
      ? 'C2 (Mastery)'
      : ieltsBand >= 7.0
        ? 'C1 (Effective Operational Proficiency)'
        : ieltsBand >= 5.5
          ? 'B2 (Upper Intermediate)'
          : 'B1 (Intermediate)';

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const prepStartIdx = (intakeMonth - 1 - 9 + 12) % 12;
  const visaStartIdx = (intakeMonth - 1 - 3 + 12) % 12;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">Home</Link> / Free Public Tools
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          15 Free Study Abroad Calculators
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          Simple, client-side planning calculators with no sign-up required. Enter your own figures from official university or government pages.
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
              {activeTool === 'total-cost' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Annual Tuition
                      <input type="number" min={0} value={tuition} onChange={(e) => setTuition(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Monthly Living Cost
                      <input type="number" min={0} value={monthlyLiving} onChange={(e) => setMonthlyLiving(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Annual Health Insurance
                      <input type="number" min={0} value={insurance} onChange={(e) => setInsurance(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Estimated Annual Total</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {(tuition + monthlyLiving * 12 + insurance).toLocaleString()} (in chosen unit)
                    </p>
                  </div>
                </div>
              )}

              {activeTool === 'currency-ref' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Amount
                      <input type="number" min={0} value={convAmount} onChange={(e) => setConvAmount(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      From Currency
                      <select value={fromCurr} onChange={(e) => setFromCurr(e.target.value)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm">
                        {CURRENCY_OPTIONS.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
                      </select>
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      To Currency
                      <select value={toCurr} onChange={(e) => setToCurr(e.target.value)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm">
                        {CURRENCY_OPTIONS.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
                      </select>
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Indicative Reference Value</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {convertedValue.toLocaleString(undefined, { maximumFractionDigits: 2 })} {toCurr}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Reference rates only; official visa proof-of-funds conversions use central bank spot rates.</p>
                  </div>
                </div>
              )}

              {activeTool === 'blocked-account' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Required Annual Proof of Funds
                      <input type="number" min={0} value={proofTotal} onChange={(e) => setProofTotal(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Number of Months
                      <input type="number" min={1} max={36} value={proofMonths} onChange={(e) => setProofMonths(Math.max(1, Number(e.target.value) || 1))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Monthly Living Allowance</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {(proofTotal / proofMonths).toFixed(2)} / month
                    </p>
                  </div>
                </div>
              )}

              {activeTool === 'gpa-converter' && (
                <div className="space-y-4">
                  <label className="block text-xs font-semibold text-slate-700 max-w-xs">
                    Your Percentage Score (50–100%)
                    <input type="number" min={50} max={100} value={percentScore} onChange={(e) => setPercentScore(Math.min(100, Math.max(50, Number(e.target.value) || 50)))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                      <p className="text-xs text-slate-600">Approximate 4.0 Scale</p>
                      <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">{usGpa4.toFixed(2)} / 4.00</p>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                      <p className="text-xs text-slate-600">German Modified Bavarian Scale (1.0 best)</p>
                      <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">{germanBavarian.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTool === 'ects-credits' && (
                <div className="space-y-4">
                  <label className="block text-xs font-semibold text-slate-700 max-w-xs">
                    European ECTS Credits
                    <input type="number" min={0} value={ectsCredits} onChange={(e) => setEctsCredits(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                  </label>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Approximate U.S. Semester Credits (2:1 ratio)</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">{(ectsCredits / 2).toFixed(1)} US Credits</p>
                  </div>
                </div>
              )}

              {activeTool === 'part-time-income' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Permitted Hours / Week
                      <input type="number" min={0} max={40} value={hoursWeek} onChange={(e) => setHoursWeek(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Gross Hourly Wage
                      <input type="number" min={0} value={hourlyWage} onChange={(e) => setHourlyWage(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Working Weeks / Year
                      <input type="number" min={1} max={52} value={weeksYear} onChange={(e) => setWeeksYear(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Estimated Gross Annual Student Earnings</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {(hoursWeek * hourlyWage * weeksYear).toLocaleString()} (before statutory taxes)
                    </p>
                  </div>
                </div>
              )}

              {activeTool === 'scholarship-net' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Annual Study Cost
                      <input type="number" min={0} value={grossCost} onChange={(e) => setGrossCost(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Scholarship / Grant Value
                      <input type="number" min={0} value={scholarshipAmt} onChange={(e) => setScholarshipAmt(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Net Out-of-Pocket Balance</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {Math.max(0, grossCost - scholarshipAmt).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              {activeTool === 'loan-emi' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Loan Principal
                      <input type="number" min={0} value={loanPrincipal} onChange={(e) => setLoanPrincipal(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Annual Interest Rate (%)
                      <input type="number" min={0} step="0.1" value={loanRate} onChange={(e) => setLoanRate(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Repayment Tenure (Years)
                      <input type="number" min={1} max={30} value={loanYears} onChange={(e) => setLoanYears(Math.max(1, Number(e.target.value) || 1))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Estimated Monthly Payment (EMI)</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {emi.toFixed(2)} / month
                    </p>
                  </div>
                </div>
              )}

              {activeTool === 'intake-timeline' && (
                <div className="space-y-4">
                  <label className="block text-xs font-semibold text-slate-700 max-w-xs">
                    Target Program Start Month
                    <select value={intakeMonth} onChange={(e) => setIntakeMonth(Number(e.target.value))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm">
                      {monthNames.map((m, idx) => <option key={m} value={idx + 1}>{m}</option>)}
                    </select>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                      <p className="text-xs text-slate-600">Recommended Test & Application Start (~9 months prior)</p>
                      <p className="text-lg font-display font-bold text-slate-950 mt-1">{monthNames[prepStartIdx]}</p>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                      <p className="text-xs text-slate-600">Typical Visa Filing Window (~3 months prior)</p>
                      <p className="text-lg font-display font-bold text-slate-950 mt-1">{monthNames[visaStartIdx]}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTool === 'ielts-cefr' && (
                <div className="space-y-4">
                  <label className="block text-xs font-semibold text-slate-700 max-w-xs">
                    IELTS Overall Band (4.0 – 9.0)
                    <input type="number" min={4} max={9} step="0.5" value={ieltsBand} onChange={(e) => setIeltsBand(Math.min(9, Math.max(4, Number(e.target.value) || 4)))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                  </label>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Corresponding CEFR Level</p>
                    <p className="text-2xl font-display font-bold text-slate-950 mt-1">{cefrLabel}</p>
                  </div>
                </div>
              )}

              {activeTool === 'housing-split' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Monthly Apartment Rent
                      <input type="number" min={0} value={rentTotal} onChange={(e) => setRentTotal(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Monthly Utilities & Internet
                      <input type="number" min={0} value={utilities} onChange={(e) => setUtilities(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Number of Residents
                      <input type="number" min={1} max={10} value={roommates} onChange={(e) => setRoommates(Math.max(1, Number(e.target.value) || 1))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Monthly Share Per Student</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {((rentTotal + utilities) / roommates).toFixed(2)} / month
                    </p>
                  </div>
                </div>
              )}

              {activeTool === 'psw-planner' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Job-Search Runway (Months)
                      <input type="number" min={1} max={36} value={pswMonths} onChange={(e) => setPswMonths(Math.max(1, Number(e.target.value) || 1))} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Monthly Essential Living Expenses
                      <input type="number" min={0} value={pswBurn} onChange={(e) => setPswBurn(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Recommended Post-Study Emergency Reserve</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {(pswMonths * pswBurn).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              {activeTool === 'family-buffer' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Accompanying Dependents
                      <input type="number" min={0} max={10} value={dependents} onChange={(e) => setDependents(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Monthly Living Cost Per Dependent
                      <input type="number" min={0} value={depMonthly} onChange={(e) => setDepMonthly(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Annual Dependent Reserve</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {(dependents * depMonthly * 12).toLocaleString()} / year
                    </p>
                  </div>
                </div>
              )}

              {activeTool === 'application-fees' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Number of Applications
                      <input type="number" min={1} max={30} value={appCount} onChange={(e) => setAppCount(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Avg. Fee Per Application
                      <input type="number" min={0} value={avgAppFee} onChange={(e) => setAvgAppFee(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Language / Entrance Tests
                      <input type="number" min={0} value={testFees} onChange={(e) => setTestFees(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Total Pre-Admission Budget</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {(appCount * avgAppFee + testFees).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              {activeTool === 'relocation-buffer' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      One-Way Airfare
                      <input type="number" min={0} value={flightCost} onChange={(e) => setFlightCost(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      Housing Security Deposit
                      <input type="number" min={0} value={depositCost} onChange={(e) => setDepositCost(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                    <label className="block text-xs font-semibold text-slate-700">
                      SIM, Transit & Essentials
                      <input type="number" min={0} value={setupCost} onChange={(e) => setSetupCost(Number(e.target.value) || 0)} className="mt-1 w-full h-10 px-3 border border-slate-300 rounded-md text-sm font-mono" />
                    </label>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                    <p className="text-xs text-slate-600">Total Arrival Cash Buffer</p>
                    <p className="text-2xl font-mono tabular-nums font-bold text-slate-950 mt-1">
                      {(flightCost + depositCost + setupCost).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <AdSlot slotId="tools-bottom-inline" format="inline" />
        </section>
      </div>
    </div>
  );
}
