import { LANGUAGE_RULES } from '@/src/data/immigration/languageRules';
import { POST_STUDY_WORK_RECORDS } from '@/src/data/postStudy/postStudyWork';
import {
  CITY_LIVING_COSTS,
  PROOF_OF_FUNDS_BY_COUNTRY_ID,
  TIER_1_VISA_BY_COUNTRY_ID,
} from '@/src/data/visaRules';
import { STUDENT_WORK_RIGHTS } from '@/src/data/studentLife/livingCostsAndWork';
import type {
  CityLivingCostRecord,
  CountryRecord,
  CourseRecord,
  InstitutionRecord,
  ScholarshipRecord,
} from '@/src/types/education';

export interface QuickFactItem {
  label:
    | 'Annual Tuition'
    | 'Monthly Living Cost'
    | 'Proof-of-Funds / Visa Fee'
    | 'IELTS / TOEFL Min Score'
    | 'Part-Time Work Hours'
    | 'Post-Study Work Duration';
  value: string;
}

const LANGUAGE_BY_COUNTRY = Object.fromEntries(LANGUAGE_RULES.map((r) => [r.countryId, r]));
const WORK_BY_COUNTRY = Object.fromEntries(STUDENT_WORK_RIGHTS.map((r) => [r.countryId, r]));
const PSW_BY_COUNTRY = Object.fromEntries(POST_STUDY_WORK_RECORDS.map((r) => [r.countryId, r]));

function conciseText(raw: string | null | undefined, maxLen = 96): string {
  if (!raw) return 'Awaiting Official Verification';
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  const firstSentence = cleaned.split(/(?<=[.;])\s+/)[0];
  if (firstSentence && firstSentence.length <= maxLen) {
    return firstSentence.replace(/[.;]+$/, '');
  }
  const sliced = cleaned.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\s]+$/, '')}…`;
}

function findBestCityCost(countryId: string, cityName?: string): CityLivingCostRecord | undefined {
  const countryCities = CITY_LIVING_COSTS.filter((c) => c.countryId === countryId);
  if (countryCities.length === 0) return undefined;
  if (cityName) {
    const lower = cityName.toLowerCase();
    const matched = countryCities.find(
      (c) =>
        c.city.toLowerCase().includes(lower) ||
        lower.includes(c.city.toLowerCase().split('/')[0].trim())
    );
    if (matched) return matched;
  }
  return countryCities[0];
}

function formatLivingCost(cityCost: CityLivingCostRecord | undefined, country?: CountryRecord): string {
  if (cityCost) {
    return `${cityCost.monthlyTotalRange}/mo (${cityCost.city})`;
  }
  if (country?.verificationStatus === 'OFFICIALLY_VERIFIED') {
    return `Check city budget (${country.currencyCode})`;
  }
  return 'Awaiting Official Verification';
}

function formatPofAndVisa(countryId: string, country?: CountryRecord): string {
  const pof = PROOF_OF_FUNDS_BY_COUNTRY_ID[countryId];
  const visa = TIER_1_VISA_BY_COUNTRY_ID[countryId];
  if (pof && visa) {
    return `${conciseText(pof.officialMinimumLabel, 58)} · Visa: ${conciseText(visa.visaFeeLocal, 36)}`;
  }
  if (pof) return conciseText(pof.officialMinimumLabel, 88);
  if (visa) return `Visa Fee: ${conciseText(visa.visaFeeLocal, 60)}`;
  if (country?.verificationStatus === 'OFFICIALLY_VERIFIED') {
    return conciseText(country.visaSummary.summary, 88);
  }
  return 'Awaiting Official Verification';
}

function formatLanguageScore(countryId: string, customOverride?: string): string {
  if (customOverride) return conciseText(customOverride, 92);
  const lang = LANGUAGE_BY_COUNTRY[countryId];
  if (lang) {
    const ieltsShort = conciseText(lang.ieltsAcademic.split('(')[0], 32);
    const toeflShort = conciseText(lang.toeflIbt.split('(')[0], 26);
    return `IELTS ${ieltsShort} · TOEFL ${toeflShort}`;
  }
  return 'Set by admitting university';
}

function formatWorkHours(countryId: string, country?: CountryRecord): string {
  const work = WORK_BY_COUNTRY[countryId];
  if (work) return conciseText(work.termTimeHoursLimit, 88);
  if (country?.verificationStatus === 'OFFICIALLY_VERIFIED') {
    return conciseText(country.workRights.summary, 88);
  }
  return 'Awaiting Official Verification';
}

function formatPostStudyWork(countryId: string, country?: CountryRecord): string {
  const psw = PSW_BY_COUNTRY[countryId];
  if (psw) return conciseText(psw.validityDuration, 88);
  if (country?.verificationStatus === 'OFFICIALLY_VERIFIED') {
    return conciseText(country.postStudyWork.summary, 88);
  }
  return 'Awaiting Official Verification';
}

const INSTITUTION_TUITION_HEADLINES: Record<string, string> = {
  'american-university-in-cairo': 'US$700–$735/credit (~US$17,640–$22,050/yr)',
  'national-taiwan-university': 'NTD 100,920–158,240/yr (UG) · NTD 102,560–144,920/yr (Grad)',
  'university-of-cambridge': '£29,052–£70,554/yr + College fees (£11.5k–£15.95k/yr)',
  'unam-mexico': 'Symbolic public-charter fee (confirm Posgrado/exchange schedule)',
};

export function buildCountryQuickFacts(country: CountryRecord): QuickFactItem[] {
  const cityCost = findBestCityCost(country.id);
  const tuitionText =
    country.verificationStatus === 'OFFICIALLY_VERIFIED'
      ? conciseText(country.tuitionOverview.summary, 94)
      : 'Awaiting Official Verification';

  return [
    { label: 'Annual Tuition', value: tuitionText },
    { label: 'Monthly Living Cost', value: formatLivingCost(cityCost, country) },
    { label: 'Proof-of-Funds / Visa Fee', value: formatPofAndVisa(country.id, country) },
    { label: 'IELTS / TOEFL Min Score', value: formatLanguageScore(country.id) },
    { label: 'Part-Time Work Hours', value: formatWorkHours(country.id, country) },
    { label: 'Post-Study Work Duration', value: formatPostStudyWork(country.id, country) },
  ];
}

export function buildUniversityQuickFacts(
  institution: InstitutionRecord,
  country?: CountryRecord,
  annualUsdRange?: { low: number; high: number }
): QuickFactItem[] {
  const cityCost = findBestCityCost(institution.countryId, institution.city);
  const headline = INSTITUTION_TUITION_HEADLINES[institution.slug];
  const tuitionText = headline
    ? headline
    : annualUsdRange
      ? `~US$${annualUsdRange.low.toLocaleString()}–$${annualUsdRange.high.toLocaleString()}/yr total est. (verify ${country?.currencyCode ?? 'local'} schedule)`
      : country?.verificationStatus === 'OFFICIALLY_VERIFIED'
        ? conciseText(country.tuitionOverview.summary, 90)
        : 'Confirm on official tuition schedule';

  return [
    { label: 'Annual Tuition', value: tuitionText },
    { label: 'Monthly Living Cost', value: formatLivingCost(cityCost, country) },
    { label: 'Proof-of-Funds / Visa Fee', value: formatPofAndVisa(institution.countryId, country) },
    { label: 'IELTS / TOEFL Min Score', value: formatLanguageScore(institution.countryId) },
    { label: 'Part-Time Work Hours', value: formatWorkHours(institution.countryId, country) },
    { label: 'Post-Study Work Duration', value: formatPostStudyWork(institution.countryId, country) },
  ];
}

export function buildCourseQuickFacts(
  course: CourseRecord,
  institution?: InstitutionRecord,
  country?: CountryRecord
): QuickFactItem[] {
  const cityCost = findBestCityCost(course.countryId, institution?.city ?? course.campusName);
  return [
    { label: 'Annual Tuition', value: conciseText(course.internationalFee, 94) },
    { label: 'Monthly Living Cost', value: formatLivingCost(cityCost, country) },
    { label: 'Proof-of-Funds / Visa Fee', value: formatPofAndVisa(course.countryId, country) },
    {
      label: 'IELTS / TOEFL Min Score',
      value: formatLanguageScore(course.countryId, course.englishRequirements),
    },
    { label: 'Part-Time Work Hours', value: formatWorkHours(course.countryId, country) },
    { label: 'Post-Study Work Duration', value: formatPostStudyWork(course.countryId, country) },
  ];
}

export function buildScholarshipQuickFacts(
  scholarship: ScholarshipRecord,
  country?: CountryRecord
): QuickFactItem[] {
  const cityCost = findBestCityCost(scholarship.countryId);
  return [
    {
      label: 'Annual Tuition',
      value: `${conciseText(scholarship.tuitionCoverage, 66)} (Stipend: ${conciseText(scholarship.livingStipend, 42)})`,
    },
    { label: 'Monthly Living Cost', value: formatLivingCost(cityCost, country) },
    { label: 'Proof-of-Funds / Visa Fee', value: formatPofAndVisa(scholarship.countryId, country) },
    {
      label: 'IELTS / TOEFL Min Score',
      value: formatLanguageScore(scholarship.countryId, scholarship.englishRequirements),
    },
    { label: 'Part-Time Work Hours', value: formatWorkHours(scholarship.countryId, country) },
    { label: 'Post-Study Work Duration', value: formatPostStudyWork(scholarship.countryId, country) },
  ];
}

export function buildRouteQuickFacts(destination: CountryRecord): QuickFactItem[] {
  return buildCountryQuickFacts(destination);
}

export function buildCountrySeoSnippetFacts(country: CountryRecord): {
  pofShort: string;
  visaShort: string;
  workShort: string;
  pswShort: string;
  tuitionShort: string;
} {
  const pof = PROOF_OF_FUNDS_BY_COUNTRY_ID[country.id];
  const visa = TIER_1_VISA_BY_COUNTRY_ID[country.id];
  const work = WORK_BY_COUNTRY[country.id];
  const psw = PSW_BY_COUNTRY[country.id];
  return {
    tuitionShort: conciseText(country.tuitionOverview.summary, 70),
    pofShort: pof ? conciseText(pof.officialMinimumLabel, 64) : `${country.currencyCode} proof of funds`,
    visaShort: visa ? conciseText(visa.visaFeeLocal, 42) : 'official visa fees',
    workShort: work ? conciseText(work.termTimeHoursLimit, 48) : 'student work hours',
    pswShort: psw ? conciseText(psw.validityDuration, 44) : 'post-study work rights',
  };
}
