import { COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { VERIFIED_INSTITUTIONS } from '@/src/data/institutions/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships/scholarships';
import {
  EVERGREEN_GUIDES,
  EVERGREEN_GUIDES_BY_SLUG,
  type EvergreenGuideRecord,
} from '@/src/data/postStudy/evergreenGuides';
import type {
  CountryRecord,
  InstitutionRecord,
  ScholarshipRecord,
} from '@/src/types/education';

const MEDICAL_HUB_IDS = new Set([
  'GE', 'AM', 'AZ', 'UZ', 'KG', 'KZ', 'RU', 'UA', 'BY', 'MD',
  'BG', 'RO', 'HU', 'PL', 'CZ', 'SK', 'HR', 'RS', 'BA',
  'GD', 'KN', 'VC', 'AG', 'BB', 'LC', 'DM', 'JM', 'CU',
  'PH', 'NP', 'BD', 'LK', 'CN', 'EG', 'TR', 'IT',
]);

const GERMANIC_OR_BLOCKED_ACCOUNT_IDS = new Set([
  'DE', 'AT', 'CH', 'LI', 'BE', 'LU',
]);

const APS_ORIGIN_OR_DEST_IDS = new Set(['DE', 'IN', 'VN', 'CN', 'AT', 'BE']);

const ANGLO_PSW_HUB_IDS = new Set([
  'GB', 'CA', 'AU', 'US', 'IE', 'NZ', 'PR', 'GU', 'VI', 'MP', 'GI', 'IM', 'JE', 'GG',
]);

/**
 * Dynamically selects the 4 most relevant Evergreen Official-Source Study Guides (/guides/:slug)
 * for any of the 249 ISO-3166 country hubs based on regional, linguistic, tuition, and visa attributes.
 */
export function getCountryRelevantGuides(
  country: CountryRecord,
  options?: { hasScholarships?: boolean }
): EvergreenGuideRecord[] {
  const pickedSlugs: string[] = [];
  const pushSlug = (slug: string) => {
    if (!pickedSlugs.includes(slug) && EVERGREEN_GUIDES_BY_SLUG[slug]) {
      pickedSlugs.push(slug);
    }
  };

  if (['CA', 'DE', 'GB'].includes(country.id)) {
    pushSlug('study-in-canada-vs-germany-vs-uk-2026-2027-comparison');
  }

  if (APS_ORIGIN_OR_DEST_IDS.has(country.id)) {
    pushSlug('how-to-get-aps-certificate-for-germany-india-vietnam-china');
  }

  if (GERMANIC_OR_BLOCKED_ACCOUNT_IDS.has(country.id)) {
    pushSlug('study-in-germany-for-free-tuition-aps-blocked-account');
  }

  if (['DE', 'FR', 'NL', 'AU'].includes(country.id)) {
    pushSlug('student-health-insurance-and-blocked-account-rules-germany-france-netherlands-australia');
  }

  if (ANGLO_PSW_HUB_IDS.has(country.id)) {
    pushSlug('uk-graduate-route-vs-canada-pgwp-vs-australia-subclass-485');
    pushSlug('ielts-vs-toefl-vs-pte-vs-duolingo-official-score-benchmarks');
  }

  if (country.region === 'Europe') {
    pushSlug('masters-in-data-science-and-ai-in-europe-tuition-free-public-universities');
    pushSlug('stem-ai-masters-degrees-under-5000-eur-in-europe');
    pushSlug('europe-study-destinations-without-ielts-moi-rules');
    pushSlug('credit-transfer-ects-grading-scale-and-gpa-conversion-guide');
  }

  if (country.region === 'Asia') {
    pushSlug('affordable-english-taught-degrees-asia-middle-east');
  }

  if (MEDICAL_HUB_IDS.has(country.id)) {
    pushSlug('studying-medicine-mbbs-md-abroad-accreditation-licensing');
  }

  if (options?.hasScholarships) {
    pushSlug('how-to-write-winning-scholarship-motivation-letter-daad-erasmus-chevening-fulbright');
    pushSlug('fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext');
  }

  // Universal high-utility guides to ensure 4 rich cards on every country hub
  pushSlug('credit-transfer-ects-grading-scale-and-gpa-conversion-guide');
  pushSlug('part-time-work-rights-minimum-wage-international-students-30-countries');
  pushSlug('sop-academic-transcript-verification-wes-enic-naric-apostille');
  pushSlug('fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext');

  return pickedSlugs
    .slice(0, 4)
    .map((slug) => EVERGREEN_GUIDES_BY_SLUG[slug])
    .filter((g): g is EvergreenGuideRecord => Boolean(g));
}

export interface ContextualGuideLinkItem {
  sectionLabel: 'Admissions & Credentials' | 'Tuition & Scholarships' | 'Visa & Work Rights';
  guide: EvergreenGuideRecord;
  anchorText: string;
}

/**
 * Generates contextual inline /guides/:slug links for all 350 University pages and 700 Course pages
 * organized across Admissions, Tuition & Scholarships, and Visa & Work Rights sections.
 */
export function getUniversityAndCourseGuideLinks(
  countryId: string,
  fieldOfStudy?: string
): ContextualGuideLinkItem[] {
  const country = COUNTRIES_BY_ID[countryId];
  const isEurope = country?.region === 'Europe';
  const isAsia = country?.region === 'Asia';
  const isMedicalField =
    fieldOfStudy &&
    /medicin|health|nurs|pharma|biotech|clinical|mbbs|public health|dentist/i.test(fieldOfStudy);
  const isDataOrAiField =
    fieldOfStudy &&
    /data science|ai|artificial intelligence|computer science|cyber/i.test(fieldOfStudy);

  const admissionsGuide = isMedicalField
    ? EVERGREEN_GUIDES_BY_SLUG['studying-medicine-mbbs-md-abroad-accreditation-licensing']
    : countryId === 'DE'
      ? EVERGREEN_GUIDES_BY_SLUG['how-to-get-aps-certificate-for-germany-india-vietnam-china']
      : isEurope
        ? EVERGREEN_GUIDES_BY_SLUG['credit-transfer-ects-grading-scale-and-gpa-conversion-guide']
        : EVERGREEN_GUIDES_BY_SLUG['sop-academic-transcript-verification-wes-enic-naric-apostille'];

  const languageOrCredentialGuide = isEurope
    ? EVERGREEN_GUIDES_BY_SLUG['europe-study-destinations-without-ielts-moi-rules']
    : EVERGREEN_GUIDES_BY_SLUG['ielts-vs-toefl-vs-pte-vs-duolingo-official-score-benchmarks'];

  const tuitionGuide =
    isEurope && isDataOrAiField
      ? EVERGREEN_GUIDES_BY_SLUG['masters-in-data-science-and-ai-in-europe-tuition-free-public-universities']
      : GERMANIC_OR_BLOCKED_ACCOUNT_IDS.has(countryId)
        ? EVERGREEN_GUIDES_BY_SLUG['study-in-germany-for-free-tuition-aps-blocked-account']
        : isEurope
          ? EVERGREEN_GUIDES_BY_SLUG['stem-ai-masters-degrees-under-5000-eur-in-europe']
          : isAsia
            ? EVERGREEN_GUIDES_BY_SLUG['affordable-english-taught-degrees-asia-middle-east']
            : EVERGREEN_GUIDES_BY_SLUG['study-in-canada-vs-germany-vs-uk-2026-2027-comparison'];

  const scholarshipGuide =
    EVERGREEN_GUIDES_BY_SLUG['how-to-write-winning-scholarship-motivation-letter-daad-erasmus-chevening-fulbright'] ??
    EVERGREEN_GUIDES_BY_SLUG['fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext'];

  const visaAndWorkGuide = ['DE', 'FR', 'NL', 'AU'].includes(countryId)
    ? EVERGREEN_GUIDES_BY_SLUG['student-health-insurance-and-blocked-account-rules-germany-france-netherlands-australia']
    : ANGLO_PSW_HUB_IDS.has(countryId)
      ? EVERGREEN_GUIDES_BY_SLUG['uk-graduate-route-vs-canada-pgwp-vs-australia-subclass-485']
      : EVERGREEN_GUIDES_BY_SLUG['part-time-work-rights-minimum-wage-international-students-30-countries'];

  const items: ContextualGuideLinkItem[] = [];

  if (admissionsGuide) {
    items.push({
      sectionLabel: 'Admissions & Credentials',
      guide: admissionsGuide,
      anchorText: admissionsGuide.title,
    });
  }
  if (languageOrCredentialGuide && languageOrCredentialGuide.slug !== admissionsGuide?.slug) {
    items.push({
      sectionLabel: 'Admissions & Credentials',
      guide: languageOrCredentialGuide,
      anchorText: languageOrCredentialGuide.title,
    });
  }
  if (tuitionGuide) {
    items.push({
      sectionLabel: 'Tuition & Scholarships',
      guide: tuitionGuide,
      anchorText: tuitionGuide.title,
    });
  }
  if (scholarshipGuide && scholarshipGuide.slug !== tuitionGuide?.slug) {
    items.push({
      sectionLabel: 'Tuition & Scholarships',
      guide: scholarshipGuide,
      anchorText: scholarshipGuide.title,
    });
  }
  if (visaAndWorkGuide) {
    items.push({
      sectionLabel: 'Visa & Work Rights',
      guide: visaAndWorkGuide,
      anchorText: visaAndWorkGuide.title,
    });
  }

  return items;
}

const GUIDE_TOP_COUNTRY_IDS: Record<string, string[]> = {
  'study-in-germany-for-free-tuition-aps-blocked-account': [
    'DE', 'AT', 'CH', 'LI', 'NO', 'FI', 'CZ', 'IS',
  ],
  'uk-graduate-route-vs-canada-pgwp-vs-australia-subclass-485': [
    'GB', 'CA', 'AU', 'IE', 'NZ', 'US', 'DE', 'NL',
  ],
  'fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext': [
    'GB', 'US', 'DE', 'JP', 'KR', 'FR', 'HU', 'CN',
  ],
  'ielts-vs-toefl-vs-pte-vs-duolingo-official-score-benchmarks': [
    'GB', 'US', 'CA', 'AU', 'IE', 'NZ', 'SG', 'NL',
  ],
  'europe-study-destinations-without-ielts-moi-rules': [
    'DE', 'FR', 'IT', 'PL', 'HU', 'MT', 'CY', 'LV',
  ],
  'stem-ai-masters-degrees-under-5000-eur-in-europe': [
    'DE', 'IT', 'AT', 'PT', 'PL', 'EE', 'BE', 'ES',
  ],
  'studying-medicine-mbbs-md-abroad-accreditation-licensing': [
    'GE', 'HU', 'PL', 'CZ', 'RO', 'BG', 'UZ', 'GD',
  ],
  'part-time-work-rights-minimum-wage-international-students-30-countries': [
    'AU', 'CA', 'DE', 'GB', 'IE', 'FR', 'ES', 'JP',
  ],
  'sop-academic-transcript-verification-wes-enic-naric-apostille': [
    'US', 'CA', 'DE', 'GB', 'NL', 'AU', 'IT', 'SE',
  ],
  'affordable-english-taught-degrees-asia-middle-east': [
    'MY', 'TW', 'KR', 'JP', 'AE', 'SA', 'QA', 'BN',
  ],
  'study-in-canada-vs-germany-vs-uk-2026-2027-comparison': [
    'CA', 'DE', 'GB', 'IE', 'AU', 'NL', 'FR', 'SE',
  ],
  'how-to-get-aps-certificate-for-germany-india-vietnam-china': [
    'DE', 'IN', 'VN', 'CN', 'AT', 'BE', 'CH', 'NL',
  ],
  'masters-in-data-science-and-ai-in-europe-tuition-free-public-universities': [
    'DE', 'CH', 'AT', 'IT', 'FR', 'FI', 'SE', 'EE',
  ],
  'student-health-insurance-and-blocked-account-rules-germany-france-netherlands-australia': [
    'DE', 'FR', 'NL', 'AU', 'AT', 'BE', 'CH', 'IE',
  ],
  'how-to-write-winning-scholarship-motivation-letter-daad-erasmus-chevening-fulbright': [
    'DE', 'GB', 'US', 'FR', 'NL', 'SE', 'HU', 'JP',
  ],
  'credit-transfer-ects-grading-scale-and-gpa-conversion-guide': [
    'DE', 'US', 'GB', 'CA', 'NL', 'IT', 'FR', 'CH',
  ],
};

/**
 * Returns 8 top destination CountryRecord items for a given /guides/:slug page
 * to power the bidirectional "Top Destination Country Hubs for This Guide" block.
 */
export function getGuideTopCountryHubs(guideSlug: string): CountryRecord[] {
  const targetIds = GUIDE_TOP_COUNTRY_IDS[guideSlug] ?? [
    'DE', 'GB', 'CA', 'AU', 'US', 'IE', 'FR', 'JP',
  ];
  return targetIds
    .map((id) => COUNTRIES_BY_ID[id])
    .filter((c): c is CountryRecord => Boolean(c));
}

/**
 * Returns matched Universities and Scholarships for a given /guides/:slug page
 * so every Evergreen Guide links bidirectionally to University profiles and Scholarship pages.
 */
export function getGuideRelatedUniversitiesAndScholarships(guideSlug: string): {
  universities: InstitutionRecord[];
  scholarships: ScholarshipRecord[];
} {
  const countryIds = new Set(
    GUIDE_TOP_COUNTRY_IDS[guideSlug] ?? ['DE', 'GB', 'CA', 'AU', 'US', 'NL']
  );
  const universities = VERIFIED_INSTITUTIONS.filter((u) =>
    countryIds.has(u.countryId)
  ).slice(0, 6);
  const scholarships = VERIFIED_SCHOLARSHIPS.filter((s) =>
    countryIds.has(s.countryId)
  ).slice(0, 4);
  return { universities, scholarships };
}

/**
 * Returns the 4 most relevant Evergreen Guides for a Scholarship detail page (/scholarships/:slug).
 */
export function getScholarshipRelevantGuides(
  countryId: string
): EvergreenGuideRecord[] {
  const slugs = [
    'how-to-write-winning-scholarship-motivation-letter-daad-erasmus-chevening-fulbright',
    'fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext',
    countryId === 'DE'
      ? 'how-to-get-aps-certificate-for-germany-india-vietnam-china'
      : 'credit-transfer-ects-grading-scale-and-gpa-conversion-guide',
    ['CA', 'DE', 'GB'].includes(countryId)
      ? 'study-in-canada-vs-germany-vs-uk-2026-2027-comparison'
      : 'sop-academic-transcript-verification-wes-enic-naric-apostille',
  ];
  return slugs
    .map((s) => EVERGREEN_GUIDES_BY_SLUG[s])
    .filter((g): g is EvergreenGuideRecord => Boolean(g));
}

export { EVERGREEN_GUIDES };
