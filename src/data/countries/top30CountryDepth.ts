import type { CountryRecord } from '@/src/types/education';

export interface Top30CountryDepthProfile {
  countryId: string;
  isTop30Flagship: boolean;
  primaryIntake2026: string;
  secondaryIntake2027: string;
  applicationWindow2026: string;
  visaFilingLeadTime: string;
  tuitionBandBenchmark: string;
  proofOfFundsThreshold: string;
  partTimeWorkBenchmark: string;
  postStudyWorkBenchmark: string;
  peerComparisonIds: string[];
}

export interface SendingCorridorOrigin {
  id: string;
  name: string;
  slug: string;
  complianceHighlight: (destId: string, destName: string) => string;
}

export const MAJOR_SENDING_CORRIDOR_ORIGINS: SendingCorridorOrigin[] = [
  {
    id: 'IN',
    name: 'India',
    slug: 'india',
    complianceHighlight: (destId, destName) =>
      destId === 'DE'
        ? 'Mandatory APS India Certificate (aps-india.de) before German National Visa appointment + €11,904/year Sperrkonto.'
        : destId === 'FR'
          ? 'Campus France Etudes en France dossier + Franco-Indian bilateral 24-month post-study RECE visa eligibility for Master’s graduates.'
          : destId === 'GB'
            ? 'CAS issuance + 28-day consecutive bank balance rule + UKVI-approved TB screening & ATAS clearance for sensitive STEM fields.'
            : `Verified Indian CBSE/ICSE/UGC credential recognition, Hague e-Sanad Apostille, and financial sponsorship rules for ${destName}.`,
  },
  {
    id: 'NG',
    name: 'Nigeria',
    slug: 'nigeria',
    complianceHighlight: (destId, destName) =>
      destId === 'GB'
        ? 'WAEC/NECO C6+ English waiver eligibility at selected UK universities + 28-day liquid proof of funds & IOM TB certificate.'
        : destId === 'CA'
          ? 'IRCC Provincial Attestation Letter (PAL) + CA$20,635/year living proof + 6-month verified Nigerian bank history.'
          : `Official NUC degree verification, WAEC/NECO secondary equivalency, and consular financial documentation for ${destName}.`,
  },
  {
    id: 'VN',
    name: 'Vietnam',
    slug: 'vietnam',
    complianceHighlight: (destId, destName) =>
      destId === 'DE'
        ? 'Mandatory APS Vietnam Certificate (German Embassy Hanoi) interview/document verification + €11,904/year Blocked Account.'
        : destId === 'AU'
          ? 'Subclass 500 Genuine Student (GS) statement + AU$29,710/year living funds + OSHC health cover.'
          : `MOET Vietnam diploma notarization, consular legalization/apostille, and bank solvency verification for ${destName}.`,
  },
  {
    id: 'BR',
    name: 'Brazil',
    slug: 'brazil',
    complianceHighlight: (destId, destName) =>
      destId === 'PT'
        ? 'CPLP bilateral student visa facilitation, ENEM score direct university admission acceptance, and Portuguese language exemption.'
        : destId === 'NL'
          ? 'IND TEV residence procedure sponsored by Dutch research university + €1,225+/month living norm verification.'
          : `MEC Brazil e-MEC degree verification, CNJ Hague Apostille stamp, and financial sponsor affidavit for ${destName}.`,
  },
  {
    id: 'PK',
    name: 'Pakistan',
    slug: 'pakistan',
    complianceHighlight: (destId, destName) =>
      destId === 'KR'
        ? 'HEC attestation + MOFA Pakistan Hague Apostille + US$20,000 bank balance certificate for Korean D-2 visa.'
        : destId === 'DE'
          ? 'German Embassy Islamabad / Consulate Karachi national visa appointment + €11,904/year Sperrkonto & HEC verification.'
          : `IBCC & HEC degree attestation, MOFA Pakistan Hague Apostille, and verified bank maintenance for ${destName}.`,
  },
  {
    id: 'BD',
    name: 'Bangladesh',
    slug: 'bangladesh',
    complianceHighlight: (destId, destName) =>
      destId === 'AE'
        ? 'UAE University-sponsored ICP/GDRFA student entry permit + Emirates ID medical fitness & mandatory health cover.'
        : destId === 'MY'
          ? 'EMGS Visa Approval Letter (VAL) online tracking + pre-arrival medical screening & Student Pass endorsement.'
          : `UGC Bangladesh / Education Board attestation, Student File foreign exchange bank remittance, and visa rules for ${destName}.`,
  },
  {
    id: 'CN',
    name: 'China',
    slug: 'china',
    complianceHighlight: (destId, destName) =>
      destId === 'DE'
        ? 'Mandatory APS China (aps.org.cn Beijing/Shanghai) academic interview & certificate + €11,904/year Blocked Account.'
        : destId === 'SG'
          ? 'CSSD / CHSI degree verification + ICA SOLAR Student’s Pass registration via Singapore Autonomous University.'
          : `CSSD/CHSI academic transcript verification, Chinese MFA Hague Apostille (effective Nov 2023), and visa filing for ${destName}.`,
  },
  {
    id: 'PH',
    name: 'Philippines',
    slug: 'philippines',
    complianceHighlight: (destId, destName) =>
      destId === 'JP'
        ? 'ISA Japan Certificate of Eligibility (CoE) + ¥2,000,000/year sponsor bank certificate & DFA Hague Apostille.'
        : destId === 'SG'
          ? 'ICA SOLAR Student’s Pass application + CHED English-medium (MOI) degree recognition.'
          : `CHED CAV certification, DFA Philippines e-Apostille verification, and proof of liquid funds for ${destName}.`,
  },
  {
    id: 'GH',
    name: 'Ghana',
    slug: 'ghana',
    complianceHighlight: (destId, destName) =>
      destId === 'GB'
        ? 'WAEC West African Senior School Certificate English recognition + UKVI 28-day maintenance funds & IOM TB screening.'
        : destId === 'US'
          ? 'Form I-20 SEVIS fee payment + U.S. Embassy Accra F-1 visa interview & NACES/WES credential evaluation.'
          : `GTEC Ghana tertiary accreditation verification, WAEC transcript validation, and student visa pathway for ${destName}.`,
  },
  {
    id: 'KE',
    name: 'Kenya',
    slug: 'kenya',
    complianceHighlight: (destId, destName) =>
      destId === 'AU'
        ? 'Subclass 500 Electronic Confirmation of Enrolment (CoE) + AU$29,710/year statutory financial capacity & biometrics.'
        : destId === 'CA'
          ? 'DLI Letter of Acceptance + PAL attestation + CA$20,635/year proof of funds & Nairobi biometrics.'
          : `CUE Kenya university accreditation verification, KNEC certificate authentication, and visa checklist for ${destName}.`,
  },
];

export const TOP_30_COUNTRY_DEPTH_PROFILES: Record<string, Top30CountryDepthProfile> = {
  US: {
    countryId: 'US',
    isTop30Flagship: true,
    primaryIntake2026: 'Fall 2026 (August – September 2026)',
    secondaryIntake2027: 'Spring 2027 (January 2027) & Summer 2027 (May 2027)',
    applicationWindow2026: 'Nov 2025 – Mar 2026 (Fall) | Jul – Oct 2026 (Spring)',
    visaFilingLeadTime: 'Up to 365 days prior to Form I-20 program start date (F-1 Visa)',
    tuitionBandBenchmark: 'US$22,000 – US$58,000/year (Public State vs. Private Research)',
    proofOfFundsThreshold: '100% of 1st-Year Form I-20 Cost of Attendance (Tuition + Living ~US$35,000–$75,000)',
    partTimeWorkBenchmark: '20 hrs/week on-campus during term; CPT/OPT for off-campus major-related roles',
    postStudyWorkBenchmark: '12 Months F-1 OPT (+24-Month STEM OPT Extension = 36 Months Total for STEM)',
    peerComparisonIds: ['CA', 'GB', 'AU'],
  },
  GB: {
    countryId: 'GB',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn 2026 (September – October 2026)',
    secondaryIntake2027: 'Winter / Spring 2027 (January – February 2027)',
    applicationWindow2026: 'Oct 2025 – Jun 2026 (UCAS / Direct PG) | Sep – Nov 2026 (Jan Intake)',
    visaFilingLeadTime: 'Up to 6 months before CAS course start date (3-week standard UKVI decision)',
    tuitionBandBenchmark: '£16,000 – £38,000/year (1-Year Master’s & 3-Year Bachelor’s)',
    proofOfFundsThreshold: '£1,483/month (London, max 9 mos = £13,347) or £1,136/month (Outside London = £10,224) held 28 days',
    partTimeWorkBenchmark: '20 hrs/week during term time; full-time during official university vacations',
    postStudyWorkBenchmark: '2 Years UK Graduate Route (3 Years for PhD / Doctoral graduates)',
    peerComparisonIds: ['IE', 'CA', 'AU'],
  },
  CA: {
    countryId: 'CA',
    isTop30Flagship: true,
    primaryIntake2026: 'Fall 2026 (September 2026)',
    secondaryIntake2027: 'Winter 2027 (January 2027) & Summer 2027 (May 2027)',
    applicationWindow2026: 'Oct 2025 – Mar 2026 (Fall) | Jun – Sep 2026 (Winter)',
    visaFilingLeadTime: '12–16 weeks before intake (requires DLI LOA + Provincial Attestation Letter PAL)',
    tuitionBandBenchmark: 'CA$20,000 – CA$45,000/year',
    proofOfFundsThreshold: 'CA$20,635/year living maintenance (outside Quebec) + first-year tuition fees',
    partTimeWorkBenchmark: '24 hrs/week off-campus during regular academic sessions; full-time during scheduled breaks',
    postStudyWorkBenchmark: 'Up to 3 Years Post-Graduation Work Permit (PGWP) for Master’s & eligible degrees',
    peerComparisonIds: ['DE', 'GB', 'AU'],
  },
  AU: {
    countryId: 'AU',
    isTop30Flagship: true,
    primaryIntake2026: 'Semester 1 (February – March 2026/2027)',
    secondaryIntake2027: 'Semester 2 (July 2026) & Trimester 3 (October/November 2026)',
    applicationWindow2026: 'Aug – Dec (Semester 1) | Feb – May (Semester 2)',
    visaFilingLeadTime: '8–12 weeks before CoE start date via ImmiAccount (Subclass 500 + GS requirement)',
    tuitionBandBenchmark: 'AU$28,000 – AU$52,000/year',
    proofOfFundsThreshold: 'AU$29,710/year statutory living cost + 1st-year tuition + return airfare + OSHC',
    partTimeWorkBenchmark: '48 hrs per fortnight during study terms; unlimited hours during scheduled course breaks',
    postStudyWorkBenchmark: '2–3 Years Temporary Graduate Visa (Subclass 485 Post-Higher Education Work stream)',
    peerComparisonIds: ['NZ', 'CA', 'GB'],
  },
  DE: {
    countryId: 'DE',
    isTop30Flagship: true,
    primaryIntake2026: 'Winter Semester 2026/2027 (October 2026)',
    secondaryIntake2027: 'Summer Semester 2027 (April 2027)',
    applicationWindow2026: 'Mar – Jul 15, 2026 (Winter Intake) | Nov 2026 – Jan 15, 2027 (Summer Intake)',
    visaFilingLeadTime: '10–16 weeks prior to semester start (APS certificate required for India, Vietnam & China)',
    tuitionBandBenchmark: '€0 Tuition at most public universities (€150–€350/semester fee; €1,500/sem in BW/TUM non-EU)',
    proofOfFundsThreshold: '€11,904/year (€992/month) in a German Blocked Account (Sperrkonto)',
    partTimeWorkBenchmark: '140 full days or 280 half days per year (or up to 20 hrs/week during lecture periods)',
    postStudyWorkBenchmark: '18 Months Job-Seeker Residence Permit (§20(3) AufenthG) → EU Blue Card fast-track',
    peerComparisonIds: ['AT', 'NL', 'CA'],
  },
  FR: {
    countryId: 'FR',
    isTop30Flagship: true,
    primaryIntake2026: 'Rentrée Automne 2026 (September 2026)',
    secondaryIntake2027: 'Spring Intake 2027 (January – February 2027 at Grandes Écoles)',
    applicationWindow2026: 'Oct 2025 – Jan/Mar 2026 (Études en France / Campus France dossier)',
    visaFilingLeadTime: '8–12 weeks via Campus France + France-Visas VLS-TS long-stay student visa',
    tuitionBandBenchmark: '€2,850/year (Public Bachelor) | €3,879/year (Public Master) | €9,000–€22,000 (Grandes Écoles)',
    proofOfFundsThreshold: '€615/month minimum (€7,380/year) statutory financial guarantee',
    partTimeWorkBenchmark: '964 hours/year (~60% of statutory full-time working hours)',
    postStudyWorkBenchmark: '12 Months RECE / APS Job-Search Permit (24 Months for Indian Master’s graduates under bilateral pact)',
    peerComparisonIds: ['DE', 'IT', 'BE'],
  },
  NL: {
    countryId: 'NL',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026 (September 2026)',
    secondaryIntake2027: 'Spring Semester 2027 (February 2027 — selected Master’s tracks)',
    applicationWindow2026: 'Oct 2025 – Jan 15, 2026 (Numerus Fixus) | Oct 2025 – Apr/May 2026 (Standard Non-EEA)',
    visaFilingLeadTime: 'University-sponsored IND TEV (MVV + VVR) filed 8–10 weeks before September arrival',
    tuitionBandBenchmark: '€10,000 – €24,000/year (Non-EEA Institutional Fee; €2,601/year EEA statutory)',
    proofOfFundsThreshold: '€1,225+/month (~€14,700/year) IND study living norm',
    partTimeWorkBenchmark: '16 hrs/week year-round OR full-time in June–August (employer TWV work permit required)',
    postStudyWorkBenchmark: '12 Months Orientation Year (Zoekjaar) Permit for Highly Educated Persons',
    peerComparisonIds: ['DE', 'SE', 'IE'],
  },
  IE: {
    countryId: 'IE',
    isTop30Flagship: true,
    primaryIntake2026: 'Semester 1 / Autumn 2026 (September 2026)',
    secondaryIntake2027: 'Semester 2 / Spring 2027 (January 2027)',
    applicationWindow2026: 'Oct 2025 – May 2026 (Autumn) | Aug – Oct 2026 (January Intake)',
    visaFilingLeadTime: '8–12 weeks via AVATS online portal + VFS biometrics (Long Stay D Study Visa)',
    tuitionBandBenchmark: '€12,000 – €26,000/year',
    proofOfFundsThreshold: '€10,000/year living funds (or Education Bond) + €6,000+ upfront tuition payment receipt',
    partTimeWorkBenchmark: '20 hrs/week during term time; 40 hrs/week during Jun–Sep & Dec 15–Jan 15 holidays',
    postStudyWorkBenchmark: '24 Months Stamp 1G Third Level Graduate Scheme for Master’s/PhD (12 Months for Honours Bachelor)',
    peerComparisonIds: ['GB', 'NL', 'CA'],
  },
  SE: {
    countryId: 'SE',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026 (Late August 2026)',
    secondaryIntake2027: 'Spring Semester 2027 (January 2027)',
    applicationWindow2026: 'Oct 15, 2025 – Jan 15, 2026 (Universityadmissions.se First Round)',
    visaFilingLeadTime: '8–12 weeks via Swedish Migration Agency (Migrationsverket) after first tuition installment',
    tuitionBandBenchmark: 'SEK 90,000 – SEK 185,000/year (~€8,000 – €16,200/year; €0 for EU/EEA)',
    proofOfFundsThreshold: 'SEK 10,314/month (SEK 103,140–123,768/year) personal bank balance',
    partTimeWorkBenchmark: 'No statutory weekly hour limit for degree students holding a valid higher-education residence permit',
    postStudyWorkBenchmark: '12 Months Residence Permit to Seek Employment or Start a Business After Studies',
    peerComparisonIds: ['FI', 'DK', 'NL'],
  },
  FI: {
    countryId: 'FI',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026 (August – September 2026)',
    secondaryIntake2027: 'Spring Semester 2027 (January 2027 — selected UAS & Master’s programs)',
    applicationWindow2026: 'Jan 2026 Joint Application Window on Studyinfo.fi (Opintopolku)',
    visaFilingLeadTime: '6–10 weeks via Enter Finland portal & VFS biometrics',
    tuitionBandBenchmark: '€8,000 – €18,000/year (with early-bird & performance waivers; €0 for EU/EEA)',
    proofOfFundsThreshold: '€800/month (€9,600/year) in a personal bank account verified by Migri',
    partTimeWorkBenchmark: 'Up to 30 hours/week on average over the calendar year',
    postStudyWorkBenchmark: '2 Years Job-Seeker / Extended Residence Permit for Graduates (Continuous A-Permit)',
    peerComparisonIds: ['SE', 'NO', 'EE'],
  },
  NO: {
    countryId: 'NO',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026 (August 2026)',
    secondaryIntake2027: 'Limited Exchange / PhD Rolling Intakes (January 2027)',
    applicationWindow2026: 'Nov 1 – Dec 1, 2025 (Non-EU Søknadsweb Deadline for Autumn 2026)',
    visaFilingLeadTime: '8–12 weeks via UDI (Norwegian Directorate of Immigration)',
    tuitionBandBenchmark: 'NOK 85,000 – NOK 260,000/year for Non-EU/EEA (€0 for EU/EEA/Swiss & PhD fellows)',
    proofOfFundsThreshold: 'NOK 151,690/year (~€13,000/year) deposited into Norwegian university/student account',
    partTimeWorkBenchmark: '20 hrs/week during semesters; full-time during official holidays',
    postStudyWorkBenchmark: '12 Months Job Seeker Residence Permit for Recent Graduates',
    peerComparisonIds: ['SE', 'FI', 'DK'],
  },
  DK: {
    countryId: 'DK',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026 (September 2026)',
    secondaryIntake2027: 'Spring Semester 2027 (February 2027)',
    applicationWindow2026: 'Jan – Mar 15, 2026 (Non-EU Master’s & Optagelse.dk Bachelor Deadline)',
    visaFilingLeadTime: '6–10 weeks via SIRI (Danish Agency for International Recruitment and Integration) ST1 form',
    tuitionBandBenchmark: '€8,000 – €16,500/year (€0 for EU/EEA/Swiss citizens)',
    proofOfFundsThreshold: 'DKK 6,820/month (~DKK 81,840/year or ~€11,000/year; waived if first tuition installment paid)',
    partTimeWorkBenchmark: '20 hrs/week during September–May; full-time in June, July, and August',
    postStudyWorkBenchmark: '3 Years Job-Seeking Residence Permit for Graduates of Danish State-Approved Degrees',
    peerComparisonIds: ['SE', 'NL', 'DE'],
  },
  CH: {
    countryId: 'CH',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026 (Mid-September 2026)',
    secondaryIntake2027: 'Spring Semester 2027 (February 2027 — selected Master’s & Cantonal universities)',
    applicationWindow2026: 'Nov 1 – Dec 15, 2025 (ETH Zurich / EPFL Early Round) | Jan – Apr 30, 2026 (Cantonal Universities)',
    visaFilingLeadTime: '10–14 weeks via Swiss Embassy & Cantonal Migration Office (National D Visa)',
    tuitionBandBenchmark: 'CHF 1,460 – CHF 4,400/year at Federal & Cantonal Public Universities',
    proofOfFundsThreshold: 'CHF 21,000 – CHF 24,000/year held in a FINMA-recognized bank registered in Switzerland',
    partTimeWorkBenchmark: '15 hrs/week during semesters (after 6 months of study for non-EU/EFTA); full-time in breaks',
    postStudyWorkBenchmark: '6 Months Post-Graduation Job-Search Permit (L-Permit with high-value labor market access)',
    peerComparisonIds: ['DE', 'AT', 'NL'],
  },
  IT: {
    countryId: 'IT',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026/2027 (September – October 2026)',
    secondaryIntake2027: 'Second Call / Spring Intake (February 2027 — selected universities)',
    applicationWindow2026: 'Nov 2025 – Apr 2026 (University Pre-Admission) + Apr – Jul 2026 (Universitaly Pre-Enrollment)',
    visaFilingLeadTime: '8–12 weeks via Universitaly portal + Italian Consulate D-Studio Visa appointment',
    tuitionBandBenchmark: '€900 – €3,900/year at Public Universities (DSU Regional Scholarship & ISEE fee reduction eligible)',
    proofOfFundsThreshold: '€6,079.45/year (~€506.62/month) personal/familial liquid bank funds + accommodation proof',
    partTimeWorkBenchmark: '20 hrs/week during academic terms (up to 1,040 hours/year)',
    postStudyWorkBenchmark: '12 Months Permesso di Soggiorno per Attesa Occupazione (Job-Seeker Permit)',
    peerComparisonIds: ['ES', 'FR', 'DE'],
  },
  ES: {
    countryId: 'ES',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026 (September – October 2026)',
    secondaryIntake2027: 'Spring Semester 2027 (January – February 2027)',
    applicationWindow2026: 'Jan – Jun 2026 (Autonomous Community Public University Pre-Registration)',
    visaFilingLeadTime: '8–12 weeks via BLS Spain / Spanish Consulate (Visado de Estudios >180 Days)',
    tuitionBandBenchmark: '€1,500 – €4,500/year (Public Universities) | €9,000 – €28,000/year (Private Business Schools)',
    proofOfFundsThreshold: '100% of IPREM (~€600/month = €7,200/year) + private zero-copay Spanish health insurance',
    partTimeWorkBenchmark: 'Up to 30 hrs/week automatic work authorization under Royal Decree 629/2022',
    postStudyWorkBenchmark: '12–24 Months Residence Authorization for Job Search or Entrepreneurship After Studies',
    peerComparisonIds: ['IT', 'PT', 'FR'],
  },
  AT: {
    countryId: 'AT',
    isTop30Flagship: true,
    primaryIntake2026: 'Winter Semester 2026/2027 (October 2026)',
    secondaryIntake2027: 'Summer Semester 2027 (March 2027)',
    applicationWindow2026: 'Mar – Jul/Sep 2026 (Winter) | Nov 2026 – Feb 2027 (Summer)',
    visaFilingLeadTime: '10–14 weeks for Aufenthaltsbewilligung – Studierender + Visa D entry stamp',
    tuitionBandBenchmark: '€1,453.44/year (€726.72/semester) for Non-EU at Public Universities',
    proofOfFundsThreshold: '€678.42/month (under age 24 = ~€8,141/yr) or €1,217.96/month (age 24+ = ~€14,615/yr) via OeAD norms',
    partTimeWorkBenchmark: 'Up to 20 hrs/week across all degree levels (AMS Beschäftigungsbewilligung via employer)',
    postStudyWorkBenchmark: '12 Months Residence Permit Renewal for Job Search → Red-White-Red Card (Rot-Weiß-Rot – Karte)',
    peerComparisonIds: ['DE', 'CH', 'CZ'],
  },
  BE: {
    countryId: 'BE',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Academic Year 2026/2027 (Mid-September 2026)',
    secondaryIntake2027: 'February 2027 (Selected Master’s modules at KU Leuven / Ghent / ULB)',
    applicationWindow2026: 'Oct 2025 – Mar 1, 2026 (Non-EEA Master’s Deadline at Flemish & Walloon Public Universities)',
    visaFilingLeadTime: '8–12 weeks for Belgian Long-Stay D Visa (requires APS for Chinese degrees)',
    tuitionBandBenchmark: '€1,116 – €9,000/year at KU Leuven, Ghent, UCLouvain & ULB',
    proofOfFundsThreshold: '€803/month (~€9,636/year for 2026/2027) via university blocked account or Annexe 32 sponsor',
    partTimeWorkBenchmark: '20 hrs/week during academic terms; full-time during official university vacations',
    postStudyWorkBenchmark: '12 Months Search Year (Zoekjaar / Année de Recherche) Residence Card A',
    peerComparisonIds: ['NL', 'FR', 'DE'],
  },
  PL: {
    countryId: 'PL',
    isTop30Flagship: true,
    primaryIntake2026: 'Winter Semester 2026/2027 (October 2026)',
    secondaryIntake2027: 'Summer Semester 2027 (February – March 2027)',
    applicationWindow2026: 'Feb – Jul 2026 (Winter) | Oct 2026 – Jan 2027 (Summer)',
    visaFilingLeadTime: '6–10 weeks for Polish National D-Type Student Visa (e-Konsulat / VFS)',
    tuitionBandBenchmark: '€2,000 – €4,800/year for English-taught programs at Public Universities',
    proofOfFundsThreshold: 'PLN 776/month (~PLN 9,312/year) + accommodation cost + return ticket reserve (~PLN 2,500)',
    partTimeWorkBenchmark: '20 hrs/week on National Visa; full-time work access once Temporary Residence Card (Karta Pobytu) is held & after graduation',
    postStudyWorkBenchmark: '9 Months Temporary Residence Permit for Graduates Looking for Work (plus work-permit exemption for full-time Polish degree graduates)',
    peerComparisonIds: ['CZ', 'HU', 'DE'],
  },
  CZ: {
    countryId: 'CZ',
    isTop30Flagship: true,
    primaryIntake2026: 'Winter Semester 2026/2027 (September – October 2026)',
    secondaryIntake2027: 'Summer Semester 2027 (February 2027)',
    applicationWindow2026: 'Nov 2025 – Feb/Apr 2026 (Charles University, CTU Prague & Masaryk University)',
    visaFilingLeadTime: '60 days statutory decision window for Long-Term Visa/Permit for Studies (Režim Student)',
    tuitionBandBenchmark: '€3,000 – €8,500/year in English (€0 Tuition for programs taught in Czech at public universities)',
    proofOfFundsThreshold: 'CZK 124,500+/year (~€5,000/year based on Czech existential minimum formula) + international debit card',
    partTimeWorkBenchmark: 'Unlimited hours for full-time students enrolled in Ministry-accredited degree programs (§98 Employment Act)',
    postStudyWorkBenchmark: '9 Months Long-Term Residence Permit for the Purpose of Seeking Employment + free Czech labor market access',
    peerComparisonIds: ['PL', 'AT', 'HU'],
  },
  HU: {
    countryId: 'HU',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026/2027 (September 2026)',
    secondaryIntake2027: 'Spring Semester 2027 (February 2027)',
    applicationWindow2026: 'Nov 15 – Jan 15 (Stipendium Hungaricum) | Jan – May 2026 (Fee-Paying Direct Admission)',
    visaFilingLeadTime: '6–10 weeks via Enter Hungary & Hungarian Embassy D-Type Residence Permit',
    tuitionBandBenchmark: '€3,200 – €7,500/year (Engineering/CS/Business; €12,000–€16,000/year Medicine; €0 under Stipendium Hungaricum)',
    proofOfFundsThreshold: '€6,000 – €8,000/year liquid bank balance or Stipendium Hungaricum Letter of Award',
    partTimeWorkBenchmark: '30 hrs/week during term time; 66 working days (or 90 days under age 25) full-time outside term time',
    postStudyWorkBenchmark: '9 Months Study-to-Work / Job-Search Residence Permit',
    peerComparisonIds: ['PL', 'CZ', 'AT'],
  },
  PT: {
    countryId: 'PT',
    isTop30Flagship: true,
    primaryIntake2026: '1st Semester 2026/2027 (September 2026)',
    secondaryIntake2027: '2nd Semester 2027 (February 2027 — selected Master’s/PhD)',
    applicationWindow2026: 'Jan – May 2026 (International Student Statute Rounds 1 & 2 at Porto, Lisbon & Coimbra)',
    visaFilingLeadTime: '8–12 weeks via VFS Portugal / E-Visa & AIMA Residence Permit appointment',
    tuitionBandBenchmark: '€3,000 – €7,000/year at Public Universities (CPLP 40%–50% tuition reduction at many faculties)',
    proofOfFundsThreshold: '12 × Portuguese Minimum Monthly Wage (~€820/month = €9,840/year) or Term of Responsibility',
    partTimeWorkBenchmark: 'Part-time & internship work permitted with AIMA notification and social security registration',
    postStudyWorkBenchmark: '12 Months Residence Permit Renewal for Job Search After Higher Education Completion',
    peerComparisonIds: ['ES', 'IT', 'FR'],
  },
  JP: {
    countryId: 'JP',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn English-Track Intake (September – October 2026)',
    secondaryIntake2027: 'Spring Intake (April 2027 — traditional Japanese academic year start)',
    applicationWindow2026: 'Nov 2025 – Feb 2026 (Sept 2026 G30/PEAK English tracks) | Jul – Nov 2026 (April 2027 Intake)',
    visaFilingLeadTime: '10–14 weeks (University files Certificate of Eligibility CoE with ISA Japan → Embassy Visa)',
    tuitionBandBenchmark: '¥535,800/year (~US$3,600/year) standard tuition at all 86 National Universities',
    proofOfFundsThreshold: '¥2,000,000/year (~US$13,500) sponsor bank balance or MEXT Scholarship certificate',
    partTimeWorkBenchmark: '28 hrs/week during term time with Shikakugai Katsudo Kyoka stamp; 40 hrs/week during breaks',
    postStudyWorkBenchmark: '12 Months Designated Activities (Job-Hunting) Visa (renewable up to 24 months with university recommendation)',
    peerComparisonIds: ['KR', 'SG', 'DE'],
  },
  KR: {
    countryId: 'KR',
    isTop30Flagship: true,
    primaryIntake2026: 'Fall Semester 2026 (September 2026)',
    secondaryIntake2027: 'Spring Semester 2027 (March 2027)',
    applicationWindow2026: 'Feb – Apr 2026 (Fall D-2 & GKS Graduate) | Aug – Oct 2026 (Spring Intake & GKS Undergraduate)',
    visaFilingLeadTime: '6–10 weeks after university issues Standard Admission Letter (COA) for D-2 Student Visa',
    tuitionBandBenchmark: 'US$4,000 – US$9,000/year at National Universities (SNU, KAIST, Pusan) | US$7,000–$12,000 Private',
    proofOfFundsThreshold: 'US$20,000 (or KRW equivalent; ~US$15,000 outside Seoul metropolitan area) bank balance certificate',
    partTimeWorkBenchmark: '20–30 hrs/week during terms (subject to TOPIK level & immigration permission); unlimited in vacations',
    postStudyWorkBenchmark: 'Up to 2 Years D-10-1 Job-Seeking Visa (extendable to 3 years for STEM Master’s/PhD graduates)',
    peerComparisonIds: ['JP', 'SG', 'MY'],
  },
  SG: {
    countryId: 'SG',
    isTop30Flagship: true,
    primaryIntake2026: 'Academic Year 2026/2027 Semester 1 (August 2026)',
    secondaryIntake2027: 'Semester 2 (January 2027 — selected Master’s & PhD tracks at NUS/NTU)',
    applicationWindow2026: 'Nov 2025 – Feb/Mar 2026 (NUS, NTU, SMU & SUTD August 2026 Intake)',
    visaFilingLeadTime: '4–8 weeks via ICA SOLAR (Student’s Pass Online Application & Registration) system',
    tuitionBandBenchmark: 'S$18,000 – S$42,000/year (MOE Tuition Grant reduces fees by ~50% in exchange for 3-year Singapore work bond)',
    proofOfFundsThreshold: 'S$15,000 – S$25,000/year living & tuition verification (where requested for Student’s Pass)',
    partTimeWorkBenchmark: '16 hrs/week during term time; full-time during vacations at approved Autonomous Universities',
    postStudyWorkBenchmark: 'Up to 12 Months Long-Term Visit Pass (LTVP) for IHL Graduates Seeking Employment in Singapore',
    peerComparisonIds: ['JP', 'KR', 'AU'],
  },
  MY: {
    countryId: 'MY',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026 (September – October 2026)',
    secondaryIntake2027: 'Spring / March 2027 & May/July 2027 Intakes (Branch Campuses: Monash, Nottingham, Heriot-Watt)',
    applicationWindow2026: 'Rolling up to 10 weeks before intake (Public Research Universities & UK/AU Branch Campuses)',
    visaFilingLeadTime: '6–8 weeks for EMGS (Education Malaysia Global Services) Visa Approval Letter (VAL)',
    tuitionBandBenchmark: 'US$3,500 – US$9,500/year (Public & Private Universities; UK/AU branch campuses 60% lower than home campus)',
    proofOfFundsThreshold: 'RM 18,000 – RM 30,000/year (~US$4,200–$6,800) living maintenance + EMGS health insurance & bond',
    partTimeWorkBenchmark: '20 hrs/week permitted ONLY during semester breaks >7 days in approved hospitality/retail sectors',
    postStudyWorkBenchmark: '12 Months Graduate Pass (for eligible nationalities/tiers) or direct Employment Pass sponsorship',
    peerComparisonIds: ['SG', 'AE', 'KR'],
  },
  AE: {
    countryId: 'AE',
    isTop30Flagship: true,
    primaryIntake2026: 'Fall 2026 (September 2026)',
    secondaryIntake2027: 'Spring 2027 (January 2027) & Summer 2027 (May 2027)',
    applicationWindow2026: 'Dec 2025 – Jun 2026 (Fall) | Sep – Nov 2026 (Spring)',
    visaFilingLeadTime: '3–6 weeks via university-sponsored ICP / GDRFA Dubai Student Residence Visa',
    tuitionBandBenchmark: 'AED 45,000 – AED 110,000/year (~US$12,200 – US$30,000/year; Khalifa & MBZUAI offer 100% funded fellowships)',
    proofOfFundsThreshold: 'First-semester tuition deposit + AED 3,000–5,000 visa/medical/Emirates ID fee (or bank statement)',
    partTimeWorkBenchmark: 'Part-time work permitted with MOHRE / Free-Zone Student Work Permit (typically 15–20 hrs/week)',
    postStudyWorkBenchmark: '5-Year Green Residence / 10-Year UAE Golden Visa for Outstanding University Graduates (GPA >= 3.5/3.8)',
    peerComparisonIds: ['SA', 'MY', 'GB'],
  },
  SA: {
    countryId: 'SA',
    isTop30Flagship: true,
    primaryIntake2026: 'Fall Semester 2026 (August – September 2026)',
    secondaryIntake2027: 'Spring Semester 2027 (January 2027)',
    applicationWindow2026: 'Oct 2025 – Jan 2026 (KAUST / KFUPM Graduate) | May – Jul 2026 (Study in Saudi Unified Portal)',
    visaFilingLeadTime: '6–10 weeks via Study in Saudi Ministry of Education portal + Saudi Embassy Educational Visa',
    tuitionBandBenchmark: '100% Tuition-Free under KAUST Fellowship, KFUPM Graduate Scholarship & Study in Saudi Government Grants',
    proofOfFundsThreshold: 'Covered by official Study in Saudi / KAUST / KFUPM scholarship award letter (or SAR 30,000/yr self-funded)',
    partTimeWorkBenchmark: 'On-campus research and teaching assistantships permitted under university sponsorship',
    postStudyWorkBenchmark: 'Saudi Premium Residency (Special Talent / Graduate Track) or employer-sponsored Iqama transition',
    peerComparisonIds: ['AE', 'MY', 'DE'],
  },
  NZ: {
    countryId: 'NZ',
    isTop30Flagship: true,
    primaryIntake2026: 'Semester 1 (February – March 2026/2027)',
    secondaryIntake2027: 'Semester 2 (July 2026)',
    applicationWindow2026: 'Aug – Dec (Semester 1) | Feb – May (Semester 2)',
    visaFilingLeadTime: '6–10 weeks before course start via Immigration New Zealand (INZ) Fee Paying Student Visa',
    tuitionBandBenchmark: 'NZ$32,000 – NZ$52,000/year (PhD international students pay domestic NZ$7,000–$9,000/yr tuition!)',
    proofOfFundsThreshold: 'NZ$20,000/year (NZ$1,667/month) living maintenance + paid first-year tuition receipt + return airfare',
    partTimeWorkBenchmark: '20 hrs/week during semesters; full-time during scheduled holidays (unlimited for Master’s by Research & PhD)',
    postStudyWorkBenchmark: 'Up to 3 Years Post-Study Work Visa for NZQCF Level 7 (Bachelor) to Level 10 (PhD) graduates',
    peerComparisonIds: ['AU', 'CA', 'IE'],
  },
  CN: {
    countryId: 'CN',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn Semester 2026 (September 2026)',
    secondaryIntake2027: 'Spring Semester 2027 (February – March 2027)',
    applicationWindow2026: 'Nov 2025 – Feb 2026 (CSC Type A/B Scholarships) | Dec 2025 – May 2026 (Tsinghua, Peking, Fudan, SJTU)',
    visaFilingLeadTime: '4–8 weeks after receiving JW201/JW202 form and Admission Notice (X1 Long-Term Student Visa)',
    tuitionBandBenchmark: 'RMB 20,000 – RMB 50,000/year (~US$2,800 – US$7,000/year; RMB 0 under CSC Scholarship)',
    proofOfFundsThreshold: 'US$3,500 – US$5,000/year bank balance certificate or CSC JW201 Scholarship Award',
    partTimeWorkBenchmark: 'Part-time internships & off-campus work permitted with university + Exit-Entry Administration Residence Permit endorsement',
    postStudyWorkBenchmark: 'Entrepreneurship / Internship Residence Permit or direct Z-Work Visa waiver for Master’s graduates from top universities',
    peerComparisonIds: ['JP', 'KR', 'MY'],
  },
  IN: {
    countryId: 'IN',
    isTop30Flagship: true,
    primaryIntake2026: 'Autumn / Monsoon Session 2026 (July – August 2026)',
    secondaryIntake2027: 'Winter / Spring Session 2027 (January 2027 — IITs/IISc PhD & Research tracks)',
    applicationWindow2026: 'Feb – May 2026 (Study in India Portal, ICCR Scholarships & IIT/IISc International Admissions)',
    visaFilingLeadTime: '4–6 weeks for Indian S-1 Student Visa + mandatory e-FRRO registration within 14 days of arrival',
    tuitionBandBenchmark: 'US$1,500 – US$6,500/year at IITs, IISc, NITs & Central Universities (ICCR covers 100% tuition + stipend)',
    proofOfFundsThreshold: 'US$2,500 – US$4,500/year bank solvency certificate or ICCR Scholarship Award Letter',
    partTimeWorkBenchmark: 'On-campus teaching/research assistantships; off-campus employment prohibited on S-1 Student Visa',
    postStudyWorkBenchmark: 'Direct transition to Indian Employment (E) Visa upon securing a qualifying graduate job contract',
    peerComparisonIds: ['MY', 'CN', 'DE'],
  },
};

export function getCountryDepthProfile(country: CountryRecord): Top30CountryDepthProfile {
  const curated = TOP_30_COUNTRY_DEPTH_PROFILES[country.id];
  if (curated) {
    return curated;
  }

  const isSouthernHemisphere = ['South America', 'Oceania'].includes(country.subregion) ||
    ['AR', 'CL', 'BR', 'UY', 'PY', 'PE', 'BO', 'ZA', 'NA', 'BW', 'ZW', 'ZM', 'FJ', 'PG'].includes(country.id);

  const peerIdsByRegion: Record<string, string[]> = {
    Europe: ['DE', 'NL', 'PL'],
    Asia: ['JP', 'KR', 'MY'],
    Americas: ['CA', 'US', 'BR'],
    Africa: ['DE', 'GB', 'CA'],
    Oceania: ['AU', 'NZ', 'SG'],
  };

  return {
    countryId: country.id,
    isTop30Flagship: false,
    primaryIntake2026: isSouthernHemisphere
      ? 'Semester 1 (February – March 2026/2027)'
      : 'Autumn / Fall Semester 2026 (September – October 2026)',
    secondaryIntake2027: isSouthernHemisphere
      ? 'Semester 2 (July – August 2026)'
      : 'Spring Semester 2027 (January – February 2027)',
    applicationWindow2026: isSouthernHemisphere
      ? 'September – December (Semester 1) | March – May (Semester 2)'
      : 'December 2025 – May 2026 (Autumn) | August – November 2026 (Spring)',
    visaFilingLeadTime: '6–12 weeks prior to academic registration via national immigration authority',
    tuitionBandBenchmark: country.tuitionOverview.summary,
    proofOfFundsThreshold: country.visaSummary.summary,
    partTimeWorkBenchmark: country.workRights.summary,
    postStudyWorkBenchmark: country.postStudyWork.summary,
    peerComparisonIds: (peerIdsByRegion[country.region] ?? ['DE', 'CA', 'GB']).filter((id) => id !== country.id).slice(0, 3),
  };
}
