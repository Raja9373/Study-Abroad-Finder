/**
 * Normalized, PostgreSQL-ready TypeScript schema definitions for StudyAbroadFinder.com
 * Designed for 1:1 relational table mapping in Phase 2/3 without data refactoring.
 */

export type CountryTier = 1 | 2 | 3;

export type VerificationStatus =
  | 'OFFICIALLY_VERIFIED'
  | 'SECONDARY_VERIFIED'
  | 'AWAITING_VERIFICATION';

export type LinkStatus =
  | 'WORKING'
  | 'BROKEN'
  | 'REDIRECTED'
  | 'AWAITING_VERIFICATION';

export type SupportedLocale =
  | 'en'
  | 'es'
  | 'de'
  | 'fr'
  | 'hi'
  | 'ar'
  | 'zh-CN'
  | 'zh-TW'
  | 'pt'
  | 'no'
  | 'da'
  | 'sv';

export type DisplayCurrency = 'USD' | 'EUR' | 'GBP' | 'AUD' | 'CAD' | 'INR';

export type WorldRegion =
  | 'Africa'
  | 'Americas'
  | 'Asia'
  | 'Europe'
  | 'Oceania'
  | 'Antarctica';

export interface OfficialAuthority {
  name: string;
  url: string | null;
  verificationStatus: VerificationStatus;
}

export interface CountryFaqItem {
  question: string;
  answer: string;
}

export interface CountrySectionSummary {
  summary: string;
  verificationStatus: VerificationStatus;
  officialGuidanceUrl: string | null;
}

export interface CountryRecord {
  /** ISO-3166-1 alpha-2 code (primary key) */
  id: string;
  /** ISO-3166-1 alpha-3 code */
  alpha3: string;
  /** Canonical URL slug */
  slug: string;
  name: string;
  region: WorldRegion;
  subregion: string;
  tier: CountryTier;
  currencyCode: string;
  currencySymbol: string;
  officialLanguages: string[];
  educationRegulator: OfficialAuthority;
  immigrationAuthority: OfficialAuthority;
  officialStudyPortal: OfficialAuthority | null;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string | null;
  dataCoveragePercent: number;
  educationSystem: CountrySectionSummary;
  qualificationFramework: CountrySectionSummary;
  tuitionOverview: CountrySectionSummary;
  visaSummary: CountrySectionSummary;
  workRights: CountrySectionSummary;
  postStudyWork: CountrySectionSummary;
  prPathways: CountrySectionSummary;
  faqs: CountryFaqItem[];
}

export interface InstitutionRecord {
  id: string;
  slug: string;
  countryId: string;
  name: string;
  city: string;
  stateOrRegion: string;
  institutionType:
    | 'Public Research'
    | 'Private Non-Profit'
    | 'Comprehensive Private'
    | 'National Research'
    | 'Technical / Applied';
  publicOrPrivate: 'Public' | 'Private Non-Profit' | 'Private';
  establishmentYear: number;
  officialWebsite: string;
  admissionsPortalUrl: string | null;
  tuitionScheduleUrl: string | null;
  accreditationAuthority: string;
  qualificationFrameworkLevel: string;
  overview: string;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string | null;
}

export interface CampusRecord {
  id: string;
  institutionId: string;
  name: string;
  city: string;
  isMainCampus: boolean;
  campusType: 'Main' | 'Branch' | 'Medical / Clinical' | 'Research / Satellite';
  officialCampusUrl: string;
  verificationStatus: VerificationStatus;
}

export interface InstitutionDocumentLinkRecord {
  id: string;
  institutionId: string;
  countryId: string;
  title: string;
  documentType:
    | 'Undergraduate Prospectus'
    | 'Postgraduate Prospectus'
    | 'International Student Guide'
    | 'Tuition Fee Schedule'
    | 'Academic Calendar';
  externalUrl: string | null;
  academicYear: string;
  status: 'WORKING' | 'AWAITING_VERIFICATION';
  lastCheckedDate: string;
}

export interface CourseRecord {
  id: string;
  slug: string;
  countryId: string;
  institutionId: string;
  title: string;
  degreeLevel: 'Bachelor' | 'Master' | 'Doctorate';
  awardType: string;
  fieldOfStudy:
    | 'Computer Science'
    | 'Data Science & AI'
    | 'Engineering'
    | 'Business / MBA'
    | 'Finance'
    | 'Public Health'
    | 'Biotechnology'
    | 'Renewable Energy'
    | 'Law'
    | 'Architecture'
    | 'Humanities & Social Sciences';
  durationMonths: number;
  durationLabel: string;
  studyMode: 'Full-time' | 'Full-time / Part-time' | 'On-campus';
  instructionLanguage: string;
  intakes: string[];
  domesticFee: string;
  internationalFee: string;
  currency: string;
  academicYear: string;
  englishRequirements: string;
  academicEligibility: string;
  qualificationFrameworkLevel: string;
  campusName: string;
  officialCourseUrl: string;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string | null;
}

export type ScholarshipFundingType =
  | 'FULLY_FUNDED'
  | 'PARTIALLY_FUNDED'
  | 'TUITION_DISCOUNT';

export type ScholarshipEligibilityGroup =
  | 'ALL_INTERNATIONAL'
  | 'DEVELOPING_AND_PARTNER'
  | 'COMMONWEALTH'
  | 'NON_EEA'
  | 'ASEAN'
  | 'DEVELOPING_COUNTRIES';

export interface ScholarshipRecord {
  id: string;
  slug: string;
  countryId: string;
  hostCountry: string;
  name: string;
  provider: string;
  fundingType: ScholarshipFundingType;
  tuitionCoverage: string;
  livingStipend: string;
  travelAllowance: string;
  eligibleNationalities: ScholarshipEligibilityGroup;
  eligibleNationalitySummary: string;
  eligibleInstitutionIds?: string[];
  eligibleInstitutionsSummary?: string;
  studyLevels: Array<'Bachelor' | 'Master' | 'Doctorate' | 'Research'>;
  minGpa4Scale: number | null;
  academicRequirements: string;
  englishRequirements: string;
  typicalDeadlineWindow: string;
  deadlineMonths: number[];
  officialApplicationUrl: string;
  conditions: string;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string;
}

export interface VisaRuleRecord {
  id: string;
  nationalityCountryId: string | 'ALL';
  residenceCountryId: string | 'ALL';
  destinationCountryId: string;
  visaCategoryName: string;
  officialVisaPortalUrl: string | null;
  financialRequirementNote: string;
  workPermissionNote: string;
  processingNote: string;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string | null;
}

export interface Tier1VisaProfileRecord {
  id: string;
  countryId: string;
  visaSubclassOrName: string;
  studyLevelsSupported: Array<'Bachelor' | 'Master' | 'Doctorate' | 'Language / Foundation'>;
  visaFeeLocal: string;
  visaFeeCurrency: string;
  healthInsuranceRequirement: string;
  biometricsAndMedical: string;
  policeClearanceRule: string;
  stepByStepChecklist: string[];
  officialVisaUrl: string;
  effectiveDate: string;
  lastCheckedDate: string;
  verificationStatus: VerificationStatus;
}

export interface ProofOfFundsRecord {
  id: string;
  countryId: string;
  schemeName: string;
  officialMinimumAmount: number | null;
  currency: string;
  officialMinimumLabel: string;
  officialMinimumNote: string;
  practicalLivingEstimateNote: string;
  acceptedDocuments: string[];
  holdingPeriodRule: string;
  sponsorRules: string;
  officialSourceUrl: string;
  effectiveDate: string;
  lastCheckedDate: string;
  verificationStatus: VerificationStatus;
}

export interface LanguageRuleRecord {
  id: string;
  countryId: string;
  institutionId: string | null;
  scopeLabel: string;
  ieltsAcademic: string;
  toeflIbt: string;
  pteAcademic: string;
  duolingoDet: string;
  cambridgeEnglish: string;
  moiWaiverAccepted: 'CASE_BY_CASE' | 'LIMITED' | 'NOT_ACCEPTED_FOR_VISA';
  moiWaiverPolicy: string;
  moiExplicitWarning: string;
  visaLanguageNote: string;
  officialSourceUrl: string;
  lastCheckedDate: string;
  verificationStatus: VerificationStatus;
}

export interface CityLivingCostRecord {
  id: string;
  countryId: string;
  city: string;
  currency: string;
  accommodationRange: string;
  foodRange: string;
  transportRange: string;
  utilitiesRange: string;
  mandatoryInsuranceNote: string;
  monthlyTotalRange: string;
  monthlyMinNum: number;
  monthlyMaxNum: number;
  priceReferenceDate: string;
  sourceLabel: string;
  sourceUrl: string;
  isEstimate: true;
}

export interface StudentWorkRightsRecord {
  id: string;
  countryId: string;
  visaCategory: string;
  termTimeHoursLimit: string;
  vacationWorkRules: string;
  internshipRules: string;
  minimumWageReference: string;
  effectiveDate: string;
  officialSourceUrl: string;
  verificationStatus: VerificationStatus;
}

export interface DocumentLinkRecord {
  id: string;
  countryId: string;
  title: string;
  category:
    | 'Education Regulator'
    | 'Immigration & Visa'
    | 'National Study Portal'
    | 'Scholarship Authority'
    | 'Degree Recognition';
  externalUrl: string;
  linkStatus: LinkStatus;
  lastCheckedDate: string | null;
}

export interface OfficialSourceRecord {
  id: string;
  countryId: string;
  publisherName: string;
  sourceUrl: string;
  scope: string;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string | null;
}

export interface CoreModuleDefinition {
  id: number;
  slug: string;
  path: string;
  title: string;
  shortDescription: string;
  category:
    | 'Discovery & Institutions'
    | 'Scholarships & Deadlines'
    | 'Visas & Language'
    | 'Costs, Work & Long-Term';
}

export type PostStudyDegreeLevel =
  | 'Bachelor'
  | 'Taught Master'
  | 'Research Master'
  | 'Doctorate';

export interface PostStudyWorkRecord {
  id: string;
  countryId: string;
  permitName: string;
  eligibleQualificationLevels: PostStudyDegreeLevel[];
  validityDuration: string;
  validityByLevelSummary: string;
  applicationDeadlineWindow: string;
  officialFee: string;
  workAndEmployerConditions: string;
  guaranteeNotice: string;
  publisher: string;
  officialSourceUrl: string;
  effectiveDate: string;
  lastCheckedDate: string;
  verificationStatus: VerificationStatus;
}

export type OccupationCluster =
  | 'Software & AI Engineering'
  | 'Data Science'
  | 'Mechanical & Electrical Engineering'
  | 'Healthcare & Nursing'
  | 'Finance & Accounting'
  | 'Biotechnology'
  | 'Architecture & Civil'
  | 'Renewable Energy';

export interface GraduateOccupationBenchmarkRecord {
  id: string;
  countryId: string;
  occupationCluster: OccupationCluster;
  relevantDegrees: string[];
  licensingRequirements: string;
  shortageListReference: string;
  startingRange: string;
  medianReference: string;
  experiencedRange: string;
  currency: string;
  dataYear: string;
  officialSourceName: string;
  officialSourceUrl: string;
  lastCheckedDate: string;
  verificationStatus: VerificationStatus;
}

export interface PrCitizenshipPathwayRecord {
  id: string;
  countryId: string;
  skilledWorkTransitionPathways: string;
  employerSponsorshipRules: string;
  salaryOrPointsThresholdReference: string;
  qualifyingPrResidenceDuration: string;
  citizenshipQualifyingDuration: string;
  studentResidenceCreditRule: string;
  publisher: string;
  officialImmigrationUrl: string;
  effectiveDate: string;
  lastCheckedDate: string;
  verificationStatus: VerificationStatus;
}

export interface FamilyDependantRuleRecord {
  id: string;
  countryId: string;
  spousePartnerEligibility: string;
  childrenEligibility: string;
  spouseWorkRights: string;
  childrenPublicSchoolingRules: string;
  additionalProofOfFundsRules: string;
  studyLevelCaveat: string;
  officialSourceUrl: string;
  effectiveDate: string;
  lastCheckedDate: string;
  verificationStatus: VerificationStatus;
}

export interface DegreeRecognitionRecord {
  id: string;
  countryId: string;
  nationalQualificationFramework: string;
  officialRecognitionAuthority: string;
  authorityUrl: string;
  academicVsRegulatedProfessionNote: string;
  credentialEvaluationSteps: string[];
  lastCheckedDate: string;
  verificationStatus: VerificationStatus;
}

export interface ExchangeProgramRecord {
  id: string;
  slug: string;
  name: string;
  hostRegionOrCountry: string;
  programType: 'Academic Exchange' | 'Research Fellowship' | 'Pathway / Joint Degree';
  eligibleLevels: string[];
  fundingSummary: string;
  officialUrl: string;
  lastCheckedDate: string;
  verificationStatus: VerificationStatus;
}

export interface KnowledgeGuideRecord {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: 'Planning & Discovery' | 'Applications & Essays' | 'Visas & Rights' | 'Travel & Settlement';
  summary: string;
  readingTimeMinutes: number;
  lastUpdatedDate: string;
  keyTakeaways: string[];
  sections: Array<{ heading: string; body: string }>;
  relatedModuleLinks: Array<{ label: string; to: string }>;
}
