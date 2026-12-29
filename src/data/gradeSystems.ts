export type GradeSystemId =
  | 'us-4'
  | 'india-10'
  | 'percentage'
  | 'uk-honours'
  | 'german'
  | 'canada-4'
  | 'australia-7'
  | 'ects'
  | 'france-20'
  | 'china-100';

export type IndiaFormulaPreset = 'cbse-9.5' | 'univ-10' | 'custom-linear';
export type CanadaScaleMode = '4.0' | '4.33';
export type ChinaScaleMode = '100' | '4.0';

export interface GradeScaleOption {
  value: string;
  label: string;
  numericValue: number;
  percentMidpoint: number;
  bandLabel?: string;
}

export interface GradeSystemMeta {
  id: GradeSystemId;
  shortLabel: string;
  label: string;
  region: string;
  inputType: 'number' | 'select';
  min?: number;
  max?: number;
  step?: number;
  defaultValue: string;
  unitLabel: string;
  description: string;
  note: string;
  options?: GradeScaleOption[];
  sampleValues: string[];
}

export const US_LETTER_OPTIONS: GradeScaleOption[] = [
  { value: 'A+', label: 'A+ (4.0 · 97–100%)', numericValue: 4.0, percentMidpoint: 98, bandLabel: 'Excellent' },
  { value: 'A', label: 'A (4.0 · 93–96%)', numericValue: 4.0, percentMidpoint: 95, bandLabel: 'Excellent' },
  { value: 'A-', label: 'A- (3.7 · 90–92%)', numericValue: 3.7, percentMidpoint: 91, bandLabel: 'Excellent' },
  { value: 'B+', label: 'B+ (3.3 · 87–89%)', numericValue: 3.3, percentMidpoint: 88, bandLabel: 'Good' },
  { value: 'B', label: 'B (3.0 · 83–86%)', numericValue: 3.0, percentMidpoint: 85, bandLabel: 'Good' },
  { value: 'B-', label: 'B- (2.7 · 80–82%)', numericValue: 2.7, percentMidpoint: 81, bandLabel: 'Good' },
  { value: 'C+', label: 'C+ (2.3 · 77–79%)', numericValue: 2.3, percentMidpoint: 78, bandLabel: 'Satisfactory' },
  { value: 'C', label: 'C (2.0 · 73–76%)', numericValue: 2.0, percentMidpoint: 75, bandLabel: 'Satisfactory' },
  { value: 'C-', label: 'C- (1.7 · 70–72%)', numericValue: 1.7, percentMidpoint: 71, bandLabel: 'Satisfactory' },
  { value: 'D+', label: 'D+ (1.3 · 67–69%)', numericValue: 1.3, percentMidpoint: 68, bandLabel: 'Marginal Pass' },
  { value: 'D', label: 'D (1.0 · 63–66%)', numericValue: 1.0, percentMidpoint: 65, bandLabel: 'Pass' },
  { value: 'D-', label: 'D- (0.7 · 60–62%)', numericValue: 0.7, percentMidpoint: 61, bandLabel: 'Minimum Pass' },
  { value: 'F', label: 'F (0.0 · <60%)', numericValue: 0.0, percentMidpoint: 50, bandLabel: 'Fail' },
];

export const UK_HONOURS_OPTIONS: GradeScaleOption[] = [
  { value: '1st', label: 'First-Class Honours (1st · 70–100%)', numericValue: 75, percentMidpoint: 75, bandLabel: 'First-Class' },
  { value: '2:1', label: 'Upper Second-Class (2:1 · 60–69%)', numericValue: 65, percentMidpoint: 65, bandLabel: 'Upper Second (2:1)' },
  { value: '2:2', label: 'Lower Second-Class (2:2 · 50–59%)', numericValue: 55, percentMidpoint: 55, bandLabel: 'Lower Second (2:2)' },
  { value: '3rd', label: 'Third-Class Honours (3rd · 40–49%)', numericValue: 45, percentMidpoint: 45, bandLabel: 'Third-Class' },
  { value: 'Pass', label: 'Ordinary Pass (35–39%)', numericValue: 37, percentMidpoint: 37, bandLabel: 'Pass' },
  { value: 'Fail', label: 'Fail (<35%)', numericValue: 25, percentMidpoint: 25, bandLabel: 'Fail' },
];

export const AUSTRALIA_7_OPTIONS: GradeScaleOption[] = [
  { value: '7', label: 'HD — High Distinction (7.0 · 85–100%)', numericValue: 7.0, percentMidpoint: 90, bandLabel: 'High Distinction' },
  { value: '6', label: 'D — Distinction (6.0 · 75–84%)', numericValue: 6.0, percentMidpoint: 80, bandLabel: 'Distinction' },
  { value: '5', label: 'C — Credit (5.0 · 65–74%)', numericValue: 5.0, percentMidpoint: 70, bandLabel: 'Credit' },
  { value: '4', label: 'P — Pass (4.0 · 50–64%)', numericValue: 4.0, percentMidpoint: 57, bandLabel: 'Pass' },
  { value: '0', label: 'F — Fail (0.0 · <50%)', numericValue: 0.0, percentMidpoint: 40, bandLabel: 'Fail' },
];

export const ECTS_OPTIONS: GradeScaleOption[] = [
  { value: 'A', label: 'A — Excellent (Top 10% · ~90–100%)', numericValue: 4.0, percentMidpoint: 92, bandLabel: 'Excellent' },
  { value: 'B', label: 'B — Very Good (Next 25% · ~80–89%)', numericValue: 3.7, percentMidpoint: 84, bandLabel: 'Very Good' },
  { value: 'C', label: 'C — Good (Next 30% · ~70–79%)', numericValue: 3.3, percentMidpoint: 74, bandLabel: 'Good' },
  { value: 'D', label: 'D — Satisfactory (Next 25% · ~60–69%)', numericValue: 2.7, percentMidpoint: 64, bandLabel: 'Satisfactory' },
  { value: 'E', label: 'E — Sufficient (Lowest 10% pass · ~50–59%)', numericValue: 2.0, percentMidpoint: 55, bandLabel: 'Sufficient' },
  { value: 'FX', label: 'FX — Fail (Some work required)', numericValue: 0.0, percentMidpoint: 45, bandLabel: 'Fail (FX)' },
  { value: 'F', label: 'F — Fail (Considerable work required)', numericValue: 0.0, percentMidpoint: 35, bandLabel: 'Fail (F)' },
];

export const GRADE_SYSTEMS: Record<GradeSystemId, GradeSystemMeta> = {
  'us-4': {
    id: 'us-4',
    shortLabel: 'US 4.0 GPA',
    label: 'US 4.0 Scale (Letter Grades A+–F / GPA)',
    region: 'United States',
    inputType: 'number',
    min: 0,
    max: 4.0,
    step: 0.01,
    defaultValue: '3.5',
    unitLabel: 'GPA (0.0–4.0)',
    description: 'Standard unweighted 4.0 US college GPA scale (A+ to F).',
    note: 'Weighted high-school GPAs (4.5–5.0 for AP/IB) are recalculated by US universities on an unweighted 4.0 scale.',
    options: US_LETTER_OPTIONS,
    sampleValues: ['4.0', '3.7', '3.5', '3.3', '3.0', '2.7', '2.3', '2.0'],
  },
  'india-10': {
    id: 'india-10',
    shortLabel: 'India CGPA (10)',
    label: 'India 10-Point CGPA (CBSE / AICTE / University)',
    region: 'India',
    inputType: 'number',
    min: 0,
    max: 10.0,
    step: 0.01,
    defaultValue: '8.5',
    unitLabel: 'CGPA (0.0–10.0)',
    description: '10-point cumulative grade point average used across CBSE, IITs, NITs, VTU, Anna, and Indian universities.',
    note: 'Always check your university transcript back-page formula first (CBSE/AICTE commonly uses ×9.5; many engineering universities use ×10 or custom subtraction rules).',
    sampleValues: ['9.5', '9.0', '8.5', '8.0', '7.5', '7.0', '6.5', '6.0'],
  },
  percentage: {
    id: 'percentage',
    shortLabel: 'Percentage (%)',
    label: 'India / Global Percentage (0–100%)',
    region: 'Global / India',
    inputType: 'number',
    min: 0,
    max: 100,
    step: 0.1,
    defaultValue: '80',
    unitLabel: '% (0–100)',
    description: 'Universal percentage mark scale used widely across South Asia, Europe, Canada, and international transcripts.',
    note: 'First Class / Distinction cutoffs vary by country (e.g., 70% UK Honours, 75% Australia Distinction, 60–75% India First Division).',
    sampleValues: ['95', '90', '85', '80', '75', '70', '65', '60'],
  },
  'uk-honours': {
    id: 'uk-honours',
    shortLabel: 'UK Honours',
    label: 'UK Honours Classification (1st, 2:1, 2:2, 3rd)',
    region: 'United Kingdom',
    inputType: 'select',
    defaultValue: '2:1',
    unitLabel: 'Classification',
    description: 'British undergraduate degree classification bands: First-Class (70%+), 2:1 (60–69%), 2:2 (50–59%), Third (40–49%).',
    note: 'Because UK university grading is stricter above 70%, US graduate schools often value a 2:1 (~60–69%) around 3.3–3.7 GPA and a First-Class (70%+) around 3.7–4.0 GPA.',
    options: UK_HONOURS_OPTIONS,
    sampleValues: ['1st', '2:1', '2:2', '3rd', 'Pass'],
  },
  german: {
    id: 'german',
    shortLabel: 'German Grade',
    label: 'German Modified Bavarian Scale (1.0–5.0)',
    region: 'Germany / Austria',
    inputType: 'number',
    min: 1.0,
    max: 5.0,
    step: 0.1,
    defaultValue: '1.7',
    unitLabel: 'Note (1.0 Best – 4.0 Pass)',
    description: 'Inverted German academic scale where 1.0 is Sehr Gut (best), 4.0 is Ausreichend (minimum pass), and 5.0 is Fail.',
    note: 'Calculated using the Modified Bavarian Formula: 1 + 3 × ((Nmax − Nd) / (Nmax − Nmin)). Many universities truncate (not round) after the first decimal.',
    sampleValues: ['1.0', '1.3', '1.7', '2.0', '2.3', '2.7', '3.0', '3.7'],
  },
  'canada-4': {
    id: 'canada-4',
    shortLabel: 'Canada GPA',
    label: 'Canada GPA Scale (4.0 / 4.33 / Percentage)',
    region: 'Canada',
    inputType: 'number',
    min: 0,
    max: 4.33,
    step: 0.01,
    defaultValue: '3.5',
    unitLabel: 'GPA (4.0 or 4.33)',
    description: 'Canadian university scale supporting both standard 4.0 (UofT/UBC/McGill) and 4.33 A+ scales (SFU/Dalhousie/York 4.3).',
    note: 'Canadian percentage-to-GPA cutoffs vary by province; 80%+ typically corresponds to an A− / 3.7 on standard 4.0 scales.',
    sampleValues: ['4.0', '3.7', '3.3', '3.0', '2.7', '2.3', '2.0', '1.7'],
  },
  'australia-7': {
    id: 'australia-7',
    shortLabel: 'Australia (7-pt)',
    label: 'Australia 7-Point GPA (HD 7 – F 0)',
    region: 'Australia',
    inputType: 'number',
    min: 0,
    max: 7.0,
    step: 0.1,
    defaultValue: '6.0',
    unitLabel: 'GPA (0.0–7.0)',
    description: 'Australian tertiary 7-point scale: High Distinction (7 · 85%+), Distinction (6 · 75–84%), Credit (5 · 65–74%), Pass (4 · 50–64%).',
    note: 'Some Australian universities use a 4.0 scale for international comparison, while domestic transcripts report on the 7-point GPA scale.',
    sampleValues: ['7.0', '6.5', '6.0', '5.5', '5.0', '4.5', '4.0'],
  },
  ects: {
    id: 'ects',
    shortLabel: 'European ECTS',
    label: 'European ECTS Grade Scale (A–F)',
    region: 'European Union / EEA',
    inputType: 'select',
    defaultValue: 'B',
    unitLabel: 'ECTS Grade',
    description: 'Relative Bologna Process grading framework (A top 10%, B next 25%, C next 30%, D next 25%, E lowest 10% passing).',
    note: 'ECTS grades are designed to sit alongside national grades (e.g., German 1.0–4.0, French 0–20) rather than replace them.',
    options: ECTS_OPTIONS,
    sampleValues: ['A', 'B', 'C', 'D', 'E', 'FX'],
  },
  'france-20': {
    id: 'france-20',
    shortLabel: 'France (20-pt)',
    label: 'France 20-Point Scale (0–20)',
    region: 'France',
    inputType: 'number',
    min: 0,
    max: 20,
    step: 0.1,
    defaultValue: '15',
    unitLabel: 'Score (/20)',
    description: 'French higher-education scale where 10/20 is a pass, 12–13.9 is Assez Bien, 14–15.9 is Bien, and 16+ is Très Bien.',
    note: 'Scores of 18–20/20 are extremely rare in French university grading; 14–16/20 is commonly viewed as strong graduate-level performance.',
    sampleValues: ['18', '16', '15', '14', '13', '12', '11', '10'],
  },
  'china-100': {
    id: 'china-100',
    shortLabel: 'China (100 / 4.0)',
    label: 'China 100-Point / 4.0 Scale',
    region: 'China',
    inputType: 'number',
    min: 0,
    max: 100,
    step: 0.5,
    defaultValue: '85',
    unitLabel: 'Score (0–100 or 0–4.0)',
    description: 'Chinese university 100-point marking system (90+ A/4.0, 85–89 B+/3.7, 80–84 B/3.3, 60 pass) with optional 4.0 GPA toggle.',
    note: 'Top Chinese universities (PKU, Tsinghua, Fudan) apply slightly different internal 4.0 mappings; verify WES/admissions office guidelines.',
    sampleValues: ['95', '90', '85', '80', '75', '70', '65', '60'],
  },
};

export const GRADE_SYSTEM_LIST: GradeSystemMeta[] = Object.values(GRADE_SYSTEMS);

export interface GpaFaqItem {
  question: string;
  answer: string;
}

export interface GpaPairPageMeta {
  slug: string;
  path: string;
  from: GradeSystemId;
  to: GradeSystemId;
  defaultValue: string;
  defaultIndiaPreset?: IndiaFormulaPreset;
  navLabel: string;
  title: string; // 50-62 chars
  description: string; // 140-158 chars
  h1: string;
  quickAnswer: string; // 40-60 words
  tableSteps: string[];
  contextNote: string;
  faqs: [GpaFaqItem, GpaFaqItem, GpaFaqItem];
}

export const GPA_HUB_SEO = {
  path: '/gpa-converter',
  title: 'Global GPA & CGPA Converter 2026: 10 Academic Scales', // 53 chars
  description:
    'Convert India CGPA, percentage, UK Honours, German Modified Bavarian grade, Australia 7-pt, ECTS, France 20-pt, China & Canada scores to US 4.0 GPA free.', // 152 chars
  h1: 'Global University GPA, CGPA & Percentage Converter (2026)',
  quickAnswer:
    'Use this free client-side converter to translate grades across ten major international systems—including US 4.0 GPA, India 10-point CGPA (×9.5 or ×10), percentage, UK Honours, German Modified Bavarian Formula, Canada 4.0/4.33, Australia 7-point GPA, ECTS, France 20-point, and China 100-point—plus calculate weighted semester GPA instantly with zero logins.',
  faqs: [
    {
      question: 'Are these GPA conversions accepted as official by universities?',
      answer:
        'No. This tool provides accurate indicative estimates based on widely published formulas (such as CBSE ×9.5 and the Modified Bavarian Formula). Official evaluations are always issued by university admissions offices or recognized credential agencies like WES, Scholaro, ECE, or uni-assist.',
    },
    {
      question: 'Does this converter send my grades or transcript data to any server?',
      answer:
        'No. Every conversion and weighted semester GPA calculation runs 100% locally in your browser using static mathematical formulas. You can copy results or print/save a PDF summary directly without creating an account.',
    },
    {
      question: 'Which grading formula should I use for German or Indian universities?',
      answer:
        'For German admissions, use the Modified Bavarian Formula with your university’s documented maximum score (Nmax) and minimum passing grade (Nmin). For Indian 10-point CGPA, check your transcript back page first: CBSE/AICTE uses ×9.5, while many autonomous universities mandate ×10 or a custom linear formula.',
    },
  ] as [GpaFaqItem, GpaFaqItem, GpaFaqItem],
};

export const GPA_PAIR_PAGES: GpaPairPageMeta[] = [
  {
    slug: 'india-cgpa-to-us-gpa',
    path: '/gpa-converter/india-cgpa-to-us-gpa',
    from: 'india-10',
    to: 'us-4',
    defaultValue: '8.5',
    defaultIndiaPreset: 'cbse-9.5',
    navLabel: 'India CGPA to US 4.0 GPA',
    title: 'India CGPA to US 4.0 GPA Converter (2026 Formula & Table)', // 58 chars
    description:
      'Convert India 10-point CGPA to US 4.0 GPA instantly using CBSE ×9.5 or ×10 presets. Includes 2026 reference table for 6.0–9.5 CGPA and WES evaluation notes.', // 154 chars
    h1: 'India 10-Point CGPA to US 4.0 GPA Converter (2026)',
    quickAnswer:
      'An Indian 10-point CGPA is converted to a US 4.0 GPA by first deriving your percentage (using CBSE/AICTE ×9.5 or your university’s official multiplier such as ×10) and mapping to the 4.0 scale. Typically, 8.5 CGPA equals roughly 3.3–3.6 GPA, while 9.0+ sits near 3.7–4.0 depending on institutional grading strictness.',
    tableSteps: ['9.5', '9.0', '8.5', '8.0', '7.5', '7.0', '6.5', '6.0'],
    contextNote:
      'US graduate schools and evaluators like WES inspect course-by-course grades, college tier, and official university conversion certificates rather than relying on a single flat divisor (such as CGPA ÷ 2.5).',
    faqs: [
      {
        question: 'What is 8.0 CGPA in US 4.0 GPA?',
        answer:
          'Using the CBSE/AICTE ×9.5 percentage bridge (76%), an 8.0 CGPA maps near 2.8–3.2 on strict linear tables, whereas holistic US graduate evaluators such as WES often place 8.0/10 from accredited Indian institutions around 3.2–3.5 depending on course-level marks and grading scale.',
      },
      {
        question: 'Should I use ×9.5 or ×10 before converting CGPA to US GPA?',
        answer:
          'Always apply the official conversion rule printed on your Indian university transcript or registrar certificate first. Use ×9.5 for CBSE/AICTE defaults, ×10 for institutions defining 10 CGPA as 100%, or the custom linear preset if your university specifies a different formula.',
      },
      {
        question: 'Do US universities accept self-converted GPA on applications?',
        answer:
          'No. Enter your original 10-point CGPA exactly as shown on your transcript unless an application explicitly requests a self-reported conversion or an official WES/ECE course-by-course evaluation.',
      },
    ],
  },
  {
    slug: 'india-cgpa-to-percentage',
    path: '/gpa-converter/india-cgpa-to-percentage',
    from: 'india-10',
    to: 'percentage',
    defaultValue: '8.5',
    defaultIndiaPreset: 'cbse-9.5',
    navLabel: 'India CGPA to Percentage',
    title: 'CGPA to Percentage Calculator 2026: CBSE ×9.5 & ×10 Table', // 57 chars
    description:
      'Convert India 10-point CGPA to percentage instantly with CBSE/AICTE (×9.5), University (×10), and custom linear formula presets. Free 2026 lookup table.', // 150 chars
    h1: 'India CGPA to Percentage Converter (CBSE ×9.5 & ×10)',
    quickAnswer:
      'Under the standard CBSE and AICTE rule, multiply your 10-point CGPA by 9.5 to get percentage (for example, 8.5 × 9.5 = 80.75%). Many Indian engineering universities instead mandate CGPA × 10 or a custom formula like (CGPA − 0.75) × 10. Toggle the preset above to match your transcript rule.',
    tableSteps: ['9.5', '9.0', '8.5', '8.0', '7.5', '7.0', '6.5', '6.0'],
    contextNote:
      'Check the reverse side of your university marksheet for your official conversion certificate. When applying abroad, attach that official formula page alongside your transcript.',
    faqs: [
      {
        question: 'Why does CBSE multiply CGPA by 9.5 instead of 10?',
        answer:
          'CBSE derived 9.5 from historical average marks obtained by top-band A1 scorers (between 91% and 100%, averaging roughly 95%), so 10 CGPA was benchmarked at 95% rather than 100%.',
      },
      {
        question: 'How do I convert VTU or Anna University CGPA to percentage?',
        answer:
          'VTU schemes often use (CGPA − 0.75) × 10 or (CGPA − 0.5) × 10 depending on batch year, while many recent curricula use CGPA × 10. Select the Custom Linear Formula option inside this calculator to enter your exact multiplier and offset.',
      },
      {
        question: 'Is 7.5 CGPA considered First Class with Distinction in India?',
        answer:
          'At ×9.5, 7.5 CGPA equals 71.25%, and at ×10 it equals 75%. Because university cutoffs vary between 70% and 75% for Distinction, confirm the exact classification rule printed on your degree certificate.',
      },
    ],
  },
  {
    slug: 'percentage-to-us-4-0-gpa',
    path: '/gpa-converter/percentage-to-us-4-0-gpa',
    from: 'percentage',
    to: 'us-4',
    defaultValue: '80',
    navLabel: 'Percentage to US 4.0 GPA',
    title: 'Percentage to US 4.0 GPA Converter (2026 Scale & Table)', // 56 chars
    description:
      'Convert percentage marks (0–100%) to US 4.0 GPA instantly with our 2026 calculator. Includes side-by-side lookup table from 60% to 95% and letter grades.', // 152 chars
    h1: 'Percentage (%) to US 4.0 GPA Converter (2026)',
    quickAnswer:
      'Converting percentage marks to a US 4.0 GPA follows banded letter-grade equivalents on standard unweighted scales: 93–100% equals 4.0 (A), 90–92% equals 3.7 (A−), 87–89% equals 3.3 (B+), 83–86% equals 3.0 (B), and 80–82% equals 2.7 (B−). International transcripts may receive adjusted weighting by credential evaluators.',
    tableSteps: ['95', '90', '85', '80', '75', '70', '65', '60'],
    contextNote:
      'Direct percentage-to-GPA mapping assumes a US domestic grading distribution where 60% is passing. For stricter systems (UK, India, Nigeria, France), admissions offices recalibrate benchmarks contextually.',
    faqs: [
      {
        question: 'What is 80% in US 4.0 GPA?',
        answer:
          'On a standard direct US letter-grade table, 80% maps to 2.7 (B−). However, when evaluating Indian, UK, or European transcripts with lower grading distributions, agencies like WES often evaluate 80% closer to 3.7–4.0 depending on the institution.',
      },
      {
        question: 'What is the minimum GPA required for most US Master’s programmes?',
        answer:
          'Most accredited US graduate programmes specify a minimum equivalent of 3.0 on a 4.0 scale (roughly B average in the final two years), while highly selective STEM and MBA cohorts typically average 3.5+.',
      },
      {
        question: 'Can I calculate GPA using the simple formula (Percentage ÷ 100) × 4?',
        answer:
          'Dividing by 25 produces a rough linear number (for instance, 75% → 3.0), but US universities do not use pure linear division for admission decisions. Use banded grading tables or an official credential evaluation for accuracy.',
      },
    ],
  },
  {
    slug: 'percentage-to-german-grade',
    path: '/gpa-converter/percentage-to-german-grade',
    from: 'percentage',
    to: 'german',
    defaultValue: '80',
    navLabel: 'Percentage to German Grade',
    title: 'Percentage to German Grade Calculator (Bavarian Formula)', // 56 chars
    description:
      'Convert percentage marks to the German 1.0–5.0 grading scale using the official Modified Bavarian Formula. Customize max & min passing marks for 2026.', // 152 chars
    h1: 'Percentage to German Grade Converter (Modified Bavarian Formula)',
    quickAnswer:
      'German universities convert foreign percentages using the Modified Bavarian Formula: Grade = 1 + 3 × ((Nmax − Nd) / (Nmax − Nmin)). With a 100% maximum and 40% minimum pass, 80% converts to 2.0 (Gut), while 90% converts to 1.5 (Sehr Gut/Gut). Lower German numbers indicate stronger academic performance.',
    tableSteps: ['95', '90', '85', '80', '75', '70', '65', '60'],
    contextNote:
      'Always enter the exact maximum score (Nmax) and minimum passing grade (Nmin) documented on your university transcript—common passing thresholds are 40%, 45%, or 50%.',
    faqs: [
      {
        question: 'What is a good German grade for MS admission in Germany?',
        answer:
          'Many public German Master’s programmes in Engineering and Computer Science set competitive thresholds around 2.0 to 2.5 or better (remember: 1.0 is highest, 4.0 is lowest pass). Top TU9 tracks often admit applicants around 1.0–2.0.',
      },
      {
        question: 'Do German universities round or truncate Bavarian Formula decimals?',
        answer:
          'Uni-assist and most German admissions offices truncate (cut off) after the first decimal place rather than rounding up—for example, 1.79 becomes 1.7. Check each university’s official admissions statute.',
      },
      {
        question: 'Why does changing the minimum passing score change my German grade?',
        answer:
          'Because the denominator (Nmax − Nmin) shifts with your home university’s passing threshold. A student scoring 75% where 50% is passing receives a better German grade than where 35% is passing.',
      },
    ],
  },
  {
    slug: 'uk-first-class-to-us-gpa',
    path: '/gpa-converter/uk-first-class-to-us-gpa',
    from: 'uk-honours',
    to: 'us-4',
    defaultValue: '1st',
    navLabel: 'UK First-Class to US GPA',
    title: 'UK First-Class Honours to US 4.0 GPA Converter (2026)', // 53 chars
    description:
      'Convert UK First-Class Honours (1st, 70%+) to US 4.0 GPA for 2026 graduate admissions. Includes full UK Honours mapping table, WES notes & FAQs.', // 146 chars
    h1: 'UK First-Class Honours (1st) to US 4.0 GPA Converter',
    quickAnswer:
      'A UK First-Class Honours degree (70% and above) is widely benchmarked by US graduate admissions offices as equivalent to roughly a 3.7 to 4.0 GPA on the US 4.0 scale. Because British marking rarely awards above 80–85%, even a 72% UK average represents top-tier academic distinction comparable to Summa/Magna Cum Laude.',
    tableSteps: ['1st', '2:1', '2:2', '3rd', 'Pass'],
    contextNote:
      'UK degree classifications reflect the overall honours standing across weighted final years rather than raw unweighted percentages from a US grading rubric.',
    faqs: [
      {
        question: 'Is a UK First-Class (70%) equal to a 4.0 US GPA?',
        answer:
          'Most US universities and Fulbright/credential references treat a UK First-Class Honours (70%+) as equivalent to approximately 3.7–4.0 on the US 4.0 scale, with averages above 75% frequently evaluated at 4.0.',
      },
      {
        question: 'Why shouldn’t I convert 70% UK marks using a US percentage table?',
        answer:
          'Under a domestic US rubric, 70% reads as a C− (1.7 GPA), which drastically undervalues British grading where 70% is First-Class Honours. Always use a UK-specific Honours mapping or official evaluation.',
      },
      {
        question: 'Do UK three-year Honours degrees qualify for US graduate school?',
        answer:
          'Most US universities accept a three-year UK Bachelor’s degree with Honours (England, Wales, Northern Ireland) as equivalent to a US four-year Bachelor’s degree, though individual programme checks apply.',
      },
    ],
  },
  {
    slug: 'uk-2-1-to-us-gpa',
    path: '/gpa-converter/uk-2-1-to-us-gpa',
    from: 'uk-honours',
    to: 'us-4',
    defaultValue: '2:1',
    navLabel: 'UK 2:1 to US 4.0 GPA',
    title: 'UK 2:1 Honours to US 4.0 GPA Converter (2026 Guide)', // 51 chars
    description:
      'Convert a UK Upper Second-Class (2:1, 60–69%) degree to US 4.0 GPA accurately for 2026 US Master’s & MBA applications. Includes full Honours lookup table.', // 153 chars
    h1: 'UK 2:1 Honours (Upper Second) to US 4.0 GPA Converter',
    quickAnswer:
      'A UK Upper Second-Class Honours degree (2:1, 60–69%) is typically evaluated by US graduate admissions offices as approximately 3.3 to 3.7 on a 4.0 GPA scale (roughly B+ to A−). A high 2:1 (65–69%) generally aligns near 3.5–3.7, comfortably clearing most 3.0 minimum graduate entry thresholds.',
    tableSteps: ['1st', '2:1', '2:2', '3rd', 'Pass'],
    contextNote:
      'A 2:1 is the standard benchmark for UK postgraduate admission (Russell Group taught Master’s) and is widely competitive for US Master’s, JD, and MBA programmes.',
    faqs: [
      {
        question: 'Does a UK 2:1 meet a US university’s 3.0 GPA requirement?',
        answer:
          'Yes. In virtually all standard credential equivalencies, a UK 2:1 (60–69%) exceeds a US 3.0 minimum requirement, typically mapping to roughly 3.3–3.7 GPA depending on your final percentage.',
      },
      {
        question: 'What is the difference between a low 2:1 (60%) and high 2:1 (68%)?',
        answer:
          'While both carry the 2:1 classification, course-by-course evaluators like WES distinguish module marks—so a 68% average typically converts closer to 3.6–3.7 GPA than a 60% average (~3.3 GPA).',
      },
      {
        question: 'What about a UK 2:2 (50–59%) in US GPA?',
        answer:
          'A Lower Second-Class (2:2) generally maps to roughly 2.7–3.2 on the US 4.0 scale. Students with a strong 2:2 often strengthen US applications via GRE/GMAT scores, research experience, or work history.',
      },
    ],
  },
  {
    slug: 'india-cgpa-to-german-grade',
    path: '/gpa-converter/india-cgpa-to-german-grade',
    from: 'india-10',
    to: 'german',
    defaultValue: '8.5',
    defaultIndiaPreset: 'univ-10',
    navLabel: 'India CGPA to German Grade',
    title: 'India CGPA to German Grade Calculator (Bavarian 2026)', // 54 chars
    description:
      'Convert India 10-point CGPA to the German 1.0–5.0 scale with the Modified Bavarian Formula. Supports custom min passing CGPA (4.0, 5.0, 6.0) for 2026.', // 151 chars
    h1: 'India 10-Point CGPA to German Grade Converter (2026)',
    quickAnswer:
      'To convert Indian 10-point CGPA directly via the Modified Bavarian Formula, use Grade = 1 + 3 × ((10 − CGPA) / (10 − MinPassCGPA)). With a minimum pass of 4.0, an 8.5 CGPA equals 1.75 (often truncated to 1.7) and an 8.0 CGPA equals 2.0 (Gut)—strong scores for German public Master’s admissions.',
    tableSteps: ['9.5', '9.0', '8.5', '8.0', '7.5', '7.0', '6.5', '6.0'],
    contextNote:
      'Remember that Indian applicants to Germany also require APS certificate verification (aps-india.de) before applying to most universities or filing a national student visa.',
    faqs: [
      {
        question: 'What minimum passing CGPA should I enter for India to Germany?',
        answer:
          'Enter the minimum passing grade printed on your university transcript—commonly 4.0 (40%) or 5.0 (50%) on a 10-point scale. Uni-assist uses the exact minimum passing grade stated by your awarding institution.',
      },
      {
        question: 'Is 7.5 CGPA good enough for German public universities?',
        answer:
          'With a 4.0 passing floor, 7.5 CGPA converts to roughly 2.25 on the German scale (truncated to 2.2), which meets the 2.5 cutoff set by many public universities for non-restricted Master’s programmes.',
      },
      {
        question: 'Do German universities convert CGPA to percentage first or use CGPA directly?',
        answer:
          'Most German universities and uni-assist apply the Modified Bavarian Formula directly to your 10-point CGPA scale whenever both the maximum CGPA (10.0) and minimum passing CGPA are clearly shown on the transcript.',
      },
    ],
  },
  {
    slug: 'australia-7-point-to-us-4-0',
    path: '/gpa-converter/australia-7-point-to-us-4-0',
    from: 'australia-7',
    to: 'us-4',
    defaultValue: '6.0',
    navLabel: 'Australia 7-Pt to US 4.0',
    title: 'Australia 7-Point GPA to US 4.0 Converter (2026 Table)', // 55 chars
    description:
      'Convert Australia 7-point GPA (HD 7, D 6, C 5, P 4, F 0) to US 4.0 GPA instantly. Includes 2026 reference table from 4.0 to 7.0 and admissions notes.', // 149 chars
    h1: 'Australia 7-Point GPA to US 4.0 GPA Converter (2026)',
    quickAnswer:
      'On Australia’s 7-point GPA scale, a High Distinction (7.0 · 85%+) maps to 4.0 on the US scale, a Distinction (6.0 · 75–84%) maps near 3.7 (A−), a Credit (5.0 · 65–74%) sits around 3.0–3.3 (B/B+), and a Pass (4.0 · 50–64%) typically aligns near 2.0–2.3.',
    tableSteps: ['7.0', '6.5', '6.0', '5.5', '5.0', '4.5', '4.0'],
    contextNote:
      'Do not divide an Australian 7-point GPA linearly by 7 and multiply by 4—a Pass starts at 4.0 rather than 1.0, so linear scaling underestimates mid-range scores.',
    faqs: [
      {
        question: 'What is a 6.0 GPA in Australia on the US 4.0 scale?',
        answer:
          'A 6.0 (Distinction average, typically 75–84%) generally equates to approximately 3.5–3.7 on a US 4.0 GPA scale, making applicants competitive for selective US graduate programmes.',
      },
      {
        question: 'Why does Australian GPA conversion differ from simple ratio scaling?',
        answer:
          'In Australia’s 7-point framework, grades below 4.0 are failing marks, whereas passing grades span 4 (Pass) to 7 (High Distinction). Banded conversion aligns each descriptor accurately with US A–F grades.',
      },
      {
        question: 'How do Australian Honours degrees align with US admissions?',
        answer:
          'First-Class Honours (H1, 80%+) is commonly treated as equivalent to a strong 3.8–4.0 US GPA and often qualifies directly for US PhD or research-intensive Master’s consideration.',
      },
    ],
  },
  {
    slug: 'canada-percentage-to-us-gpa',
    path: '/gpa-converter/canada-percentage-to-us-gpa',
    from: 'canada-4',
    to: 'us-4',
    defaultValue: '3.5',
    navLabel: 'Canada GPA to US 4.0',
    title: 'Canada GPA (4.0 / 4.33) to US 4.0 Converter (2026 Table)', // 56 chars
    description:
      'Convert Canadian university GPA (4.0 or 4.33 scale) to US 4.0 GPA accurately. Includes 2026 reference table for UofT, UBC, McGill & SFU grading scales.', // 151 chars
    h1: 'Canada GPA (4.0 / 4.33) to US 4.0 GPA Converter (2026)',
    quickAnswer:
      'Most major Canadian universities (such as UofT, McGill, and Waterloo) use a 4.0 scale matching US 4.0 directly for GPA 0.0–4.0, while institutions like SFU, York, or Dalhousie use 4.3/4.33 scales (where A+ is 4.33). For US admissions, A+ is capped at 4.0 on standard unweighted 4.0 scales.',
    tableSteps: ['4.0', '3.7', '3.3', '3.0', '2.7', '2.3', '2.0', '1.7'],
    contextNote:
      'If your Canadian transcript reports percentages (e.g., 80% = A− in Ontario), switch the source scale above to Percentage (%) for direct lookup, then check your university’s official GPA conversion chart.',
    faqs: [
      {
        question: 'Is a Canadian 4.0 GPA identical to a US 4.0 GPA?',
        answer:
          'At the GPA scale ceiling (4.0), yes—though percentage thresholds differ! In Ontario, 80–84% often equals A− (3.7), whereas US domestic scales typically require 90–92% for an A− (3.7).',
      },
      {
        question: 'How is a Canadian 4.33 GPA converted to a US 4.0 scale?',
        answer:
          'US admissions cap A+ grades at 4.0 rather than 4.33. Toggle the Canada 4.33 mode above to convert each course or cumulative GPA accurately into the unweighted US 4.0 scale.',
      },
      {
        question: 'Should Canadian students buy a WES evaluation for US universities?',
        answer:
          'Many US graduate schools accept official transcripts directly from regionally recognized Canadian universities without a paid WES evaluation, though medical and law portals (AMCAS/LSAC) apply their own rules.',
      },
    ],
  },
  {
    slug: 'us-gpa-to-percentage',
    path: '/gpa-converter/us-gpa-to-percentage',
    from: 'us-4',
    to: 'percentage',
    defaultValue: '3.5',
    navLabel: 'US 4.0 GPA to Percentage',
    title: 'US 4.0 GPA to Percentage Converter (2026 Scale & Table)', // 54 chars
    description:
      'Convert US 4.0 GPA to percentage (0–100%) instantly with letter-grade equivalents (A+ to F). Free 2026 lookup table for international scholarship portals.', // 153 chars
    h1: 'US 4.0 GPA to Percentage (%) Converter (2026)',
    quickAnswer:
      'On standard unweighted US college grading scales, a 4.0 GPA corresponds to 93–100% (A), a 3.7 GPA to 90–92% (A−), a 3.5 GPA to roughly 89–90% (B+/A−), a 3.3 GPA to 87–89% (B+), and a 3.0 GPA to 83–86% (B). Use the table below to check common thresholds.',
    tableSteps: ['4.0', '3.7', '3.5', '3.3', '3.0', '2.7', '2.3', '2.0'],
    contextNote:
      'Always keep your original 4.0 GPA on official forms when permitted. Only submit percentage equivalents when a scholarship, employer, or non-US portal explicitly requires a 0–100 figure.',
    faqs: [
      {
        question: 'What is a 3.5 GPA in percentage?',
        answer:
          'On a standard US unweighted scale, a 3.5 GPA sits halfway between B+ (3.3 · ~88%) and A− (3.7 · ~91%), corresponding to approximately 89–90%.',
      },
      {
        question: 'What is a 3.0 GPA in percentage?',
        answer:
          'A 3.0 GPA corresponds to a B letter grade, which equals roughly 83–86% on standard US college marking scales (often benchmarked around 85% as a midpoint).',
      },
      {
        question: 'Does a 4.0 GPA mean 100% on every exam?',
        answer:
          'No. At almost all US universities, any final grade between 93% and 100% (and at some schools 90%+) earns a full 4.0 grade point value for that course.',
      },
    ],
  },
  {
    slug: 'ects-to-us-gpa',
    path: '/gpa-converter/ects-to-us-gpa',
    from: 'ects',
    to: 'us-4',
    defaultValue: 'B',
    navLabel: 'ECTS Grade to US 4.0 GPA',
    title: 'European ECTS Grade to US 4.0 GPA Converter (2026)', // 52 chars
    description:
      'Convert European ECTS grades (A, B, C, D, E, FX, F) to US 4.0 GPA for 2026 admissions. Includes Bologna Process percentile table & equivalency guidance.', // 152 chars
    h1: 'European ECTS Grade to US 4.0 GPA Converter (2026)',
    quickAnswer:
      'European ECTS grades measure relative peer ranking rather than fixed percentages: ECTS A (top 10%) generally maps to 4.0 GPA, B (next 25%) to 3.7 (A−), C (next 30%) to 3.3 (B+), D (next 25%) to 2.7 (B−), and E (lowest 10% pass) to 2.0 (C). National grades remain authoritative.',
    tableSteps: ['A', 'B', 'C', 'D', 'E', 'FX'],
    contextNote:
      'Under the Bologna Process, ECTS letters complement national university marks (such as German 1.0–5.0 or Dutch 1–10) to help partner institutions compare cohort performance.',
    faqs: [
      {
        question: 'What is an ECTS B grade in US 4.0 GPA?',
        answer:
          'An ECTS B represents the next 25% of passing students behind the top 10% (A) and typically aligns with roughly 3.5–3.7 (A− / B+) on the US 4.0 GPA scale.',
      },
      {
        question: 'Do US universities accept ECTS grades alone without national marks?',
        answer:
          'Usually no. Admissions offices and credential evaluators require your original institutional transcript showing local numeric grades and credit weights alongside any ECTS grade table.',
      },
      {
        question: 'What is the difference between ECTS FX and F grades?',
        answer:
          'Both are failing grades (0.0 GPA). FX means some additional work or a retake is needed to reach a pass, while F indicates considerable further work is required.',
      },
    ],
  },
  {
    slug: 'france-20-point-to-us-gpa',
    path: '/gpa-converter/france-20-point-to-us-gpa',
    from: 'france-20',
    to: 'us-4',
    defaultValue: '15',
    navLabel: 'France 20-Pt to US 4.0 GPA',
    title: 'France 20-Point Grade to US 4.0 GPA Converter (2026)', // 53 chars
    description:
      'Convert France 20-point university grades (0–20) to US 4.0 GPA accurately. Includes 2026 Très Bien / Bien / Assez Bien conversion table and WES context.', // 149 chars
    h1: 'France 20-Point Scale to US 4.0 GPA Converter (2026)',
    quickAnswer:
      'French higher-education transcripts grade out of 20, where 10/20 is a pass and 18–20/20 is exceptionally rare. Typically, 16–20 (Très Bien) maps near 4.0 GPA, 14–15.9 (Bien) maps to 3.7 (A−), 12–13.9 (Assez Bien) maps to 3.0–3.3 (B/B+), and 10–11.9 (Passable) aligns near 2.0–2.7.',
    tableSteps: ['18', '16', '15', '14', '13', '12', '11', '10'],
    contextNote:
      'Avoid dividing French grades by 5 directly (e.g., 14/20 ≠ 2.8 GPA)—French grading compresses top marks heavily, so 14/20 represents strong graduate-level standing.',
    faqs: [
      {
        question: 'What is 14/20 in France on the US 4.0 GPA scale?',
        answer:
          'A 14/20 average earns the French mention "Bien" and is commonly evaluated around 3.5–3.7 (A−) on the US 4.0 GPA scale—well above the 3.0 minimum used by most US graduate schools.',
      },
      {
        question: 'Why shouldn’t I divide my French score out of 20 by 5?',
        answer:
          'Simple division treats 10/20 (a pass) as 2.0 and 15/20 as 3.0, severely undervaluing French academic rigour where scores above 16/20 are uncommon across universities and Grandes Écoles.',
      },
      {
        question: 'Do French Grandes Écoles report ECTS alongside 20-point grades?',
        answer:
          'Yes. Most accredited French universities, engineering schools, and business schools issue ECTS credits and grade distributions on the Diploma Supplement alongside /20 marks.',
      },
    ],
  },
  // Phase 2 Expansion (+12 high-search conversion pairs = 24 total)
  {
    slug: 'india-cgpa-to-uk-honours',
    path: '/gpa-converter/india-cgpa-to-uk-honours',
    from: 'india-10',
    to: 'uk-honours',
    defaultValue: '8.0',
    defaultIndiaPreset: 'cbse-9.5',
    navLabel: 'India CGPA to UK Honours',
    title: 'India CGPA to UK Honours Converter 2026: 1st, 2:1 & 2:2', // 55 chars
    description:
      'Convert India 10-point CGPA to UK Honours (First-Class, 2:1, 2:2, Third) for 2026 UK Master’s admissions. Includes CBSE ×9.5 & ×10 lookup tables.', // 146 chars
    h1: 'India 10-Point CGPA to UK Honours Converter (2026)',
    quickAnswer:
      'UK universities generally map Indian 10-point CGPA via your official percentage rule (CBSE ×9.5 or university ×10). A 7.0–7.5+ CGPA often satisfies UK 2:1 (Upper Second) requirements for taught Master’s entry, while 8.0–8.5+ aligns with First-Class Honours benchmarks depending on university tier and section rules.',
    tableSteps: ['9.5', '9.0', '8.5', '8.0', '7.5', '7.0', '6.5', '6.0'],
    contextNote:
      'UK Russell Group universities publish institution-specific Indian CGPA cutoffs (for instance, tier-1 IIT/NIT vs. state universities); always confirm on each university’s India entry-requirements page.',
    faqs: [
      {
        question: 'What Indian CGPA equals a UK 2:1 Honours degree?',
        answer:
          'Across most UK Master’s admissions pages, a UK 2:1 equivalent from India falls between 60%–65% (roughly 6.5–7.5 CGPA on a 10-point scale), with more selective Russell Group courses asking for 7.0–7.5+.',
      },
      {
        question: 'What Indian CGPA is considered equivalent to UK First-Class (1st)?',
        answer:
          'UK universities commonly benchmark a First-Class Honours equivalent from India around 70%–75%+ (approximately 7.5–8.5+ CGPA depending on whether your university uses ×9.5 or ×10).',
      },
      {
        question: 'Do UK universities accept a 3-year Indian Bachelor’s degree?',
        answer:
          'Many UK universities accept 3-year Bachelor’s degrees (B.A., B.Sc., B.Com., BCA) from accredited Indian institutions for taught Master’s entry when GPA/percentage thresholds are met.',
      },
    ],
  },
  {
    slug: 'india-cgpa-to-canada-4-0',
    path: '/gpa-converter/india-cgpa-to-canada-4-0',
    from: 'india-10',
    to: 'canada-4',
    defaultValue: '8.0',
    defaultIndiaPreset: 'cbse-9.5',
    navLabel: 'India CGPA to Canada 4.0',
    title: 'India CGPA to Canada 4.0 GPA Converter (2026 Table)', // 52 chars
    description:
      'Convert India 10-point CGPA to Canada 4.0 / 4.33 GPA instantly for 2026 Master’s & PGWP programmes. Includes CBSE ×9.5, ×10 & university cutoff guide.', // 148 chars
    h1: 'India 10-Point CGPA to Canada 4.0 GPA Converter (2026)',
    quickAnswer:
      'Canadian graduate schools convert Indian 10-point CGPA by translating your transcript percentage (using ×9.5 or your university’s official multiplier) into a 4.0 or 4.33 scale. Most research Master’s require at least a B average (3.0/4.0, roughly 7.0–7.5 CGPA), while UofT, UBC, and Waterloo often expect 8.0+.',
    tableSteps: ['9.5', '9.0', '8.5', '8.0', '7.5', '7.0', '6.5', '6.0'],
    contextNote:
      'Many Canadian universities evaluate strictly the final two years (last 60 credits) of your Indian undergraduate degree rather than only the cumulative 4-year CGPA.',
    faqs: [
      {
        question: 'Is 7.5 CGPA enough for a Master’s degree in Canada?',
        answer:
          'A 7.5 CGPA typically clears the minimum B (3.0/4.0) threshold at many Canadian universities and colleges, though top competitive CS/Data Science programmes often favour 8.0–8.5+ CGPA.',
      },
      {
        question: 'Do Canadian universities require WES evaluation from India?',
        answer:
          'Some Canadian universities accept sealed official transcripts directly, while others (and Express Entry immigration later) require a WES Canada ECA/course-by-course evaluation.',
      },
      {
        question: 'Does Canada use a 4.0 or 4.33 GPA scale?',
        answer:
          'Both exist! UofT, McGill, and Waterloo use a 4.0 scale, whereas SFU, Dalhousie, and York use 4.3/4.33 scales. Toggle the Canada Scale selector above to match your target university.',
      },
    ],
  },
  {
    slug: 'india-cgpa-to-australia-7-point',
    path: '/gpa-converter/india-cgpa-to-australia-7-point',
    from: 'india-10',
    to: 'australia-7',
    defaultValue: '7.5',
    defaultIndiaPreset: 'cbse-9.5',
    navLabel: 'India CGPA to Australia 7-Pt',
    title: 'India CGPA to Australia 7-Point GPA Converter (2026)', // 52 chars
    description:
      'Convert India 10-point CGPA to Australia 7-point GPA (HD 7, D 6, C 5, P 4) for Group of Eight & Australian Master’s entry in 2026. Free lookup table.', // 149 chars
    h1: 'India 10-Point CGPA to Australia 7-Point GPA Converter',
    quickAnswer:
      'Australian universities map Indian 10-point CGPA to the 7-point GPA scale (HD 7, D 6, C 5, P 4) using official percentage rules and institutional section tiers. Typically, 7.0–7.5 CGPA aligns near Credit (5.0 · 65–74%), while 8.0+ CGPA tracks toward Distinction (6.0 · 75–84%) or High Distinction.',
    tableSteps: ['9.5', '9.0', '8.5', '8.0', '7.5', '7.0', '6.5', '6.0'],
    contextNote:
      'Australia’s Group of Eight (Go8) universities apply different minimum percentage cutoffs for Section 1, 2, and 3 Indian universities—always verify the exact country entry guideline on each university’s website.',
    faqs: [
      {
        question: 'What is 7.5 CGPA in Australia’s 7-point GPA scale?',
        answer:
          'At ×9.5 (71.25%), 7.5 CGPA sits in the Credit band (~5.0–5.6 / 7.0), while under a ×10 rule (75%) it reaches Distinction (6.0 / 7.0), meeting most Australian Master’s admission cutoffs.',
      },
      {
        question: 'What GPA on the 7-point scale do Go8 Australian universities require?',
        answer:
          'Go8 Master’s programmes commonly require 5.0–5.5 / 7.0 (roughly 65–70%+ or 6.5–7.5+ Indian CGPA depending on the awarding university’s tier and academic discipline).',
      },
      {
        question: 'Does a 1-year backlog history affect Australian GPA conversion?',
        answer:
          'Backlogs do not change the mathematical formula itself, but some Australian universities count maximum backlog limits during admissions screening—verify institutional backlog policies separately.',
      },
    ],
  },
  {
    slug: 'us-gpa-to-german-grade',
    path: '/gpa-converter/us-gpa-to-german-grade',
    from: 'us-4',
    to: 'german',
    defaultValue: '3.5',
    navLabel: 'US 4.0 GPA to German Grade',
    title: 'US 4.0 GPA to German Grade Converter (Bavarian 2026)', // 53 chars
    description:
      'Convert US 4.0 GPA to the German 1.0–5.0 grading scale using the Modified Bavarian Formula. Customize pass threshold (1.0 or 2.0) with 2026 lookup table.', // 154 chars
    h1: 'US 4.0 GPA to German Grade Converter (Bavarian Formula)',
    quickAnswer:
      'Using the Modified Bavarian Formula with a 4.0 US maximum and 2.0 minimum degree-passing GPA, a 3.5 US GPA converts to roughly 1.7 (Gut/Sehr Gut), while 3.0 converts to 2.5 (Gut) and 4.0 equals 1.0. Adjust the minimum passing threshold above to match your US university’s graduation rule.',
    tableSteps: ['4.0', '3.7', '3.5', '3.3', '3.0', '2.7', '2.3', '2.0'],
    contextNote:
      'Some German universities use 1.0 (D) and others use 2.0 (C) as the minimum US passing GPA in the Bavarian denominator—that single choice materially shifts your converted German Note.',
    faqs: [
      {
        question: 'What is a 3.0 US GPA on the German grading scale?',
        answer:
          'With a 2.0 minimum graduation pass threshold on a 4.0 scale, 3.0 converts to 2.5 (Gut). With a 1.0 course-level pass threshold, 3.0 converts to 2.0 (Gut). Confirm which baseline your German university uses.',
      },
      {
        question: 'Is a 3.5 US GPA competitive for German public Master’s degrees?',
        answer:
          'Yes. Converting to approximately 1.5–1.7 on the German scale, a 3.5 US GPA comfortably clears standard 2.0–2.5 Master’s admission cutoffs across public German universities and TU9 institutes.',
      },
      {
        question: 'Do US applicants need APS certification for Germany?',
        answer:
          'No. APS certificate verification applies only to degrees from China, India, and Vietnam. US degree holders generally apply directly or via uni-assist with official transcripts.',
      },
    ],
  },
  {
    slug: 'us-gpa-to-uk-honours',
    path: '/gpa-converter/us-gpa-to-uk-honours',
    from: 'us-4',
    to: 'uk-honours',
    defaultValue: '3.5',
    navLabel: 'US 4.0 GPA to UK Honours',
    title: 'US 4.0 GPA to UK Honours Converter 2026: 1st, 2:1 & 2:2', // 55 chars
    description:
      'Convert US 4.0 GPA to UK Honours classifications (First-Class, 2:1, 2:2) for 2026 UK postgraduate applications. Free table for Oxford, UCL & Edinburgh.', // 150 chars
    h1: 'US 4.0 GPA to UK Honours Classification Converter (2026)',
    quickAnswer:
      'UK postgraduate admissions offices generally equate a US 3.7–4.0 GPA to a UK First-Class Honours (1st), a 3.3–3.6 GPA to an Upper Second-Class (2:1), and a 2.7–3.2 GPA to a Lower Second-Class (2:2). Top UK programmes (such as Oxbridge or LSE) often request 3.5–3.7+ GPA for direct entry.',
    tableSteps: ['4.0', '3.7', '3.5', '3.3', '3.0', '2.7', '2.3', '2.0'],
    contextNote:
      'UK admissions teams also weigh upper-division major coursework, GRE/GMAT scores (for economics and finance), and academic references alongside cumulative US GPA.',
    faqs: [
      {
        question: 'What US GPA equals a UK 2:1 for Master’s entry?',
        answer:
          'Most UK universities list 3.0–3.3 on a 4.0 US scale as their 2:1 equivalent, while highly competitive programmes at Oxford, Cambridge, LSE, or Imperial typically look for 3.5–3.7+.',
      },
      {
        question: 'What US GPA equals a UK First-Class Honours (1st)?',
        answer:
          'A cumulative US GPA of 3.7 or higher (especially 3.7–4.0 in major-related upper-level courses) is widely treated as equivalent to a UK First-Class Honours degree.',
      },
      {
        question: 'Can US students apply to UK Master’s with a 2.8 GPA?',
        answer:
          'Yes—many UK universities accept 2:2 equivalents (~2.7–3.0 GPA) on selected MSc/MA tracks or offer pre-Master’s pathways, especially when supported by relevant professional experience.',
      },
    ],
  },
  {
    slug: 'us-gpa-to-canada-4-0',
    path: '/gpa-converter/us-gpa-to-canada-4-0',
    from: 'us-4',
    to: 'canada-4',
    defaultValue: '3.5',
    navLabel: 'US 4.0 GPA to Canada 4.0',
    title: 'US 4.0 GPA to Canada 4.0 / 4.33 Converter (2026 Table)', // 54 chars
    description:
      'Convert US 4.0 GPA to Canadian 4.0 and 4.33 university scales instantly for 2026 graduate applications. Includes UofT, UBC, McGill & SFU reference guide.', // 151 chars
    h1: 'US 4.0 GPA to Canada GPA (4.0 / 4.33) Converter (2026)',
    quickAnswer:
      'A US 4.0 GPA maps 1:1 to standard Canadian 4.0 university scales (such as UofT, McGill, and Waterloo) from 0.0 to 4.0. If your target Canadian university uses a 4.3 or 4.33 scale (like SFU or Dalhousie), toggle the Canada Scale setting above—your A+ ceiling may adjust accordingly.',
    tableSteps: ['4.0', '3.7', '3.5', '3.3', '3.0', '2.7', '2.3', '2.0'],
    contextNote:
      'Most Canadian graduate faculties calculate admission GPA primarily across the final 60 semester credits (junior and senior years) rather than freshman courses.',
    faqs: [
      {
        question: 'Do US students need to convert a 4.0 GPA when applying to Canada?',
        answer:
          'Usually no for 4.0-scale Canadian universities, since both use an unweighted 4.0 ceiling. Only self-report conversions when a Canadian portal specifically requests a 4.33 or percentage equivalent.',
      },
      {
        question: 'What US GPA is required for top Canadian graduate schools?',
        answer:
          'Minimum admission standards usually start at 3.0/4.0 (B) in the final two years, while competitive cohorts at UofT, UBC, McGill, and Waterloo typically range from 3.5 to 3.8+.',
      },
      {
        question: 'How does an A+ on a US transcript convert on a 4.33 Canadian scale?',
        answer:
          'At Canadian schools using 4.33, an A+ carries 4.33 grade points, whereas unweighted US scales cap A+ at 4.0. Official admissions offices recalculate strictly from your letter grades.',
      },
    ],
  },
  {
    slug: 'german-grade-to-us-gpa',
    path: '/gpa-converter/german-grade-to-us-gpa',
    from: 'german',
    to: 'us-4',
    defaultValue: '1.7',
    navLabel: 'German Grade to US 4.0 GPA',
    title: 'German Grade to US 4.0 GPA Converter (2026 Scale Table)', // 55 chars
    description:
      'Convert German university grades (1.0–5.0 Note) to US 4.0 GPA instantly. Includes Sehr Gut, Gut & Befriedigend lookup table for 2026 US applications.', // 150 chars
    h1: 'German Grade (1.0–5.0) to US 4.0 GPA Converter (2026)',
    quickAnswer:
      'Because Germany uses an inverted scale (1.0 best, 4.0 minimum pass), a German 1.0–1.5 (Sehr Gut) converts near 3.7–4.0 on the US 4.0 GPA scale, 1.6–2.5 (Gut) maps around 3.0–3.7, and 2.6–3.5 (Befriedigend) aligns near 2.0–3.0. Scores above 4.0 represent non-passing grades (0.0 GPA).',
    tableSteps: ['1.0', '1.3', '1.7', '2.0', '2.3', '2.7', '3.0', '3.7'],
    contextNote:
      'German grade distributions rarely award 1.0 uniformly; US graduate schools recognize that a 1.7–2.0 (Gut) represents strong upper-tier academic standing.',
    faqs: [
      {
        question: 'What is a 2.0 German grade in US 4.0 GPA?',
        answer:
          'A German 2.0 ("Gut") generally maps to approximately 3.3 on the US 4.0 GPA scale (B+ average), satisfying most US graduate school 3.0 minimum requirements comfortably.',
      },
      {
        question: 'What is a 1.3 German grade on the US 4.0 scale?',
        answer:
          'A 1.3 ("Sehr Gut") represents outstanding German academic performance and is typically evaluated around 3.8–4.0 (A / A−) by US graduate admissions offices and WES.',
      },
      {
        question: 'Why does a higher German number mean a lower US GPA?',
        answer:
          'Germany’s grading scale runs inversely: 1.0 is the highest possible score ("Sehr Gut"), 4.0 is the lowest passing grade ("Ausreichend"), and 5.0 means fail.',
      },
    ],
  },
  {
    slug: 'german-grade-to-percentage',
    path: '/gpa-converter/german-grade-to-percentage',
    from: 'german',
    to: 'percentage',
    defaultValue: '1.7',
    navLabel: 'German Grade to Percentage',
    title: 'German Grade to Percentage Converter (Inverse Bavarian)', // 55 chars
    description:
      'Convert German 1.0–5.0 grades back to percentage (0–100%) using the Inverse Modified Bavarian Formula. Customize Nmax & Nmin with 2026 lookup table.', // 149 chars
    h1: 'German Grade (1.0–5.0) to Percentage Converter (2026)',
    quickAnswer:
      'Using the Inverse Modified Bavarian Formula with 100% max and 40% min passing marks, a German 1.0 equals 100%, 1.5 equals 90%, 2.0 equals 80%, 2.5 equals 70%, 3.0 equals 60%, and 4.0 equals 40%. Adjust your home university’s passing threshold above to refine the exact percentage equivalent.',
    tableSteps: ['1.0', '1.3', '1.7', '2.0', '2.3', '2.7', '3.0', '3.7'],
    contextNote:
      'Use this inverse calculation when submitting a German degree to scholarship portals, employers, or universities outside Europe that require a 0–100 percentage estimate.',
    faqs: [
      {
        question: 'What percentage is a German 1.7 grade?',
        answer:
          'With a 100% maximum and 40% passing baseline, a German 1.7 converts to roughly 86%. With a 50% passing baseline, 1.7 converts closer to 88.3%.',
      },
      {
        question: 'What is a German 2.5 in percentage?',
        answer:
          'Using the 40% passing baseline, a German 2.5 ("Gut") sits right at 70%. Using a 50% passing baseline, it corresponds to 75%.',
      },
      {
        question: 'Should I submit my original German 1.0–4.0 grade alongside percentage?',
        answer:
          'Yes. Always enter or attach your official German transcript grade (e.g., 1.7 gut) and explain that 1.0 is the highest score and 4.0 is the passing floor.',
      },
    ],
  },
  {
    slug: 'china-100-point-to-us-gpa',
    path: '/gpa-converter/china-100-point-to-us-gpa',
    from: 'china-100',
    to: 'us-4',
    defaultValue: '85',
    navLabel: 'China 100-Pt to US 4.0 GPA',
    title: 'China 100-Point Grade to US 4.0 GPA Converter (2026)', // 53 chars
    description:
      'Convert Chinese university 100-point marks (60–100) to US 4.0 GPA accurately for 2026 Master’s & PhD admissions. Includes PKU/WES reference lookup table.', // 151 chars
    h1: 'China 100-Point Scale to US 4.0 GPA Converter (2026)',
    quickAnswer:
      'On standard Chinese-to-US university mappings, a 90–100 score equals 4.0 (A), 85–89 equals 3.7 (A−/B+), 82–84 equals 3.3 (B+), 78–81 equals 3.0 (B), and 60 is the minimum pass (1.0). Because PKU, Tsinghua, and Fudan apply distinct internal formulas, always check your official transcript scale.',
    tableSteps: ['95', '90', '85', '80', '75', '70', '65', '60'],
    contextNote:
      'You can toggle the China Scale selector above between 100-Point and 4.0 GPA modes. US graduate schools generally evaluate Chinese 85%+ averages as strongly competitive.',
    faqs: [
      {
        question: 'What is 85/100 in China on the US 4.0 GPA scale?',
        answer:
          'An 85/100 average from an accredited Chinese university commonly maps near 3.5–3.7 on the US 4.0 scale under standard WES and US graduate admissions benchmarks.',
      },
      {
        question: 'Do Chinese universities use the exact same 4.0 conversion formula?',
        answer:
          'No. Peking University (PKU), Tsinghua, Fudan, and Shanghai Jiao Tong each publish distinct GPA curves. US admissions offices recalculate directly from your 100-point course marks.',
      },
      {
        question: 'What minimum score from China meets a US 3.0 GPA cutoff?',
        answer:
          'Generally, a weighted average of roughly 78–80 / 100 (B average) clears a US 3.0 minimum threshold, though competitive STEM and MBA cohorts typically average 85–90+.',
      },
    ],
  },
  {
    slug: 'china-100-point-to-german-grade',
    path: '/gpa-converter/china-100-point-to-german-grade',
    from: 'china-100',
    to: 'german',
    defaultValue: '85',
    navLabel: 'China 100-Pt to German Grade',
    title: 'China 100-Point to German Grade Calculator (2026 Table)', // 55 chars
    description:
      'Convert China 100-point university grades to the German 1.0–5.0 scale using the Modified Bavarian Formula (Nmax=100, Nmin=60). Includes APS reminders.', // 149 chars
    h1: 'China 100-Point to German Grade Converter (Bavarian Formula)',
    quickAnswer:
      'With China’s standard 100-point maximum and 60-point minimum pass, the Modified Bavarian Formula gives: Grade = 1 + 3 × ((100 − Score) / 40). Accordingly, 90/100 equals 1.7 (truncated), 85/100 equals 2.1 (Gut), and 80/100 equals 2.5 (Gut)—widely competitive for German public Master’s entry.',
    tableSteps: ['95', '90', '85', '80', '75', '70', '65', '60'],
    contextNote:
      'Set Minimum Passing Score (Nmin) to 60 for standard Chinese undergraduate transcripts. Applicants holding Chinese degrees must also complete APS Beijing verification before applying to German universities.',
    faqs: [
      {
        question: 'What is 85/100 in China on the German grading scale?',
        answer:
          'Using Nmax = 100 and Nmin = 60 in the Modified Bavarian Formula, 85/100 gives 1 + 3 × (15 / 40) = 2.125, which uni-assist typically truncates to 2.1 (Gut).',
      },
      {
        question: 'What Chinese score corresponds to a German 2.5 cutoff?',
        answer:
          'An average of 80/100 produces exactly 2.5 on the German scale (1 + 3 × 20/40 = 2.5), meeting the baseline cutoff of many public German Master’s programmes.',
      },
      {
        question: 'Do Chinese applicants need APS before applying to Germany?',
        answer:
          'Yes. Chinese degree holders generally need an APS certificate issued by the Akademische Prüfstelle (aps.org.cn) in addition to official transcripts and language proofs.',
      },
    ],
  },
  {
    slug: 'uk-first-class-to-german-grade',
    path: '/gpa-converter/uk-first-class-to-german-grade',
    from: 'uk-honours',
    to: 'german',
    defaultValue: '1st',
    navLabel: 'UK First-Class to German Grade',
    title: 'UK First-Class Honours to German Grade Converter (2026)', // 55 chars
    description:
      'Convert UK First-Class (1st), 2:1 & 2:2 Honours to the German 1.0–5.0 grading scale for 2026 Master’s applications in Germany. Free Bavarian table.', // 148 chars
    h1: 'UK First-Class Honours (1st) to German Grade Converter',
    quickAnswer:
      'German universities evaluate UK Honours classifications using the Modified Bavarian Formula against the UK marking scale (typically 40% minimum pass, max often benchmarked at 70%–100% by university policy). A First-Class Honours (70%+) commonly maps around 1.0–1.5 (Sehr Gut), while a 2:1 maps near 1.7–2.3.',
    tableSteps: ['1st', '2:1', '2:2', '3rd', 'Pass'],
    contextNote:
      'Because UK grading rarely reaches 100%, many German admissions offices cap Nmax at 75%–85% (rather than 100%) so British First-Class degrees convert fairly.',
    faqs: [
      {
        question: 'What is a UK First-Class (70%+) on the German grading scale?',
        answer:
          'When German universities apply the realistic UK upper-band ceiling, a First-Class Honours (70%+) commonly converts to 1.0–1.5 (Sehr Gut)—eligible for top TU9 and Excellence universities.',
      },
      {
        question: 'Does a UK 2:1 meet German Master’s 2.5 grade requirements?',
        answer:
          'Yes. A UK Upper Second-Class (2:1, 60–69%) generally maps around 1.7–2.3 on the German scale, comfortably clearing typical 2.5 Master’s admission cutoffs.',
      },
      {
        question: 'Why do German universities adjust Nmax for UK degrees?',
        answer:
          'Under UK university conventions, 70% already represents First-Class excellence and marks above 85% are exceptional—so setting Nmax = 100 can unfairly distort UK graduates’ converted notes.',
      },
    ],
  },
  {
    slug: 'france-20-point-to-german-grade',
    path: '/gpa-converter/france-20-point-to-german-grade',
    from: 'france-20',
    to: 'german',
    defaultValue: '15',
    navLabel: 'France 20-Pt to German Grade',
    title: 'France 20-Point to German Grade Converter (2026 Table)', // 54 chars
    description:
      'Convert France 20-point grades (0–20) to the German 1.0–5.0 scale via the Modified Bavarian Formula (Nmax=20, Nmin=10). Includes Très Bien & Bien guide.', // 152 chars
    h1: 'France 20-Point Scale to German Grade Converter (2026)',
    quickAnswer:
      'Applying the Modified Bavarian Formula to France’s 20-point scale (Nmax = 20, Nmin = 10): Grade = 1 + 3 × ((20 − Note) / 10). Thus, 16/20 (Très Bien) converts to 2.2 (Gut), 15/20 to 2.5 (Gut), and 14/20 (Bien) to 2.8—though some universities adjust Nmax to 16–18 for realistic French grading.',
    tableSteps: ['18', '16', '15', '14', '13', '12', '11', '10'],
    contextNote:
      'Tip: Because French universities rarely award 19–20/20, enter a custom Nmax (e.g., 16 or 18) if your target German university uses a documented realistic-maximum conversion table.',
    faqs: [
      {
        question: 'What is 14/20 (Bien) on the German grading scale?',
        answer:
          'Using the strict mathematical scale (Nmax = 20, Nmin = 10), 14/20 gives 2.8 (Befriedigend). If the German institution caps the practical French max at 16–18, 14/20 converts closer to 1.7–2.2 (Gut).',
      },
      {
        question: 'What French grade equals a German 2.5?',
        answer:
          'Under Nmax = 20 and Nmin = 10, a 15/20 average produces exactly 2.5 (Gut). Under a realistic Nmax = 18 table, roughly 14/20 already achieves 2.5.',
      },
      {
        question: 'Are French Licence/Master ECTS credits automatically recognized in Germany?',
        answer:
          'Both France and Germany operate inside the Bologna Process (ECTS), so credit transfer and degree recognition are streamlined—though subject-specific credit prerequisites still apply.',
      },
    ],
  },
];

export const GPA_PAIRS_BY_SLUG: Record<string, GpaPairPageMeta> = Object.fromEntries(
  GPA_PAIR_PAGES.map((p) => [p.slug, p])
);

export const GPA_DESTINATION_GROUPS: Array<{
  heading: string;
  subtitle: string;
  slugs: string[];
}> = [
  {
    heading: 'United States (US 4.0 GPA)',
    subtitle: 'Convert international CGPA, percentages, UK Honours, ECTS, and national marks to US 4.0.',
    slugs: [
      'india-cgpa-to-us-gpa',
      'percentage-to-us-4-0-gpa',
      'uk-first-class-to-us-gpa',
      'uk-2-1-to-us-gpa',
      'australia-7-point-to-us-4-0',
      'canada-percentage-to-us-gpa',
      'ects-to-us-gpa',
      'france-20-point-to-us-gpa',
      'china-100-point-to-us-gpa',
      'german-grade-to-us-gpa',
    ],
  },
  {
    heading: 'Germany (1.0–5.0 Bavarian Formula)',
    subtitle: 'Calculate German admission grades with customizable max and minimum passing scores.',
    slugs: [
      'percentage-to-german-grade',
      'india-cgpa-to-german-grade',
      'us-gpa-to-german-grade',
      'china-100-point-to-german-grade',
      'uk-first-class-to-german-grade',
      'france-20-point-to-german-grade',
    ],
  },
  {
    heading: 'United Kingdom (Honours Classifications)',
    subtitle: 'Map Indian 10-point CGPA and US 4.0 GPA to First-Class, 2:1, and 2:2 bands.',
    slugs: ['india-cgpa-to-uk-honours', 'us-gpa-to-uk-honours'],
  },
  {
    heading: 'Canada (4.0 / 4.33 GPA)',
    subtitle: 'Translate Indian CGPA and US 4.0 GPA to Canadian graduate scales.',
    slugs: ['india-cgpa-to-canada-4-0', 'us-gpa-to-canada-4-0'],
  },
  {
    heading: 'Australia (7-Point GPA)',
    subtitle: 'Compare Indian CGPA against Australian HD/D/C/P 7-point descriptors.',
    slugs: ['india-cgpa-to-australia-7-point'],
  },
  {
    heading: 'India & Global Percentage (0–100%)',
    subtitle: 'Convert CGPA, US 4.0 GPA, and German grades into universal percentages.',
    slugs: ['india-cgpa-to-percentage', 'us-gpa-to-percentage', 'german-grade-to-percentage'],
  },
];

export function getRelatedGpaPairs(currentSlug: string, limit = 4): GpaPairPageMeta[] {
  const current = GPA_PAIRS_BY_SLUG[currentSlug];
  if (!current) return GPA_PAIR_PAGES.slice(0, limit);

  const reverse = GPA_PAIR_PAGES.find(
    (p) => p.slug !== currentSlug && p.from === current.to && p.to === current.from
  );
  const sameTo = GPA_PAIR_PAGES.filter(
    (p) => p.slug !== currentSlug && p.slug !== reverse?.slug && p.to === current.to
  );
  const sameFrom = GPA_PAIR_PAGES.filter(
    (p) =>
      p.slug !== currentSlug &&
      p.slug !== reverse?.slug &&
      p.to !== current.to &&
      p.from === current.from
  );

  const picked: GpaPairPageMeta[] = [];
  if (reverse) picked.push(reverse);
  for (const item of [...sameTo, ...sameFrom, ...GPA_PAIR_PAGES]) {
    if (picked.length >= limit) break;
    if (item.slug === currentSlug || picked.some((x) => x.slug === item.slug)) continue;
    picked.push(item);
  }
  return picked.slice(0, limit);
}

// --- Phase 3: Global Grading Scales Comparison Matrix ---

export const GPA_MATRIX_SEO = {
  path: '/gpa-converter/global-grading-scales-comparison',
  navLabel: 'Compare All 10 Grading Scales',
  title: 'Global Grading Scales Comparison Matrix 2026: 10 Systems', // 56 chars
  description:
    'Compare 10 university grading scales side by side: US 4.0, India CGPA, UK Honours, German 1.0–5.0, Canada, Australia 7-pt, ECTS, France & China for 2026.', // 153 chars
  h1: 'Global University Grading Scales Comparison Matrix (2026)',
  quickAnswer:
    'Compare ten major academic grading systems side by side—US 4.0, India 10-point CGPA, percentage, UK Honours, German Modified Bavarian (1.0–5.0), Canada 4.0/4.33, Australia 7-point, European ECTS, France 20-point, and China 100-point—aligned across five equivalent performance bands from First-Class / Exceptional through Pass and Fail.',
  faqs: [
    {
      question: 'Why do identical percentage marks map differently across countries?',
      answer:
        'Each country sets distinct marking distributions and passing floors. For instance, 70% earns First-Class Honours in the UK, Credit/Distinction borderline in Australia, and roughly C− (1.7) under a strict domestic US rubric—so universities always interpret marks inside their originating grading system.',
    },
    {
      question: 'Which scale in this matrix runs from lowest number (best) to highest?',
      answer:
        'Germany’s Modified Bavarian academic scale is inverted: 1.0 (Sehr Gut) is the highest possible grade, 4.0 (Ausreichend) is the minimum passing grade, and 5.0 represents a fail. The other nine scales listed increase as academic performance rises.',
    },
    {
      question: 'Can I submit this comparison matrix in place of an official transcript evaluation?',
      answer:
        'No. This matrix is an indicative study-abroad reference compiled from widely published equivalence bands. Always submit your original transcript; official course-by-course evaluations are performed by universities or agencies like WES, ECE, Scholaro, or uni-assist.',
    },
  ] as [GpaFaqItem, GpaFaqItem, GpaFaqItem],
};

export interface GlobalGradingMatrixRow {
  id: GradeSystemId;
  system: string;
  region: string;
  scaleRange: string;
  direction: 'Higher is better' | 'Lower is better';
  exceptional: string; // First-Class / Summa
  veryGood: string; // Upper Second / 2:1
  good: string; // Lower Second / 2:2
  pass: string; // Satisfactory / Pass
  fail: string; // Non-passing
  converterPath: string;
  note: string;
}

export const GLOBAL_GRADING_MATRIX_ROWS: GlobalGradingMatrixRow[] = [
  {
    id: 'us-4',
    system: 'US 4.0 GPA',
    region: 'United States',
    scaleRange: '0.0 – 4.0 (A+ to F)',
    direction: 'Higher is better',
    exceptional: '3.7 – 4.0 (A / A−)',
    veryGood: '3.3 – 3.69 (B+)',
    good: '2.7 – 3.29 (B / B−)',
    pass: '1.0 – 2.69 (D to C+)',
    fail: '0.0 (F · <60%)',
    converterPath: '/gpa-converter/us-gpa-to-percentage',
    note: 'Most graduate programmes set a 3.0 minimum; weighted AP/IB high-school GPAs are recalculated unweighted.',
  },
  {
    id: 'india-10',
    system: 'India 10-Point CGPA',
    region: 'India',
    scaleRange: '0.0 – 10.0',
    direction: 'Higher is better',
    exceptional: '8.5 – 10.0 (O / A+)',
    veryGood: '7.5 – 8.49 (A · Distinction)',
    good: '6.5 – 7.49 (B+ / First Class)',
    pass: '4.0 – 6.49 (Pass / Second)',
    fail: '< 4.0 (varies 4.0–5.0)',
    converterPath: '/gpa-converter/india-cgpa-to-us-gpa',
    note: 'Check transcript back page first: CBSE/AICTE uses ×9.5, while many engineering universities mandate ×10.',
  },
  {
    id: 'percentage',
    system: 'Percentage (%)',
    region: 'India / Global',
    scaleRange: '0 – 100%',
    direction: 'Higher is better',
    exceptional: '90 – 100% (US) / 75%+ (UK/IN)',
    veryGood: '80 – 89% (US) / 65–74% (Intl)',
    good: '70 – 79% (US) / 55–64% (Intl)',
    pass: '40 – 69% (system-dependent)',
    fail: '< 40% to < 60%',
    converterPath: '/gpa-converter/percentage-to-us-4-0-gpa',
    note: 'Cutoffs depend heavily on whether the originating system passes at 40% (UK/India), 50% (AU/CA), or 60% (US/CN).',
  },
  {
    id: 'uk-honours',
    system: 'UK Honours',
    region: 'United Kingdom',
    scaleRange: '1st, 2:1, 2:2, 3rd, Fail',
    direction: 'Higher is better',
    exceptional: '1st Class (70 – 100%)',
    veryGood: '2:1 Upper Second (60 – 69%)',
    good: '2:2 Lower Second (50 – 59%)',
    pass: '3rd / Pass (35 – 49%)',
    fail: '< 35% (Fail)',
    converterPath: '/gpa-converter/uk-first-class-to-us-gpa',
    note: 'UK marking rarely exceeds 80–85%, so a 2:1 (60–69%) is widely valued near US 3.3–3.7 GPA.',
  },
  {
    id: 'german',
    system: 'German Modified Bavarian',
    region: 'Germany / Austria',
    scaleRange: '1.0 (Best) – 5.0 (Fail)',
    direction: 'Lower is better',
    exceptional: '1.0 – 1.5 (Sehr Gut)',
    veryGood: '1.6 – 2.5 (Gut)',
    good: '2.6 – 3.5 (Befriedigend)',
    pass: '3.6 – 4.0 (Ausreichend)',
    fail: '4.1 – 5.0 (Nicht bestanden)',
    converterPath: '/gpa-converter/percentage-to-german-grade',
    note: 'Calculated as 1 + 3 × ((Nmax − Nd)/(Nmax − Nmin)); uni-assist typically truncates after 1 decimal.',
  },
  {
    id: 'canada-4',
    system: 'Canada GPA (4.0 / 4.33)',
    region: 'Canada',
    scaleRange: '0.0 – 4.0 or 4.33',
    direction: 'Higher is better',
    exceptional: '3.7 – 4.0 / 4.33 (A− to A+)',
    veryGood: '3.3 – 3.69 (B+)',
    good: '2.7 – 3.29 (B / B−)',
    pass: '1.0 – 2.69 (D to C+)',
    fail: '0.0 (F)',
    converterPath: '/gpa-converter/canada-percentage-to-us-gpa',
    note: 'UofT/McGill/Waterloo use 4.0; SFU/Dalhousie/York use 4.3–4.33. US schools cap A+ at 4.0.',
  },
  {
    id: 'australia-7',
    system: 'Australia 7-Point GPA',
    region: 'Australia',
    scaleRange: '0.0 – 7.0 (HD to F)',
    direction: 'Higher is better',
    exceptional: '7.0 · HD (85 – 100%)',
    veryGood: '6.0 – 6.9 · D (75 – 84%)',
    good: '5.0 – 5.9 · C (65 – 74%)',
    pass: '4.0 – 4.9 · P (50 – 64%)',
    fail: '0.0 – 3.9 · F (<50%)',
    converterPath: '/gpa-converter/australia-7-point-to-us-4-0',
    note: 'Pass begins at 4.0 rather than 1.0, so never divide linearly by 7 to estimate US 4.0 GPA.',
  },
  {
    id: 'ects',
    system: 'European ECTS',
    region: 'EU / EEA (Bologna)',
    scaleRange: 'A, B, C, D, E, FX, F',
    direction: 'Higher is better',
    exceptional: 'A (Top 10% of passers)',
    veryGood: 'B (Next 25%)',
    good: 'C (Next 30%)',
    pass: 'D / E (Lowest 35% pass)',
    fail: 'FX / F (Fail)',
    converterPath: '/gpa-converter/ects-to-us-gpa',
    note: 'Relative cohort ranking designed to accompany national university grades, never replace them.',
  },
  {
    id: 'france-20',
    system: 'France 20-Point Scale',
    region: 'France',
    scaleRange: '0 – 20',
    direction: 'Higher is better',
    exceptional: '16 – 20 (Très Bien)',
    veryGood: '14 – 15.9 (Bien)',
    good: '12 – 13.9 (Assez Bien)',
    pass: '10 – 11.9 (Passable)',
    fail: '0 – 9.9 (Ajourné)',
    converterPath: '/gpa-converter/france-20-point-to-us-gpa',
    note: '18–20/20 is exceptionally rare; 14–16/20 represents strong graduate-level academic standing.',
  },
  {
    id: 'china-100',
    system: 'China 100-Point Scale',
    region: 'China',
    scaleRange: '0 – 100 (or 0 – 4.0)',
    direction: 'Higher is better',
    exceptional: '90 – 100 (A · ~4.0)',
    veryGood: '85 – 89 (B+/A− · ~3.7)',
    good: '78 – 84 (B · ~3.0–3.3)',
    pass: '60 – 77 (Pass · ~1.0–2.7)',
    fail: '< 60 (Fail)',
    converterPath: '/gpa-converter/china-100-point-to-us-gpa',
    note: 'PKU, Tsinghua, and Fudan apply distinct internal 4.0 curves; 60 is the standard pass floor.',
  },
];


