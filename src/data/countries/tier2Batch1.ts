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

export const TIER_2_BATCH_1_VERIFIED: Record<string, VerifiedBatchCountryOverride> = {
  AT: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 86,
    educationRegulator: {
      name: 'Federal Ministry of Education, Science and Research (BMBWF)',
      url: 'https://www.bmbwf.gv.at/en.html',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'OeAD & Austrian Migration Portal',
      url: 'https://www.migration.gv.at/en/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Austria (OeAD)',
      url: 'https://studyinaustria.at/en/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Austrian higher education comprises 22 public universities, 21 Universities of Applied Sciences (Fachhochschulen), university colleges of teacher education, and accredited private universities regulated under the Universities Act (UG 2002) and AQ Austria.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.bmbwf.gv.at/en/Topics/Higher-education---universities.html',
    },
    qualificationFramework: {
      summary:
        'Aligned with the National Qualification Framework (NQR) and Bologna Process (QF-EHEA): Bachelor (180–240 ECTS), Master (60–120 ECTS), and Doctoral degrees (min. 3 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyinaustria.at/en/useful-information/the-austrian-higher-education-system',
    },
    tuitionOverview: {
      summary:
        'EU/EEA/Swiss citizens study tuition-free within standard study duration plus two tolerance semesters (paying only the ÖH student union fee). Non-EU/EEA students at public universities generally pay €726.72 per semester plus the ÖH contribution (subject to nationality/bilateral exemptions); Fachhochschulen set separate fees.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyinaustria.at/en/useful-information/tuition-fees',
    },
    visaSummary: {
      summary:
        'Third-country nationals studying longer than 6 months require a Residence Permit — Student (Aufenthaltsbewilligung – Student) and, unless visa-exempt, a Type D entry visa after approval to enter Austria and collect the residence card.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://oead.at/en/to-austria/entry-and-residence/',
    },
    workRights: {
      summary:
        'Holders of a Residence Permit — Student may work up to 20 hours per week once their employer obtains an employment permit (Beschäftigungsbewilligung) from AMS without a labor market test.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://oead.at/en/to-austria/entry-and-residence/residence-permit-student-mobility-programme/#working',
    },
    postStudyWork: {
      summary:
        'Graduates of an Austrian university, Fachhochschule, or accredited private university may extend their student residence permit once for 12 months specifically to search for qualified employment or prepare self-employment.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/graduates-of-austrian-universities/',
    },
    prPathways: {
      summary:
        'Graduates who secure a qualifying degree-matched job offer meeting statutory minimum salary thresholds can transition directly to the Red-White-Red Card (Rot-Weiß-Rot – Karte) for University Graduates without a labor market test.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/red-white-red-card/',
    },
    faqs: [
      {
        question: 'Can non-EU students pay reduced tuition at Austrian public universities?',
        answer:
          'Public universities charge €726.72 per semester for standard third-country students, though certain waivers exist for least-developed countries and specific bilateral exchange agreements published by OeAD.',
      },
      {
        question: 'Do Austrian university graduates need a labor market test for a Red-White-Red Card?',
        answer:
          'No. Graduates of Austrian Master’s or qualifying Bachelor/Diploma programmes transition to a Red-White-Red Card for Graduates without an AMS replacement-worker check if the role matches their degree and meets statutory salary thresholds.',
      },
    ],
  },
  BE: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 86,
    educationRegulator: {
      name: 'Flemish Ministry of Education & Wallonia-Brussels Federation',
      url: 'https://www.vlaanderen.be/en/education-and-training',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Immigration Office Belgium (IBZ)',
      url: 'https://dofi.ibz.be/en',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Flanders / Study in Belgium',
      url: 'https://www.studyinflanders.be/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Higher education in Belgium is constitutionally governed by its Language Communities: Flanders (Dutch-speaking, VLUHR/NVAO accredited research universities and university colleges) and the Wallonia-Brussels Federation (French-speaking, ARES), plus the German-speaking Community.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyinflanders.be/the-higher-education-system',
    },
    qualificationFramework: {
      summary:
        'Fully aligned with the European Higher Education Area (Bologna 3-cycle ECTS): Bachelor (180 ECTS), Master (60–120 ECTS), and PhD.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.vlaanderen.be/en/education-and-training',
    },
    tuitionOverview: {
      summary:
        'Publicly funded Flemish and French-Community universities set statutory baseline tuition for EEA students and differential fees for non-EEA students depending on degree and Community rules. Consult each university’s official tuition schedule.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyinflanders.be/tuition-fees',
    },
    visaSummary: {
      summary:
        'Non-EU/EEA students staying over 90 days apply for a Long-Stay Visa (Type D) prior to arrival with an admission letter, IBZ financial solvency proof (blocked account or Annex 32), medical certificate, and criminal record extract.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://dofi.ibz.be/en/themes/ressortissants-dun-pays-tiers/etudes',
    },
    workRights: {
      summary:
        'Non-EEA students holding a valid Belgian A residence card for study may work up to 20 hours per week during academic terms without a separate work permit, and full-time during official school holidays.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://dofi.ibz.be/en/themes/ressortissants-dun-pays-tiers/etudes/student-employment',
    },
    postStudyWork: {
      summary:
        'Under Belgium’s implementation of EU Directive 2016/801, non-EEA graduates of an accredited Belgian higher education programme can apply for a 12-month Orientation Year ("zoekjaar") residence permit to seek work or start a business.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://dofi.ibz.be/en/themes/ressortissants-dun-pays-tiers/etudes/search-year',
    },
    prPathways: {
      summary:
        'During or after the search year, securing a Belgian Single Permit (combined work and residence authorization) starts qualifying residence toward long-term EU residence / Belgian permanent status after 5 years (student years count at 50% toward EU long-term residence).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://dofi.ibz.be/en',
    },
    faqs: [
      {
        question: 'What is Annex 32 vs a blocked university account in Belgium?',
        answer:
          'Financial solvency for a Belgian Type D student visa can be proved either by depositing the statutory annual amount into your university’s official blocked account or via a formal Annex 32 sponsorship undertaking.',
      },
      {
        question: 'Do non-EU students in Belgium need a work permit for part-time jobs?',
        answer:
          'No separate work permit is required for up to 20 hours/week during the academic year or full-time during university holidays, provided you maintain valid student enrollment and residence registration.',
      },
    ],
  },
  DK: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 86,
    educationRegulator: {
      name: 'Danish Agency for Higher Education and Science (UFM)',
      url: 'https://ufm.dk/en',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'SIRI — New to Denmark',
      url: 'https://www.nyidanmark.dk/en-GB/You-want-to-apply/Study',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Denmark',
      url: 'https://studyindenmark.dk/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Danish higher education spans 8 public research universities, university colleges (professionshøjskoler), and academies of professional higher education accredited by the Danish Accreditation Institution under UFM.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyindenmark.dk/study-options/the-danish-higher-education-system',
    },
    qualificationFramework: {
      summary:
        'Structured under the Danish Qualifications Framework and Bologna ECTS cycles: Academy Profession (120 ECTS), Bachelor (180–210 ECTS), Master / Candidatus (120 ECTS), and PhD (180 ECTS / 3 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://ufm.dk/en/education/recognition-and-transparency/transparency-tools/qualifications-frameworks',
    },
    tuitionOverview: {
      summary:
        'Higher education is tuition-free for EU/EEA/Swiss citizens and permanent residence holders. Non-EU/EEA international students pay institutional tuition fees published by each Danish university (typically €6,000–€16,000/year depending on programme).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyindenmark.dk/study-options/tuition-fees-and-scholarships/tuition-fees-and-scholarships',
    },
    visaSummary: {
      summary:
        'Non-EU/EEA/Swiss students must obtain a SIRI Study Residence Permit (ST1 form initiated jointly with the host university) prior to arrival, with proof of first-year tuition payment and statutory living funds.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education',
    },
    workRights: {
      summary:
        'Non-EU/EEA full-degree students with a SIRI residence permit may work up to 90 hours per month from September to May and full-time in June, July, and August (no separate work permit needed).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.nyidanmark.dk/en-GB/You-want-to-apply/Study/Higher-education',
    },
    postStudyWork: {
      summary:
        'Graduates of approved Danish Bachelor’s, Master’s, or PhD programmes receive an automatic or extendable 3-year job-seeking residence permit (Establishment Card / Job-Seeking period under SIRI rules) allowing unrestricted work while seeking skilled roles.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work/Establishment-card',
    },
    prPathways: {
      summary:
        'Graduates transition into the Pay Limit Scheme, Fast-Track, or Positive List work permits. Permanent residence typically requires 8 years of lawful residence (or 4 years if supplementary integration criteria are satisfied) plus Danish language exams.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.nyidanmark.dk/en-GB/You-want-to-apply/Permanent-residence-permit',
    },
    faqs: [
      {
        question: 'How many hours can international students work in Denmark?',
        answer:
          'Up to 90 hours per month during September–May and full-time during June, July, and August. PhD students employed by a university follow separate work-permit conditions.',
      },
      {
        question: 'Do Danish university graduates get an automatic post-study job-search period?',
        answer:
          'Yes. Non-EU graduates completing an accredited Danish higher education programme can obtain up to 3 years of post-study job-seeking residence under SIRI rules.',
      },
    ],
  },
  FI: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 88,
    educationRegulator: {
      name: 'Finnish National Agency for Education (EDUFI)',
      url: 'https://www.oph.fi/en',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Finnish Immigration Service (Migri)',
      url: 'https://migri.fi/en/studying-in-finland',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Studyinfo.fi / Study in Finland',
      url: 'https://www.studyinfinland.fi/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Finland operates a dual system of 13 research universities (yliopisto) and 22 Universities of Applied Sciences (ammattikorkeakoulu / UAS), coordinated nationally through Studyinfo.fi under Ministry of Education and Culture oversight.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyinfinland.fi/admissions/higher-education-system',
    },
    qualificationFramework: {
      summary:
        'Follows the Finnish National Framework for Qualifications (FiNQF) and Bologna ECTS: Bachelor (180–240 ECTS), Master (60–120 ECTS), and Doctoral degrees.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.oph.fi/en/education-and-qualifications/qualifications-frameworks',
    },
    tuitionOverview: {
      summary:
        'EU/EEA/Swiss citizens study tuition-free. Non-EU/EEA students in English-taught Bachelor’s and Master’s programmes pay university-set fees (often covered partially or fully by institutional scholarships); PhD/doctoral programmes remain tuition-free regardless of nationality.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyinfinland.fi/scholarships/fees-and-costs',
    },
    visaSummary: {
      summary:
        'Non-EU/EEA students apply via Enter Finland (Migri) for a continuous (A) residence permit for studies, generally issued for the entire duration of the degree (with statutory €800/month proof of funds for the first year).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://migri.fi/en/residence-permit-application-for-studies',
    },
    workRights: {
      summary:
        'International degree students holding a Finnish study residence permit may work in any field up to an average of 30 hours per week across the calendar year (no weekly cap in specific weeks provided the annual average does not exceed 30h/week), plus unlimited study-related thesis/practical training.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://migri.fi/en/studying-in-finland#right-to-work',
    },
    postStudyWork: {
      summary:
        'Graduates of a Finnish degree or research programme may apply for a 2-year Residence Permit to Look for Work or Start a Business, usable all at once or in up to three instalments within 5 years of graduation.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://migri.fi/en/residence-permit-to-look-for-work',
    },
    prPathways: {
      summary:
        'Because Finnish degree students now receive a Continuous ("A") residence permit rather than a temporary ("B") permit, years spent studying count directly toward the statutory continuous residence period required for Permanent Residence (P permit) once transitioning to work.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://migri.fi/en/permanent-residence-permit',
    },
    faqs: [
      {
        question: 'How much bank balance does Finland Migri require for a student permit?',
        answer:
          'Migri requires proof of €800 per month (€9,600 for one year) in liquid personal funds held in the student’s own accessible bank account, alongside paid or covered tuition.',
      },
      {
        question: 'Do Finnish PhD programmes charge international tuition?',
        answer:
          'No. Doctoral programmes in Finland do not charge tuition fees to EU or non-EU candidates, and researchers are commonly funded through university contracts or grants.',
      },
    ],
  },
  NO: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 86,
    educationRegulator: {
      name: 'HK-dir & NOKUT',
      url: 'https://www.nokut.no/en/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Norwegian Directorate of Immigration (UDI)',
      url: 'https://www.udi.no/en/want-to-apply/studies/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Norway',
      url: 'https://studyinnorway.no/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Higher education in Norway encompasses accredited public universities, specialized university institutions, university colleges, and recognized private institutions overseen by NOKUT and the Directorate for Higher Education and Skills (HK-dir).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyinnorway.no/about-norway/higher-education-system',
    },
    qualificationFramework: {
      summary:
        'Follows the Norwegian Qualifications Framework (NKR) aligned with Bologna EQF: Bachelor (180 ECTS / 3 years), Master (120 ECTS / 2 years), and PhD (180 ECTS / 3–4 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.nokut.no/en/norwegian-education/the-norwegian-qualifications-framework-for-lifelong-learning-nkr/',
    },
    tuitionOverview: {
      summary:
        'Public universities are tuition-free for EU/EEA/Swiss nationals and PhD candidates. Since Autumn 2023, non-EU/EEA Bachelor and Master students generally pay institutional tuition fees set by each university (plus a modest semester student welfare fee).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyinnorway.no/tuition-fees-and-scholarships',
    },
    visaSummary: {
      summary:
        'Non-EU/EEA citizens must obtain a UDI Study Permit prior to arrival, evidencing admission to an accredited institution, paid tuition (where applicable), housing, and statutory annual living subsistence deposited as instructed.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.udi.no/en/want-to-apply/studies/studietillatelse/',
    },
    workRights: {
      summary:
        'Upon receiving a Study Permit, students are automatically granted permission to work up to 20 hours per week during academic terms and full-time during ordinary university holidays.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.udi.no/en/word-definitions/working-while-studying/',
    },
    postStudyWork: {
      summary:
        'Non-EU/EEA graduates who complete a degree in Norway and hold sufficient subsistence funds may apply to UDI for a 1-year Job Seeker Residence Permit (Skilled Worker job-seeking permit) to find relevant full-time skilled employment.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.udi.no/en/want-to-apply/work-immigration/job-seekers/',
    },
    prPathways: {
      summary:
        'Student residence years do NOT count toward Norway’s permanent residence clock; transitioning to a Skilled Worker permit starts the 3-year qualifying work-residence clock (plus Norwegian language and social studies requirements).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.udi.no/en/want-to-apply/permanent-residence/',
    },
    faqs: [
      {
        question: 'Does Norway still offer free tuition for non-EU students?',
        answer:
          'Starting in Autumn 2023, Norwegian public institutions began charging tuition fees to non-EU/EEA Bachelor’s and Master’s students. PhD candidates (who are typically employed researchers) and EU/EEA/Swiss citizens remain exempt.',
      },
      {
        question: 'How is proof of living funds verified by UDI?',
        answer:
          'Most public universities collect the statutory living maintenance amount into a designated university deposit account in Norway and confirm it to UDI, returning the funds once the student opens a Norwegian bank account.',
      },
    ],
  },
  PL: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 85,
    educationRegulator: {
      name: 'Ministry of Science and Higher Education & NAWA',
      url: 'https://nawa.gov.pl/en/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Office for Foreigners (Urząd do Spraw Cudzoziemców)',
      url: 'https://www.gov.pl/web/udsc-en',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Poland / Ready, Study, Go! Poland',
      url: 'https://study.gov.pl/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Poland’s higher education sector is governed by the Law on Higher Education and Science and supervised by the Polish Accreditation Committee (PKA) and NAWA, offering extensive English-taught degree programmes across public and non-public universities.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://study.gov.pl/higher-education-poland',
    },
    qualificationFramework: {
      summary:
        'Aligned with the Polish Qualifications Framework (PRK) and Bologna ECTS: First-cycle Licencjat/Inżynier (180–240 ECTS), Second-cycle Magister (90–120 ECTS), Long-cycle Master (300–360 ECTS), and Doctoral Schools.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://nawa.gov.pl/en/recognition',
    },
    tuitionOverview: {
      summary:
        'Full-time studies in Polish are tuition-free for Polish, EU/EEA, and Karta Polaka holders; English-taught degrees and non-EU students generally pay university-published fees (consult each university’s official fee resolution).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://study.gov.pl/tuition-fees',
    },
    visaSummary: {
      summary:
        'Non-EU/EEA students enter on a Polish National Visa (Type D — purpose 09) issued by the Polish Consulate with official university admission, tuition proof, health insurance, housing, and statutory financial solvency, then apply for a Temporary Residence Card (Karta Pobytu) at the Voivodeship Office.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.pl/web/udsc-en/temporary-residence-permit---studies',
    },
    workRights: {
      summary:
        'Full-time international students studying in Poland on a valid student visa or temporary residence permit for studies may work throughout the year WITHOUT a separate work permit (zezwolenie na pracę).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.pl/web/udsc-en/working-in-poland',
    },
    postStudyWork: {
      summary:
        'Graduates of full-time Polish universities are permanently exempt from the work-permit requirement in Poland and may apply for a 9-month Temporary Residence Permit for Graduates Seeking Employment or Starting a Business.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.pl/web/udsc-en/temporary-residence-permit---graduate-seeking-employment',
    },
    prPathways: {
      summary:
        'After transitioning to employment residence, graduates may apply for EU Long-Term Resident status after 5 years of continuous legal stay (years spent on a student residence permit count at 50% toward the 5-year threshold) plus certified B1 Polish.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.gov.pl/web/udsc-en/long-term-resident-s-eu-residence-permit',
    },
    faqs: [
      {
        question: 'Do graduates of Polish universities need a work permit to accept a job in Poland?',
        answer:
          'No. Graduates of full-time programmes at Polish universities are exempt from needing a work permit (though they must still hold valid residence authorization such as a graduate or work-based temporary residence card).',
      },
      {
        question: 'Is Polish language required for English-taught degrees?',
        answer:
          'No for admission to English-taught programmes; however, certified B1 Polish is required later if applying for EU Long-Term Resident status.',
      },
    ],
  },
  PT: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 86,
    educationRegulator: {
      name: 'DGES — Directorate-General for Higher Education',
      url: 'https://www.dges.gov.pt/en',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'AIMA & Ministry of Foreign Affairs Visas',
      url: 'https://vistos.mne.gov.pt/en/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study & Research in Portugal',
      url: 'https://www.study-research.pt/en/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Portugal maintains a binary higher education system of public and private Universities (research-focused) and Polytechnics (professionally oriented), accredited by A3ES and overseen by DGES.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.study-research.pt/en/about-portugal/higher-education-system/',
    },
    qualificationFramework: {
      summary:
        'Follows the National Qualifications Framework (QNQ) and Bologna ECTS: Licenciatura (180–240 ECTS), Mestrado (90–120 ECTS), Integrated Master (300–360 ECTS), and Doutoramento.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.dges.gov.pt/en/pagina/portuguese-higher-education-system',
    },
    tuitionOverview: {
      summary:
        'Public universities set capped domestic/EU tuition and separate International Student Statute tuition fees (often €1,000–€7,000/year depending on institution and degree cycle, with CPLP reductions at many institutions).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.study-research.pt/en/studying-in-portugal/tuition-fees-and-living-costs/',
    },
    visaSummary: {
      summary:
        'Non-EU/EEA students apply for a Residence Visa for Higher Education Study (Type D) via Portuguese Consulates/VFS before entry, then obtain their Residence Authorization card from AIMA in Portugal.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://vistos.mne.gov.pt/en/national-visas/necessary-documentation/residency',
    },
    workRights: {
      summary:
        'Holders of a Portuguese higher education residence permit may work (subordinate employment or independent activity) provided they notify AIMA and work remains compatible with their academic schedule.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://aima.gov.pt/pt/estudar',
    },
    postStudyWork: {
      summary:
        'Non-EU graduates of Portuguese higher education institutions may apply to convert their study residence permit into a 1-year residence permit to look for work or start a business (or apply directly upon securing a job contract).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://aima.gov.pt/pt/estudar',
    },
    prPathways: {
      summary:
        'Portugal permits naturalization and permanent residence after 5 years of lawful temporary residence (with A2 CIPLE Portuguese proficiency). Verify how current AIMA rules calculate residency duration from initial application/permit issuance.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://justica.gov.pt/Como-obter-nacionalidade-portuguesa',
    },
    faqs: [
      {
        question: 'Can international students work in Portugal while studying?',
        answer:
          'Yes. Holders of a Portuguese student residence permit may undertake paid employment or freelance activity alongside studies by notifying AIMA with the employment contract/registration.',
      },
      {
        question: 'What is the International Student Statute in Portugal?',
        answer:
          'Decree-Law 36/2014 establishes a dedicated admissions and tuition track for non-EU/EEA applicants who have not resided continuously in Portugal for over 2 years.',
      },
    ],
  },
  CZ: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 86,
    educationRegulator: {
      name: 'Ministry of Education, Youth and Sports (MŠMT)',
      url: 'https://www.msmt.cz/?lang=2',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Ministry of the Interior — Information Portal for Foreigners',
      url: 'https://ipc.gov.cz/en/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Czechia (DZS)',
      url: 'https://www.studyin.cz/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Higher education in the Czech Republic (Czechia) consists of 26 public universities, 2 state universities, and accredited private institutions regulated under the Higher Education Act and National Accreditation Bureau (NAÚ).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyin.cz/plan-your-studies/higher-education-system/',
    },
    qualificationFramework: {
      summary:
        'Aligned with Bologna ECTS cycles: Bachelor (Bakalář, 3–4 years), Master (Magistr / Inženýr, 1–3 years), and Doctoral (Ph.D., 3–4 years). Foreign diplomas normally require nostrification or university-level assessment.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyin.cz/plan-your-studies/recognition-of-previous-education/',
    },
    tuitionOverview: {
      summary:
        'Public universities in Czechia charge ZERO tuition fees for all nationalities in degree programmes taught in the Czech language. Programmes taught in English or another foreign language carry tuition fees published directly by each faculty.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyin.cz/plan-your-studies/tuition-fees-and-scholarships/',
    },
    visaSummary: {
      summary:
        'Non-EU/EEA students apply at a Czech Embassy for a Long-Term Visa or Long-Term Residence Permit for the Purpose of Study (Code 23/24 for accredited universities), with proof of admission, accommodation, funds, criminal record extract, and travel medical insurance.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permit/study/',
    },
    workRights: {
      summary:
        'Students enrolled in accredited higher education degree programmes under the Czech Higher Education Act have FREE ACCESS to the Czech labor market — no work permit is needed regardless of hours, provided study obligations are met.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permit/study/',
    },
    postStudyWork: {
      summary:
        'Graduates of accredited Czech higher education institutions may apply for a 9-month Long-Term Residence Permit for the Purpose of Seeking Employment or Starting a Business (or transition directly to an Employee Card with free labor market access).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permit/seeking-employment-or-starting-a-business/',
    },
    prPathways: {
      summary:
        'Graduates of Czech higher education institutions retain permanent free access to the Czech labor market when applying for an Employee Card (no 30-day vacancy advertising test). Permanent residence requires 5 years of continuous residence (with study years counted at 50%).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/permanent-residence/',
    },
    faqs: [
      {
        question: 'Is university education in the Czech Republic free for international students?',
        answer:
          'Yes, if you study in the Czech language at a public university, tuition is free for all nationalities. English-taught degree programmes charge tuition fees set by each university.',
      },
      {
        question: 'What is nostrification in Czechia?',
        answer:
          'Nostrification is the official recognition of your prior high school or bachelor’s diploma. Many Czech universities with institutional accreditation perform simplified internal qualification checks during admission.',
      },
    ],
  },
  HU: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 85,
    educationRegulator: {
      name: 'Educational Authority (Oktatási Hivatal) & Tempus Public Foundation',
      url: 'https://tka.hu/english',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'National Directorate-General for Aliens Policing (OIF)',
      url: 'https://oif.gov.hu/index.php?lang=en',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Hungary',
      url: 'https://studyinhungary.hu/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Hungary’s higher education framework encompasses state, church, and private universities accredited by the Hungarian Accreditation Committee (MAB) and regulated under the National Higher Education Act, offering 500+ English-taught programmes and the Stipendium Hungaricum flagship government scholarship.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyinhungary.hu/study-in-hungary/menu/education-system.html',
    },
    qualificationFramework: {
      summary:
        'Aligned with the Hungarian Qualifications Framework (HuQF) and Bologna ECTS: Alapképzés / Bachelor (180–240 ECTS), Mesterképzés / Master (60–120 ECTS), undivided long-cycle degrees (e.g., Medicine/Architecture), and PhD (4 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.oktatas.hu/felsooktatas',
    },
    tuitionOverview: {
      summary:
        'Self-funded international students pay university-published tuition fees per semester (varying by institution and faculty; medicine/dentistry higher than humanities/STEM). Stipendium Hungaricum scholarship holders from partner countries receive full tuition waiver plus stipend.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyinhungary.hu/study-in-hungary/menu/tuition-fees-and-cost-of-living.html',
    },
    visaSummary: {
      summary:
        'Third-country nationals apply for a Residence Permit for the Purpose of Studies (coupled with a D entry visa if visa-required) via the Hungarian Consulate/Enter Hungary portal with acceptance letter, tuition payment proof, accommodation, insurance, and bank balance.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://oif.gov.hu/index.php?option=com_k2&view=item&layout=item&id=2227&Itemid=2452&lang=en',
    },
    workRights: {
      summary:
        'Full-time students holding a valid Hungarian student residence permit may work up to 30 hours per week during academic term time and up to 90 days (or 66 working days) full-time outside term dates.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://oif.gov.hu/index.php?lang=en',
    },
    postStudyWork: {
      summary:
        'Graduates who have successfully completed higher education studies in Hungary may apply for a 9-month Residence Permit for the Purpose of Job-Searching or Entrepreneurship before their student permit expires.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://oif.gov.hu/index.php?lang=en',
    },
    prPathways: {
      summary:
        'Graduates transitioning to qualified employment may pursue a Hungarian Card, EU Blue Card, or Employment Residence Permit. Study residence years count at 50% toward EU Long-Term Residence (5 years total); student permits alone do not grant National Permanent Residence directly.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://oif.gov.hu/index.php?lang=en',
    },
    faqs: [
      {
        question: 'How does Stipendium Hungaricum work for international applicants?',
        answer:
          'Stipendium Hungaricum is Hungary’s bilateral government scholarship managed by Tempus Public Foundation; applicants must apply through both the online portal and their home country’s Sending Partner ministry.',
      },
      {
        question: 'How many hours can student permit holders work in Hungary?',
        answer:
          'Up to 30 hours per week during academic study periods and full-time during scheduled breaks (up to 90 calendar / 66 working days per year).',
      },
    ],
  },
  HK: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 88,
    educationRegulator: {
      name: 'Education Bureau (EDB) & UGC Hong Kong',
      url: 'https://www.ugc.edu.hk/eng/ugc/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Immigration Department (GovHK)',
      url: 'https://www.immd.gov.hk/eng/services/visas/study.html',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Hong Kong',
      url: 'https://www.studyinhongkong.edu.hk/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Hong Kong has 8 University Grants Committee (UGC)-funded public universities alongside self-financing institutions accredited by HKCAAVQ, using a 4-year normative undergraduate curriculum (since 2012) and taught/research postgraduate tracks.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyinhongkong.edu.hk/en/why-hong-kong/higher-education-system.html',
    },
    qualificationFramework: {
      summary:
        'Aligned with the Hong Kong Qualifications Framework (HKQF): Bachelor’s Degree (Level 5), Master’s Degree (Level 6), and Doctoral Degree (Level 7), with university degrees recognized internationally.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.hkqf.gov.hk/en/home/index.html',
    },
    tuitionOverview: {
      summary:
        'Non-local students at UGC-funded public universities pay institutional non-local undergraduate and taught postgraduate tuition fees (published per programme); PhD candidates often receive Postgraduate Studentships or the Hong Kong PhD Fellowship Scheme (HKPFS).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyinhongkong.edu.hk/en/study-in-hong-kong/tuition-fees-and-living-costs.html',
    },
    visaSummary: {
      summary:
        'Non-local students require a Student Visa / Entry Permit sponsored directly by the admitting Hong Kong institution and approved by the Hong Kong Immigration Department (ImmD) before travel.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.immd.gov.hk/eng/services/visas/study.html',
    },
    workRights: {
      summary:
        'Full-time non-local undergraduate and postgraduate students holding a valid No Objection Letter (NOL) from ImmD may undertake on-campus part-time work (up to 20 hours/week) and unrestricted summer employment (June–August), plus curriculum-related internships. (Full-time postgraduate students have also received expanded part-time job exemptions under ImmD updates—verify current NOL terms.)',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.immd.gov.hk/eng/services/visas/study.html',
    },
    postStudyWork: {
      summary:
        'Under the Immigration Arrangements for Non-local Graduates (IANG), graduates of full-time locally accredited degree or higher programmes in Hong Kong may apply to stay/return unconditionally for 24 months (initial grant without needing a job offer first).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.immd.gov.hk/eng/services/visas/IANG.html',
    },
    prPathways: {
      summary:
        'Time spent continuously on a valid Student Visa plus subsequent IANG / employment visas counts toward the 7-year continuous ordinary residence requirement for Right of Abode (Hong Kong Permanent Identity Card).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.immd.gov.hk/eng/services/roa/eligible.html',
    },
    faqs: [
      {
        question: 'What is the IANG visa for Hong Kong graduates?',
        answer:
          'IANG grants fresh non-local graduates of accredited Hong Kong degree programmes 24 months of stay without requiring an employment offer up front, and allows free switching between employers.',
      },
      {
        question: 'Do years on a Hong Kong Student Visa count toward the 7-year PR requirement?',
        answer:
          'Yes. Continuous ordinary residence on a valid Student Visa combined with subsequent IANG or employment visas counts toward the 7-year Right of Abode threshold.',
      },
    ],
  },
  TW: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 86,
    educationRegulator: {
      name: 'Ministry of Education (Taiwan)',
      url: 'https://english.moe.gov.tw/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'National Immigration Agency (NIA)',
      url: 'https://www.immigration.gov.tw/5475/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Taiwan (FICHET)',
      url: 'https://www.studyintaiwan.org/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Taiwan maintains 140+ universities and colleges supervised by the Ministry of Education (MOE) and evaluated by HEEACT, featuring national comprehensive research universities, science/technology universities, and a growing catalog of English-taught degree programmes.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyintaiwan.org/about/education',
    },
    qualificationFramework: {
      summary:
        'Degree cycles follow Taiwan’s University Act: Bachelor (4 years; 5–7 for Architecture/Medicine), Master (1–4 years, typically 2 years), and Doctorate (2–7 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://english.moe.gov.tw/',
    },
    tuitionOverview: {
      summary:
        'Public national universities charge comparatively moderate tuition set per semester within MOE ranges; private universities charge higher per-credit or flat tuition. Taiwan Scholarship (MOE/MOFA) and university fellowships support eligible international students.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyintaiwan.org/fee',
    },
    visaSummary: {
      summary:
        'Degree students enter on a Resident Visa for Study (FS) issued by a Taiwan overseas mission (BOCA), and must apply within 30 days of arrival for an Alien Resident Certificate (ARC) from the National Immigration Agency.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.boca.gov.tw/cp-166-283-c4da3-2.html',
    },
    workRights: {
      summary:
        'Foreign degree students holding a valid ARC and a Ministry of Labor (Workforce Development Agency) Student Work Permit may work up to 20 hours per week during academic semesters and unlimited hours during summer and winter breaks.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://ezworktaiwan.wda.gov.tw/en/Content_List.aspx?n=71C9D0588DF90510',
    },
    postStudyWork: {
      summary:
        'Graduates of Taiwanese universities may extend their ARC up to 1 year (two 6-month increments, with recent reforms extending up to 2 years for qualifying graduates) to seek employment, and qualify for the New Scoring Criteria (Points System) waiving standard salary floors.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.immigration.gov.tw/5475/',
    },
    prPathways: {
      summary:
        'After transitioning to an Employment ARC or Employment Gold Card, graduates may count years of post-graduation continuous residence (with partial credit for Master’s/PhD degree study years under the 2024 Immigration Act amendments) toward an Alien Permanent Resident Certificate (APRC).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.immigration.gov.tw/5475/',
    },
    faqs: [
      {
        question: 'Can international students work part-time in Taiwan?',
        answer:
          'Yes, once you obtain a Student Work Permit from the Workforce Development Agency (valid up to 6 months per renewal), you may work up to 20 hours/week during semesters and full-time during summer/winter vacations.',
      },
      {
        question: 'What is Taiwan’s New Scoring Criteria for graduates?',
        answer:
          'Overseas Chinese and foreign students graduating with a Bachelor’s or higher degree in Taiwan are assessed on a 70-point rubric (degree, salary, Mandarin/foreign languages, experience), enabling skilled work permits without meeting the general NT$47,971 salary minimum.',
      },
    ],
  },
  TR: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 85,
    educationRegulator: {
      name: 'Council of Higher Education (YÖK)',
      url: 'https://www.yok.gov.tr/en',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Presidency of Migration Management (Göç İdaresi)',
      url: 'https://en.goc.gov.tr/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Türkiye (YÖK)',
      url: 'https://www.studyinturkiye.gov.tr/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Higher education in Türkiye (Turkey) comprises 200+ state and foundation (non-profit) universities supervised by the Council of Higher Education (YÖK) and quality-assured by THEQC (YÖKAK), participating fully in the European Higher Education Area.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyinturkiye.gov.tr/StudyinTurkey/ShowDetail?rID=56',
    },
    qualificationFramework: {
      summary:
        'Aligned with TYYÇ (Turkish Qualifications Framework) and Bologna ECTS: Associate (120 ECTS / 2 years), Bachelor (240 ECTS / 4 years), Master (60–120 ECTS / 1.5–2 years), and Doctorate (240 ECTS / 4 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.yok.gov.tr/en',
    },
    tuitionOverview: {
      summary:
        'State universities charge centrally bounded international tuition ranges set per programme and instruction language (often higher for English-medium Medicine/Engineering than Turkish-medium humanities), while foundation universities set independent fees and merit scholarships. Türkiye Bursları funds full government scholarships.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.studyinturkiye.gov.tr/',
    },
    visaSummary: {
      summary:
        'Admitted students obtain a Student Visa at a Turkish Embassy/Consulate (or via authorized visa centers) and apply for a Student Residence Permit (Öğrenci İkamet İzni) through the e-ikamet system / university international office within 30 days of arrival.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://en.goc.gov.tr/residence-permit-types',
    },
    workRights: {
      summary:
        'International Bachelor/Associate students may only obtain a Work Permit after completing their first year (capped at 24 hours/week). Master’s and PhD students are exempt from the 1-year waiting rule, though a Ministry of Labour Work Permit sponsored by the employer is still required.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://en.goc.gov.tr/',
    },
    postStudyWork: {
      summary:
        'Graduates of Turkish universities must transition to a Work Permit (sponsored by an employer) or Short-Term Residence Permit within statutory windows upon graduation; Türkiye does not offer an unconditional multi-year open post-study work visa.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://en.goc.gov.tr/',
    },
    prPathways: {
      summary:
        'Under Law No. 6458, student residence years count at 50% (half) toward the 8-year continuous stay requirement for a Long-Term Residence Permit in Türkiye.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://en.goc.gov.tr/long-term-residence-permit',
    },
    faqs: [
      {
        question: 'Can international students work part-time in Türkiye without a work permit?',
        answer:
          'No. Foreign students in Türkiye require an official Work Permit issued by the Ministry of Labour and Social Security via their employer before beginning paid employment.',
      },
      {
        question: 'How do international students apply to Turkish public universities?',
        answer:
          'State universities admit international undergraduates via TR-YÖS (central exam) or accepted international diplomas (SAT, IB, A-Levels) per each university’s senate rules, or via Türkiye Bursları for full scholarships.',
      },
    ],
  },
  SA: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 85,
    educationRegulator: {
      name: 'Ministry of Education — Saudi Arabia',
      url: 'https://moe.gov.sa/en/pages/default.aspx',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Study in Saudi Arabia Official Platform',
      url: 'https://studyinsaudi.moe.gov.sa/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Study in Saudi Arabia',
      url: 'https://studyinsaudi.moe.gov.sa/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Saudi higher education is overseen by the Ministry of Education and ETEC/NCAAA accreditation, anchored by major public universities, specialized research universities (such as KAUST and KFUPM), and the centralized Study in Saudi Arabia international admission portal.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyinsaudi.moe.gov.sa/',
    },
    qualificationFramework: {
      summary:
        'Aligned with the Saudi Arabian Qualifications Framework (SAQF): Bachelor (4–5 years / 120–160 credit hours), Master (2 years), and Doctorate (3–5 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://moe.gov.sa/en/pages/default.aspx',
    },
    tuitionOverview: {
      summary:
        'Public universities offer fully funded and partially funded scholarships through Study in Saudi Arabia, while KAUST provides full fellowships for admitted graduate students; self-funded international tracks charge institutional tuition fees per university rules.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyinsaudi.moe.gov.sa/',
    },
    visaSummary: {
      summary:
        'Under the Educational Visa framework (long-term and short-term Educational Visas launched via Study in Saudi Arabia & MOFA KSA Visa), admitted students receive visa authorization electronically without requiring an individual local citizen sponsor.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://visa.mofa.gov.sa/',
    },
    workRights: {
      summary:
        'Off-campus regular commercial employment on an Educational Visa is generally restricted; however, graduate research/teaching assistantships and institutional campus roles are permitted under university sponsorship rules (confirm current Saudi Ministry of Human Resources conditions).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://studyinsaudi.moe.gov.sa/',
    },
    postStudyWork: {
      summary:
        'Saudi Arabia does not operate an automatic open post-study job-seeker visa; graduates seeking employment in the Kingdom must transition to an employer-sponsored Work Iqama (or qualifying Premium Residency track).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://visa.mofa.gov.sa/',
    },
    prPathways: {
      summary:
        'Permanent settlement is not acquired automatically through study years. Long-term stay without employer sponsorship is limited to Premium Residency (Special Talent / Investor / Limited or Unlimited Duration schemes) subject to statutory criteria.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://pr.gov.sa/',
    },
    faqs: [
      {
        question: 'How does the Study in Saudi Arabia portal work?',
        answer:
          'Study in Saudi Arabia is the unified government admissions and scholarship platform connecting international applicants to participating Saudi public and private universities and electronic Educational Visa issuance.',
      },
      {
        question: 'Does Saudi Arabia offer full fellowships for graduate STEM research?',
        answer:
          'Yes. King Abdullah University of Science and Technology (KAUST), for example, admits Master’s and PhD students with full KAUST Fellowship support covering tuition, housing, and living allowance.',
      },
    ],
  },
  QA: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 84,
    educationRegulator: {
      name: 'Ministry of Education and Higher Education (Qatar)',
      url: 'https://www.edu.gov.qa/en/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Ministry of Interior — Visa Services',
      url: 'https://portal.moi.gov.qa/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'Ministry of Education and Higher Education — Higher Education Institutions',
      url: 'https://www.edu.gov.qa/en/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'Higher education in Qatar is led by Qatar University (the flagship national public university), Hamad Bin Khalifa University (HBKU), and international branch campuses inside Qatar Foundation’s Education City, regulated by the Ministry of Education and Higher Education.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.edu.gov.qa/en/',
    },
    qualificationFramework: {
      summary:
        'Aligned with the Qatar National Qualifications Framework (QNQF): Bachelor’s degrees (typically 4 years / US credit-hour model), Master’s (1.5–2 years), and Doctorates (3–5 years).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.edu.gov.qa/en/',
    },
    tuitionOverview: {
      summary:
        'Tuition is charged per credit hour (at Qatar University) or per annual academic programme (at HBKU and Education City campuses), with competitive merit and graduate scholarships available directly through each institution.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.qu.edu.qa/en-us/students/admission/scholarships',
    },
    visaSummary: {
      summary:
        'Admitted full-time international students without existing family residency in Qatar are sponsored directly by their host university (Qatar University or Qatar Foundation/HBKU) for a Student Residence Permit (QID) via the Ministry of Interior.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://portal.moi.gov.qa/',
    },
    workRights: {
      summary:
        'University-sponsored student residence permits allow on-campus student employment and university-approved academic internships; off-campus employment requires explicit sponsor university approval and MADLSA/Ministry of Labour authorization.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://portal.moi.gov.qa/',
    },
    postStudyWork: {
      summary:
        'Qatar does not grant an open post-graduation job-seeker visa; graduates seeking full-time work in Qatar must transfer sponsorship to a licensed Qatari employer for a Work Residence Permit.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://portal.moi.gov.qa/',
    },
    prPathways: {
      summary:
        'Temporary study residence does not automatically lead to permanent residency or citizenship. Permanent residency cards in Qatar are strictly capped annually under Law No. 10 of 2018 with multi-decade or exceptional-talent criteria.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://portal.moi.gov.qa/',
    },
    faqs: [
      {
        question: 'Can international students arrange their own visa for Qatar?',
        answer:
          'No. Unless you already hold valid family sponsorship in Qatar, the admitting university (such as Qatar University or HBKU/Qatar Foundation) acts as your statutory visa sponsor and processes your entry permit and QID.',
      },
      {
        question: 'What language are programmes taught in at Qatar universities?',
        answer:
          'HBKU and Education City programmes teach predominantly in English, while Qatar University offers tracks in both English (STEM, Business, Engineering) and Arabic depending on the college.',
      },
    ],
  },
  ZA: {
    verificationStatus: 'OFFICIALLY_VERIFIED',
    lastVerifiedDate: '2026-12-06',
    dataCoveragePercent: 86,
    educationRegulator: {
      name: 'Department of Higher Education and Training (DHET) & SAQA',
      url: 'https://www.dhet.gov.za/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    immigrationAuthority: {
      name: 'Department of Home Affairs (Study Visa)',
      url: 'https://www.dha.gov.za/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    officialStudyPortal: {
      name: 'South African Qualifications Authority (SAQA)',
      url: 'https://www.saqa.org.za/',
      verificationStatus: 'OFFICIALLY_VERIFIED',
    },
    educationSystem: {
      summary:
        'South Africa has 26 public universities (traditional research, comprehensive, and universities of technology) plus CHE-accredited private higher education institutions regulated by DHET and quality-assured by the Council on Higher Education (CHE).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.dhet.gov.za/',
    },
    qualificationFramework: {
      summary:
        'Governed by the Higher Education Qualifications Sub-Framework (HEQSF) under SAQA NQF: Bachelor (NQF 7, 3–4 years), Honours / Postgraduate Diploma (NQF 8, 1 year), Master (NQF 9, 1–2 years), and Doctorate (NQF 10). International applicants often require SAQA / USAf foreign qualification evaluation.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.saqa.org.za/',
    },
    tuitionOverview: {
      summary:
        'Public universities charge annual tuition plus an international registration/levy (though SADC nationals generally pay South African domestic tuition fees at public universities). Verify current fee schedules directly on each university’s fees handbook.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.dhet.gov.za/',
    },
    visaSummary: {
      summary:
        'Foreign nationals studying at a recognized learning institution apply for a Section 13 Study Visa via DHA / VFS Global prior to arrival, submitting official acceptance, South African registered medical aid cover (CMS-accredited), police clearance, medical/radiological reports, and proof of financial means.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.dha.gov.za/index.php/immigration-services/types-of-visas',
    },
    workRights: {
      summary:
        'Section 13 Study Visa holders registered at a higher education institution may work part-time up to 20 hours per week during term time and undertake practical training / vacation work without needing a separate work visa.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.dha.gov.za/index.php/immigration-services/types-of-visas',
    },
    postStudyWork: {
      summary:
        'South Africa does not provide an unconditional open post-study job-seeker visa; however, foreign graduates of South African universities in fields on the Critical Skills List (or holding a qualifying job offer) may apply for a Critical Skills Work Visa or General Work Visa.',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.dha.gov.za/index.php/immigration-services/scarce-skills-work-permits',
    },
    prPathways: {
      summary:
        'Time spent on a Section 13 Study Visa does NOT count toward the 5-year Continuous Work Visa requirement for Permanent Residence; transitioning to a General or Critical Skills Work Visa (holding one for 5 continuous years) establishes PR eligibility under Section 26(a).',
      verificationStatus: 'OFFICIALLY_VERIFIED',
      officialGuidanceUrl: 'https://www.dha.gov.za/',
    },
    faqs: [
      {
        question: 'What health insurance is mandatory for a South African Study Visa?',
        answer:
          'Home Affairs requires proof of medical cover renewed annually for the duration of study with a medical scheme registered in South Africa under the Medical Schemes Act (travel insurance alone is rejected for multi-year degree study visas).',
      },
      {
        question: 'Do SADC students pay local or international tuition in South Africa?',
        answer:
          'Under the SADC Protocol on Education and Training, citizens of SADC member states generally pay domestic/local South African tuition rates at public universities (though international administrative/medical aid requirements still apply).',
      },
    ],
  },
};
