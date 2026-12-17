export interface SnapshotRow {
  label: string;
  value: string;
  note?: string;
}

export interface StrikingDistanceSnapshot {
  badge: string;
  heading: string;
  subheading: string;
  rows: SnapshotRow[];
  officialCtaLabel?: string;
  officialCtaUrl?: string;
  secondaryCtaLabel?: string;
  secondaryCtaTo?: string;
  sisterVisaUrl?: string;
  sisterVisaLabel?: string;
}

export interface EntitySeoOverride {
  title: string;
  description: string;
  h1: string;
}

export const UNIVERSITY_SEO_OVERRIDES: Record<string, EntitySeoOverride> = {
  'american-university-in-cairo': {
    title: 'American University in Cairo (AUC) Tuition Fees, Acceptance Rate, Deadlines & Scholarships (2026)',
    description:
      'AUC Cairo 2026 tuition fees ($700–$735/credit UG & $627–$938/credit Grad), GPA 3.0+ & IELTS/TOEFL requirements, holistic acceptance review, MSCHE/NAQAAE accreditation & scholarship deadlines.',
    h1: 'American University in Cairo (AUC) Tuition Fees, Acceptance Rate, Deadlines & Scholarships (2026)',
  },
  'unam-mexico': {
    title: 'UNAM Mexico Tuition Fees, Acceptance Rate, Deadlines & Scholarships (2026)',
    description:
      'UNAM Mexico City 2026 guide: public autonomous tuition policy, DGAE Convocatoria & Posgrado admission deadlines, entrance selectivity, English/Spanish degrees & official portals.',
    h1: 'UNAM Mexico Tuition Fees, Acceptance Rate, Deadlines & Scholarships (2026)',
  },
  'national-taiwan-university': {
    title: 'National Taiwan University (NTU) Tuition Fees, Acceptance Rate, Deadlines & Scholarships (2026)',
    description:
      'National Taiwan University (NTU) 2026 international tuition fees (NTD 50,460–79,120/semester UG; NTD 51,280–72,460/semester Grad), OIA intake deadlines & MOE scholarships.',
    h1: 'National Taiwan University (NTU) Tuition Fees, Acceptance Rate, Deadlines & Scholarships (2026)',
  },
  'university-of-cambridge': {
    title: 'University of Cambridge Tuition Fees, Acceptance Rate, Deadlines & Scholarships (2026)',
    description:
      'University of Cambridge 2026 overseas undergraduate tuition (£29,052–£70,554/year by group) plus College fees, UCAS Oct 15 & Gates Cambridge deadlines, and IELTS/GPA criteria.',
    h1: 'University of Cambridge Tuition Fees, Acceptance Rate, Deadlines & Scholarships (2026)',
  },
};

export const UNIVERSITY_SNAPSHOTS: Record<string, StrikingDistanceSnapshot> = {
  'american-university-in-cairo': {
    badge: '2026–2027 Official Tuition & Admission Snapshot',
    heading: 'AUC 2026 Tuition Fee & Admission Snapshot Table',
    subheading:
      'Verified per-credit tuition rates, academic & English entry benchmarks, dual accreditation, and scholarship timelines published by The American University in Cairo.',
    rows: [
      {
        label: 'Undergraduate Tuition (Egyptian Citizens)',
        value: 'US$700 per credit hour',
        note: 'Payable in USD or equivalent Egyptian Pounds (EGP) at daily bank exchange rate',
      },
      {
        label: 'Undergraduate Tuition (International)',
        value: 'US$735 per credit hour (US$17,640 – $22,050/yr for 24–30 credits)',
        note: 'Strictly payable in US Dollars (USD) under AUC international billing rules',
      },
      {
        label: 'Graduate Tuition 2026–2027 (Egyptian)',
        value: 'US$627/credit (General) · US$733/credit (MBA/LLM) · US$938/credit (EMBA)',
        note: 'Executive MBA carries specialized cohort programme rates',
      },
      {
        label: 'Graduate Tuition 2026–2027 (International)',
        value: 'US$735 per credit hour (except EMBA)',
        note: 'Full-time Master’s loads typically span 9–12 US credits per semester',
      },
      {
        label: 'GPA & English Proficiency Requirements',
        value: 'UG: Competitive secondary diploma + IELTS 6.0+ / TOEFL iBT 76+; Grad: GPA 3.0+/4.0 + IELTS 6.5+ / TOEFL iBT 83+',
        note: 'Exact cutoff depends on degree school and English placement rules',
      },
      {
        label: 'Accreditation & Admission Selectivity',
        value: 'Dual MSCHE (U.S.) & NAQAAE (Egypt); holistic & threshold competitive review',
        note: 'Confirm current faculty cohort selectivity directly on aucegypt.edu/admissions',
      },
      {
        label: 'Financial Aid & Scholarship Deadlines',
        value: 'Fall Early/Aid: Dec – Mar (Regular: Apr – Jun) · Spring: Oct – Nov',
        note: 'Merit scholarships, African/International fellowships & need-based aid available',
      },
    ],
    officialCtaLabel: 'AUC Official Tuition & Fees',
    officialCtaUrl: 'https://www.aucegypt.edu/admissions/tuition-and-fees',
    secondaryCtaLabel: 'AUC MPH Course Guide →',
    secondaryCtaTo: '/courses/auc-cairo-master-of-public-health-global-health',
  },
  'unam-mexico': {
    badge: '2026–2027 Official Admission & Fee Snapshot',
    heading: 'UNAM Mexico 2026 Tuition, Intakes & Admission Snapshot',
    subheading:
      'Flagship public autonomous university in Mexico City with symbolic public-charter undergraduate tuition and bilingual graduate research tracks.',
    rows: [
      {
        label: 'Undergraduate Tuition Policy (Licenciatura)',
        value: 'Symbolic public-charter fees for regular domestic/resident tracks',
        note: 'Verify specific administrative registration or international exchange fee schedules on DGAE UNAM',
      },
      {
        label: 'Graduate & International Programmes',
        value: 'Posgrado tuition/registration varies by faculty & CONAHCYT status',
        note: 'Open to Mexican & international Master’s/PhD applicants via Posgrado UNAM',
      },
      {
        label: '2026–2027 Admission Windows',
        value: 'Licenciatura Convocatoria: Jan – Feb · Posgrado: Jan – Apr & Aug – Oct',
        note: 'DGECI incoming exchange deadlines close April (Fall) and October (Spring)',
      },
      {
        label: 'Instruction Language & Proficiency',
        value: 'Spanish primary (DELE/CELE B2–C1); select English modules in Engineering/AI',
        note: 'Entrance examination required for most undergraduate & Posgrado programmes',
      },
      {
        label: 'Accreditation & Campus',
        value: 'Autonomous National Charter · SEP / CONAHCYT · Ciudad Universitaria (CDMX)',
        note: 'Founded 1551; UNESCO World Heritage main campus in southern Mexico City',
      },
    ],
    officialCtaLabel: 'UNAM DGAE Admissions Portal',
    officialCtaUrl: 'https://www.dgae.unam.mx/',
    secondaryCtaLabel: 'Explore Study in Mexico →',
    secondaryCtaTo: '/countries/mexico',
  },
  'national-taiwan-university': {
    badge: '2026–2027 International Tuition & OIA Snapshot',
    heading: 'NTU Taiwan 2026 International Tuition Fees & Admission Snapshot',
    subheading:
      'Verified semester tuition bands, English-taught degree availability, and Taiwan scholarship windows via NTU Office of International Affairs (OIA).',
    rows: [
      {
        label: 'Undergraduate International Tuition (2026)',
        value: 'NTD 50,460 – 79,120 per semester (~NTD 100,920 – 158,240/year)',
        note: 'Varies by college (Liberal Arts/Social Sciences vs. Science/Engineering/Medicine)',
      },
      {
        label: 'Graduate International Tuition (2026)',
        value: 'NTD 51,280 – 72,460 per semester (GMBA & EMBA carry program rates)',
        note: 'Includes base credit fees; confirm per-credit lab/management surcharges on NTU OIA',
      },
      {
        label: '2026–2027 OIA Intake Deadlines',
        value: '1st Round: Oct – Dec · 2nd Round: Dec – Feb (Fall September Entry)',
        note: 'Separate Spring semester quotas apply for select graduate departments',
      },
      {
        label: 'English-Taught Programmes & Proficiency',
        value: 'Full English Bachelor/Master/PhD tracks (GMBA, CSIE, Engineering); IELTS 6.0+ / TOEFL iBT 79+',
        note: 'Mandarin proficiency (TOCFL) required only for Chinese-taught degrees',
      },
      {
        label: 'Taiwan Scholarships & Financial Aid',
        value: 'MOE Taiwan Scholarship · TaiwanICDF · NTU Outstanding International Graduate Fellowship',
        note: 'Full tuition waivers and monthly NTD stipends available to qualified applicants',
      },
    ],
    officialCtaLabel: 'NTU Fees & Scholarships Portal',
    officialCtaUrl: 'https://admissions.ntu.edu.tw/apply/fees-and-scholarships/',
    secondaryCtaLabel: 'MOE Taiwan Scholarship →',
    secondaryCtaTo: '/scholarships/moe-taiwan-scholarship',
  },
  'university-of-cambridge': {
    badge: '2026–2027 Overseas Fee Groups & Deadlines',
    heading: 'University of Cambridge 2026–2027 International Tuition Fee & Admission Snapshot',
    subheading:
      'Published University composition tuition fees by subject group for overseas undergraduates, mandatory College fees, and Gates Cambridge funding timelines.',
    rows: [
      {
        label: '2026–2027 Overseas UG Tuition — Group 1 & 2',
        value: 'Group 1 (Arts, Law, Economics): £29,052/yr · Group 2 (Mathematics): £32,406/yr',
        note: 'University composition fee only; College fees apply additionally',
      },
      {
        label: '2026–2027 Overseas UG Tuition — Group 3 & 4',
        value: 'Group 3 (Architecture, Music, Geography): £38,010/yr · Group 4 (Engineering, CS, NatSci): £44,214/yr',
        note: 'Laboratory-intensive STEM subjects fall in Group 4',
      },
      {
        label: '2026–2027 Overseas UG Tuition — Group 5 (Clinical)',
        value: '£70,554/year (Medicine & Veterinary Medicine)',
        note: 'Check official Cambridge Undergraduate Fees & Finance schedule for annual updates',
      },
      {
        label: 'Mandatory Annual College Fees',
        value: '~£11,500 – £15,950/year (varies across 29 undergraduate & 31 total Colleges)',
        note: 'Paid annually alongside University composition tuition (excluding living costs)',
      },
      {
        label: 'Academic & English Thresholds',
        value: 'UK First / High 2:1 (GPA 3.6–3.8+/4.0) · IELTS 7.5 (min 7.0/band) or TOEFL iBT 110 (min 25)',
        note: 'UCAS UG deadline: 15 October; Gates Cambridge: Oct (US) / Dec & Jan (International)',
      },
    ],
    officialCtaLabel: 'Cambridge Undergraduate Fees',
    officialCtaUrl: 'https://www.undergraduate.study.cam.ac.uk/fees-and-finance',
    secondaryCtaLabel: 'Gates Cambridge Scholarships →',
    secondaryCtaTo: '/scholarships/gates-cambridge-scholarships',
  },
};

export const COURSE_SEO_OVERRIDES: Record<string, EntitySeoOverride> = {
  'unimelb-master-of-business-administration': {
    title: 'MBA at University of Melbourne (MBS) (2026): Fees, Eligibility, Salary ROI & Admission',
    description:
      'Melbourne Business School (University of Melbourne) MBA 2026 guide: AUD $120,384 indicative international total tuition, GMAT (~695 cohort benchmark), August intake & Subclass 485 PSW ROI.',
    h1: 'MBA at University of Melbourne (Melbourne Business School) (2026): Fees, Eligibility & Admission',
  },
};

export const COURSE_SNAPSHOTS: Record<string, StrikingDistanceSnapshot> = {
  'unimelb-master-of-business-administration': {
    badge: '2026 MBA Fee, GMAT & Intake Snapshot',
    heading: 'Melbourne Business School MBA — 2026 Tuition, GMAT & Visa Quick Summary',
    subheading:
      'Indicative international tuition, cohort GMAT benchmark, work experience requirements, and Australian post-study work eligibility for the flagship Melbourne MBA.',
    rows: [
      {
        label: '2026 Indicative International Tuition',
        value: 'AUD $120,384 total course fee (excludes mandatory OSHC)',
        note: 'Fixed-duration fee schedule published by Melbourne Business School / University of Melbourne',
      },
      {
        label: 'Format, Campus & Primary Intake',
        value: '12 Months Full-Time (or 24 Months Part-Time) · Carlton Campus · August Intake',
        note: 'Rolling admission rounds run across four international deadlines',
      },
      {
        label: 'GMAT / GRE & Work Experience',
        value: 'GMAT ~695 recent cohort benchmark (or equivalent GRE) + minimum 2+ years work experience',
        note: 'Holistic assessment of quantitative readiness, leadership trajectory, and interview performance',
      },
      {
        label: 'English Requirement',
        value: 'IELTS Academic 7.0 overall (min 6.5 per band) or TOEFL iBT 102+ (min 24 writing)',
        note: 'Confirm degree-medium exemption eligibility directly with MBS Admissions',
      },
      {
        label: 'Student Visa & Post-Study Work Rights',
        value: 'Australian Subclass 500 Visa + up to 2–3 years Subclass 485 Temporary Graduate PSW',
        note: '48 hours/fortnight part-time work rights during teaching periods; unlimited during breaks',
      },
    ],
    officialCtaLabel: 'MBS Official MBA Programme Page',
    officialCtaUrl: 'https://study.unimelb.edu.au/find/courses/graduate/master-of-business-administration/',
    secondaryCtaLabel: 'Australia Subclass 500 Visa Guide →',
    secondaryCtaTo: '/countries/australia',
  },
};

export const SCHOLARSHIP_SEO_OVERRIDES: Record<string, EntitySeoOverride> = {
  'deutschlandstipendium-germany': {
    title: 'Deutschlandstipendium (2026): €300/Month Stipend Eligibility, Deadlines & How to Apply',
    description:
      'Deutschlandstipendium 2026 complete guide: €300/month (€150 private + €150 German Federal Government) non-means-tested scholarship for international & domestic students, deadlines & how to apply.',
    h1: 'Deutschlandstipendium (2026): €300/Month Stipend Eligibility, Deadlines & How to Apply',
  },
};

export const SCHOLARSHIP_SNAPSHOTS: Record<string, StrikingDistanceSnapshot> = {
  'deutschlandstipendium-germany': {
    badge: '2026 National Stipend Snapshot (Germany)',
    heading: 'Deutschlandstipendium 2026 Quick-Answer Summary',
    subheading:
      'Public-private German national scholarship pairing €150 from private sponsors with €150 from the German Federal Government (BMBF) — non-means-tested and open to international students.',
    rows: [
      {
        label: 'Monthly & Annual Stipend Value',
        value: '€300 per month (€3,600 per year)',
        note: '€150/month from private companies/foundations + €150/month matched by the German Federal Government',
      },
      {
        label: 'Nationality & Income Rules',
        value: 'Open to international & domestic students · Non-means-tested (independent of parental income)',
        note: 'Can generally be combined alongside other non-overlapping support or part-time student work',
      },
      {
        label: 'How & Where to Apply',
        value: 'Apply directly through your participating German university (NOT directly to BMBF)',
        note: 'Check your admitting university’s Stipendienreferat / International Office portal',
      },
      {
        label: 'Typical 2026–2027 Deadlines',
        value: 'Winter Semester: May – July · Summer Semester: November – January',
        note: 'Awarded for at least 2 semesters and renewable up to the standard study period',
      },
    ],
    officialCtaLabel: 'Official Deutschlandstipendium Portal',
    officialCtaUrl: 'https://www.deutschlandstipendium.de/deutschlandstipendium/de/home/home_node.html',
    secondaryCtaLabel: 'Explore Study in Germany (€0 Public Tuition) →',
    secondaryCtaTo: '/countries/germany',
  },
};

export const COUNTRY_SEO_OVERRIDES: Record<string, EntitySeoOverride> = {
  australia: {
    title: 'Australia Student Visa (Subclass 500) Requirements, Fee & Processing Time (2026) — Study in Australia',
    description:
      'Australia Student Visa (Subclass 500) 2026 checklist: AU$1,600 fee, AU$29,710/year proof of funds, CoE, Genuine Student (GS) statement, OSHC, IELTS 6.0+, work rights & Subclass 485 PSW.',
    h1: 'Study in Australia & Student Visa (Subclass 500) Guide (2026)',
  },
  germany: {
    title: 'Study in Germany (2026): Tuition-Free Universities, Sperrkonto (€11,904), Deutschlandstipendium & Visa',
    description:
      'Study in Germany 2026–2027: €0 public university tuition, €11,904 Blocked Account (Sperrkonto), €300/month Deutschlandstipendium, APS rules (IN/CN/VN), Visa Type D & 18-month PSW.',
    h1: 'Study in Germany for International Students (2026): Fees, Sperrkonto & Visa Guide',
  },
  greece: {
    title: 'Study in Greece (2026): English Degrees, Tuition Fees, Athens Living Costs (€675–€1,165) & Visa D.4.1',
    description:
      'Study in Greece 2026–2027: HAHE-accredited English-taught degrees, Visa Type D.4.1 (€90) + €150 residence permit, €650/month (€7,800/yr) proof of funds, 20 hrs/wk work & 12m job-seeker permit.',
    h1: 'Study in Greece (2026): Tuition Fees, Living Costs & Student Visa D.4.1 Guide',
  },
  philippines: {
    title: 'Study in the Philippines (2026): English Degrees, Tuition, Manila Living Costs & Student Visa 9(f)',
    description:
      'Study in the Philippines 2026–2027: CHED-accredited English-medium degrees, Manila student living costs (PHP 23,500–48,200/month), Student Visa 9(f) + ACR I-Card requirements & checklists.',
    h1: 'Study in the Philippines (2026): English Degrees, Living Costs & Student Visa 9(f) Guide',
  },
};

export const COUNTRY_SNAPSHOTS: Record<string, StrikingDistanceSnapshot> = {
  australia: {
    badge: 'Australia Student Visa (Subclass 500) Checklist · 2026',
    heading: 'Australia Student Visa (Subclass 500) Requirements, Fee & Processing Time (2026)',
    subheading:
      'Official Department of Home Affairs statutory thresholds for international students lodging a Subclass 500 application via ImmiAccount.',
    rows: [
      {
        label: 'Primary Visa Fee (Subclass 500)',
        value: 'AU$1,600 Base Application Charge',
        note: 'Non-refundable upon ImmiAccount lodgement; separate fees apply for accompanying dependents',
      },
      {
        label: 'Statutory Living Capacity (Proof of Funds)',
        value: 'AU$29,710/year (Single Student) + 1st-Year Tuition + ~AU$2,000 Travel',
        note: 'Verify genuine access documentation via bank deposits, government/regulated loans, or official family income',
      },
      {
        label: 'Core Eligibility & English Benchmark',
        value: 'Confirmation of Enrolment (CoE) + Genuine Student (GS) responses + IELTS 6.0+ (or university-higher threshold)',
        note: 'Mandatory Overseas Student Health Cover (OSHC) required for full proposed visa duration',
      },
      {
        label: 'Processing Time & Medicals',
        value: 'HAP ID Panel Physician Medical + Biometrics; check official Home Affairs Global Processing Times tool',
        note: 'Lodge 8–12 weeks ahead of Semester 1 (Feb/Mar) or Semester 2 (Jul) orientation',
      },
      {
        label: 'Work Rights & Post-Study Work (Subclass 485)',
        value: '48 hours/fortnight during teaching terms (unlimited breaks) · 2–3 yrs Temporary Graduate (Subclass 485)',
        note: 'Regional study campuses can qualify graduates for extended regional Subclass 485 eligibility',
      },
    ],
    officialCtaLabel: 'Home Affairs Subclass 500 Portal',
    officialCtaUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
    secondaryCtaLabel: 'India → Australia Visa Route →',
    secondaryCtaTo: '/routes/india-to-australia',
    sisterVisaUrl: 'https://www.visaapply.org/immigration/au/student',
    sisterVisaLabel: 'Full Subclass 500 Visa Application Guide on VisaApply.org',
  },
  germany: {
    badge: '2026 Germany Study, Sperrkonto & Stipend Snapshot',
    heading: 'Germany 2026 Tuition, Blocked Account (€11,904) & Deutschlandstipendium Summary',
    subheading:
      'Statutory financial thresholds, tuition-free public university policies, and national stipend options for international applicants in Germany.',
    rows: [
      {
        label: 'Public University Tuition Policy',
        value: '€0 tuition across most federal states (semester contribution ~€85–€350)',
        note: 'Baden-Württemberg charges €1,500/semester for non-EU students; check TUM/state rules',
      },
      {
        label: 'Blocked Account (Sperrkonto) Requirement',
        value: '€11,904/year (€992/month statutory BAföG reference rate)',
        note: 'Full sum credited before Type D National Visa (€75) appointment; waived with full qualifying scholarship',
      },
      {
        label: 'Deutschlandstipendium Highlight (2026)',
        value: '€300/month (€3,600/year: €150 private sponsor + €150 Federal Government)',
        note: 'Non-means-tested, open to international Bachelor & Master students at participating German universities',
      },
      {
        label: 'APS Verification & Post-Study Work',
        value: 'APS certificate mandatory for India, China & Vietnam · 18-month Job-Seeker Residence Permit (§ 20 AufenthG)',
        note: '140 full days or 280 half days/year part-time student work rights',
      },
    ],
    officialCtaLabel: 'Make it in Germany Study Visa',
    officialCtaUrl: 'https://www.make-it-in-germany.com/en/visa-residence/types/studying',
    secondaryCtaLabel: 'Deutschlandstipendium (€300/mo) Guide →',
    secondaryCtaTo: '/scholarships/deutschlandstipendium-germany',
    sisterVisaUrl: 'https://www.visaapply.org/immigration/de/student',
    sisterVisaLabel: 'Germany Student Visa Filing Guide on VisaApply.org',
  },
  greece: {
    badge: '2026 Greece Study & Visa D.4.1 Snapshot',
    heading: 'Study in Greece (2026): Tuition, Athens Living Costs & Student Visa Summary',
    subheading:
      'Verified HAHE higher education framework, English-taught degree tuition policies, Athens living budget, and Law 5038/2023 residence rules.',
    rows: [
      {
        label: 'Annual Tuition Range',
        value: '€0 (Greek-taught UG for EU/EEA) · Published per-programme fees for English-taught degrees',
        note: 'Check faculty-specific international fee schedules via Study in Greece & HAHE-accredited AEIs',
      },
      {
        label: 'Athens Monthly Student Living Cost',
        value: '€675 – €1,165/month (Rent €350–€680, Food €220–€320, OASA Student Pass €15)',
        note: 'Private medical insurance (~€150–€350/yr) required prior to residence permit issuance',
      },
      {
        label: 'Student Visa D.4.1 & Proof of Funds',
        value: '€90 Consular Visa D.4.1 + €150 Residence Permit (+ €16 card) · €650/month (€7,800/yr) PoF',
        note: 'Apostilled criminal record extract + medical certificate required for consular filing',
      },
      {
        label: 'Work Rights & Post-Study Job-Seeker Permit',
        value: '20 hours/week during term (full-time breaks) + 12-month Job-Seeking / Entrepreneurship Permit',
        note: 'Transposed under Law 5038/2023 (EU Directive 2016/801)',
      },
    ],
    officialCtaLabel: 'Greek Ministry of Migration & Asylum',
    officialCtaUrl: 'https://migration.gov.gr/en/gas/diadikasies/',
    secondaryCtaLabel: 'Athens City Living Cost Breakdown →',
    secondaryCtaTo: '/costs/city-gr-athens',
    sisterVisaUrl: 'https://www.visaapply.org/immigration/gr/student',
    sisterVisaLabel: 'Greece Visa D.4.1 Checklist on VisaApply.org',
  },
  philippines: {
    badge: '2026 Philippines Study & 9(f) Visa Snapshot',
    heading: 'Study in the Philippines (2026): English Degrees, Manila Living Costs & 9(f) Visa Summary',
    subheading:
      'Verified CHED higher education benchmarks, English-medium tuition policies, Quezon City / Metro Manila student budgets, and Bureau of Immigration 9(f) rules.',
    rows: [
      {
        label: 'Language & Tuition Structure',
        value: 'English primary instruction · Semester-based PHP tuition (+ Foreign Student fees at public HEIs)',
        note: 'Regulated by Commission on Higher Education (CHED); Medicine/Dentistry require CHED Eligibility Certificate',
      },
      {
        label: 'Metro Manila Monthly Student Living Cost',
        value: 'PHP 23,500 – PHP 48,200/month (Rent PHP 10k–24k, Food PHP 9k–15k, Utilities/Transit)',
        note: 'University-approved student health insurance mandatory for 9(f) enrollment',
      },
      {
        label: 'Student Visa 9(f) & ACR I-Card Rules',
        value: '~PHP 9,700+ conversion & ACR I-Card statutory fees + Apostilled Affidavit of Support & Police Clearance',
        note: 'Requires Notice of Acceptance (NOA), BOQ quarantine medical clearance & annual Jan–Mar BI reporting',
      },
      {
        label: 'Part-Time Work & Post-Study Rules',
        value: 'No general off-campus work on 9(f) Visa · Employer sponsorship (DOLE AEP + 9(g)) required after study',
        note: 'Check official Bureau of Immigration regulations before undertaking paid internships',
      },
    ],
    officialCtaLabel: 'Bureau of Immigration Philippines',
    officialCtaUrl: 'https://immigration.gov.ph/',
    secondaryCtaLabel: 'Metro Manila Living Cost Breakdown →',
    secondaryCtaTo: '/costs/city-ph-manila',
    sisterVisaUrl: 'https://www.visaapply.org/immigration/ph/student',
    sisterVisaLabel: 'Philippines 9(f) Student Visa Guide on VisaApply.org',
  },
};

export const ROUTE_SEO_OVERRIDES: Record<string, EntitySeoOverride> = {
  'india-to-australia': {
    title: 'India to Australia Student Visa (Subclass 500) Requirements, Fee & Processing Time (2026)',
    description:
      'India to Australia Student Visa (Subclass 500) 2026 checklist: AU$1,600 fee, AU$29,710/year proof of funds, CoE, Genuine Student statement, OSHC, HAP ID medicals & Subclass 485 PSW.',
    h1: 'India to Australia Student Visa (Subclass 500) Requirements, Fee & Processing Time (2026)',
  },
};

export interface QualificationEquivalencyRow {
  system: string;
  topTier: string;
  upperSecond: string;
  lowerSecond: string;
  passThreshold: string;
  creditStructure: string;
  recognitionNote: string;
}

export const QUALIFICATION_EQUIVALENCY_ROWS: QualificationEquivalencyRow[] = [
  {
    system: 'U.S. 4.0 GPA Scale',
    topTier: '3.70 – 4.00 GPA (A / A-)',
    upperSecond: '3.30 – 3.69 GPA (B+ / A-)',
    lowerSecond: '2.70 – 3.29 GPA (B- / B)',
    passThreshold: '2.00 – 2.69 GPA (C)',
    creditStructure: '120 Semester Credits (Bachelor) · 30–60 Credits (Master’s)',
    recognitionNote: 'Evaluate foreign transcripts via NACES-member agencies (e.g., WES, ECE) for US regional admissions.',
  },
  {
    system: 'UK Honours Classifications (FHEQ)',
    topTier: 'First-Class Honours (70%+)',
    upperSecond: 'Upper Second-Class (2:1 · 60–69%)',
    lowerSecond: 'Lower Second-Class (2:2 · 50–59%)',
    passThreshold: 'Third-Class / Ordinary (40–49%)',
    creditStructure: '360 CATS Credits (3-yr BSc/BA) · 180 CATS (1-yr Taught Master’s)',
    recognitionNote: 'UK ENIC issues official Statements of Comparability for visa, employment, and university screening.',
  },
  {
    system: 'ECTS Grading Scale (Bologna / EHEA)',
    topTier: 'Grade A (Top 10%) / B (Next 25%)',
    upperSecond: 'Grade B / High C (Above-average / Good)',
    lowerSecond: 'Grade C / D (Satisfactory)',
    passThreshold: 'Grade E (Lowest pass; FX/F = Fail)',
    creditStructure: '180–240 ECTS (1st Cycle Bachelor) · 60–120 ECTS (2nd Cycle Master)',
    recognitionNote: 'Use Diploma Supplement & ENIC-NARIC national centers (e.g., ZAB anabin in Germany, Nuffic in NL).',
  },
  {
    system: 'India (10-Point CGPA & % Divisions)',
    topTier: '8.0 – 10.0 CGPA (75%+ Distinction / First Division with Honours)',
    upperSecond: '6.8 – 7.9 CGPA (60% – 74.9% First Division)',
    lowerSecond: '5.5 – 6.7 CGPA (50% – 59.9% Second Division)',
    passThreshold: '4.0 – 5.4 CGPA (40% – 49.9% Pass / Third Division)',
    creditStructure: '3-Year / 4-Year NEP Bachelor’s · NAAC A/A+ or UGC/AICTE recognition',
    recognitionNote: 'University-specific conversion formulas apply; NAAC A+/INI institutions carry stronger 3-yr Bachelor recognition.',
  },
  {
    system: 'IB Diploma & GCE A-Levels (Entry)',
    topTier: 'IB 38 – 45 pts · A-Levels A*A*A – A*AA',
    upperSecond: 'IB 34 – 37 pts · A-Levels AAA – AAB',
    lowerSecond: 'IB 28 – 33 pts · A-Levels ABB – BBB',
    passThreshold: 'IB 24 – 27 pts (Diploma Pass) · A-Levels BCC/CCC',
    creditStructure: '6 IB Subjects (3 HL + 3 SL + TOK/EE) · 3 Full GCE A-Levels',
    recognitionNote: 'Accepted worldwide for direct undergraduate entry; verify German KMK / anabin HL subject rules.',
  },
];
