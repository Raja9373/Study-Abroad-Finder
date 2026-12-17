import { useMemo, useState } from 'react';
import { ArrowRight, Calculator, GraduationCap } from 'lucide-react';
import { Link } from '@/src/lib/router';

type TargetCountryCode = 'US' | 'UK' | 'CA' | 'AU' | 'DE';
type CityTier = 'regional' | 'metro';

interface CountryCostSpec {
  code: TargetCountryCode;
  name: string;
  slug: string;
  currency: string;
  symbol: string;
  usdRate: number;
  defaultTuitionLocal: number;
  regionalLivingAnnual: number;
  metroLivingAnnual: number;
  regionalCityLabel: string;
  metroCityLabel: string;
  pofLabel: string;
  pofStatutoryAnnualLocal: (tuitionNet: number, cityTier: CityTier) => number;
  visaFeeLabel: string;
  visaBaseLocal: (years: number) => number;
  sourceNote: string;
}

const INR_PER_USD = 84.5;

const COUNTRY_SPECS: Record<TargetCountryCode, CountryCostSpec> = {
  US: {
    code: 'US',
    name: 'United States',
    slug: 'united-states',
    currency: 'USD',
    symbol: '$',
    usdRate: 1.0,
    defaultTuitionLocal: 34000,
    regionalLivingAnnual: 18500,
    metroLivingAnnual: 29500,
    regionalCityLabel: 'College Town / Public State Campus',
    metroCityLabel: 'NYC / Boston / Bay Area',
    pofLabel: 'Form I-20 Full 1st-Year Cost of Attendance',
    pofStatutoryAnnualLocal: (tuitionNet, cityTier) =>
      tuitionNet + (cityTier === 'metro' ? 29500 : 18500),
    visaFeeLabel: '$185 F-1 MRV + $350 SEVIS I-901',
    visaBaseLocal: () => 535,
    sourceNote: 'DHS Study in the States & U.S. Dept. of State F-1 baseline',
  },
  UK: {
    code: 'UK',
    name: 'United Kingdom',
    slug: 'united-kingdom',
    currency: 'GBP',
    symbol: '£',
    usdRate: 1.27,
    defaultTuitionLocal: 24500,
    regionalLivingAnnual: 13632, // 12 * £1,136
    metroLivingAnnual: 17796, // 12 * £1,483
    regionalCityLabel: 'Outside London (Oxford / Manchester)',
    metroCityLabel: 'London',
    pofLabel: 'UKVI 9-Month Maintenance (£1,483/mo London · £1,136/mo Outside) + Unpaid Tuition',
    pofStatutoryAnnualLocal: (tuitionNet, cityTier) =>
      tuitionNet + (cityTier === 'metro' ? 13347 : 10224),
    visaFeeLabel: '£490 Visa + £776/yr IHS',
    visaBaseLocal: (years) => 490 + 776 * years,
    sourceNote: 'GOV.UK UKVI Student Route maintenance & IHS rules',
  },
  CA: {
    code: 'CA',
    name: 'Canada',
    slug: 'canada',
    currency: 'CAD',
    symbol: 'CA$',
    usdRate: 0.72,
    defaultTuitionLocal: 28000,
    regionalLivingAnnual: 20635,
    metroLivingAnnual: 26400,
    regionalCityLabel: 'Regional Campus (IRCC LICO Floor)',
    metroCityLabel: 'Toronto / Vancouver',
    pofLabel: 'IRCC CA$20,635 Living Minimum / GIC + 1st-Year Tuition + Travel',
    pofStatutoryAnnualLocal: (tuitionNet) => tuitionNet + 20635 + 2000,
    visaFeeLabel: 'CA$150 Permit + CA$85 Biometrics',
    visaBaseLocal: () => 235,
    sourceNote: 'IRCC Study Permit Financial Support (outside Quebec)',
  },
  AU: {
    code: 'AU',
    name: 'Australia',
    slug: 'australia',
    currency: 'AUD',
    symbol: 'AU$',
    usdRate: 0.65,
    defaultTuitionLocal: 38000,
    regionalLivingAnnual: 29710,
    metroLivingAnnual: 34800,
    regionalCityLabel: 'Regional City (Adelaide / Perth)',
    metroCityLabel: 'Sydney / Melbourne',
    pofLabel: 'Home Affairs AU$29,710/yr Living + 1st-Year Tuition + Travel',
    pofStatutoryAnnualLocal: (tuitionNet) => tuitionNet + 29710 + 2000,
    visaFeeLabel: 'AU$1,600 Subclass 500 + OSHC (~AU$650/yr)',
    visaBaseLocal: (years) => 1600 + 650 * years,
    sourceNote: 'Department of Home Affairs Subclass 500 thresholds',
  },
  DE: {
    code: 'DE',
    name: 'Germany',
    slug: 'germany',
    currency: 'EUR',
    symbol: '€',
    usdRate: 1.08,
    defaultTuitionLocal: 500, // Public universities €0 + semester fees ~€500/yr
    regionalLivingAnnual: 11904,
    metroLivingAnnual: 15000,
    regionalCityLabel: 'University Town (BAföG Floor)',
    metroCityLabel: 'Munich / Hamburg / Frankfurt',
    pofLabel: 'Blocked Account (Sperrkonto) €11,904/yr (€992/mo)',
    pofStatutoryAnnualLocal: () => 11904,
    visaFeeLabel: '€75 Type D National Visa',
    visaBaseLocal: () => 75,
    sourceNote: 'Federal Foreign Office Sperrkonto (€11,904) & Make it in Germany',
  },
};

const COUNTRY_ORDER: TargetCountryCode[] = ['US', 'UK', 'CA', 'AU', 'DE'];

type GpaInputMode =
  | 'india_cgpa'
  | 'india_percent'
  | 'us_gpa'
  | 'uk_honours'
  | 'german_grade'
  | 'ects';

type UkClassCode = 'First' | '2:1' | '2:2' | 'Third';
type EctsGradeCode = 'A' | 'B' | 'C' | 'D' | 'E';

interface ConvertedGrades {
  percentEquiv: number;
  indiaCgpa: number;
  usGpa: number;
  ukClass: string;
  germanGrade: number;
  ectsGrade: string;
}

function clamp(val: number, min: number, max: number): number {
  if (Number.isNaN(val)) return min;
  return Math.min(max, Math.max(min, val));
}

function computeGradesFromPercent(rawPercent: number): ConvertedGrades {
  const pct = clamp(rawPercent, 40, 100);
  const indiaCgpa = clamp(pct / 9.5, 4.0, 10.0);

  // Calibrated international admission mapping (WES-style piecewise curve)
  let usGpa = 2.0;
  if (pct >= 85) {
    usGpa = 3.85 + ((pct - 85) / 15) * 0.15;
  } else if (pct >= 75) {
    usGpa = 3.5 + ((pct - 75) / 10) * 0.35;
  } else if (pct >= 60) {
    usGpa = 3.0 + ((pct - 60) / 15) * 0.5;
  } else if (pct >= 50) {
    usGpa = 2.5 + ((pct - 50) / 10) * 0.5;
  } else {
    usGpa = 2.0 + ((pct - 40) / 10) * 0.5;
  }

  let ukClass = 'Third-Class Honours (40–49%)';
  if (pct >= 70) ukClass = 'First-Class Honours (70%+)';
  else if (pct >= 60) ukClass = 'Upper Second-Class · 2:1 (60–69%)';
  else if (pct >= 50) ukClass = 'Lower Second-Class · 2:2 (50–59%)';

  // German Modified Bavarian Formula: 1 + 3 * (Nmax - Nd) / (Nmax - Nmin)
  const germanGrade = clamp(1 + (3 * (100 - pct)) / (100 - 40), 1.0, 4.0);

  let ectsGrade = 'E (Lowest Pass)';
  if (pct >= 82) ectsGrade = 'A (Excellent · Top 10%)';
  else if (pct >= 70) ectsGrade = 'B (Very Good · Next 25%)';
  else if (pct >= 58) ectsGrade = 'C (Good · Middle 30%)';
  else if (pct >= 48) ectsGrade = 'D (Satisfactory)';

  return {
    percentEquiv: Number(pct.toFixed(1)),
    indiaCgpa: Number(indiaCgpa.toFixed(2)),
    usGpa: Number(usGpa.toFixed(2)),
    ukClass,
    germanGrade: Number(germanGrade.toFixed(2)),
    ectsGrade,
  };
}

export function HomeCalculatorsSection() {
  // Calculator 1 state: Total Cost & PoF
  const [selectedCode, setSelectedCode] = useState<TargetCountryCode>('DE');
  const [years, setYears] = useState<number>(2);
  const [cityTier, setCityTier] = useState<CityTier>('regional');
  const [tuitionInput, setTuitionInput] = useState<string>(
    String(COUNTRY_SPECS.DE.defaultTuitionLocal)
  );
  const [scholarshipInput, setScholarshipInput] = useState<string>('0');

  const spec = COUNTRY_SPECS[selectedCode];

  const handleSelectCountry = (code: TargetCountryCode) => {
    setSelectedCode(code);
    setTuitionInput(String(COUNTRY_SPECS[code].defaultTuitionLocal));
    setScholarshipInput('0');
  };

  const costSummary = useMemo(() => {
    const annualTuition = Math.max(0, Number(tuitionInput) || 0);
    const annualScholarship = Math.max(0, Number(scholarshipInput) || 0);
    const netAnnualTuition = Math.max(0, annualTuition - annualScholarship);
    const annualLiving =
      cityTier === 'metro' ? spec.metroLivingAnnual : spec.regionalLivingAnnual;
    const visaUpfront = spec.visaBaseLocal(years);
    const pofLocal = spec.pofStatutoryAnnualLocal(netAnnualTuition, cityTier);
    const firstYearTotalLocal = netAnnualTuition + annualLiving + visaUpfront;
    const degreeTotalLocal = (netAnnualTuition + annualLiving) * years + visaUpfront;

    const firstYearUsd = Math.round(firstYearTotalLocal * spec.usdRate);
    const degreeTotalUsd = Math.round(degreeTotalLocal * spec.usdRate);
    const pofUsd = Math.round(pofLocal * spec.usdRate);
    const firstYearInrLakhs = ((firstYearUsd * INR_PER_USD) / 100000).toFixed(1);
    const degreeTotalInrLakhs = ((degreeTotalUsd * INR_PER_USD) / 100000).toFixed(1);

    return {
      netAnnualTuition,
      annualLiving,
      visaUpfront,
      pofLocal,
      pofUsd,
      firstYearTotalLocal,
      firstYearUsd,
      firstYearInrLakhs,
      degreeTotalLocal,
      degreeTotalUsd,
      degreeTotalInrLakhs,
    };
  }, [spec, tuitionInput, scholarshipInput, cityTier, years]);

  // Calculator 2 state: International Grade / GPA Converter
  const [gpaMode, setGpaMode] = useState<GpaInputMode>('india_cgpa');
  const [indiaCgpaInput, setIndiaCgpaInput] = useState<string>('8.2');
  const [indiaPctInput, setIndiaPctInput] = useState<string>('78');
  const [usGpaInput, setUsGpaInput] = useState<string>('3.5');
  const [ukClassInput, setUkClassInput] = useState<UkClassCode>('2:1');
  const [germanInput, setGermanInput] = useState<string>('1.9');
  const [ectsInput, setEctsInput] = useState<EctsGradeCode>('B');

  const converted = useMemo(() => {
    let pct = 78;
    if (gpaMode === 'india_cgpa') {
      pct = clamp(Number(indiaCgpaInput) || 7.5, 4.0, 10.0) * 9.5;
    } else if (gpaMode === 'india_percent') {
      pct = clamp(Number(indiaPctInput) || 75, 40, 100);
    } else if (gpaMode === 'us_gpa') {
      const g = clamp(Number(usGpaInput) || 3.4, 2.0, 4.0);
      if (g >= 3.85) pct = 85 + ((g - 3.85) / 0.15) * 15;
      else if (g >= 3.5) pct = 75 + ((g - 3.5) / 0.35) * 10;
      else if (g >= 3.0) pct = 60 + ((g - 3.0) / 0.5) * 15;
      else if (g >= 2.5) pct = 50 + ((g - 2.5) / 0.5) * 10;
      else pct = 40 + ((g - 2.0) / 0.5) * 10;
    } else if (gpaMode === 'uk_honours') {
      const map: Record<UkClassCode, number> = {
        First: 76,
        '2:1': 65,
        '2:2': 55,
        Third: 45,
      };
      pct = map[ukClassInput];
    } else if (gpaMode === 'german_grade') {
      const de = clamp(Number(germanInput) || 2.0, 1.0, 4.0);
      pct = 100 - ((de - 1) / 3) * (100 - 40);
    } else if (gpaMode === 'ects') {
      const map: Record<EctsGradeCode, number> = {
        A: 88,
        B: 75,
        C: 64,
        D: 53,
        E: 43,
      };
      pct = map[ectsInput];
    }
    return computeGradesFromPercent(pct);
  }, [gpaMode, indiaCgpaInput, indiaPctInput, usGpaInput, ukClassInput, germanInput, ectsInput]);

  return (
    <section
      aria-label="Interactive Study Abroad Financial and Grade Tools"
      className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 space-y-6"
    >
      {/* Calculator 1: Total Study Abroad Cost & Proof-of-Funds Calculator (2026) */}
      <div
        id="cost-pof-calculator"
        className="scroll-mt-20 border border-slate-200 rounded-lg bg-white overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-mono font-semibold text-blue-800 uppercase tracking-wide">
              2026 Financial &amp; Immigration Planner
            </p>
            <h2 className="mt-0.5 font-display font-bold text-lg sm:text-xl text-slate-950 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
              <span>Total Study Abroad Cost &amp; Proof-of-Funds Calculator (2026)</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Compare tuition, city living expenses, statutory visa fees, and mandatory Blocked Account / GIC / I-20 / Home Affairs proof of funds across the US, UK, Canada, Australia, and Germany.
            </p>
          </div>
          <Link
            to="/visa/proof-of-funds"
            className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
          >
            All 249 Country PoF Rules →
          </Link>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Inputs */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                1. Destination Country
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {COUNTRY_ORDER.map((code) => {
                  const active = code === selectedCode;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleSelectCountry(code)}
                      className={`h-9 rounded-md border text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-blue-700 border-blue-700 text-white'
                          : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      {code}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="home-calc-years"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  2. Degree Duration
                </label>
                <select
                  id="home-calc-years"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-xs sm:text-sm text-slate-900"
                >
                  <option value={1}>1 Year (UK/EU Master&rsquo;s)</option>
                  <option value={2}>2 Years (Master&rsquo;s / Diploma)</option>
                  <option value={3}>3 Years (UK/EU/AU Bachelor&rsquo;s)</option>
                  <option value={4}>4 Years (US/CA Bachelor&rsquo;s)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="home-calc-city"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  3. City Housing Level
                </label>
                <select
                  id="home-calc-city"
                  value={cityTier}
                  onChange={(e) => setCityTier(e.target.value as CityTier)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-xs sm:text-sm text-slate-900"
                >
                  <option value="regional">{spec.regionalCityLabel}</option>
                  <option value="metro">{spec.metroCityLabel}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="home-calc-tuition"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  4. Annual Tuition ({spec.currency})
                </label>
                <input
                  id="home-calc-tuition"
                  type="number"
                  min={0}
                  step={250}
                  value={tuitionInput}
                  onChange={(e) => setTuitionInput(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm font-mono tabular-nums text-slate-900"
                />
              </div>

              <div>
                <label
                  htmlFor="home-calc-scholarship"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  5. Annual Scholarship ({spec.currency})
                </label>
                <input
                  id="home-calc-scholarship"
                  type="number"
                  min={0}
                  step={250}
                  value={scholarshipInput}
                  onChange={(e) => setScholarshipInput(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm font-mono tabular-nums text-slate-900"
                />
              </div>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              Source: {spec.sourceNote}.{' '}
              <Link to={`/countries/${spec.slug}`} className="text-blue-700 font-semibold hover:underline">
                Open {spec.name} 2026 Guide →
              </Link>
            </p>
          </div>

          {/* Outputs + 5-Country Side-by-Side Comparison */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="border border-slate-200 rounded-md bg-slate-50 p-3.5">
                <p className="text-[11px] font-semibold text-slate-500">
                  1st-Year Total Budget
                </p>
                <p className="mt-1 font-display font-bold text-xl text-slate-950 font-mono tabular-nums">
                  {spec.symbol}
                  {costSummary.firstYearTotalLocal.toLocaleString()}
                </p>
                <p className="mt-0.5 text-xs font-mono tabular-nums text-slate-600">
                  ≈ ${costSummary.firstYearUsd.toLocaleString()} USD · ₹{costSummary.firstYearInrLakhs}L INR
                </p>
              </div>

              <div className="border border-blue-200 rounded-md bg-blue-50/50 p-3.5">
                <p className="text-[11px] font-semibold text-blue-900">
                  Statutory Proof of Funds (1st Yr)
                </p>
                <p className="mt-1 font-display font-bold text-xl text-blue-950 font-mono tabular-nums">
                  {spec.symbol}
                  {costSummary.pofLocal.toLocaleString()}
                </p>
                <p className="mt-0.5 text-xs font-mono tabular-nums text-blue-800">
                  ≈ ${costSummary.pofUsd.toLocaleString()} USD · Visa: {spec.visaFeeLabel}
                </p>
              </div>

              <div className="border border-slate-200 rounded-md bg-slate-50 p-3.5">
                <p className="text-[11px] font-semibold text-slate-500">
                  {years}-Year Estimated Total
                </p>
                <p className="mt-1 font-display font-bold text-xl text-slate-950 font-mono tabular-nums">
                  {spec.symbol}
                  {costSummary.degreeTotalLocal.toLocaleString()}
                </p>
                <p className="mt-0.5 text-xs font-mono tabular-nums text-slate-600">
                  ≈ ${costSummary.degreeTotalUsd.toLocaleString()} USD · ₹{costSummary.degreeTotalInrLakhs}L INR
                </p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-md overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <th className="py-2 px-3 font-semibold">Destination</th>
                    <th className="py-2 px-3 font-semibold">Statutory PoF / Blocked / GIC</th>
                    <th className="py-2 px-3 font-semibold">Visa + Health Fee</th>
                    <th className="py-2 px-3 font-semibold text-right">Guide</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COUNTRY_ORDER.map((code) => {
                    const row = COUNTRY_SPECS[code];
                    const isSelected = code === selectedCode;
                    return (
                      <tr
                        key={code}
                        className={isSelected ? 'bg-blue-50/40 font-medium' : 'hover:bg-slate-50/60'}
                      >
                        <td className="py-2 px-3 text-slate-950 font-semibold whitespace-nowrap">
                          {row.name}
                        </td>
                        <td className="py-2 px-3 font-mono tabular-nums text-slate-700">
                          {row.pofLabel}
                        </td>
                        <td className="py-2 px-3 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                          {row.visaFeeLabel}
                        </td>
                        <td className="py-2 px-3 text-right whitespace-nowrap">
                          <Link
                            to={`/countries/${row.slug}`}
                            className="font-semibold text-blue-700 hover:underline"
                          >
                            2026 Rules →
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Calculator 2: International Grade / GPA Converter */}
      <div
        id="gpa-converter"
        className="scroll-mt-20 border border-slate-200 rounded-lg bg-white overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-mono font-semibold text-blue-800 uppercase tracking-wide">
              Bidirectional Academic Equivalency Tool
            </p>
            <h2 className="mt-0.5 font-display font-bold text-lg sm:text-xl text-slate-950 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
              <span>International Grade / GPA Converter</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Instant conversion across India CGPA (10-pt) &amp; Percentage, US 4.0 GPA, UK Honours (First, 2:1, 2:2, Third), German Modified Bavarian Scale (1.0–5.0), and ECTS (A–E).
            </p>
          </div>
          <Link
            to="/degree-recognition"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
          >
            <span>WES / UK ENIC / anabin Guide</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label
                htmlFor="gpa-input-system"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Select Your Current Grading System
              </label>
              <select
                id="gpa-input-system"
                value={gpaMode}
                onChange={(e) => setGpaMode(e.target.value as GpaInputMode)}
                className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm text-slate-900"
              >
                <option value="india_cgpa">India 10-Point CGPA (e.g. 8.2 / 10)</option>
                <option value="india_percent">India Percentage % (40–100%)</option>
                <option value="us_gpa">US 4.0 GPA Scale (2.0–4.0)</option>
                <option value="uk_honours">UK Honours (First, 2:1, 2:2, Third)</option>
                <option value="german_grade">German Scale (1.0 Best – 4.0 Pass)</option>
                <option value="ects">ECTS Grade (A – E)</option>
              </select>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="gpa-input-value"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Enter Grade / Score
              </label>
              {gpaMode === 'india_cgpa' && (
                <input
                  id="gpa-input-value"
                  type="number"
                  min={4}
                  max={10}
                  step={0.1}
                  value={indiaCgpaInput}
                  onChange={(e) => setIndiaCgpaInput(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm font-mono tabular-nums text-slate-900"
                />
              )}
              {gpaMode === 'india_percent' && (
                <input
                  id="gpa-input-value"
                  type="number"
                  min={40}
                  max={100}
                  step={0.5}
                  value={indiaPctInput}
                  onChange={(e) => setIndiaPctInput(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm font-mono tabular-nums text-slate-900"
                />
              )}
              {gpaMode === 'us_gpa' && (
                <input
                  id="gpa-input-value"
                  type="number"
                  min={2}
                  max={4}
                  step={0.05}
                  value={usGpaInput}
                  onChange={(e) => setUsGpaInput(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm font-mono tabular-nums text-slate-900"
                />
              )}
              {gpaMode === 'uk_honours' && (
                <select
                  id="gpa-input-value"
                  value={ukClassInput}
                  onChange={(e) => setUkClassInput(e.target.value as UkClassCode)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm text-slate-900"
                >
                  <option value="First">First-Class Honours (70%+)</option>
                  <option value="2:1">Upper Second-Class · 2:1 (60–69%)</option>
                  <option value="2:2">Lower Second-Class · 2:2 (50–59%)</option>
                  <option value="Third">Third-Class Honours (40–49%)</option>
                </select>
              )}
              {gpaMode === 'german_grade' && (
                <input
                  id="gpa-input-value"
                  type="number"
                  min={1}
                  max={4}
                  step={0.1}
                  value={germanInput}
                  onChange={(e) => setGermanInput(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm font-mono tabular-nums text-slate-900"
                />
              )}
              {gpaMode === 'ects' && (
                <select
                  id="gpa-input-value"
                  value={ectsInput}
                  onChange={(e) => setEctsInput(e.target.value as EctsGradeCode)}
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm text-slate-900"
                >
                  <option value="A">ECTS Grade A (Top 10%)</option>
                  <option value="B">ECTS Grade B (Next 25%)</option>
                  <option value="C">ECTS Grade C (Middle 30%)</option>
                  <option value="D">ECTS Grade D (Next 25%)</option>
                  <option value="E">ECTS Grade E (Lowest Pass 10%)</option>
                </select>
              )}
            </div>

            <div className="md:col-span-3 text-xs text-slate-600 pb-2 font-mono tabular-nums">
              Calibrated Baseline: <strong className="text-slate-950">{converted.percentEquiv}%</strong>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="border border-slate-200 rounded-md bg-slate-50 p-3">
              <dt className="text-[11px] font-semibold text-slate-500">India CGPA &amp; %</dt>
              <dd className="mt-1 text-sm font-bold text-slate-950 font-mono tabular-nums">
                {converted.indiaCgpa.toFixed(2)} / 10 · {converted.percentEquiv}%
              </dd>
            </div>
            <div className="border border-slate-200 rounded-md bg-slate-50 p-3">
              <dt className="text-[11px] font-semibold text-slate-500">US 4.0 GPA Scale</dt>
              <dd className="mt-1 text-sm font-bold text-slate-950 font-mono tabular-nums">
                {converted.usGpa.toFixed(2)} / 4.00
              </dd>
            </div>
            <div className="border border-slate-200 rounded-md bg-slate-50 p-3">
              <dt className="text-[11px] font-semibold text-slate-500">UK Honours</dt>
              <dd className="mt-1 text-xs sm:text-sm font-bold text-slate-950 leading-snug">
                {converted.ukClass}
              </dd>
            </div>
            <div className="border border-slate-200 rounded-md bg-slate-50 p-3">
              <dt className="text-[11px] font-semibold text-slate-500">German Scale (1.0–5.0)</dt>
              <dd className="mt-1 text-sm font-bold text-slate-950 font-mono tabular-nums">
                {converted.germanGrade.toFixed(2)} (KMK Bavarian)
              </dd>
            </div>
            <div className="border border-slate-200 rounded-md bg-slate-50 p-3">
              <dt className="text-[11px] font-semibold text-slate-500">ECTS Equivalent</dt>
              <dd className="mt-1 text-xs sm:text-sm font-bold text-slate-950 leading-snug">
                {converted.ectsGrade}
              </dd>
            </div>
          </dl>

          <p className="text-[11px] text-slate-500">
            Formula basis: German grades follow the official KMK Modified Bavarian Formula (1 + 3 × (Nmax − Nd)/(Nmax − Nmin), with 40% pass baseline); Indian CGPA uses UGC/CBSE 9.5× reference. Official admissions decisions remain governed by institutional registrars, uni-assist, UK ENIC, and WES.
          </p>
        </div>
      </div>
    </section>
  );
}
