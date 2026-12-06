import type { CountryRecord } from '@/src/types/education';

type VerifiedBatchCountryOverride = Pick<
  CountryRecord,
  | 'verificationStatus'
  | 'lastVerifiedDate'
  | 'dataCoveragePercent'
  | 'educationRegulator'
  | 'immigrationAuthority'
  | 'officialStudyPortal'
  | 'educationSystem'
  | 'qualificationFramework'
  | 'tuitionOverview'
  | 'visaSummary'
  | 'workRights'
  | 'postStudyWork'
  | 'prPathways'
  | 'faqs'
>;

export const TIER_2_BATCH_2_VERIFIED: Record<string, VerifiedBatchCountryOverride> = {
  GR: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 86,
    educationRegulator: {
      name: 'Hellenic Authority for Higher Education (HAHE)',
      url: 'https://www.ethaae.gr/en',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Ministry of Migration and Asylum',
      url: 'https://migration.gov.gr/en/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Greece',
      url: 'https://studyingreece.edu.gr/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Greek public higher education is governed by the Ministry of Education, Religious Affairs and Sports and quality-assured by HAHE (ETHAAE), spanning 24+ public universities (AEI) delivering Bologna-aligned Bachelor’s, Master’s, and Doctoral programmes, including expanding English-taught undergraduate and postgraduate degrees.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.ethaae.gr/en',
    },
    qualificationFramework: {
      summary:
        'Aligned with the Hellenic Qualification Framework (HQF) and EQF/QF-EHEA: Bachelor’s (240 ECTS / 4 years; 300 ECTS for 5-year Engineering diplomas), Master’s (60–120 ECTS), and Doctoral degrees (min. 3 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyingreece.edu.gr/studying-in-greece/',
    },
    tuitionOverview: {
      summary:
        'Greek-taught undergraduate degrees at public universities are tuition-free for EU/EEA nationals and select categories, while English-taught international Bachelor’s and Master’s programmes set published statutory fees by faculty (check each university schedule; zero blanket national rate).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyingreece.edu.gr/',
    },
    visaSummary: {
      summary:
        'Non-EU/EEA students entering Greece for > 90 days must obtain a National Student Visa (Type D.4.1) from a Greek Consulate prior to arrival and apply online for a Student Residence Permit (Law 5038/2023) before the visa expires.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://migration.gov.gr/en/gas/diadikasies/',
    },
    workRights: {
      summary:
        'Under Greek Law 5038/2023 (transposing EU Directive 2016/801), third-country students holding a valid student residence permit may work part-time up to 20 hours per week during academic terms and full-time during scheduled university holidays.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://migration.gov.gr/en/',
    },
    postStudyWork: {
      summary:
        'Graduates of accredited Greek higher education institutions may apply for a 12-month Residence Permit for Job-Seeking or Entrepreneurship (Law 5038/2023 Art. 122) prior to student permit expiry, subject to degree proof, health insurance, and subsistence funds.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://migration.gov.gr/en/',
    },
    prPathways: {
      summary:
        'Lawful residence periods can accumulate toward EU Long-Term Resident status (typically 5 continuous years under statutory employment/residence rules, with student years counted under Directive rules) upon transitioning to an employed residence permit.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://migration.gov.gr/en/',
    },
    faqs: [
      {
        question: 'Can international students work in Greece while studying?',
        answer:
          'Yes. Holders of a valid Greek Student Residence Permit may work up to 20 hours per week during semester periods and full-time during university vacation periods.',
      },
      {
        question: 'Does Greece offer a post-study job-seeker permit?',
        answer:
          'Yes. Under Law 5038/2023, non-EU graduates can apply to transition to a 12-month residence permit for job-seeking or starting a business before their student permit expires.',
      },
    ],
  },
  IN: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 86,
    educationRegulator: {
      name: 'University Grants Commission (UGC) & Ministry of Education',
      url: 'https://www.ugc.gov.in/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Bureau of Immigration (Ministry of Home Affairs)',
      url: 'https://boi.gov.in/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in India (Ministry of Education)',
      url: 'https://www.studyinindia.gov.in/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Indian higher education operates under the National Education Policy (NEP 2020), overseen by the University Grants Commission (UGC) and statutory bodies such as AICTE for technical degrees, encompassing Central Universities, Institutes of National Importance (IITs/IISc/NITs/IIMs), State Universities, and Deemed Universities.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.ugc.gov.in/',
    },
    qualificationFramework: {
      summary:
        'Governed by the National Higher Education Qualifications Framework (NHEQF): 3-year or 4-year Honours Bachelor’s (Levels 5.5–6), 1-to-2-year Master’s (Levels 6.5–7), and Doctoral Ph.D. degrees (Level 8).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.ugc.gov.in/',
    },
    tuitionOverview: {
      summary:
        'International student fees at Central Universities, IITs, and IISc vary substantially by institution, scholarship tier (e.g., ICCR / Study in India fee waivers), and SAARC vs non-SAARC nationality. Always verify the exact current fee circular published on the university international portal.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyinindia.gov.in/',
    },
    visaSummary: {
      summary:
        'Foreign nationals must enter India on a dedicated Student Visa (S-1 for university degrees) issued via Indian Missions abroad after securing Study in India / university admission, and complete mandatory FRRO registration via e-FRRO within 14 days of arrival.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://boi.gov.in/',
    },
    workRights: {
      summary:
        'Standard Indian Student Visas (S-1) do not authorize paid off-campus employment. Unpaid or academic curriculum internships require institutional verification and prior FRRO/MHA compliance where applicable.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://indianfrro.gov.in/',
    },
    postStudyWork: {
      summary:
        'India does not grant an open post-study job-seeker visa. Graduates wishing to remain for work must secure qualifying employer sponsorship and apply for an Employment Visa (E-Visa) meeting statutory minimum salary rules.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://boi.gov.in/',
    },
    prPathways: {
      summary:
        'Long-term residency requires lawful continuous residence (typically 10+ years for naturalization under the Citizenship Act, or OCI status strictly for eligible persons of Indian origin); study years alone do not lead directly to permanent residence.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://boi.gov.in/',
    },
    faqs: [
      {
        question: 'Is FRRO registration mandatory for international students in India?',
        answer:
          'Yes. International students holding a Student Visa valid for more than 180 days must register online with the Foreigners Regional Registration Office (e-FRRO) within 14 days of arrival.',
      },
      {
        question: 'Can international students work part-time off-campus in India?',
        answer:
          'No. The Indian Student Visa strictly covers academic study and does not carry general off-campus employment rights.',
      },
    ],
  },
  TH: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 84,
    educationRegulator: {
      name: 'Ministry of Higher Education, Science, Research and Innovation (MHESI)',
      url: 'https://www.mhesi.go.th/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Immigration Bureau of Thailand',
      url: 'https://www.immigration.go.th/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Thai higher education is supervised by MHESI across autonomous public research universities, Rajabhat/Rajamangala universities, and accredited private institutions, with wide availability of English-medium international degree programmes in Bangkok and Chiang Mai.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.mhesi.go.th/',
    },
    qualificationFramework: {
      summary:
        'Thai Qualifications Framework for Higher Education (TQF: HEd): Associate/Diploma (2–3 years), Bachelor’s (4 years, min. 120 credits), Master’s (1.5–2 years, 36+ credits), and Doctoral degrees (3–5 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.mhesi.go.th/',
    },
    tuitionOverview: {
      summary:
        'Public universities operate separate fee tables for regular Thai programmes and International (English-taught) programmes, usually billed per credit or per semester in Thai Baht (THB). Confirm exact international rates on official university fee schedules.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.mhesi.go.th/',
    },
    visaSummary: {
      summary:
        'International degree students must obtain a Non-Immigrant Visa Category "ED" (Education) via the official Thai E-Visa portal or Royal Thai Embassy prior to entry, followed by 1-year extension renewals and mandatory 90-day address reporting (TM.47) at Thai Immigration.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.thaievisa.go.th/',
    },
    workRights: {
      summary:
        'Holders of a Non-Immigrant ED student visa are generally prohibited from paid off-campus employment unless separately authorized with a Thai Ministry of Labour Work Permit (normally unavailable on ED status; curricular internships must be endorsed by the university).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.immigration.go.th/',
    },
    postStudyWork: {
      summary:
        'Thailand does not issue a general open post-study work visa; graduates must obtain a formal job offer from an eligible Thai employer and switch to a Non-Immigrant "B" (Business/Work) visa plus Ministry of Labour Work Permit (or BOI SMART Visa if eligible).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.immigration.go.th/',
    },
    prPathways: {
      summary:
        'Permanent Residence requires holding continuous Non-Immigrant (typically Work/B) visa extensions for at least 3 consecutive years, subject to annual national nationality quotas, Thai language proficiency, and income thresholds; ED student years do not count.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.immigration.go.th/',
    },
    faqs: [
      {
        question: 'Do students in Thailand need 90-day reporting?',
        answer:
          'Yes. Non-Immigrant ED visa holders staying continuously in Thailand must report their current residential address to Thai Immigration every 90 days.',
      },
      {
        question: 'Can I work part-time in Thailand on an ED visa?',
        answer:
          'No. Standard Non-Immigrant ED visas do not permit paid employment; working requires employer sponsorship under a Non-Immigrant B visa and Work Permit.',
      },
    ],
  },
  ID: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 84,
    educationRegulator: {
      name: 'Ministry of Higher Education, Science, and Technology (Kemdiktisaintek)',
      url: 'https://www.kemdikbud.go.id/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Directorate General of Immigration',
      url: 'https://www.imigrasi.go.id/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Indonesian higher education is regulated nationally by the Ministry of Higher Education, Science, and Technology with institutional and programme accreditation conducted by BAN-PT, anchored by autonomous state universities (PTN-BH) such as UI, ITB, and UGM.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.kemdikbud.go.id/',
    },
    qualificationFramework: {
      summary:
        'Kerangka Kualifikasi Nasional Indonesia (KKNI): Sarjana / S1 Bachelor’s (KKNI Level 6, 4 years), Magister / S2 Master’s (KKNI Level 8, 2 years), and Doktor / S3 Doctorate (KKNI Level 9, min. 3 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.kemdikbud.go.id/',
    },
    tuitionOverview: {
      summary:
        'Indonesian state universities set dedicated International Undergraduate Program (IUP) and international postgraduate tuition schedules (including registration/institutional fees) published annually per intake.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.kemdikbud.go.id/',
    },
    visaSummary: {
      summary:
        'International degree students require university-sponsored Ministry Study Permit (Izin Belajar) clearance followed by an electronic Student Limited Stay Visa/Permit (Index E30A/E30B ITAS Belajar) issued through Indonesia’s official Molina/E-Visa portal.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://evisa.imigrasi.go.id/',
    },
    workRights: {
      summary:
        'Holders of an Indonesian Student Limited Stay Permit (ITAS Belajar) are not authorized to undertake general paid off-campus employment.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.imigrasi.go.id/',
    },
    postStudyWork: {
      summary:
        'Indonesia does not offer an open post-study job-seeker visa; graduates seeking employment must obtain sponsorship from an Indonesian legal entity with an approved Ministry of Manpower foreign-worker plan (RPTKA) and transition to a Working ITAS.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.imigrasi.go.id/',
    },
    prPathways: {
      summary:
        'Permanent Stay Permits (KITAP) require eligible qualifying ITAS status (such as work/investor/family ITAS held consecutively for statutory multi-year periods); student ITAS years generally do not directly convert to permanent residency without status change.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.imigrasi.go.id/',
    },
    faqs: [
      {
        question: 'What is required before applying for an Indonesian student visa?',
        answer:
          'Admitted students first coordinate with their host university’s international office to obtain Ministry Study Permit (Izin Belajar) clearance before the university sponsors the electronic E30 Student Visa.',
      },
      {
        question: 'Can international students work in Indonesia on a Student ITAS?',
        answer:
          'No. Paid off-campus work is prohibited on a Student ITAS and requires separate employment sponsorship.',
      },
    ],
  },
  VN: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 84,
    educationRegulator: {
      name: 'Ministry of Education and Training (MOET)',
      url: 'https://moet.gov.vn/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Vietnam Immigration Department',
      url: 'https://xuatnhapcanh.gov.vn/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Higher education in Vietnam is regulated by the Ministry of Education and Training (MOET), led by two flagship multi-disciplinary national systems—Vietnam National University, Hanoi (VNU-HN) and Vietnam National University, Ho Chi Minh City (VNU-HCM)—alongside specialized technical universities.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://moet.gov.vn/',
    },
    qualificationFramework: {
      summary:
        'Vietnamese Qualifications Framework (VQF): Bachelor’s (Level 6, 4–5 years, min. 120 credits), Master’s (Level 7, 1.5–2 years, 60 credits), and Doctoral degrees (Level 8, 3–4 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://moet.gov.vn/',
    },
    tuitionOverview: {
      summary:
        'Tuition fees for international students in Vietnam are determined by each university and joint international programme in VND or USD equivalents; bilateral government scholarships (MOET agreements) often provide tuition waivers.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://moet.gov.vn/',
    },
    visaSummary: {
      summary:
        'Degree-seeking international students enter on a university-sponsored Student Visa (Category DH) authorized by the Vietnam Immigration Department, then apply via their host university for a DH Temporary Residence Card (TRC) matching study duration.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://xuatnhapcanh.gov.vn/',
    },
    workRights: {
      summary:
        'A Category DH Student Visa / TRC is granted solely for study and does not carry general off-campus paid work rights unless the student holds an employer-sponsored Work Permit and appropriate visa status.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://xuatnhapcanh.gov.vn/',
    },
    postStudyWork: {
      summary:
        'Vietnam does not maintain an open post-study work permit; graduates seeking employment must obtain a Work Permit (or work-permit exemption) sponsored by a licensed Vietnamese employer and transition to an LD1/LD2 Work Visa and TRC.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://xuatnhapcanh.gov.vn/',
    },
    prPathways: {
      summary:
        'Permanent Residence Cards in Vietnam are strictly restricted by statute (e.g., family sponsorship or state-recognized contributions plus continuous qualifying temporary residence); study stays alone do not lead to permanent residence.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://xuatnhapcanh.gov.vn/',
    },
    faqs: [
      {
        question: 'Which visa category do international students use in Vietnam?',
        answer:
          'Degree students enter on a Category DH visa sponsored by their admitting Vietnamese university, which is subsequently converted to a DH Temporary Residence Card.',
      },
      {
        question: 'Does Vietnam provide a post-study job-seeker visa?',
        answer:
          'No. Graduates must secure employer sponsorship and a valid Work Permit to switch onto a Category LD visa.',
      },
    ],
  },
  PH: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 84,
    educationRegulator: {
      name: 'Commission on Higher Education (CHED)',
      url: 'https://ched.gov.ph/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Bureau of Immigration Philippines',
      url: 'https://immigration.gov.ph/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Philippine higher education is regulated by the Commission on Higher Education (CHED), with English serving as the primary medium of instruction across national public systems such as the University of the Philippines and accredited autonomous private universities.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://ched.gov.ph/',
    },
    qualificationFramework: {
      summary:
        'Philippine Qualifications Framework (PQF): Bachelor’s degrees (PQF Level 6, 4–5 years), Post-Baccalaureate Diplomas/Master’s (PQF Level 7, 1.5–2 years), and Doctoral degrees (PQF Level 8).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://ched.gov.ph/',
    },
    tuitionOverview: {
      summary:
        'Public universities charge modest tuition plus Foreign Student / Non-Resident fees per unit/semester, while autonomous private universities publish semester-based tuition schedules in Philippine Pesos (PHP).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://ched.gov.ph/',
    },
    visaSummary: {
      summary:
        'Foreign nationals aged 18+ enrolled in a CHED-accredited degree programme require a Student Visa 9(f) (either via Philippine Embassy abroad or conversion inside the Philippines through the university’s Foreign Student Unit) plus an Alien Certificate of Registration Identity Card (ACR I-Card).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://immigration.gov.ph/',
    },
    workRights: {
      summary:
        'Holders of a 9(f) Student Visa are not authorized for general gainful off-campus employment; any paid work requires an Alien Employment Permit (AEP) from DOLE and appropriate work visa conversion.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://immigration.gov.ph/',
    },
    postStudyWork: {
      summary:
        'The Philippines does not provide an automatic post-study job-seeker visa; graduates offered employment must be sponsored for a DOLE Alien Employment Permit (AEP) and convert to a 9(g) Pre-Arranged Employment Visa.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://immigration.gov.ph/',
    },
    prPathways: {
      summary:
        'Permanent residency is typically limited to quota immigrant visas (Section 13) or family/spouse visas (13a); temporary 9(f) student status does not automatically accrue permanent residence.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://immigration.gov.ph/',
    },
    faqs: [
      {
        question: 'Are degree programmes in the Philippines taught in English?',
        answer:
          'Yes. English is an official language of the Philippines and the primary language of instruction across major universities such as UP and Ateneo de Manila.',
      },
      {
        question: 'What card must 9(f) Student Visa holders carry?',
        answer:
          'All registered 9(f) Student Visa holders must obtain and annually report under their Bureau of Immigration ACR I-Card.',
      },
    ],
  },
  EG: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 85,
    educationRegulator: {
      name: 'Ministry of Higher Education and Scientific Research',
      url: 'https://mohesr.gov.eg/en-us/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Study in Egypt (Official Government Portal)',
      url: 'https://admission.study-in-egypt.gov.eg/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Egypt',
      url: 'https://admission.study-in-egypt.gov.eg/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Egyptian higher education is overseen by the Ministry of Higher Education and Scientific Research (MoHESR) and the Supreme Council of Universities (SCU), comprising public universities (e.g., Cairo University, Ain Shams, Alexandria), national/Ahliya universities, and accredited private institutions.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://mohesr.gov.eg/en-us/',
    },
    qualificationFramework: {
      summary:
        'Quality-assured by NAQAAE under Egypt’s credit-hour and semester systems: Bachelor’s (4 years; 5–6 years for Engineering/Medicine), Postgraduate Diploma/Master’s (2+ years), and Doctorate/Ph.D. (3+ years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://admission.study-in-egypt.gov.eg/',
    },
    tuitionOverview: {
      summary:
        'Centralized international student fees ("Wafideen") at Egyptian public universities are set by the Supreme Council of Universities by faculty group (typically denominated in USD or GBP/EGP equivalents via Study in Egypt), while private universities publish independent schedules.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://admission.study-in-egypt.gov.eg/',
    },
    visaSummary: {
      summary:
        'International applicants admitted via the centralized Study in Egypt (Wafideen) platform enter on an Egyptian Entry Visa and apply through their university international office to the Passport, Emigration and Nationality Administration for a renewable 1-year Study Residence Permit.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://admission.study-in-egypt.gov.eg/',
    },
    workRights: {
      summary:
        'A Study Residence Permit in Egypt does not authorize off-campus paid employment without a formal Work Permit issued by the Ministry of Manpower and Immigration status change.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://mohesr.gov.eg/en-us/',
    },
    postStudyWork: {
      summary:
        'Egypt does not offer a post-study job-seeker residence permit; foreign graduates offered local roles require employer sponsorship for a Ministry of Manpower Work Permit and Work Residence Permit.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://mohesr.gov.eg/en-us/',
    },
    prPathways: {
      summary:
        'Long-term residency (3-year, 5-year, or 10-year special categories) and naturalization require distinct statutory grounds under Egyptian Nationality Law; student residency alone does not qualify for permanent residence.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://mohesr.gov.eg/en-us/',
    },
    faqs: [
      {
        question: 'How do international students apply to Egyptian public universities?',
        answer:
          'International applicants apply centrally through the official government portal Study in Egypt (admission.study-in-egypt.gov.eg) under the Central Administration for Foreign Students (Wafideen).',
      },
      {
        question: 'Are English-taught programmes available in Egypt?',
        answer:
          'Yes. Cairo University’s Credit Hour engineering/science tracks, Nile/Zewail initiatives, and American University in Cairo (AUC) offer full English-medium degree programmes.',
      },
    ],
  },
  MA: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 84,
    educationRegulator: {
      name: 'Ministry of Higher Education, Scientific Research and Innovation',
      url: 'https://www.enssup.gov.ma/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'AMCI — Moroccan Agency for International Cooperation',
      url: 'https://www.amci.ma/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Moroccan higher education follows the French-inspired LMD architecture regulated by the Ministry of Higher Education (ENSSUP), featuring public universities (Mohammed V University in Rabat, Hassan II, Cadi Ayyad), Grandes Écoles, and accredited non-profit/private research institutions such as Al Akhawayn University and UM6P.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.enssup.gov.ma/',
    },
    qualificationFramework: {
      summary:
        'LMD System (Licence–Master–Doctorat): Licence (3 years / 180 ECTS equivalent), Master or Diplôme d’Ingénieur d’État (2–3 years), and Doctorat (3+ years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.enssup.gov.ma/',
    },
    tuitionOverview: {
      summary:
        'Public Moroccan universities charge minimal registration fees for admitted government-quota (AMCI) students and low statutory rates, whereas English-medium American-model institutions (e.g., Al Akhawayn) and polytechnics publish credit-based tuition in Moroccan Dirhams (MAD).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.amci.ma/',
    },
    visaSummary: {
      summary:
        'Visa-required nationals obtain a Long-Stay Student Visa via a Moroccan Consulate before departure and register within 90 days at the local Police Prefecture (DGSN) for a renewable Carte d’Immatriculation (Carte de Séjour – Étudiant). Visa-exempt students still require a Carte de Séjour.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.consulat.ma/en',
    },
    workRights: {
      summary:
        'A Moroccan Student Carte de Séjour does not carry automatic off-campus work authorization; paid employment requires an employer-sponsored contract certified by ANAPEC and the Ministry of Labour.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.enssup.gov.ma/',
    },
    postStudyWork: {
      summary:
        'Morocco does not issue a standalone graduate job-seeker permit; graduates remaining for employment must secure a qualifying job offer and obtain ANAPEC labor-market clearance (unless exempt) to convert to an Employment Carte de Séjour.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.amci.ma/',
    },
    prPathways: {
      summary:
        'Longer-term residence cards (10-year Carte de Résidence) may be requested after meeting statutory continuous lawful stay requirements (typically 4+ years on eligible residence permits with stable income); verify criteria with DGSN.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.consulat.ma/en',
    },
    faqs: [
      {
        question: 'Which languages are used in Moroccan universities?',
        answer:
          'French and Arabic are primary in public universities, while English-medium Bachelor’s and Master’s programmes are expanding rapidly at Al Akhawayn University (Ifrane), UM6P, and select engineering/business faculties.',
      },
      {
        question: 'Do all international students in Morocco need a Carte de Séjour?',
        answer:
          'Yes. Even nationals who enter Morocco visa-free must apply to DGSN for a Student Carte d’Immatriculation within 90 days of arrival if studying longer than 3 months.',
      },
    ],
  },
  KE: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 84,
    educationRegulator: {
      name: 'Commission for University Education (CUE)',
      url: 'https://www.cue.or.ke/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Directorate of Immigration Services (eFNS)',
      url: 'https://fns.immigration.go.ke/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Kenyan university education is chartered and quality-assured by the Commission for University Education (CUE), encompassing public chartered universities (University of Nairobi, Kenyatta University, JKUAT) and chartered private universities with English as the official medium of instruction.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.cue.or.ke/',
    },
    qualificationFramework: {
      summary:
        'Kenya National Qualifications Framework (KNQF): Bachelor’s degrees (Level 7, typically 4 years; 5–6 years for Engineering/Medicine), Master’s degrees (Level 9, 2 years), and Doctoral Ph.D. programmes (Level 10, min. 3 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.cue.or.ke/',
    },
    tuitionOverview: {
      summary:
        'Public and private universities publish separate East African Community (EAC) and non-EAC international student tuition fee schedules per semester/academic year in Kenyan Shillings (KES) or USD.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.cue.or.ke/',
    },
    visaSummary: {
      summary:
        'International students enter Kenya with an approved Electronic Travel Authorisation (eTA) and apply online via the Directorate of Immigration Services eFNS portal (endorsed by their admitting CUE-accredited university) for a Kenya Student Pass (valid up to 2 years, renewable) plus Foreign National Certificate (Alien Card).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://fns.immigration.go.ke/',
    },
    workRights: {
      summary:
        'A Kenya Student Pass strictly prohibits paid employment; engaging in gainful work requires a separate Class D Entry/Work Permit sponsored by a Kenyan employer.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://fns.immigration.go.ke/',
    },
    postStudyWork: {
      summary:
        'Kenya does not grant an open post-study job-seeker visa; foreign graduates seeking employment must be sponsored by a Kenyan employer for a Class D Work Permit via the eFNS portal.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://fns.immigration.go.ke/',
    },
    prPathways: {
      summary:
        'Permanent Residence (Category B) generally requires holding valid Kenyan Work Permits for at least 7 continuous years (plus 3 years immediate residency prior to application); time spent on a Student Pass does not count.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://fns.immigration.go.ke/',
    },
    faqs: [
      {
        question: 'How do international students obtain a Kenya Student Pass?',
        answer:
          'Applications are submitted digitally through the government eFNS portal (fns.immigration.go.ke) accompanied by your university admission letter, sponsor commitment, and Form 30 endorsed by the institution.',
      },
      {
        question: 'Can a Student Pass holder work off-campus in Kenya?',
        answer:
          'No. Gainful employment on a Student Pass is prohibited under the Kenya Citizenship and Immigration Act.',
      },
    ],
  },
  GH: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 84,
    educationRegulator: {
      name: 'Ghana Tertiary Education Commission (GTEC)',
      url: 'https://gtec.edu.gh/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Ghana Immigration Service',
      url: 'https://home.gis.gov.gh/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Tertiary education in Ghana is regulated and accredited by the Ghana Tertiary Education Commission (GTEC), with English as the language of instruction across public flagship universities (University of Ghana, KNUST, UCC) and accredited private institutions.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://gtec.edu.gh/',
    },
    qualificationFramework: {
      summary:
        'Aligned with GTEC National Tertiary Framework: 4-year Honours Bachelor’s degrees, 1–2 year Master’s (M.A./M.Sc./M.Phil.), and 3–4 year Doctoral (Ph.D.) degrees.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://gtec.edu.gh/',
    },
    tuitionOverview: {
      summary:
        'Ghanaian public universities distinguish between ECOWAS/African fee tiers and International (Non-ECOWAS) fee schedules, commonly published per academic year in USD for foreign students.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://gtec.edu.gh/',
    },
    visaSummary: {
      summary:
        'Non-ECOWAS students enter with an Entry Visa from a Ghanaian diplomatic mission and apply via their university international office to the Ghana Immigration Service (GIS) for an annual renewable Student Permit, supported by a medical examination and Non-Citizen Ghana Card (NIA).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://home.gis.gov.gh/',
    },
    workRights: {
      summary:
        'A Ghanaian Student Permit authorizes full-time study and does not carry automatic off-campus paid work rights without separate Ghana Immigration Service Work Permit authorization.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://home.gis.gov.gh/',
    },
    postStudyWork: {
      summary:
        'Ghana does not issue a post-study job-seeker permit; graduates pursuing employment in Ghana require an employer-sponsored Work and Residence Permit issued by GIS.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://home.gis.gov.gh/',
    },
    prPathways: {
      summary:
        'Indefinite Residence status generally requires long-term lawful employment/investment residence (typically 5+ years of continuous legal work/residence, not counting student permits) under the Immigration Act.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://home.gis.gov.gh/',
    },
    faqs: [
      {
        question: 'Do ECOWAS citizens also need a Student Permit in Ghana?',
        answer:
          'Yes. While ECOWAS nationals enjoy visa-free entry into Ghana for short stays, studying longer than 90 days still requires registering for a GIS Residence/Student Permit and Non-Citizen Ghana Card.',
      },
      {
        question: 'What is the teaching language at Ghanaian universities?',
        answer:
          'English is the official language of instruction across all GTEC-accredited universities in Ghana.',
      },
    ],
  },
  BR: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 85,
    educationRegulator: {
      name: 'Ministry of Education (MEC) & CAPES',
      url: 'https://www.gov.br/mec/pt-br',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Ministry of Foreign Affairs & Federal Police',
      url: 'https://www.gov.br/mre/en',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Brazilian higher education is regulated by the Ministry of Education (MEC) with postgraduate Master’s and Doctoral programmes evaluated and ranked by CAPES, led by major federal and state public universities (USP, UNICAMP, UFRJ) plus accredited non-profit private universities.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.br/mec/pt-br',
    },
    qualificationFramework: {
      summary:
        'Undergraduate Graduação (Bacharelado/Licenciatura, 4–5 years), Stricto Sensu Master’s (Mestrado, 2 years), and Doctorate (Doutorado, 4 years) recognized nationally through MEC/CAPES.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.br/capes/pt-br',
    },
    tuitionOverview: {
      summary:
        'Brazilian federal and state public universities (such as USP and UNICAMP) charge zero tuition fees for undergraduate and Stricto Sensu (Master’s/PhD) degree programmes for both domestic and international students (minor administrative/exam fees may apply), whereas private universities set semester fees.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.br/mec/pt-br',
    },
    visaSummary: {
      summary:
        'International students generally obtain a Temporary Visa IV (VITEM IV — Study) from a Brazilian Consulate prior to arrival and must register in person with the Brazilian Federal Police (Polícia Federal) within 90 days of entry to obtain their CRNM National Migration Registry Card.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.br/pf/pt-br/assuntos/imigracao',
    },
    workRights: {
      summary:
        'Under Brazil’s Migration Law (Lei 13.445/2017) and Decree 9.199/2017, holders of VITEM IV study residence may engage in paid work or academic internships (Estágio under Lei 11.788/2008) strictly provided it remains compatible with class attendance and study requirements.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.br/mre/en',
    },
    postStudyWork: {
      summary:
        'Brazil does not provide a dedicated post-study job-seeker visa; graduates remaining to work full-time must apply to the Ministry of Justice and Public Security (MigranteWeb) via a Brazilian employer for work-based Residence Authorization (RN 02/2017).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.br/mj/pt-br/assuntos/seus-direitos/migracoes',
    },
    prPathways: {
      summary:
        'Indefinite residence (Residência por Prazo Indeterminado) is available after meeting qualifying work, family, or Mercosur residence periods (typically 2 years under the Mercosur agreement for eligible South American nationals, or 4 years on work authorization); standard student VITEM IV alone converts via work/family basis.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.br/pf/pt-br/assuntos/imigracao',
    },
    faqs: [
      {
        question: 'Do Brazilian public universities charge tuition to international students?',
        answer:
          'No. Federal and state public universities in Brazil (including USP and UNICAMP) do not charge tuition fees for regular undergraduate, Master’s, or PhD degree programmes regardless of nationality.',
      },
      {
        question: 'Can VITEM IV students do paid internships in Brazil?',
        answer:
          'Yes. Brazilian Migration Law allows student visa holders to work or complete paid internships (Estágio) provided the schedule does not conflict with enrolled coursework.',
      },
    ],
  },
  MX: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 84,
    educationRegulator: {
      name: 'Secretariat of Public Education (SEP)',
      url: 'https://www.gob.mx/sep',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'National Institute of Migration (INM)',
      url: 'https://www.gob.mx/inm',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Mexican higher education is regulated by the Secretariat of Public Education (SEP), led by autonomous public institutions like UNAM and IPN alongside leading accredited private technological universities such as Tecnológico de Monterrey.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gob.mx/sep',
    },
    qualificationFramework: {
      summary:
        'SEP / RVOE System: Licenciatura / Ingeniería (4–5 years), Especialidad / Maestría (2 years), and Doctorado (3–4 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gob.mx/sep',
    },
    tuitionOverview: {
      summary:
        'Autonomous public universities charge symbolic or low registration fees (with separate foreign student schedules on some postgraduate tracks), while private technological universities charge semester tuition in Mexican Pesos (MXN).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gob.mx/sep',
    },
    visaSummary: {
      summary:
        'Students studying > 180 days must obtain a Temporary Resident Student Visa (Visa de Residente Temporal Estudiante) at a Mexican Consulate abroad and complete "Canje" at INM within 30 calendar days of arrival to receive their Tarjeta de Residente Temporal Estudiante.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gob.mx/inm',
    },
    workRights: {
      summary:
        'A Student Temporary Resident Card does not automatically grant work rights; students must obtain specific INM work authorization ("Permiso para trabajar") supported by a formal job offer and university consent.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gob.mx/inm',
    },
    postStudyWork: {
      summary:
        'Mexico does not offer a post-study job-seeker visa; graduates accepting full-time employment transition from Student Temporary Resident to Temporary Resident with Lucrative Activities via an INM-registered employer (Constancia de Inscripción de Empleador).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gob.mx/inm',
    },
    prPathways: {
      summary:
        'Permanent Residency (Residente Permanente) generally follows 4 continuous years on standard Temporary Residence (note: years spent strictly as a Student Temporary Resident do not count toward the 4-year Temporary-to-Permanent conversion clock).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gob.mx/inm',
    },
    faqs: [
      {
        question: 'Must I apply for a Mexican Student Visa outside Mexico?',
        answer:
          'Yes. For stays exceeding 180 days, you must apply for the Visa de Residente Temporal Estudiante at a Mexican Consulate abroad and exchange it (Canje) at INM within 30 days of arrival.',
      },
      {
        question: 'Do student years count toward Mexican Permanent Residency?',
        answer:
          'No. Under Mexican immigration rules, years held under Student Temporary Residence do not count toward the 4-year conversion to Permanent Residency.',
      },
    ],
  },
  AR: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 85,
    educationRegulator: {
      name: 'Ministry of Human Capital — Education & CONEAU',
      url: 'https://www.coneau.gob.ar/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'National Directorate of Migration (DNM)',
      url: 'https://www.argentina.gob.ar/interior/migraciones',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Argentine higher education is governed under the Higher Education Law (Ley 24.521) with university degree accreditation by CONEAU, spanning major tuition-free national public universities (UBA, Universidad Nacional de Córdoba) and accredited private institutions.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.coneau.gob.ar/',
    },
    qualificationFramework: {
      summary:
        'Pregrado / Tecnicatura (2–3 years), Grado (Licenciatura / Ingeniería / Abogacía, 4–6 years), Maestría (2 years), and Doctorado (3–5 years) accredited by CONEAU.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.coneau.gob.ar/',
    },
    tuitionOverview: {
      summary:
        'Argentine national public universities charge zero tuition for undergraduate degrees (confirm current institutional regulations for non-resident foreigners and postgraduate Maestría/Doctorado programmes, which carry published fees in ARS).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.argentina.gob.ar/educacion',
    },
    visaSummary: {
      summary:
        'International degree students apply through the DNM digital RaDEX system (Residencia Temporaria por Estudios, Art. 23 inc. m Ley 25.871) or via an Argentine Consulate for pre-entry authorization, receiving a National Identity Document (DNI) for Foreigners.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.argentina.gob.ar/interior/migraciones',
    },
    workRights: {
      summary:
        'Holders of Residencia Temporaria por Estudios (Art. 23 inc. m) and a valid Argentine DNI/CUIL are legally authorized to work in Argentina without a separate work permit, provided academic enrollment and attendance are maintained.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.argentina.gob.ar/interior/migraciones',
    },
    postStudyWork: {
      summary:
        'Argentina does not require a special "post-study permit" mechanism; graduates who secure employment convert via RaDEX to Temporary Residence for Work (Art. 23 inc. a) or Mercosur Residency (if eligible).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.argentina.gob.ar/interior/migraciones',
    },
    prPathways: {
      summary:
        'Non-Mercosur nationals may apply for Permanent Residency after 3 continuous years of lawful Temporary Residence (2 years for Mercosur nationals) with clean criminal records and valid residence renewals.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.argentina.gob.ar/interior/migraciones',
    },
    faqs: [
      {
        question: 'Can international students with Temporary Residence work in Argentina?',
        answer:
          'Yes. Once granted Residencia Temporaria por Estudios and an Argentine DNI/CUIL via DNM/RaDEX, students may engage in lawful employment in Argentina.',
      },
      {
        question: 'How is Student Temporary Residence filed in Argentina?',
        answer:
          'Applications are submitted through the National Directorate of Migration online platform (RaDEX) alongside university enrollment, police clearance, and entry record.',
      },
    ],
  },
  CL: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 85,
    educationRegulator: {
      name: 'Ministry of Education — Subsecretaría de Educación Superior',
      url: 'https://educacionsuperior.mineduc.cl/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Servicio Nacional de Migraciones',
      url: 'https://serviciomigraciones.cl/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Chilean higher education is supervised by the Subsecretaría de Educación Superior with accreditation managed by CNA-Chile, featuring traditional CRUCH research universities such as Universidad de Chile and Pontificia Universidad Católica de Chile (UC).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://educacionsuperior.mineduc.cl/',
    },
    qualificationFramework: {
      summary:
        'Marco de Cualificaciones para la Educación Superior (MCES): Técnico Superior (2–2.5 years), Licenciatura / Título Profesional (4–6 years), Magíster (1.5–2 years), and Doctorado (4 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://educacionsuperior.mineduc.cl/',
    },
    tuitionOverview: {
      summary:
        'Chilean universities charge annual tuition ("Arancel Anual") plus registration ("Matrícula") in Chilean Pesos (CLP) or UF across both public and private CRUCH universities; international fees follow institutional schedules.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://educacionsuperior.mineduc.cl/',
    },
    visaSummary: {
      summary:
        'Under Migration Law 21.325, international students must apply online from outside Chile via Servicio Nacional de Migraciones (Trámites Digitales) for a Permiso de Residencia Temporal — Subcategoría Estudiante before traveling, followed by PDI and Registro Civil registration for a Chilean RUN/Cédula.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://serviciomigraciones.cl/residencia-temporal/estudiante/',
    },
    workRights: {
      summary:
        'Under Chile’s Law 21.325, holders of a Student Temporary Residence Permit are authorized to carry out lawful remunerated activities up to 30 hours per week without applying for an additional work permit.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://serviciomigraciones.cl/residencia-temporal/estudiante/',
    },
    postStudyWork: {
      summary:
        'Chile does not issue a dedicated post-study job-seeker permit; graduates offered local employment must apply to change their Temporary Residence subcategoría to Actividades Lícitas Remuneradas (Employment) with a signed Chilean employment contract.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://serviciomigraciones.cl/',
    },
    prPathways: {
      summary:
        'Permanent Residency (Residencia Definitiva) generally requires holding a qualifying non-student Temporary Residence permit for 24 months (periods held solely on a Student subcategoría normally do not grant direct Residencia Definitiva without switching subcategorías).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://serviciomigraciones.cl/residencia-definitiva/',
    },
    faqs: [
      {
        question: 'Can international students work in Chile under Law 21.325?',
        answer:
          'Yes. Holders of the Residencia Temporal – Subcategoría Estudiante may work up to 30 hours per week in Chile without requiring a separate work authorization.',
      },
      {
        question: 'Can I apply for a Chilean student visa after entering as a tourist?',
        answer:
          'Generally no. Under Migration Law 21.325, first-time Temporary Residence permits for students must be applied for online from outside Chile before entry.',
      },
    ],
  },
  CO: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 85,
    educationRegulator: {
      name: 'Ministry of National Education (MEN) & SNIES',
      url: 'https://www.mineducacion.gov.co/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Cancillería — Visas Colombia',
      url: 'https://www.cancilleria.gov.co/tramites_servicios/visa',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: null,
    educationSystem: {
      summary:
        'Colombian higher education is supervised by the Ministry of National Education (MEN) via SNIES and accredited by the Consejo Nacional de Acreditación (CNA), anchored by leading public and private universities such as Universidad Nacional de Colombia and Universidad de los Andes.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.mineducacion.gov.co/',
    },
    qualificationFramework: {
      summary:
        'Marco Nacional de Cualificaciones (MNC): Pregrado Universitario (4–5 years), Especialización (1 year), Maestría (2 years), and Doctorado (3–5 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.mineducacion.gov.co/',
    },
    tuitionOverview: {
      summary:
        'Public universities calculate tuition via institutional socioeconomic/credit rules or published postgraduate schedules in Colombian Pesos (COP), whereas accredited private universities publish fixed per-semester rates.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.mineducacion.gov.co/',
    },
    visaSummary: {
      summary:
        'Under Colombia Resolution 5477/2022, international students apply online through Cancillería for a Visa de Visitante (V) Estudiante (valid up to 2 years per grant) and register with Migración Colombia within 15 days of arrival/issuance for a Cédula de Extranjería (if visa validity > 3 months).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.cancilleria.gov.co/tramites_servicios/visa/estudiantes',
    },
    workRights: {
      summary:
        'A Colombian Visa V (Estudiante) strictly covers academic study and obligatory unpaid/academic internships where specified; it does not authorize general off-campus paid employment.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.cancilleria.gov.co/tramites_servicios/visa/estudiantes',
    },
    postStudyWork: {
      summary:
        'Colombia does not provide an open graduate job-seeker visa; graduates accepting local employment must be sponsored by a Colombian employer to apply for a Visa de Migrante (M) Trabajador.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.cancilleria.gov.co/tramites_servicios/visa',
    },
    prPathways: {
      summary:
        'Colombian Resident Visas (Visa R por Tiempo Acumulado) require 5 continuous years holding eligible Migrant (M) visas; years spent on a Visitor (V) Estudiante visa do not count toward Visa R residence accumulation.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.cancilleria.gov.co/tramites_servicios/visa',
    },
    faqs: [
      {
        question: 'Must international students in Colombia get a Cédula de Extranjería?',
        answer:
          'Yes. Any student granted a Visa V (Estudiante) valid for longer than 3 months must register with Migración Colombia within 15 days to obtain a Cédula de Extranjería.',
      },
      {
        question: 'Can Visa V Estudiante holders work in Colombia?',
        answer:
          'No. General off-campus employment is prohibited on a V-Estudiante visa and requires transitioning to a Migrant (M) Worker visa.',
      },
    ],
  },
};
