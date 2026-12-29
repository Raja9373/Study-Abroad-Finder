import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  Calculator,
  Check,
  Copy,
  Globe2,
  Plus,
  Printer,
  Table2,
  Target,
  Trash2,
} from 'lucide-react';
import {
  getRelatedGpaPairs,
  GPA_DESTINATION_GROUPS,
  GPA_HUB_SEO,
  GPA_MATRIX_SEO,
  GPA_PAIRS_BY_SLUG,
  GRADE_SYSTEM_LIST,
  GRADE_SYSTEMS,
  US_LETTER_OPTIONS,
  type CanadaScaleMode,
  type ChinaScaleMode,
  type GradeSystemId,
  type IndiaFormulaPreset,
} from '@/src/data/gradeSystems';
import {
  calculateTargetGpaPlan,
  calculateWeightedSemesterGpa,
  checkAdmissionEligibility,
  convertGrade,
  TARGET_GPA_SCALES,
  type SemesterCourseRow,
  type TargetGpaScale,
} from '@/src/lib/gradeConverter';
import { getGpaUiStrings } from '@/src/lib/gpaI18n';
import { Link, useRouter } from '@/src/lib/router';
import { SeoHead } from '@/src/components/SeoHead';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { FaqSection } from '@/src/components/FaqSection';
import { AdSlot } from '@/src/components/AdSlot';

const SITE_URL = 'https://www.studyabroadfinder.com';

type ActiveTab = 'converter' | 'semester' | 'planner' | 'eligibility';
type SemesterSystem = 'us-4' | 'india-10' | 'percentage' | 'australia-7' | 'german';

const DEFAULT_SEMESTER_ROWS: SemesterCourseRow[] = [
  { id: 'c-1', name: 'Algorithms & Data Structures', credits: 4, grade: 'A' },
  { id: 'c-2', name: 'Database Systems', credits: 3, grade: 'A-' },
  { id: 'c-3', name: 'Linear Algebra', credits: 3, grade: 'B+' },
  { id: 'c-4', name: 'Research Writing', credits: 2, grade: 'A' },
];

function getDefaultGermanBounds(from: GradeSystemId, to: GradeSystemId): { max: string; min: string } {
  if (from === 'india-10' && to === 'german') return { max: '10', min: '4' };
  if (from === 'us-4' && to === 'german') return { max: '4', min: '2' };
  if (from === 'france-20' && to === 'german') return { max: '20', min: '10' };
  if (from === 'china-100' && to === 'german') return { max: '100', min: '60' };
  return { max: '100', min: '40' };
}

export function GpaConverterPage({ pairSlug }: { pairSlug?: string }) {
  const { locale } = useRouter();
  const ui = getGpaUiStrings(locale);
  const pair = pairSlug ? GPA_PAIRS_BY_SLUG[pairSlug] : undefined;
  const isUnknownPair = Boolean(pairSlug && !pair);

  const initialFrom: GradeSystemId = pair?.from ?? 'india-10';
  const initialTo: GradeSystemId = pair?.to ?? 'us-4';
  const initialValue: string = pair?.defaultValue ?? '8.5';
  const initialBounds = getDefaultGermanBounds(initialFrom, initialTo);

  const [activeTab, setActiveTab] = useState<ActiveTab>('converter');
  const [fromSystem, setFromSystem] = useState<GradeSystemId>(initialFrom);
  const [toSystem, setToSystem] = useState<GradeSystemId>(initialTo);
  const [inputValue, setInputValue] = useState<string>(initialValue);

  const [indiaPreset, setIndiaPreset] = useState<IndiaFormulaPreset>(
    pair?.defaultIndiaPreset ?? 'cbse-9.5'
  );
  const [indiaCustomMult, setIndiaCustomMult] = useState<string>('10');
  const [indiaCustomOffset, setIndiaCustomOffset] = useState<string>('-0.75');
  const [germanMax, setGermanMax] = useState<string>(initialBounds.max);
  const [germanMinPass, setGermanMinPass] = useState<string>(initialBounds.min);
  const [canadaScale, setCanadaScale] = useState<CanadaScaleMode>('4.0');
  const [chinaScale, setChinaScale] = useState<ChinaScaleMode>('100');

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [semSystem, setSemSystem] = useState<SemesterSystem>('us-4');
  const [rows, setRows] = useState<SemesterCourseRow[]>(DEFAULT_SEMESTER_ROWS);

  // Target GPA Planner state
  const [planScale, setPlanScale] = useState<TargetGpaScale>('us-4');
  const [planCurrent, setPlanCurrent] = useState<string>('3.1');
  const [planCompleted, setPlanCompleted] = useState<string>('60');
  const [planTarget, setPlanTarget] = useState<string>('3.25');
  const [planUpcoming, setPlanUpcoming] = useState<string>('30');

  // Admission Eligibility Checker state
  const [eligSystem, setEligSystem] = useState<GradeSystemId>(pair?.from ?? 'india-10');
  const [eligScore, setEligScore] = useState<string>(pair?.defaultValue ?? '8.0');
  const [eligIndiaPreset, setEligIndiaPreset] = useState<IndiaFormulaPreset>('cbse-9.5');

  useEffect(() => {
    const f = pair?.from ?? 'india-10';
    const t = pair?.to ?? 'us-4';
    const bounds = getDefaultGermanBounds(f, t);
    setFromSystem(f);
    setToSystem(t);
    setInputValue(pair?.defaultValue ?? '8.5');
    setIndiaPreset(pair?.defaultIndiaPreset ?? 'cbse-9.5');
    setGermanMax(bounds.max);
    setGermanMinPass(bounds.min);
    setEligSystem(f);
    setEligScore(pair?.defaultValue ?? '8.0');
    setActiveTab('converter');
  }, [pair]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const conversionOptions = useMemo(
    () => ({
      indiaPreset,
      indiaCustomMultiplier: Number.parseFloat(indiaCustomMult) || 10,
      indiaCustomOffset: Number.parseFloat(indiaCustomOffset) || 0,
      germanMax: Number.parseFloat(germanMax) || Number(getDefaultGermanBounds(fromSystem, toSystem).max),
      germanMinPass: Number.parseFloat(germanMinPass) || Number(getDefaultGermanBounds(fromSystem, toSystem).min),
      canadaScale,
      chinaScale,
    }),
    [indiaPreset, indiaCustomMult, indiaCustomOffset, germanMax, germanMinPass, canadaScale, chinaScale, fromSystem, toSystem]
  );

  const result = useMemo(
    () => convertGrade(fromSystem, toSystem, inputValue, conversionOptions),
    [fromSystem, toSystem, inputValue, conversionOptions]
  );

  const semesterResult = useMemo(
    () => calculateWeightedSemesterGpa(rows, semSystem),
    [rows, semSystem]
  );

  const plannerResult = useMemo(
    () =>
      calculateTargetGpaPlan({
        scale: planScale,
        currentGpa: Number.parseFloat(planCurrent),
        completedCredits: Number.parseFloat(planCompleted),
        targetGpa: Number.parseFloat(planTarget),
        upcomingCredits: Number.parseFloat(planUpcoming),
      }),
    [planScale, planCurrent, planCompleted, planTarget, planUpcoming]
  );

  const eligibilityResult = useMemo(
    () =>
      checkAdmissionEligibility(eligSystem, eligScore, {
        indiaPreset: eligIndiaPreset,
        canadaScale,
        chinaScale,
      }),
    [eligSystem, eligScore, eligIndiaPreset, canadaScale, chinaScale]
  );

  const referenceTableRows = useMemo(() => {
    const meta = GRADE_SYSTEMS[fromSystem];
    const steps = pair && fromSystem === pair.from ? pair.tableSteps : meta.sampleValues;
    return steps.map((val) => convertGrade(fromSystem, toSystem, val, conversionOptions));
  }, [fromSystem, toSystem, pair, conversionOptions]);

  const relatedPairs = useMemo(
    () => (pair ? getRelatedGpaPairs(pair.slug, 4) : []),
    [pair]
  );

  if (isUnknownPair) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <SeoHead
          title="Converter Not Found (404) — StudyAbroadFinder.com"
          description="The requested grade converter pair was not found on StudyAbroadFinder.com."
          canonicalPath={`/gpa-converter/${pairSlug}`}
          noindex
        />
        <h1 className="font-display font-bold text-2xl text-slate-950">Grade Converter Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          Explore the Global GPA Converter supporting 10 major international grading scales.
        </p>
        <Link
          to="/gpa-converter"
          className="mt-6 inline-flex items-center px-5 py-2.5 bg-blue-700 text-white rounded-lg text-sm font-semibold"
        >
          Open Global GPA Converter
        </Link>
      </div>
    );
  }

  const seoTitle = pair?.title ?? GPA_HUB_SEO.title;
  const seoDesc = pair?.description ?? GPA_HUB_SEO.description;
  const seoPath = pair?.path ?? GPA_HUB_SEO.path;
  const pageH1 = pair?.h1 ?? GPA_HUB_SEO.h1;
  const quickAnswer = pair?.quickAnswer ?? GPA_HUB_SEO.quickAnswer;
  const faqs = pair?.faqs ?? GPA_HUB_SEO.faqs;
  const canonicalUrl = `${SITE_URL}${seoPath}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: pageH1,
      url: canonicalUrl,
      description: seoDesc,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'GPA Converter', item: `${SITE_URL}/gpa-converter` },
        ...(pair
          ? [{ '@type': 'ListItem', position: 3, name: pair.navLabel, item: canonicalUrl }]
          : []),
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  const fromMeta = GRADE_SYSTEMS[fromSystem];
  const toMeta = GRADE_SYSTEMS[toSystem];

  const handleFromSystemChange = (next: GradeSystemId) => {
    setFromSystem(next);
    setInputValue(GRADE_SYSTEMS[next].defaultValue);
    const bounds = getDefaultGermanBounds(next, toSystem);
    setGermanMax(bounds.max);
    setGermanMinPass(bounds.min);
  };

  const handleToSystemChange = (next: GradeSystemId) => {
    setToSystem(next);
    const bounds = getDefaultGermanBounds(fromSystem, next);
    setGermanMax(bounds.max);
    setGermanMinPass(bounds.min);
  };

  const handleSwap = () => {
    const prevFrom = fromSystem;
    const prevTo = toSystem;
    const bounds = getDefaultGermanBounds(prevTo, prevFrom);
    setFromSystem(prevTo);
    setToSystem(prevFrom);
    setInputValue(GRADE_SYSTEMS[prevTo].defaultValue);
    setGermanMax(bounds.max);
    setGermanMinPass(bounds.min);
  };

  const handleCopyConverterResult = async () => {
    const summary = `${fromMeta.shortLabel} ${result.inputDisplay} ≈ ${result.convertedValue} (${result.convertedBand}) | Formula: ${result.formulaUsed} | Estimated via StudyAbroadFinder.com${seoPath}`;
    try {
      await navigator.clipboard.writeText(summary);
      showToast(ui.copiedToast);
    } catch {
      showToast(ui.copyFallbackToast);
    }
  };

  const handleCopySemesterResult = async () => {
    const summary = `Weighted Semester GPA: ${semesterResult.label} (${semesterResult.totalCredits} credits) | Estimated US 4.0 Equivalent: ${semesterResult.normalizedUsGpa.toFixed(2)} | StudyAbroadFinder.com`;
    try {
      await navigator.clipboard.writeText(summary);
      showToast(ui.semesterCopiedToast);
    } catch {
      showToast(ui.copyFallbackToast);
    }
  };

  const handleCopyPlannerResult = async () => {
    try {
      await navigator.clipboard.writeText(`${plannerResult.summary} | StudyAbroadFinder.com/gpa-converter`);
      showToast(ui.plannerCopiedToast);
    } catch {
      showToast(ui.copyFallbackToast);
    }
  };

  const handlePlanScaleChange = (next: TargetGpaScale) => {
    setPlanScale(next);
    const meta = TARGET_GPA_SCALES[next];
    setPlanCurrent(String(meta.defaultCurrent));
    setPlanTarget(String(meta.defaultTarget));
  };

  const handleAddRow = () => {
    const defaultGrade =
      semSystem === 'us-4'
        ? 'B+'
        : semSystem === 'india-10'
          ? '8.5'
          : semSystem === 'percentage'
            ? '80'
            : semSystem === 'australia-7'
              ? '6.0'
              : '2.0';
    setRows((prev) => [
      ...prev,
      { id: `c-${Date.now()}-${prev.length}`, name: '', credits: 3, grade: defaultGrade },
    ]);
  };

  const handleRemoveRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const handleSemesterSystemChange = (next: SemesterSystem) => {
    setSemSystem(next);
    const defaultGrade =
      next === 'us-4'
        ? 'A-'
        : next === 'india-10'
          ? '8.5'
          : next === 'percentage'
            ? '82'
            : next === 'australia-7'
              ? '6.0'
              : '1.7';
    setRows((prev) => prev.map((r) => ({ ...r, grade: defaultGrade })));
  };

  const showIndiaControls = fromSystem === 'india-10' || toSystem === 'india-10';
  const showGermanControls = fromSystem === 'german' || toSystem === 'german';
  const showCanadaControls = fromSystem === 'canada-4' || toSystem === 'canada-4';
  const showChinaControls = fromSystem === 'china-100' || toSystem === 'china-100';

  const equivalentGrid = [
    { label: 'US 4.0 GPA', value: `${result.equivalents.usGpa} (${result.equivalents.usLetter})` },
    { label: 'Percentage', value: result.equivalents.percentage },
    { label: 'India CGPA (10)', value: result.equivalents.indiaCgpa },
    { label: 'UK Honours', value: result.equivalents.ukHonours },
    { label: 'German Note', value: result.equivalents.germanGrade },
    { label: 'Canada GPA', value: result.equivalents.canadaGpa },
    { label: 'Australia (7-pt)', value: result.equivalents.australiaGpa },
    { label: 'ECTS Grade', value: result.equivalents.ects },
    { label: 'France (20-pt)', value: result.equivalents.france20 },
    { label: 'China Scale', value: result.equivalents.china100 },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        canonicalPath={seoPath}
        jsonLd={jsonLd}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 end-5 z-50 inline-flex items-center gap-2 rounded-lg bg-slate-950 text-white px-4 py-2.5 text-xs sm:text-sm font-medium shadow-lg print:hidden"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 print:hidden">
        <Link to="/" className="hover:underline">Home</Link>
        <span className="mx-1.5">/</span>
        {pair ? (
          <>
            <Link to="/gpa-converter" className="hover:underline">{ui.breadcrumbGpa}</Link>
            <span className="mx-1.5">/</span>
            <span className="text-slate-900">{pair.navLabel}</span>
          </>
        ) : (
          <span className="text-slate-900">{ui.breadcrumbGpa}</span>
        )}
      </nav>

      {/* Header */}
      <header className="mt-3 pb-5 border-b border-slate-200">
        <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wide text-blue-800">
          <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{ui.eyebrow}</span>
        </p>
        <h1 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-950 leading-tight">
          {pageH1}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          {seoDesc}
        </p>
      </header>

      {/* Quick Answer Box (40–60 words directly below H1) */}
      <QuickAnswerBox label={ui.quickAnswerLabel} answer={quickAnswer} />

      {/* Underline Mode Tabs */}
      <div
        role="tablist"
        aria-label="GPA calculator modes"
        className="mt-7 flex items-center gap-5 sm:gap-6 border-b border-slate-200 overflow-x-auto print:hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'converter'}
          onClick={() => setActiveTab('converter')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'converter'
              ? 'border-blue-700 text-slate-950'
              : 'border-transparent text-slate-600 hover:text-slate-950 hover:border-slate-300'
          }`}
        >
          {ui.tabConverter}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'semester'}
          onClick={() => setActiveTab('semester')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'semester'
              ? 'border-blue-700 text-slate-950'
              : 'border-transparent text-slate-600 hover:text-slate-950 hover:border-slate-300'
          }`}
        >
          {ui.tabSemester}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'planner'}
          onClick={() => setActiveTab('planner')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'planner'
              ? 'border-blue-700 text-slate-950'
              : 'border-transparent text-slate-600 hover:text-slate-950 hover:border-slate-300'
          }`}
        >
          {ui.tabPlanner}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'eligibility'}
          onClick={() => setActiveTab('eligibility')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'eligibility'
              ? 'border-blue-700 text-slate-950'
              : 'border-transparent text-slate-600 hover:text-slate-950 hover:border-slate-300'
          }`}
        >
          {ui.tabEligibility}
        </button>
      </div>

      {/* Converter Panel */}
      {activeTab === 'converter' && (
        <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 border border-slate-200 rounded-lg bg-white p-5 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 items-end">
              <div>
                <label
                  htmlFor="gpa-from-system"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                >
                  {ui.fromSystem}
                </label>
                <select
                  id="gpa-from-system"
                  value={fromSystem}
                  onChange={(e) => handleFromSystemChange(e.target.value as GradeSystemId)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                >
                  {GRADE_SYSTEM_LIST.map((sys) => (
                    <option key={sys.id} value={sys.id}>
                      {sys.shortLabel} ({sys.region})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleSwap}
                title={ui.swapLabel}
                aria-label={ui.swapLabel}
                className="h-11 px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 inline-flex items-center justify-center transition-colors print:hidden"
              >
                <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div>
                <label
                  htmlFor="gpa-to-system"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                >
                  {ui.toSystem}
                </label>
                <select
                  id="gpa-to-system"
                  value={toSystem}
                  onChange={(e) => handleToSystemChange(e.target.value as GradeSystemId)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                >
                  {GRADE_SYSTEM_LIST.map((sys) => (
                    <option key={sys.id} value={sys.id}>
                      {sys.shortLabel} ({sys.region})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="gpa-score-input"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
              >
                {ui.enterScorePrefix} {fromMeta.shortLabel} — {fromMeta.unitLabel}
              </label>

              {fromMeta.inputType === 'select' && fromMeta.options ? (
                <select
                  id="gpa-score-input"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-full h-12 px-3 rounded-lg border border-slate-300 bg-white text-base font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-700"
                >
                  {fromMeta.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="gpa-score-input"
                    type="number"
                    min={fromMeta.min}
                    max={fromSystem === 'canada-4' ? (canadaScale === '4.33' ? 4.33 : 4.0) : fromSystem === 'china-100' ? (chinaScale === '4.0' ? 4.0 : 100) : fromMeta.max}
                    step={fromMeta.step}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="w-full h-12 px-4 rounded-lg border border-slate-300 bg-white text-lg font-mono font-bold tabular-nums text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                  {fromSystem === 'us-4' && (
                    <select
                      aria-label="Pick US letter grade"
                      onChange={(e) => {
                        if (e.target.value) setInputValue(e.target.value);
                      }}
                      defaultValue=""
                      className="h-12 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-medium text-slate-800 sm:w-48"
                    >
                      <option value="">Or pick letter…</option>
                      {US_LETTER_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              )}

              <p className="mt-1.5 text-xs text-slate-500">{fromMeta.note}</p>
            </div>

            {(showIndiaControls || showGermanControls || showCanadaControls || showChinaControls) && (
              <div className="mt-5 pt-4 border-t border-slate-200 space-y-4">
                {showIndiaControls && (
                  <div>
                    <p className="text-xs font-semibold text-slate-700 mb-2">
                      {ui.indiaFormulaTitle}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: 'cbse-9.5', label: ui.presetCbse },
                          { id: 'univ-10', label: ui.presetUniv10 },
                          { id: 'custom-linear', label: ui.presetCustom },
                        ] as const
                      ).map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setIndiaPreset(preset.id)}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                            indiaPreset === preset.id
                              ? 'bg-blue-700 border-blue-700 text-white'
                              : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                    {indiaPreset === 'custom-linear' && (
                      <div className="mt-3 grid grid-cols-2 gap-3 max-w-sm">
                        <label className="text-xs text-slate-600">
                          {ui.customOffset}
                          <input
                            type="number"
                            step="0.05"
                            value={indiaCustomOffset}
                            onChange={(e) => setIndiaCustomOffset(e.target.value)}
                            className="mt-1 w-full h-9 px-2.5 border border-slate-300 rounded font-mono text-xs text-slate-900"
                          />
                        </label>
                        <label className="text-xs text-slate-600">
                          {ui.customMultiplier}
                          <input
                            type="number"
                            step="0.1"
                            value={indiaCustomMult}
                            onChange={(e) => setIndiaCustomMult(e.target.value)}
                            className="mt-1 w-full h-9 px-2.5 border border-slate-300 rounded font-mono text-xs text-slate-900"
                          />
                        </label>
                      </div>
                    )}
                  </div>
                )}

                {showGermanControls && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="text-xs font-medium text-slate-700">
                      {ui.germanMaxLabel}
                      <input
                        type="number"
                        step="0.5"
                        value={germanMax}
                        onChange={(e) => setGermanMax(e.target.value)}
                        className="mt-1 w-full h-9 px-3 border border-slate-300 rounded-md font-mono text-sm text-slate-900"
                      />
                    </label>
                    <label className="text-xs font-medium text-slate-700">
                      {ui.germanMinLabel}
                      <input
                        type="number"
                        step="0.5"
                        value={germanMinPass}
                        onChange={(e) => setGermanMinPass(e.target.value)}
                        className="mt-1 w-full h-9 px-3 border border-slate-300 rounded-md font-mono text-sm text-slate-900"
                      />
                    </label>
                  </div>
                )}

                {showCanadaControls && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-700 me-1">{ui.canadaScaleLabel}</span>
                    {(['4.0', '4.33'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setCanadaScale(mode)}
                        className={`px-3 py-1 rounded-md text-xs font-mono font-semibold border ${
                          canadaScale === mode
                            ? 'bg-blue-700 border-blue-700 text-white'
                            : 'bg-slate-50 border-slate-300 text-slate-700'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                )}

                {showChinaControls && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-700 me-1">{ui.chinaScaleLabel}</span>
                    {(['100', '4.0'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          setChinaScale(mode);
                          if (fromSystem === 'china-100') {
                            setInputValue(mode === '4.0' ? '3.5' : '85');
                          }
                        }}
                        className={`px-3 py-1 rounded-md text-xs font-mono font-semibold border ${
                          chinaScale === mode
                            ? 'bg-blue-700 border-blue-700 text-white'
                            : 'bg-slate-50 border-slate-300 text-slate-700'
                        }`}
                      >
                        {mode === '100' ? '100-Point' : '4.0 GPA'}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 border border-slate-200 rounded-lg bg-slate-950 text-white p-5 sm:p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
              {ui.convertedResultHeading} ({toMeta.shortLabel})
            </p>
            <p className="mt-2 font-display font-bold text-3xl sm:text-4xl tabular-nums text-white">
              {result.convertedValue}
            </p>
            <p className="mt-1.5 text-sm font-medium text-emerald-400">
              {result.convertedBand}
            </p>

            <dl className="mt-5 pt-4 border-t border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-400">{ui.sourceInput}</dt>
                <dd className="font-mono font-semibold text-slate-100">{result.inputDisplay}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-400">{ui.bridgePercent}</dt>
                <dd className="font-mono font-semibold text-slate-100">
                  {result.normalizedPercent.toFixed(1)}%
                </dd>
              </div>
              <div className="pt-2 border-t border-slate-800/70">
                <dt className="text-slate-400">{ui.formulaApplied}</dt>
                <dd className="mt-0.5 font-mono text-[11px] text-slate-300 leading-relaxed">
                  {result.formulaUsed}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-2.5 print:hidden">
              <button
                type="button"
                onClick={handleCopyConverterResult}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>{ui.copyResult}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-100 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>{ui.printPdf}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-12 border border-slate-200 rounded-lg bg-slate-50/70 p-5">
            <h2 className="font-display font-semibold text-base text-slate-950">
              {ui.allTenScalesHeading}
            </h2>
            <dl className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {equivalentGrid.map((item) => (
                <div
                  key={item.label}
                  className="bg-white border border-slate-200 rounded-md px-3 py-2.5"
                >
                  <dt className="text-[11px] font-medium text-slate-500">{item.label}</dt>
                  <dd className="mt-0.5 font-mono text-sm font-bold tabular-nums text-slate-950">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Semester Calculator Panel */}
      {activeTab === 'semester' && (
        <section className="mt-6 border border-slate-200 rounded-lg bg-white p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h2 className="font-display font-bold text-lg text-slate-950">
                {ui.semesterTitle}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                {ui.semesterSubtitle}
              </p>
            </div>
            <label className="text-xs font-semibold text-slate-700 shrink-0">
              {ui.gradingScaleLabel}
              <select
                value={semSystem}
                onChange={(e) => handleSemesterSystemChange(e.target.value as SemesterSystem)}
                className="mt-1 block h-10 px-3 border border-slate-300 rounded-md bg-slate-50 text-sm font-medium text-slate-900"
              >
                <option value="us-4">US 4.0 (Letter Grades)</option>
                <option value="india-10">India 10-Point CGPA</option>
                <option value="percentage">Percentage (0–100%)</option>
                <option value="australia-7">Australia 7-Point GPA</option>
                <option value="german">German Scale (1.0–5.0)</option>
              </select>
            </label>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-start text-xs uppercase tracking-wide text-slate-500">
                  <th className="py-2 pe-3 text-start font-semibold">{ui.colCourseName}</th>
                  <th className="py-2 px-3 text-start font-semibold w-28">{ui.colCredits}</th>
                  <th className="py-2 px-3 text-start font-semibold w-44">{ui.colGrade}</th>
                  <th className="py-2 ps-2 w-12 print:hidden" aria-label="Remove row" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td className="py-2.5 pe-3">
                      <input
                        type="text"
                        value={row.name}
                        onChange={(e) =>
                          setRows((prev) =>
                            prev.map((r) => (r.id === row.id ? { ...r, name: e.target.value } : r))
                          )
                        }
                        placeholder="e.g. Data Structures"
                        className="w-full h-10 px-3 border border-slate-300 rounded-md text-sm text-slate-900"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        min="0.5"
                        max="30"
                        step="0.5"
                        value={row.credits}
                        onChange={(e) =>
                          setRows((prev) =>
                            prev.map((r) =>
                              r.id === row.id
                                ? { ...r, credits: Number.parseFloat(e.target.value) || 0 }
                                : r
                            )
                          )
                        }
                        className="w-full h-10 px-3 border border-slate-300 rounded-md font-mono text-sm tabular-nums text-slate-900"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      {semSystem === 'us-4' ? (
                        <select
                          value={row.grade}
                          onChange={(e) =>
                            setRows((prev) =>
                              prev.map((r) => (r.id === row.id ? { ...r, grade: e.target.value } : r))
                            )
                          }
                          className="w-full h-10 px-3 border border-slate-300 rounded-md bg-white text-sm font-medium text-slate-900"
                        >
                          {US_LETTER_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="number"
                          step="0.1"
                          value={row.grade}
                          onChange={(e) =>
                            setRows((prev) =>
                              prev.map((r) => (r.id === row.id ? { ...r, grade: e.target.value } : r))
                            )
                          }
                          className="w-full h-10 px-3 border border-slate-300 rounded-md font-mono text-sm tabular-nums text-slate-900"
                        />
                      )}
                    </td>
                    <td className="py-2.5 ps-2 text-end print:hidden">
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(row.id)}
                        disabled={rows.length === 1}
                        aria-label="Remove course row"
                        className="p-2 rounded-md text-slate-500 hover:text-red-700 hover:bg-red-50 disabled:opacity-30"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={handleAddRow}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-sm font-semibold text-slate-800 print:hidden"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{ui.addCourse}</span>
            </button>

            <div className="flex flex-wrap items-center gap-4">
              <div className="text-end">
                <p className="text-xs text-slate-500">
                  {ui.totalCredits}:{' '}
                  <span className="font-mono font-semibold text-slate-900">{semesterResult.totalCredits}</span>
                </p>
                <p className="font-display font-bold text-xl text-slate-950 tabular-nums">
                  {semesterResult.label}
                </p>
                {semSystem !== 'us-4' && (
                  <p className="text-xs font-mono text-emerald-800">
                    {ui.estUsEquiv}: {semesterResult.normalizedUsGpa.toFixed(2)} GPA
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={handleCopySemesterResult}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{ui.copyShort}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{ui.printShort}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Target GPA Planner Panel */}
      {activeTab === 'planner' && (
        <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 border border-slate-200 rounded-lg bg-white p-5 sm:p-6">
            <div className="flex items-start gap-2.5 pb-4 border-b border-slate-200">
              <Target className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-display font-bold text-lg text-slate-950">
                  {ui.plannerTitle}
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                  {ui.plannerSubtitle}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="plan-scale" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                {ui.plannerScaleLabel}
              </label>
              <select
                id="plan-scale"
                value={planScale}
                onChange={(e) => handlePlanScaleChange(e.target.value as TargetGpaScale)}
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                {(Object.keys(TARGET_GPA_SCALES) as TargetGpaScale[]).map((id) => (
                  <option key={id} value={id}>
                    {TARGET_GPA_SCALES[id].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="text-xs font-semibold text-slate-700">
                {ui.plannerCurrentGpa} ({TARGET_GPA_SCALES[planScale].shortUnit})
                <input
                  type="number"
                  min={TARGET_GPA_SCALES[planScale].min}
                  max={TARGET_GPA_SCALES[planScale].max}
                  step={TARGET_GPA_SCALES[planScale].step}
                  value={planCurrent}
                  onChange={(e) => setPlanCurrent(e.target.value)}
                  className="mt-1 w-full h-11 px-3 rounded-lg border border-slate-300 font-mono text-base font-bold tabular-nums text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                {ui.plannerCompletedCredits}
                <input
                  type="number"
                  min="0"
                  max="400"
                  step="1"
                  value={planCompleted}
                  onChange={(e) => setPlanCompleted(e.target.value)}
                  className="mt-1 w-full h-11 px-3 rounded-lg border border-slate-300 font-mono text-base font-bold tabular-nums text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                {ui.plannerTargetGpa} ({TARGET_GPA_SCALES[planScale].shortUnit})
                <input
                  type="number"
                  min={TARGET_GPA_SCALES[planScale].min}
                  max={TARGET_GPA_SCALES[planScale].max}
                  step={TARGET_GPA_SCALES[planScale].step}
                  value={planTarget}
                  onChange={(e) => setPlanTarget(e.target.value)}
                  className="mt-1 w-full h-11 px-3 rounded-lg border border-slate-300 font-mono text-base font-bold tabular-nums text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                {ui.plannerUpcomingCredits}
                <input
                  type="number"
                  min="1"
                  max="250"
                  step="1"
                  value={planUpcoming}
                  onChange={(e) => setPlanUpcoming(e.target.value)}
                  className="mt-1 w-full h-11 px-3 rounded-lg border border-slate-300 font-mono text-base font-bold tabular-nums text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 border border-slate-200 rounded-lg bg-slate-950 text-white p-5 sm:p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
              {ui.plannerRequiredLabel}
            </p>
            <p className="mt-2 font-display font-bold text-3xl sm:text-4xl tabular-nums text-white">
              {plannerResult.requiredDisplay}
            </p>

            {plannerResult.isValid && (
              <div className="mt-3">
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-mono font-semibold border ${
                    plannerResult.feasibility === 'achievable'
                      ? 'bg-emerald-950 border-emerald-500/60 text-emerald-300'
                      : plannerResult.feasibility === 'challenging'
                        ? 'bg-amber-950 border-amber-500/60 text-amber-300'
                        : 'bg-rose-950 border-rose-500/60 text-rose-300'
                  }`}
                >
                  {plannerResult.feasibility === 'achievable'
                    ? ui.feasibilityAchievable
                    : plannerResult.feasibility === 'challenging'
                      ? ui.feasibilityChallenging
                      : ui.feasibilityImpossible}
                </span>
              </div>
            )}

            <div className="mt-4 pt-4 border-t border-slate-800">
              <p className="text-[11px] font-mono uppercase tracking-wide text-slate-400">
                {ui.plannerTipLabel}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
                {plannerResult.isValid ? plannerResult.tip : plannerResult.validationMessage}
              </p>
            </div>

            {plannerResult.isValid && (
              <div className="mt-5 flex flex-wrap gap-2.5 print:hidden">
                <button
                  type="button"
                  onClick={handleCopyPlannerResult}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{ui.copyResult}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-100 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>{ui.printPdf}</span>
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Admission Eligibility Checker Panel */}
      {activeTab === 'eligibility' && (
        <section className="mt-6 border border-slate-200 rounded-lg bg-white p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wide text-emerald-800">
                <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>5 Major Destinations</span>
              </p>
              <h2 className="mt-1 font-display font-bold text-lg text-slate-950">
                {ui.eligibilityTitle}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                {ui.eligibilitySubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-end gap-3 shrink-0">
              <label className="text-xs font-semibold text-slate-700">
                {ui.eligibilitySystemLabel}
                <select
                  value={eligSystem}
                  onChange={(e) => {
                    const next = e.target.value as GradeSystemId;
                    setEligSystem(next);
                    setEligScore(GRADE_SYSTEMS[next].defaultValue);
                  }}
                  className="mt-1 block h-10 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-medium text-slate-900"
                >
                  {GRADE_SYSTEM_LIST.map((sys) => (
                    <option key={sys.id} value={sys.id}>
                      {sys.shortLabel}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs font-semibold text-slate-700">
                {GRADE_SYSTEMS[eligSystem].unitLabel}
                {GRADE_SYSTEMS[eligSystem].inputType === 'select' && GRADE_SYSTEMS[eligSystem].options ? (
                  <select
                    value={eligScore}
                    onChange={(e) => setEligScore(e.target.value)}
                    className="mt-1 block h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-950"
                  >
                    {GRADE_SYSTEMS[eligSystem].options!.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="number"
                    min={GRADE_SYSTEMS[eligSystem].min}
                    max={GRADE_SYSTEMS[eligSystem].max}
                    step={GRADE_SYSTEMS[eligSystem].step}
                    value={eligScore}
                    onChange={(e) => setEligScore(e.target.value)}
                    className="mt-1 block w-28 h-10 px-3 rounded-lg border border-slate-300 font-mono text-sm font-bold tabular-nums text-slate-950"
                  />
                )}
              </label>

              {eligSystem === 'india-10' && (
                <div className="flex items-center gap-1.5 pb-0.5">
                  {(['cbse-9.5', 'univ-10'] as const).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setEligIndiaPreset(preset)}
                      className={`h-10 px-3 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                        eligIndiaPreset === preset
                          ? 'bg-blue-700 border-blue-700 text-white'
                          : 'bg-slate-50 border-slate-300 text-slate-700'
                      }`}
                    >
                      {preset === 'cbse-9.5' ? '×9.5' : '×10'}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {eligibilityResult.destinations.map((dest) => {
              const tierBadgeClass =
                dest.tier === 'top-tier'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : dest.tier === 'selective'
                    ? 'bg-blue-50 border-blue-300 text-blue-900'
                    : dest.tier === 'moderate'
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : 'bg-slate-100 border-slate-300 text-slate-800';
              const localizedTierLabel =
                dest.tier === 'top-tier'
                  ? ui.tierTop
                  : dest.tier === 'selective'
                    ? ui.tierSelective
                    : dest.tier === 'moderate'
                      ? ui.tierModerate
                      : ui.tierPathway;

              return (
                <div
                  key={dest.countryCode}
                  className="border border-slate-200 rounded-lg p-4 bg-slate-50/40 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-sm text-slate-950">
                        {dest.countryName}
                      </h3>
                      <span className="font-mono text-[11px] font-semibold text-slate-500">
                        {dest.countryCode}
                      </span>
                    </div>
                    <span
                      className={`mt-2.5 inline-block px-2 py-0.5 rounded border text-[11px] font-semibold ${tierBadgeClass}`}
                    >
                      {localizedTierLabel}
                    </span>
                    <p className="mt-2.5 font-mono text-xs font-bold text-slate-950">
                      {dest.convertedBenchmark}
                    </p>
                    <p className="mt-1.5 text-[11px] text-slate-600 leading-relaxed">
                      {dest.benchmarkRule}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-slate-200 flex flex-col gap-1.5 text-[11px] font-semibold print:hidden">
                    <Link to={dest.pairConverterPath} className="text-blue-700 hover:underline inline-flex items-center gap-1">
                      <span>{dest.pairConverterLabel}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                    <Link to={dest.countryPath} className="text-slate-600 hover:text-slate-950 hover:underline">
                      {dest.countryName} Guide →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="mt-5 border border-amber-200 bg-amber-50/60 rounded-md p-3.5 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-amber-950 leading-relaxed">
              <strong>{ui.eligibilityDisclaimerTitle}</strong> {ui.eligibilityDisclaimerBody}
            </p>
          </aside>
        </section>
      )}

      {/* Official Disclaimer */}
      <aside className="mt-6 border border-amber-200 bg-amber-50/70 rounded-lg p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
          <strong>{ui.disclaimerTitle}</strong> {ui.disclaimerBody}
        </p>
      </aside>

      {/* Static Reference Conversion Table */}
      <section className="mt-8 border border-slate-200 rounded-lg overflow-hidden bg-white">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
          <h2 className="font-display font-bold text-lg text-slate-950">
            {fromMeta.shortLabel} → {toMeta.shortLabel} {ui.refTableSuffix}
          </h2>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
            {ui.refTableSubtitle}
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-white text-xs uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 text-start font-semibold">{fromMeta.shortLabel}</th>
                <th className="px-4 py-3 text-start font-semibold">{toMeta.shortLabel}</th>
                <th className="px-4 py-3 text-start font-semibold">US 4.0</th>
                <th className="px-4 py-3 text-start font-semibold">Percentage</th>
                <th className="px-4 py-3 text-start font-semibold">German Note</th>
                <th className="px-4 py-3 text-start font-semibold">UK Honours</th>
                <th className="px-4 py-3 text-start font-semibold">ECTS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              {referenceTableRows.map((row) => (
                <tr key={row.inputDisplay} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-950">{row.inputDisplay}</td>
                  <td className="px-4 py-3 font-bold text-blue-800">{row.convertedValue}</td>
                  <td className="px-4 py-3 text-slate-700">{row.equivalents.usGpa}</td>
                  <td className="px-4 py-3 text-slate-700">{row.equivalents.percentage}</td>
                  <td className="px-4 py-3 text-slate-700">{row.equivalents.germanGrade}</td>
                  <td className="px-4 py-3 font-sans text-slate-700">{row.equivalents.ukHonours}</td>
                  <td className="px-4 py-3 text-slate-700">{row.equivalents.ects}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pair && (
          <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-700">
            <strong className="text-slate-900">{ui.admissionsNoteLabel}</strong> {pair.contextNote}
          </div>
        )}
      </section>

      <div className="mt-6 print:hidden">
        <AdSlot slotId={`gpa-${pair?.slug ?? 'hub'}-inline`} format="inline" />
      </div>

      {/* Contextual Related Conversions (Pair Pages) */}
      {pair && relatedPairs.length > 0 && (
        <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-blue-50/30 print:hidden">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display font-bold text-lg text-slate-950">
                {ui.relatedConversionsTitle}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                {ui.relatedConversionsSubtitle}
              </p>
            </div>
            <Link
              to={GPA_MATRIX_SEO.path}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 hover:underline shrink-0"
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ui.widgetCompareMatrix}</span>
            </Link>
          </div>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {relatedPairs.map((rel) => (
              <li key={rel.slug}>
                <Link
                  to={rel.path}
                  className="group flex flex-col h-full border border-blue-200 bg-white rounded-md p-3.5 hover:border-blue-500 transition-colors"
                >
                  <span className="text-sm font-semibold text-slate-950 group-hover:text-blue-700 leading-snug">
                    {rel.navLabel}
                  </span>
                  <span className="mt-1.5 text-xs font-mono text-slate-500">
                    {GRADE_SYSTEMS[rel.from].shortLabel} → {GRADE_SYSTEMS[rel.to].shortLabel}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Prominent 10-Scale Comparison Matrix Banner on Hub */}
      {!pair && (
        <aside className="mt-8 border border-blue-200 border-s-4 border-s-blue-700 rounded-lg bg-blue-50/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <div className="flex items-start gap-3 min-w-0">
            <Table2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-display font-bold text-base text-slate-950">
                {ui.matrixBannerTitle}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-700">
                {ui.matrixBannerSubtitle}
              </p>
            </div>
          </div>
          <Link
            to={GPA_MATRIX_SEO.path}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            <span>{ui.matrixBannerCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </aside>
      )}

      {/* Hub Destination Grid (All 24 Pair Pages Grouped by Target Destination) */}
      <section className="mt-8 border border-slate-200 rounded-lg p-5 sm:p-6 bg-white print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-display font-bold text-lg text-slate-950">
              {ui.hubByDestinationTitle}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
              {ui.hubByDestinationSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to={GPA_MATRIX_SEO.path}
              className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ui.matrixBannerCta}</span>
            </Link>
            <Link to="/tools" className="text-xs font-semibold text-slate-700 hover:text-blue-700 hover:underline inline-flex items-center gap-1">
              <span>{ui.allCalculatorsLink}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
          {GPA_DESTINATION_GROUPS.map((group) => (
            <div key={group.heading}>
              <h3 className="font-display font-semibold text-sm text-slate-950">
                {group.heading}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 mb-2.5">{group.subtitle}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {group.slugs.map((s) => {
                  const item = GPA_PAIRS_BY_SLUG[s];
                  if (!item) return null;
                  const active = item.slug === pair?.slug;
                  return (
                    <li key={item.slug}>
                      <Link
                        to={item.path}
                        className={`block border rounded-md px-3 py-2 text-xs sm:text-[13px] font-semibold transition-colors ${
                          active
                            ? 'border-blue-700 bg-blue-50 text-blue-900'
                            : 'border-slate-200 bg-slate-50/50 text-slate-900 hover:border-blue-300 hover:bg-blue-50/30 hover:text-blue-700'
                        }`}
                      >
                        {item.navLabel}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Visible FAQs matched to FAQPage JSON-LD */}
      <FaqSection
        title={ui.faqTitle}
        subtitle={ui.faqSubtitle}
        faqs={faqs}
      />
    </div>
  );
}
