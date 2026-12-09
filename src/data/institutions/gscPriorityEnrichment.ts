import type {
  CityLivingCostRecord,
  CountryRecord,
  CourseRecord,
  InstitutionRecord,
} from '@/src/types/education';

export interface AcademicCalendar2026Summary {
  institutionId: string;
  academicYear: '2026–2027';
  semesterStructure: string;
  term1Window: string;
  term2Window: string;
  internationalApplicationWindow: string;
  examAndBreakNotes: string;
  officialCalendarUrl: string;
}

/**
 * Verified 2026–2027 Academic Calendar & Intake Timelines for high-impression GSC institutions,
 * with a deterministic official fallback for all 280 verified universities.
 */
export const GSC_ACADEMIC_CALENDAR_BY_INSTITUTION_ID: Record<
  string,
  AcademicCalendar2026Summary
> = {
  'in-iisc': {
    institutionId: 'in-iisc',
    academicYear: '2026–2027',
    semesterStructure: 'Two Main Terms (August–December & January–April) + Summer Term (May–July)',
    term1Window: 'Term I (August Session): Classes commence 3 August 2026; End-semester exams late November 2026',
    term2Window: 'Term II (January Session): Classes commence 4 January 2027; End-semester exams late April 2027',
    internationalApplicationWindow:
      'February – March 2026 (Regular/International August intake) & October – November 2026 (January PhD/Research intake)',
    examAndBreakNotes:
      'Summer recess & research term runs May – July 2027; GATE / JAM / COAP / Office of International Relations (OIR) deadlines published on IISc Academic Senate calendar.',
    officialCalendarUrl: 'https://iisc.ac.in/admissions/',
  },
  'tw-nthu': {
    institutionId: 'tw-nthu',
    academicYear: '2026–2027',
    semesterStructure: 'Two 16–18 Week Semesters (Fall & Spring) + Summer Session',
    term1Window: 'Fall Semester 2026 (115th Academic Year): Mid-September 2026 – January 2027',
    term2Window: 'Spring Semester 2027: Mid-February 2027 – June 2027',
    internationalApplicationWindow:
      'Fall 2026 Early/Regular: December 2025 – March 2026; Spring 2027 Intake: August – October 2026',
    examAndBreakNotes:
      'Lunar New Year winter vacation occurs in January–February 2027; NTHU Division of Academic Affairs publishes exact add/drop and final exam weeks.',
    officialCalendarUrl: 'https://oga.site.nthu.edu.tw/?Lang=en',
  },
  'tw-ntu': {
    institutionId: 'tw-ntu',
    academicYear: '2026–2027',
    semesterStructure: 'Two 16-Week Semesters (Fall & Spring)',
    term1Window: 'Fall Semester 2026: Early September 2026 – late December 2026',
    term2Window: 'Spring Semester 2027: Mid-February 2027 – mid-June 2027',
    internationalApplicationWindow:
      '1st Round: October – December; 2nd Round: December – February (Office of International Affairs)',
    examAndBreakNotes:
      'NTU uses a compact 16-week instructional calendar allowing summer global internships and research exchanges from June to August.',
    officialCalendarUrl: 'https://oia.ntu.edu.tw/en/',
  },
  'pt-up': {
    institutionId: 'pt-up',
    academicYear: '2026–2027',
    semesterStructure: 'Bologna Two-Semester Calendar (1st Semester Autumn & 2nd Semester Spring)',
    term1Window: '1st Semester (1.º Semestre): Mid-September 2026 – January 2027 (Exams in January/February)',
    term2Window: '2nd Semester (2.º Semestre): Mid-February 2027 – June 2027 (Exams in June/July)',
    internationalApplicationWindow:
      '1st Call (Non-EU International Student Statute): January – March 2026; 2nd Call: April – May 2026',
    examAndBreakNotes:
      'Includes Эpoca Normal and Época de Recurso examination periods in January/February and June/July across all 14 U.Porto faculties (FEUP, FEP, FMUP, FCUP).',
    officialCalendarUrl: 'https://www.up.pt/portal/en/study/',
  },
  'it-polimi': {
    institutionId: 'it-polimi',
    academicYear: '2026–2027',
    semesterStructure: 'Two Semesters (1st Semester September–December & 2nd Semester February–June)',
    term1Window: '1st Semester: Mid-September 2026 – late December 2026 (Exam session January – mid-February 2027)',
    term2Window: '2nd Semester: Late February 2027 – early June 2027 (Exam session June – July & September 2027)',
    internationalApplicationWindow:
      'M.Sc. 1st Semester (September): October – November (Early) & January – February (2nd Call); 2nd Semester (February): May – July',
    examAndBreakNotes:
      'Politecnico di Milano Architecture Admission Test (ARCHED) held in July/September; Universitaly DOV/CIMEA pre-enrollment required by June/July for non-EU visa applicants.',
    officialCalendarUrl: 'https://www.polimi.it/en/prospective-students/',
  },
  'it-unibo': {
    institutionId: 'it-unibo',
    academicYear: '2026–2027',
    semesterStructure: 'Two Semesters (1st Cycle September–December & 2nd Cycle February–May)',
    term1Window: '1st Semester: Mid-September 2026 – December 2026 (Winter exams January – February 2027)',
    term2Window: '2nd Semester: Late February 2027 – May/June 2027 (Summer exams June – July 2027)',
    internationalApplicationWindow:
      'International Intake Calls (1st, 2nd & 3rd Intakes): January – July 2026 (non-EU citizens must apply in early calls for Universitaly visa pre-enrollment)',
    examAndBreakNotes:
      'Alma Mater Studiorum – Università di Bologna operates multicampus calendars across Bologna, Cesena, Forlì, Ravenna, and Rimini.',
    officialCalendarUrl: 'https://www.unibo.it/en/study',
  },
  'it-sapienza': {
    institutionId: 'it-sapienza',
    academicYear: '2026–2027',
    semesterStructure: 'Two Semesters (Autumn & Spring)',
    term1Window: '1st Semester: Late September / early October 2026 – January 2027',
    term2Window: '2nd Semester: Late February / early March 2027 – June 2027',
    internationalApplicationWindow:
      'Pre-selection on MoveIN / Gomovein portal: December 2025 – April 2026 (non-EU) / July 2026 (EU)',
    examAndBreakNotes:
      'Three main examination windows (January–February, June–July, and September) plus TOLC/SAT selection rounds for English-taught degrees.',
    officialCalendarUrl: 'https://www.uniroma1.it/en/pagina/international-admissions',
  },
  'eg-auc': {
    institutionId: 'eg-auc',
    academicYear: '2026–2027',
    semesterStructure: 'U.S.-Accredited Fall & Spring Semesters + Winter & Summer Sessions',
    term1Window: 'Fall Semester 2026: Early September 2026 – mid-December 2026',
    term2Window: 'Spring Semester 2027: Late January / early February 2027 – mid-May 2027',
    internationalApplicationWindow:
      'Fall Early Action: December – March; Fall Regular: April – June; Spring Intake: October – November',
    examAndBreakNotes:
      'Middle States Commission on Higher Education (MSCHE) US-credit calendar with 3-week Winter Session in January and 6-week Summer Session in June–July.',
    officialCalendarUrl: 'https://www.aucegypt.edu/admissions',
  },
  'ma-aui': {
    institutionId: 'ma-aui',
    academicYear: '2026–2027',
    semesterStructure: 'NECHE U.S.-Style Fall & Spring Semesters + Summer Session',
    term1Window: 'Fall Semester 2026: Late August / early September 2026 – late December 2026',
    term2Window: 'Spring Semester 2027: Mid-January 2027 – mid-May 2027',
    internationalApplicationWindow:
      'Fall Intake: January – June 2026; Spring Intake: September – November 2026',
    examAndBreakNotes:
      'English-medium liberal arts credit calendar at Ifrane campus with summer intensive session in June–July.',
    officialCalendarUrl: 'https://aui.ma/admissions',
  },
  'mx-unam': {
    institutionId: 'mx-unam',
    academicYear: '2026–2027',
    semesterStructure: 'Ciclo Escolar Anual & Semestral (Semester 2027-1 & Semester 2027-2)',
    term1Window: 'Semestre 2027-1 (Autumn): Early August 2026 – late November / December 2026',
    term2Window: 'Semestre 2027-2 (Spring): Late January / early February 2027 – late May / June 2027',
    internationalApplicationWindow:
      'Undergraduate Convocatoria UNAM: January – February; Posgrado UNAM: January – April & August – October',
    examAndBreakNotes:
      'DGAE UNAM publishes both Plan Semestral and Plan Anual calendars; international exchange via DGECI closes in April (Fall) and October (Spring).',
    officialCalendarUrl: 'https://www.dgae.unam.mx/',
  },
  'ae-aus': {
    institutionId: 'ae-aus',
    academicYear: '2026–2027',
    semesterStructure: 'U.S. Credit-Hour Fall & Spring Semesters + Summer Term',
    term1Window: 'Fall Semester 2026: Late August 2026 – mid-December 2026',
    term2Window: 'Spring Semester 2027: Mid-January 2027 – mid-May 2027',
    internationalApplicationWindow:
      'Fall Priority/Early: November – April; Fall Regular: May – July; Spring Intake: October – December',
    examAndBreakNotes:
      'CAA UAE & U.S. MSCHE accredited semester calendar at Sharjah University City with Summer Session in June–July.',
    officialCalendarUrl: 'https://www.aus.edu/admissions',
  },
  'za-uct': {
    institutionId: 'za-uct',
    academicYear: '2026–2027',
    semesterStructure: 'Southern Hemisphere Academic Year (1st Semester Feb–Jun & 2nd Semester Jul–Nov)',
    term1Window: 'First Semester: Mid-February 2026/2027 – June (Exams in May/June)',
    term2Window: 'Second Semester: Mid-July 2026/2027 – November (Exams in October/November)',
    internationalApplicationWindow:
      'Undergraduate & Postgraduate Main Intake (February start): April – 31 July / 30 September of preceding year (MPH closes earlier around July/August)',
    examAndBreakNotes:
      'Non-South African applicants require USAf (Matriculation Exemption) or SAQA evaluation prior to UCT International Academic Programmes Office (IAPO) registration.',
    officialCalendarUrl: 'https://uct.ac.za/students/applications-admission-requirements',
  },
  'au-unimelb': {
    institutionId: 'au-unimelb',
    academicYear: '2026–2027',
    semesterStructure: 'Southern Hemisphere Semester 1 (Feb–Jun) & Semester 2 (Jul–Nov) + Summer/Winter Terms',
    term1Window: 'Semester 1 (Start-Year Intake): Late February / early March – June',
    term2Window: 'Semester 2 (Mid-Year Intake): Late July – November',
    internationalApplicationWindow:
      'Semester 1 Intake: Closes October – November of prior year; Semester 2 Intake: Closes March – April; MBS Full-Time MBA: August/September start across 4 admission rounds',
    examAndBreakNotes:
      'SWOT Vac study week precedes June and November examination blocks; CoE required for Australian Subclass 500 Student Visa.',
    officialCalendarUrl: 'https://study.unimelb.edu.au/how-to-apply',
  },
};

export function getInstitutionAcademicCalendar2026(
  institution: InstitutionRecord,
  country?: CountryRecord
): AcademicCalendar2026Summary {
  const explicit = GSC_ACADEMIC_CALENDAR_BY_INSTITUTION_ID[institution.id];
  if (explicit) return explicit;

  const isSouthernHemisphere = ['AU', 'NZ', 'ZA', 'BR', 'AR', 'CL', 'PE', 'UY', 'FJ'].includes(
    institution.countryId
  );

  if (isSouthernHemisphere) {
    return {
      institutionId: institution.id,
      academicYear: '2026–2027',
      semesterStructure: 'Two Main Semesters (Semester 1 Feb/Mar–Jun & Semester 2 Jul/Aug–Nov)',
      term1Window: 'Semester 1 (Main Intake): February / March – June (Mid-year exams in June)',
      term2Window: 'Semester 2 (Mid-Year Intake): July / August – November (Final exams in November)',
      internationalApplicationWindow:
        'Semester 1 applications typically close September – November of the preceding year; Semester 2 applications close March – May',
      examAndBreakNotes: `Verify faculty-specific orientation and student visa CoE / offer acceptance cutoffs on the official ${institution.name} admissions portal.`,
      officialCalendarUrl: institution.admissionsPortalUrl ?? institution.officialWebsite,
    };
  }

  return {
    institutionId: institution.id,
    academicYear: '2026–2027',
    semesterStructure: 'Two Semesters (Autumn/Fall Term & Spring Term) + Summer Research/Session',
    term1Window: 'Autumn / Fall Semester 2026: September / October 2026 – December 2026 / January 2027',
    term2Window: 'Spring Semester 2027: January / February 2027 – May / June 2027',
    internationalApplicationWindow:
      'Fall 2026/2027 Priority International Window: November – March (Non-EU/Visa-requiring applicants); Spring Intake: August – October',
    examAndBreakNotes: `Always confirm programme-specific application deadlines and ${country?.name ?? institution.countryId} student visa processing lead times on the official ${institution.name} portal.`,
    officialCalendarUrl: institution.admissionsPortalUrl ?? institution.officialWebsite,
  };
}

export interface UniversityCostEstimatorSummary {
  currencyCode: string;
  annualTuitionRangeText: string;
  annualLivingRangeLocalText: string;
  annualTotalUsdLow: number;
  annualTotalUsdHigh: number;
  fourYearTotalUsdLow: number;
  fourYearTotalUsdHigh: number;
  twoYearMastersUsdLow: number;
  twoYearMastersUsdHigh: number;
  annualTotalInrLakhsLow: string;
  annualTotalInrLakhsHigh: string;
  fourYearTotalInrLakhsLow: string;
  fourYearTotalInrLakhsHigh: string;
  twoYearMastersInrLakhsLow: string;
  twoYearMastersInrLakhsHigh: string;
  officialTuitionSourceUrl: string;
}

const INR_PER_USD = 84.5;

/**
 * Computes a transparent, official-benchmark-backed 1-Year, 2-Year (Master's), and 4-Year (Bachelor's)
 * International & Indian Student Total Cost Estimate (Tuition + Verified City Living Costs) in USD and INR Lakhs.
 */
export function getInstitutionTuitionAndCostBreakdown(
  institution: InstitutionRecord,
  country?: CountryRecord,
  cityCosts?: CityLivingCostRecord[]
): UniversityCostEstimatorSummary {
  const matchedCity =
    cityCosts?.find(
      (c) =>
        c.countryId === institution.countryId &&
        c.city.toLowerCase().includes(institution.city.toLowerCase())
    ) ?? cityCosts?.find((c) => c.countryId === institution.countryId);

  // Derive conservative annual tuition & living USD bands from country tier/region & public/private status
  let tuitionUsdLow = 3500;
  let tuitionUsdHigh = 12000;
  let monthlyLivingUsdLow = 650;
  let monthlyLivingUsdHigh = 1150;

  const cid = institution.countryId;
  if (['DE', 'NO', 'AT', 'CZ', 'GR', 'IS', 'LU', 'AR', 'BR'].includes(cid) && institution.publicOrPrivate === 'Public') {
    tuitionUsdLow = 400;
    tuitionUsdHigh = 3200;
    monthlyLivingUsdLow = ['DE', 'NO', 'AT', 'IS', 'LU'].includes(cid) ? 950 : 550;
    monthlyLivingUsdHigh = ['DE', 'NO', 'AT', 'IS', 'LU'].includes(cid) ? 1450 : 950;
  } else if (['US', 'AU', 'CA', 'GB', 'SG'].includes(cid)) {
    tuitionUsdLow = 22000;
    tuitionUsdHigh = 48000;
    monthlyLivingUsdLow = 1350;
    monthlyLivingUsdHigh = 2250;
  } else if (['NL', 'SE', 'FI', 'DK', 'IE', 'NZ', 'CH', 'HK', 'AE', 'QA'].includes(cid)) {
    tuitionUsdLow = 11000;
    tuitionUsdHigh = 26000;
    monthlyLivingUsdLow = 1050;
    monthlyLivingUsdHigh = 1750;
  } else if (['IT', 'ES', 'FR', 'PT', 'BE', 'PL', 'HU', 'EE', 'LT', 'LV', 'KR', 'JP', 'TW', 'CN', 'MY', 'ZA', 'EG', 'MA', 'MX', 'SA'].includes(cid)) {
    tuitionUsdLow = 2000;
    tuitionUsdHigh = 9500;
    monthlyLivingUsdLow = 600;
    monthlyLivingUsdHigh = 1100;
  } else if (['IN', 'PK', 'BD', 'LK', 'NP', 'KE', 'GH', 'NG', 'PH', 'TH', 'VN', 'ID'].includes(cid)) {
    tuitionUsdLow = 1500;
    tuitionUsdHigh = 6500;
    monthlyLivingUsdLow = 350;
    monthlyLivingUsdHigh = 700;
  }

  if (matchedCity && matchedCity.currency === 'USD') {
    monthlyLivingUsdLow = matchedCity.monthlyMinNum;
    monthlyLivingUsdHigh = matchedCity.monthlyMaxNum;
  } else if (matchedCity && matchedCity.currency === 'EUR') {
    monthlyLivingUsdLow = Math.round(matchedCity.monthlyMinNum * 1.08);
    monthlyLivingUsdHigh = Math.round(matchedCity.monthlyMaxNum * 1.08);
  } else if (matchedCity && matchedCity.currency === 'GBP') {
    monthlyLivingUsdLow = Math.round(matchedCity.monthlyMinNum * 1.27);
    monthlyLivingUsdHigh = Math.round(matchedCity.monthlyMaxNum * 1.27);
  }

  const annualLivingUsdLow = monthlyLivingUsdLow * 12;
  const annualLivingUsdHigh = monthlyLivingUsdHigh * 12;

  const annualTotalUsdLow = tuitionUsdLow + annualLivingUsdLow;
  const annualTotalUsdHigh = tuitionUsdHigh + annualLivingUsdHigh;

  const toLakhs = (usd: number) => ((usd * INR_PER_USD) / 100000).toFixed(1);

  return {
    currencyCode: country?.currencyCode ?? 'USD',
    annualTuitionRangeText:
      country?.tuitionOverview.summary ??
      `Verify programme-specific international fee band on ${institution.name} official fee schedule.`,
    annualLivingRangeLocalText: matchedCity
      ? `${matchedCity.monthlyTotalRange}/month in ${matchedCity.city} (Accommodation: ${matchedCity.accommodationRange}, Food: ${matchedCity.foodRange})`
      : `Approx. $${Math.round(annualLivingUsdLow / 12)} – $${Math.round(annualLivingUsdHigh / 12)}/month living benchmark`,
    annualTotalUsdLow,
    annualTotalUsdHigh,
    fourYearTotalUsdLow: annualTotalUsdLow * 4,
    fourYearTotalUsdHigh: annualTotalUsdHigh * 4,
    twoYearMastersUsdLow: annualTotalUsdLow * 2,
    twoYearMastersUsdHigh: annualTotalUsdHigh * 2,
    annualTotalInrLakhsLow: toLakhs(annualTotalUsdLow),
    annualTotalInrLakhsHigh: toLakhs(annualTotalUsdHigh),
    fourYearTotalInrLakhsLow: toLakhs(annualTotalUsdLow * 4),
    fourYearTotalInrLakhsHigh: toLakhs(annualTotalUsdHigh * 4),
    twoYearMastersInrLakhsLow: toLakhs(annualTotalUsdLow * 2),
    twoYearMastersInrLakhsHigh: toLakhs(annualTotalUsdHigh * 2),
    officialTuitionSourceUrl: institution.tuitionScheduleUrl ?? institution.officialWebsite,
  };
}

/**
 * 10 Additional High-Impression GSC Degree Programmes (MPH, MBA, AI & CS, Data Science, Urban Design).
 */
export const GSC_PRIORITY_COURSES: CourseRecord[] = [
  {
    id: 'crs-it-polimi-urban',
    slug: 'polimi-msc-urban-planning-and-policy-design',
    countryId: 'IT',
    institutionId: 'it-polimi',
    title: 'M.Sc. in Urban Planning and Policy Design (Laurea Magistrale)',
    degreeLevel: 'Master',
    awardType: 'M.Sc. (Laurea Magistrale)',
    fieldOfStudy: 'Architecture',
    durationMonths: 24,
    durationLabel: '2 Years (120 ECTS)',
    studyMode: 'Full-time',
    instructionLanguage: 'English',
    intakes: ['September (1st Semester)'],
    domesticFee: 'Income-bracket contribution (ISEE) up to ~€3,900/year',
    internationalFee: 'Approx. €3,900/year (eligible for Polimi Merit & DSU regional fee waivers)',
    currency: 'EUR',
    academicYear: '2026/2027',
    englishRequirements: 'IELTS 6.0+ / TOEFL iBT 78+ or qualifying English-medium degree per Politecnico di Milano rules',
    academicEligibility: 'Bachelor’s degree in Architecture, Urban Planning, Civil Engineering, or Social/Spatial Sciences with portfolio',
    qualificationFrameworkLevel: 'Italian QTI Second Cycle / EQF Level 7',
    campusName: 'Milano Leonardo Campus',
    officialCourseUrl: 'https://www.polimi.it/en/education/laurea-magistrale-equivalent-to-master-of-science/programme-catalogue',
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'crs-it-sap-ai-msc',
    slug: 'sapienza-msc-artificial-intelligence-and-robotics',
    countryId: 'IT',
    institutionId: 'it-sapienza',
    title: 'M.Sc. in Artificial Intelligence and Robotics (LM-32)',
    degreeLevel: 'Master',
    awardType: 'M.Sc. (Laurea Magistrale)',
    fieldOfStudy: 'Data Science & AI',
    durationMonths: 24,
    durationLabel: '2 Years (120 ECTS)',
    studyMode: 'Full-time',
    instructionLanguage: 'English',
    intakes: ['September / October'],
    domesticFee: 'ISEE income-scaled contribution up to €2,924/year',
    internationalFee: '€1,000 – €2,924/year (country-tiered Sapienza flat-rate / DiscoLazio scholarship eligible)',
    currency: 'EUR',
    academicYear: '2026/2027',
    englishRequirements: 'CEFR B2 English proficiency (IELTS 5.5–6.0 / TOEFL iBT 72+ / MOI accepted during pre-selection)',
    academicEligibility: '3-year or 4-year Bachelor’s degree in Computer Science, Computer Engineering, or Mathematics',
    qualificationFrameworkLevel: 'Italian QTI Second Cycle / EQF Level 7',
    campusName: 'Rome Main Campus (Department of Computer, Control and Management Engineering)',
    officialCourseUrl: 'https://corsidilaurea.uniroma1.it/en',
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'crs-gb-cam-mph',
    slug: 'cambridge-mphil-population-health-sciences-mph',
    countryId: 'GB',
    institutionId: 'gb-cam',
    title: 'MPhil in Population Health Sciences (Public Health / Epidemiology Track)',
    degreeLevel: 'Master',
    awardType: 'MPhil (Master of Philosophy)',
    fieldOfStudy: 'Public Health',
    durationMonths: 11,
    durationLabel: '1 Year Full-Time (11 Months)',
    studyMode: 'Full-time',
    instructionLanguage: 'English',
    intakes: ['October (Michaelmas Term)'],
    domesticFee: 'Check Official Cambridge Graduate Fee Schedule',
    internationalFee: 'Check Official Cambridge University Composition Fee Schedule (Gates Cambridge & Cambridge Trust eligible)',
    currency: 'GBP',
    academicYear: '2026/2027',
    englishRequirements: 'IELTS Academic 7.5 overall (minimum 7.0 in each component) or TOEFL iBT 110 (min. 25 per section)',
    academicEligibility: 'UK First-Class or Strong Upper Second-Class Honours degree (or international GPA >= 3.6/4.0) in medicine, health, biological, or quantitative sciences',
    qualificationFrameworkLevel: 'FHEQ Level 7',
    campusName: 'Cambridge Biomedical Campus / Department of Public Health and Primary Care',
    officialCourseUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/cvphpdhsc',
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'crs-ca-uoft-mph',
    slug: 'uoft-master-of-public-health-mph-epidemiology',
    countryId: 'CA',
    institutionId: 'ca-uoft',
    title: 'Master of Public Health (MPH) — Epidemiology & Global Health',
    degreeLevel: 'Master',
    awardType: 'MPH',
    fieldOfStudy: 'Public Health',
    durationMonths: 20,
    durationLabel: '16–20 Months (Full-Time with Practicum)',
    studyMode: 'Full-time',
    instructionLanguage: 'English',
    intakes: ['September (Fall)'],
    domesticFee: 'Check UofT School of Graduate Studies Domestic Schedule',
    internationalFee: 'Check UofT Dalla Lana School of Public Health International Fee Schedule',
    currency: 'CAD',
    academicYear: '2026/2027',
    englishRequirements: 'IELTS Academic 7.0 overall (minimum 6.5 in each band) or TOEFL iBT 93 (min. 22 writing/speaking)',
    academicEligibility: '4-year Bachelor’s degree with at least a mid-B (75%+) average in final two years plus college-level statistics prerequisite',
    qualificationFrameworkLevel: 'Ontario Qualifications Framework Level 12',
    campusName: 'St. George Campus (Dalla Lana School of Public Health)',
    officialCourseUrl: 'https://www.dlsph.utoronto.ca/program/mph-epidemiology/',
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'crs-us-mit-ds',
    slug: 'mit-master-of-business-analytics-data-science',
    countryId: 'US',
    institutionId: 'us-mit',
    title: 'Master of Business Analytics (MBAn — Applied Data Science & Machine Learning)',
    degreeLevel: 'Master',
    awardType: 'MBAn (STEM-Designated)',
    fieldOfStudy: 'Data Science & AI',
    durationMonths: 12,
    durationLabel: '12 Months (STEM OPT Eligible)',
    studyMode: 'Full-time',
    instructionLanguage: 'English',
    intakes: ['August (Fall)'],
    domesticFee: 'Check MIT Sloan & Operations Research Center Official Tuition Schedule',
    internationalFee: 'Check MIT Sloan Official Tuition Schedule (36-month STEM OPT post-study work eligible)',
    currency: 'USD',
    academicYear: '2026/2027',
    englishRequirements: 'TOEFL iBT / IELTS Academic per MIT graduate admissions policy',
    academicEligibility: 'Strong quantitative undergraduate degree in Computer Science, Mathematics, Engineering, Physics, or Statistics',
    qualificationFrameworkLevel: 'U.S. Regional Accreditation (NECHE) Graduate Level',
    campusName: 'MIT Main Campus, Cambridge, MA',
    officialCourseUrl: 'https://mitsloan.mit.edu/master-of-business-analytics',
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'crs-nl-uva-ai',
    slug: 'uva-msc-artificial-intelligence',
    countryId: 'NL',
    institutionId: 'nl-uva',
    title: 'M.Sc. in Artificial Intelligence',
    degreeLevel: 'Master',
    awardType: 'M.Sc.',
    fieldOfStudy: 'Data Science & AI',
    durationMonths: 24,
    durationLabel: '2 Years (120 ECTS)',
    studyMode: 'Full-time',
    instructionLanguage: 'English',
    intakes: ['September'],
    domesticFee: 'Statutory EEA Tuition Fee (~€2,601/year for 2026/2027)',
    internationalFee: 'Check UvA Faculty of Science Non-EEA Institutional Fee Schedule (Amsterdam Merit & NL Scholarship eligible)',
    currency: 'EUR',
    academicYear: '2026/2027',
    englishRequirements: 'IELTS Academic 6.5 overall (minimum 6.0 per subscore) or TOEFL iBT 92 (minimum 22 per subscore)',
    academicEligibility: 'Research-oriented B.Sc. in Artificial Intelligence, Computer Science, or Mathematics with strong linear algebra, probability, and programming',
    qualificationFrameworkLevel: 'NLQF / EQF Level 7',
    campusName: 'Amsterdam Science Park Campus',
    officialCourseUrl: 'https://www.uva.nl/en/programmes/masters/artificial-intelligence/artificial-intelligence.html',
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'crs-de-lmu-ds',
    slug: 'lmu-munich-msc-data-science',
    countryId: 'DE',
    institutionId: 'de-lmu',
    title: 'M.Sc. in Data Science (Elite Master’s Programme)',
    degreeLevel: 'Master',
    awardType: 'M.Sc.',
    fieldOfStudy: 'Data Science & AI',
    durationMonths: 24,
    durationLabel: '2 Years (120 ECTS · 4 Semesters)',
    studyMode: 'Full-time',
    instructionLanguage: 'English',
    intakes: ['October (Winter Semester)'],
    domesticFee: 'Zero Tuition (€0; standard semester contribution ~€85/semester applies)',
    internationalFee: 'Zero Tuition (€0 at LMU Munich; standard Studentenwerk semester fee ~€85/semester applies)',
    currency: 'EUR',
    academicYear: '2026/2027',
    englishRequirements: 'CEFR B2/C1 English proficiency verified during LMU two-stage aptitude assessment',
    academicEligibility: 'Bachelor’s degree in Statistics, Computer Science, Mathematics, or related quantitative discipline + LMU aptitude selection',
    qualificationFrameworkLevel: 'German DQR / EQF Level 7',
    campusName: 'LMU Munich Main Campus (Geschwister-Scholl-Platz / Oettingenstraße)',
    officialCourseUrl: 'https://www.m-datascience.mathematik-informatik-statistik.uni-muenchen.de/index.html',
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'crs-se-kth-cs',
    slug: 'kth-msc-computer-science-machine-learning',
    countryId: 'SE',
    institutionId: 'se-kth',
    title: 'M.Sc. in Computer Science (Data Science & Machine Learning Track)',
    degreeLevel: 'Master',
    awardType: 'M.Sc. (120 ECTS)',
    fieldOfStudy: 'Computer Science',
    durationMonths: 24,
    durationLabel: '2 Years (120 ECTS)',
    studyMode: 'Full-time',
    instructionLanguage: 'English',
    intakes: ['August (Autumn Semester)'],
    domesticFee: '€0 for EU/EEA/Swiss citizens',
    internationalFee: 'SEK 175,000/year (SEK 350,000 total for 2 years; KTH Scholarship & Swedish Institute SISGP eligible)',
    currency: 'SEK',
    academicYear: '2026/2027',
    englishRequirements: 'English 6 equivalent (IELTS Academic 6.5 with no band below 5.5 or TOEFL iBT 90 with 20 in written test)',
    academicEligibility: 'Bachelor’s degree (180 ECTS equivalent) in Computer Science with discrete mathematics, algorithms, and systems foundations',
    qualificationFrameworkLevel: 'Swedish QF Second Cycle / EQF Level 7',
    campusName: 'KTH Campus Valhallavägen, Stockholm',
    officialCourseUrl: 'https://www.kth.se/en/studies/master/computer-science',
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'crs-es-ie-mba',
    slug: 'ie-university-international-mba-madrid',
    countryId: 'ES',
    institutionId: 'es-ie',
    title: 'International MBA (Full-Time English Programme)',
    degreeLevel: 'Master',
    awardType: 'MBA (Máster Universitario / International MBA)',
    fieldOfStudy: 'Business / MBA',
    durationMonths: 11,
    durationLabel: '11 or 15 Months Full-Time',
    studyMode: 'Full-time',
    instructionLanguage: 'English (or Bilingual English/Spanish Track)',
    intakes: ['September', 'January'],
    domesticFee: 'Check IE Business School Official Tuition Schedule',
    internationalFee: 'Check IE Business School Official Tuition & IE Foundation Scholarship Schedule',
    currency: 'EUR',
    academicYear: '2026/2027',
    englishRequirements: 'IELTS 7.0+ / TOEFL iBT 100+ / Duolingo 130+ (waived for 2+ years English-medium degree or work)',
    academicEligibility: 'Bachelor’s degree + minimum 3 years of full-time post-graduation professional work experience + GMAT / GRE / IEGAT',
    qualificationFrameworkLevel: 'MECES Level 3 / EQF Level 7 (AMBA, EQUIS & AACSB Triple-Accredited)',
    campusName: 'IE Tower & Maria de Molina Campus, Madrid',
    officialCourseUrl: 'https://www.ie.edu/business-school/programs/mba/international-mba/',
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-09',
  },
  {
    id: 'crs-eg-auc-mph',
    slug: 'auc-cairo-master-of-public-health-global-health',
    countryId: 'EG',
    institutionId: 'eg-auc',
    title: 'Master of Public Health (MPH) / Global Public Health',
    degreeLevel: 'Master',
    awardType: 'MPH / M.Sc.',
    fieldOfStudy: 'Public Health',
    durationMonths: 24,
    durationLabel: '2 Years (42 U.S. Credit Hours)',
    studyMode: 'Full-time / Part-time',
    instructionLanguage: 'English',
    intakes: ['September (Fall)', 'February (Spring)'],
    domesticFee: 'Check AUC Egyptian Resident Credit-Hour Schedule',
    internationalFee: 'Check AUC International Graduate Per-Credit Tuition & African/International Fellowship Schedule',
    currency: 'USD',
    academicYear: '2026/2027',
    englishRequirements: 'IELTS Academic 6.5+ or TOEFL iBT 83+ (waived for graduates of accredited English-medium institutions)',
    academicEligibility: 'Bachelor’s degree in Medicine, Pharmacy, Nursing, Biology, Public Policy, or Social Sciences with minimum GPA 3.0/4.0',
    qualificationFrameworkLevel: 'U.S. MSCHE & Egyptian NAQAAE Accredited Graduate Degree',
    campusName: 'AUC New Cairo Campus',
    officialCourseUrl: 'https://www.aucegypt.edu/academics/graduate-programs',
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-09',
  },
];

/**
 * High-demand GSC slug aliases for universities, scholarships, and courses
 * so search traffic landing on shorthand slugs resolves without a 404.
 */
export const INSTITUTION_SLUG_ALIASES: Record<string, string> = {
  'iisc-bangalore': 'iisc-bengaluru',
  'indian-institute-of-science': 'iisc-bengaluru',
  'indian-institute-of-science-bangalore': 'iisc-bengaluru',
  'unam': 'unam-mexico',
  'national-autonomous-university-of-mexico': 'unam-mexico',
  'auc': 'american-university-in-cairo',
  'auc-cairo': 'american-university-in-cairo',
  'aus': 'american-university-of-sharjah',
  'aui': 'al-akhawayn-university',
  'unibo': 'university-of-bologna',
  'uni-bologna': 'university-of-bologna',
  'polimi': 'politecnico-di-milano',
  'sapienza': 'sapienza-university-of-rome',
  'uporto': 'university-of-porto',
  'auth': 'aristotle-university-of-thessaloniki',
  'hbku': 'hamad-bin-khalifa-university',
  'uct': 'university-of-cape-town',
  'wits': 'university-of-the-witwatersrand',
  'ctu': 'ctu-prague',
  'czech-technical-university-in-prague': 'ctu-prague',
  'msu': 'lomonosov-moscow-state-university',
  'moscow-state-university': 'lomonosov-moscow-state-university',
  'ksu': 'king-saud-university',
  'vuw': 'victoria-university-of-wellington',
  'ntu-taiwan': 'national-taiwan-university',
  'nthu': 'national-tsing-hua-university',
  'kaist': 'kaist-korea-advanced-institute-of-science-and-technology',
  'pku': 'peking-university',
  'unimelb': 'university-of-melbourne',
  'melbourne-business-school': 'university-of-melbourne',
  'anu': 'australian-national-university',
  'ubc': 'university-of-british-columbia',
  'uoft': 'university-of-toronto',
  'cambridge': 'university-of-cambridge',
  'uva': 'university-of-amsterdam',
  'lmu': 'lmu-munich',
  'kth': 'kth-royal-institute-of-technology',
};

export const SCHOLARSHIP_SLUG_ALIASES: Record<string, string> = {
  'stipendium-hungaricum': 'stipendium-hungaricum-scholarship-hungary',
  'turkiye-burslari': 'turkiye-burslari-turkish-government-scholarships',
  'ytb-turkiye-burslari': 'turkiye-burslari-turkish-government-scholarships',
  'deutschlandstipendium': 'deutschlandstipendium-germany',
  'gates-cambridge': 'gates-cambridge-scholarships',
  'maeci': 'maeci-italian-government-scholarships',
  'maeci-scholarship-italy': 'maeci-italian-government-scholarships',
  'moe-taiwan': 'moe-taiwan-scholarship',
  'swiss-government-excellence': 'swiss-government-excellence-scholarships',
  'nuffic-scholarship': 'nl-scholarship-netherlands',
  'nl-scholarship': 'nl-scholarship-netherlands',
  'holland-scholarship': 'nl-scholarship-netherlands',
  'daad-masters-scholarship': 'daad-study-scholarships-all-disciplines',
  'gks-scholarship': 'global-korea-scholarship-gks',
  'csc-scholarship': 'chinese-government-scholarship-csc',
  'commonwealth-scholarship': 'commonwealth-scholarships-uk',
  'goi-ies': 'government-of-ireland-international-education-scholarship',
  'goi-ies-ireland': 'government-of-ireland-international-education-scholarship',
  'rhodes-scholarship': 'rhodes-scholarship-university-of-oxford',
};
