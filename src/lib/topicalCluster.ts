import { COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import {
  EVERGREEN_GUIDES,
  EVERGREEN_GUIDES_BY_SLUG,
  type EvergreenGuideRecord,
} from '@/src/data/postStudy/evergreenGuides';
import type { CountryRecord } from '@/src/types/education';

const MEDICAL_HUB_IDS = new Set([
  'GE', 'AM', 'AZ', 'UZ', 'KG', 'KZ', 'RU', 'UA', 'BY', 'MD',
  'BG', 'RO', 'HU', 'PL', 'CZ', 'SK', 'HR', 'RS', 'BA',
  'GD', 'KN', 'VC', 'AG', 'BB', 'LC', 'DM', 'JM', 'CU',
  'PH', 'NP', 'BD', 'LK', 'CN', 'EG', 'TR', 'IT',
]);

const GERMANIC_OR_BLOCKED_ACCOUNT_IDS = new Set([
  'DE', 'AT', 'CH', 'LI', 'BE', 'LU',
]);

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

  if (GERMANIC_OR_BLOCKED_ACCOUNT_IDS.has(country.id)) {
    pushSlug('study-in-germany-for-free-tuition-aps-blocked-account');
  }

  if (ANGLO_PSW_HUB_IDS.has(country.id)) {
    pushSlug('uk-graduate-route-vs-canada-pgwp-vs-australia-subclass-485');
    pushSlug('ielts-vs-toefl-vs-pte-vs-duolingo-official-score-benchmarks');
  }

  if (country.region === 'Europe') {
    pushSlug('stem-ai-masters-degrees-under-5000-eur-in-europe');
    pushSlug('europe-study-destinations-without-ielts-moi-rules');
  }

  if (country.region === 'Asia') {
    pushSlug('affordable-english-taught-degrees-asia-middle-east');
  }

  if (MEDICAL_HUB_IDS.has(country.id)) {
    pushSlug('studying-medicine-mbbs-md-abroad-accreditation-licensing');
  }

  if (options?.hasScholarships) {
    pushSlug('fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext');
  }

  // Universal high-utility guides to ensure 4 rich cards on every country hub
  pushSlug('part-time-work-rights-minimum-wage-international-students-30-countries');
  pushSlug('sop-academic-transcript-verification-wes-enic-naric-apostille');
  pushSlug('fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext');
  pushSlug('ielts-vs-toefl-vs-pte-vs-duolingo-official-score-benchmarks');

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
 * Generates contextual inline /guides/:slug links for all 280 University pages and 560 Course pages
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

  const admissionsGuide = isMedicalField
    ? EVERGREEN_GUIDES_BY_SLUG['studying-medicine-mbbs-md-abroad-accreditation-licensing']
    : isEurope
      ? EVERGREEN_GUIDES_BY_SLUG['europe-study-destinations-without-ielts-moi-rules']
      : EVERGREEN_GUIDES_BY_SLUG['sop-academic-transcript-verification-wes-enic-naric-apostille'];

  const languageOrCredentialGuide =
    EVERGREEN_GUIDES_BY_SLUG['ielts-vs-toefl-vs-pte-vs-duolingo-official-score-benchmarks'];

  const tuitionGuide =
    GERMANIC_OR_BLOCKED_ACCOUNT_IDS.has(countryId)
      ? EVERGREEN_GUIDES_BY_SLUG['study-in-germany-for-free-tuition-aps-blocked-account']
      : isEurope
        ? EVERGREEN_GUIDES_BY_SLUG['stem-ai-masters-degrees-under-5000-eur-in-europe']
        : isAsia
          ? EVERGREEN_GUIDES_BY_SLUG['affordable-english-taught-degrees-asia-middle-east']
          : EVERGREEN_GUIDES_BY_SLUG['fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext'];

  const scholarshipGuide =
    EVERGREEN_GUIDES_BY_SLUG['fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext'];

  const visaAndWorkGuide = ANGLO_PSW_HUB_IDS.has(countryId)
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
      anchorText: 'Official IELTS, TOEFL, PTE & Duolingo Score Benchmarks Guide',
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
      anchorText: 'Fully Funded Government Scholarships (Chevening, Fulbright, DAAD, Erasmus+, MEXT)',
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

export { EVERGREEN_GUIDES };
