import { BATCH_5_EVERGREEN_GUIDES } from './batch5EvergreenGuides';

export interface EvergreenGuideSource {
  label: string;
  authority: string;
  url: string;
}

export interface EvergreenGuideSection {
  heading: string;
  body: string;
  bulletPoints?: string[];
}

export interface EvergreenGuideFaq {
  question: string;
  answer: string;
}

export interface EvergreenGuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface EvergreenGuideRecord {
  id: string;
  number: number;
  slug: string;
  title: string;
  category:
    | 'Tuition & Admissions'
    | 'Post-Study Work & Visas'
    | 'Scholarships & Funding'
    | 'Language & Credentials';
  readingTimeMinutes: number;
  lastVerifiedDate: string;
  summary: string;
  keyTakeaways: string[];
  comparisonTable: EvergreenGuideTable;
  sections: EvergreenGuideSection[];
  officialSources: EvergreenGuideSource[];
  relatedModuleLinks: Array<{ label: string; to: string }>;
  faqs: EvergreenGuideFaq[];
}

export const EVERGREEN_GUIDES: EvergreenGuideRecord[] = [
  {
    id: 'eg-01',
    number: 1,
    slug: 'study-in-germany-for-free-tuition-aps-blocked-account',
    title:
      'Study in Germany for Free: Public University Tuition, APS Certificate & Blocked Account Guide',
    category: 'Tuition & Admissions',
    readingTimeMinutes: 11,
    lastVerifiedDate: '2026-12-09',
    summary:
      'Factual breakdown of Germany’s zero-tuition public university framework across 16 federal states (Länder), state-specific non-EU exceptions in Baden-Württemberg and Bavaria, mandatory Academic Evaluation Centre (APS) credential verification for applicants from India, China, and Vietnam, and the official Federal Foreign Office Sperrkonto (Blocked Account) proof-of-funds standard (€11,904/year — €992/month).',
    keyTakeaways: [
      'Most German public universities (staatliche Hochschulen) charge €0 regular tuition for consecutive Bachelor’s and Master’s degrees; students pay only the mandatory Semesterbeitrag (€150–€400/semester) covering administration and the Deutschlandsemesterticket.',
      'Two notable state exceptions apply to non-EU students: Baden-Württemberg charges €1,500/semester by state law (LHGebG), and under the Bavarian Higher Education Innovation Act (BayHIG), specific universities such as TU Munich (TUM) charge non-EU international tuition fees (€2,000–€6,000/semester) while other Bavarian public universities (e.g., LMU Munich, FAU Erlangen-Nürnberg) remain tuition-free.',
      'Applicants holding secondary or university credentials from India, China, or Vietnam must obtain an Academic Evaluation Centre (Akademische Prüfstelle — APS) authenticity certificate before applying for a German National Student Visa (§16b AufenthG) and often before uni-assist VPD issuance.',
      'For the 2026/2027 academic cycle, the German Federal Foreign Office (Auswärtiges Amt) requires proof of financial resources via a Blocked Account (Sperrkonto) funded with €11,904 for 12 months (€992 per month), synced to the statutory BAföG maximum rate.',
    ],
    comparisonTable: {
      caption: 'German Public University Fee & Visa Compliance Benchmarks (2026/2027)',
      headers: ['Federal State / Requirement', 'Statutory Rule for Non-EU Students', 'Official Cost / Threshold', 'Governing Authority'],
      rows: [
        ['14 of 16 German Federal States', 'Zero tuition for consecutive B.Sc. / M.Sc. at public HEIs', '€0 tuition + €150–€400/semester fee', 'Länder Ministries of Science & DAAD'],
        ['Baden-Württemberg (KIT, Heidelberg, Stuttgart, Freiburg)', 'Mandatory non-EU international tuition fee (LHGebG)', '€1,500 per semester (€3,000/year)', 'MWK Baden-Württemberg'],
        ['Bavaria — TU Munich (TUM)', 'Institutional non-EU fee under BayHIG Art. 13 (waivers available)', '€2,000–€3,000/sem (B.Sc.) · €4,000–€6,000/sem (M.Sc.)', 'TUM & Bavarian State Ministry (StMWK)'],
        ['APS Certificate (India, China, Vietnam)', 'Mandatory document authenticity verification prior to visa', 'INR 18,000 (APS India) / RMB 2,500 (APS China)', 'Akademische Prüfstelle (German Embassy)'],
        ['Blocked Account (Sperrkonto — §16b AufenthG)', '12-month living cost deposit paid out at €992/month', '€11,904 / year (€992 / month)', 'Auswärtiges Amt (Federal Foreign Office)'],
      ],
    },
    sections: [
      {
        heading: '1. How Public University Tuition Works Across Germany’s 16 Federal States',
        body: 'In the Federal Republic of Germany, higher education governance is constitutionally delegated to the 16 federal states (Bundesländer). At public universities (Universitäten and Hochschulen für Angewandte Wissenschaften), consecutive undergraduate (Bachelor) and postgraduate (Master) degree programmes are funded by state tax revenues. International students—regardless of nationality—pay zero tuition fees in 14 out of 16 states, including Berlin, North Rhine-Westphalia, Hesse, Saxony, Hamburg, and Lower Saxony. Every enrolled student pays a statutory semester contribution (Semesterbeitrag) ranging between €150 and €400 per semester, which funds student union services (Studierendenwerk) and the nationwide public transit pass (Deutschlandsemesterticket).',
      },
      {
        heading: '2. Baden-Württemberg and Bavarian (TUM) Non-EU Tuition Rules',
        body: 'International applicants must distinguish between general tuition-free states and two statutory exceptions. Since Winter Semester 2017/18, the state of Baden-Württemberg charges non-EU/EEA international students €1,500 per semester across all public universities (including Ruprecht-Karls-Universität Heidelberg, KIT Karlsruhe, University of Stuttgart, and University of Tübingen). In Bavaria, the Bavarian Higher Education Innovation Act (BayHIG) permitted individual public universities to introduce fees for third-country nationals: Technical University of Munich (TUM) introduced non-EU tuition fees starting Winter Semester 2024/25 (€2,000–€3,000/semester for Bachelor’s and €4,000–€6,000/semester for Master’s), whereas Ludwig-Maximilians-Universität München (LMU) and FAU Erlangen-Nürnberg continue to charge €0 regular tuition.',
      },
      {
        heading: '3. Anabin H+ Verification, uni-assist VPD & APS Certificate Requirements',
        body: 'Before submitting an application, students must confirm that their secondary school certificate (Hochschulzugangsberechtigung — HZB) or undergraduate degree is recognized in the KMK Anabin database with an institutional status of "H+". Many German universities delegate foreign transcript evaluation to uni-assist e.V., which issues a Preliminary Review Documentation (Vorprüfungsdokumentation — VPD). Furthermore, applicants whose academic qualifications were issued in India, the People’s Republic of China, or Vietnam must obtain an APS Certificate from the Akademische Prüfstelle attached to the German Embassy. Without an original digital or paper APS certificate, German diplomatic missions will not accept a National Student Visa (§16b AufenthG) application.',
      },
      {
        heading: '4. Official Blocked Account (Sperrkonto) & Student Work Rights (140 Full Days)',
        body: 'To obtain a German National Visa for study purposes under §16b of the Residence Act (AufenthG), non-EU students must prove secure livelihood equal to the federal BAföG reference rate of €992 per month (€11,904 per year). The standard mechanism accepted by the Auswärtiges Amt is a Sperrkonto (Blocked Account) restricting withdrawals to €992 per month once registered in Germany, or an official scholarship award (e.g., DAAD) / formal declaration of commitment (Verpflichtungserklärung). Under the reformed Skilled Immigration Act (Fachkräfteeinwanderungsgesetz), international students on a §16b permit may work up to 140 full days or 280 half days per calendar year (or up to 20 hours per week during lecture periods) without requiring Federal Employment Agency approval.',
      },
    ],
    officialSources: [
      {
        label: 'Study in Germany — Official Federal Campaign & DAAD',
        authority: 'German Academic Exchange Service (DAAD) & BMBF',
        url: 'https://www.study-in-germany.de/en/',
      },
      {
        label: 'Anabin — Official KMK Database for Foreign Qualifications',
        authority: 'Central Office for Foreign Education (ZAB / KMK)',
        url: 'https://anabin.kmk.org/',
      },
      {
        label: 'Federal Foreign Office (Auswärtiges Amt) — Blocked Account (Sperrkonto) Rules',
        authority: 'Auswärtiges Amt Germany',
        url: 'https://www.auswaertiges-amt.de/en/sperrkonto/388600',
      },
      {
        label: 'Academic Evaluation Centre India (APS India)',
        authority: 'German Embassy New Delhi — Akademische Prüfstelle',
        url: 'https://aps-india.de/',
      },
      {
        label: 'Student Visa & University Immigration Guide',
        authority: 'VisaApply.org Global Immigration Reference',
        url: 'https://www.visaapply.org/student-visa-university',
      },
    ],
    relatedModuleLinks: [
      { label: 'Germany Country Hub (/countries/germany)', to: '/countries/germany' },
      { label: 'Proof of Funds Calculator (/visa/proof-of-funds)', to: '/visa/proof-of-funds' },
      { label: 'Degree Recognition & Anabin Guide (/degree-recognition)', to: '/degree-recognition' },
    ],
    faqs: [
      {
        question: 'Are English-taught Master’s degrees at German public universities also tuition-free?',
        answer:
          'Yes. Consecutive English-taught Master’s degrees at public universities in 14 of Germany’s 16 federal states charge €0 tuition to both EU and non-EU students (only the €150–€400 semester contribution applies). Exceptions are public universities in Baden-Württemberg (€1,500/semester), TU Munich in Bavaria (€4,000–€6,000/semester for non-EU Master’s), and non-consecutive executive Master’s/MBA tracks.',
      },
      {
        question: 'How much money is required in a German Blocked Account (Sperrkonto) for 2026/2027?',
        answer:
          'The German Federal Foreign Office requires €11,904 for a 12-month period, which releases €992 per month once you arrive and register your address (Anmeldung) in Germany.',
      },
      {
        question: 'How long is the post-study job-seeker residence permit after graduating in Germany?',
        answer:
          'Under §20 (3) No. 1 of the German Residence Act (AufenthG), graduates of accredited German universities may apply for an 18-month residence permit to seek qualified employment matching their degree, during which unrestricted employment is permitted.',
      },
    ],
  },
  {
    id: 'eg-02',
    number: 2,
    slug: 'uk-graduate-route-vs-canada-pgwp-vs-australia-subclass-485',
    title:
      'UK Graduate Route (Post-Study Work) vs. Canada PGWP vs. Australia Subclass 485 Comparison',
    category: 'Post-Study Work & Visas',
    readingTimeMinutes: 12,
    lastVerifiedDate: '2026-12-09',
    summary:
      'Side-by-side statutory comparison of post-study open work permits across the three largest Anglophone destinations: the UK Graduate Route (2 years for Bachelor’s/Master’s, 3 years for PhD), Canada’s Post-Graduation Work Permit (PGWP — including November 2024 IRCC field-of-study & CLB/NCLC language rules), and Australia’s Temporary Graduate Visa (Subclass 485 Post-Higher Education Work stream & age-35 cap).',
    keyTakeaways: [
      'The UK Graduate Route grants 2 years of unsponsored post-study work rights for Bachelor’s and Master’s graduates (3 years for PhD) from licensed Student sponsor HEIs with a track record of compliance, with no job offer or minimum salary required at application.',
      'Canada’s IRCC Post-Graduation Work Permit (PGWP) rules effective November 1, 2024 require all applicants to prove official language proficiency (CLB/NCLC 7 for university Bachelor’s/Master’s/PhD graduates; CLB/NCLC 5 for college graduates); non-degree college graduates must also graduate from an eligible CIP field of study tied to long-term labor shortages.',
      'Canada grants up to a 3-year PGWP to graduates of Master’s degree programs of at least 8 months duration (even if under 2 years), provided all PGWP criteria are met.',
      'Australia’s Subclass 485 (Post-Higher Education Work stream) now caps standard age eligibility at 35 years (50 for Masters by Research, PhD, and Hong Kong/BNO passport holders) and grants 2 years for Bachelor’s/Coursework Master’s and 3 years for Master’s by Research/PhD (plus 1–2 extra years in designated regional areas).',
    ],
    comparisonTable: {
      caption: 'Official Post-Study Work Visa Matrix: UK vs. Canada vs. Australia (2026)',
      headers: ['Rule / Criterion', 'UK Graduate Route (UKVI)', 'Canada PGWP (IRCC)', 'Australia Subclass 485 (PHEW)'],
      rows: [
        ['Bachelor’s Degree Duration', '2 Years (non-extendable)', 'Up to 3 Years (if program ≥ 2 years)', '2 Years (3 Years for Indian nationals under AI-ECTA)'],
        ['Master’s (Coursework) Duration', '2 Years (non-extendable)', 'Up to 3 Years (even for eligible 1-year Master’s ≥ 8 months)', '2 Years (Master’s by Research: 3 Years)'],
        ['Doctoral (PhD) Duration', '3 Years', 'Up to 3 Years', '3 Years'],
        ['Language Test Required at PSW Filing?', 'No (proven via completed UK degree)', 'Yes — CLB 7 (University) / CLB 5 (College) mandatory since Nov 2024', 'Yes — IELTS 6.5 overall (min 5.5 each band) within 1 year'],
        ['Maximum Age Limit', 'No statutory upper age cap', 'No statutory upper age cap', '35 years (50 for Research Master’s / PhD)'],
        ['Dependant Family Rules', 'Only dependants already in UK on Student visa eligible', 'Spouse OWP requires TEER 0/1 or select TEER 2/3 job', 'Subsequent entrants permitted per Subclass 485 rules'],
      ],
    },
    sections: [
      {
        heading: '1. United Kingdom: Graduate Route Visa Rules (UKVI Appendix Graduate)',
        body: 'Administered by UK Visas and Immigration (UKVI), the Graduate Route allows international students who have successfully completed an eligible UK Bachelor’s, Master’s, or Doctoral degree at a Higher Education Provider with a track record of compliance to remain in the UK to work, look for work, or be self-employed without employer sponsorship. The visa is granted for 2 years for Bachelor’s and Master’s graduates and 3 years for PhD graduates. Applicants must apply from inside the UK before their Student visa expires and after their university notifies UKVI of degree completion. Aside from paying the £822 application fee plus the Immigration Health Surcharge (£1,035 per year), no maintenance bank balance or job offer is required. Note that under rules effective January 2024, only students enrolled in postgraduate research programmes (or government-sponsored students) may bring new dependants on a Student visa who can later extend on the Graduate Route.',
      },
      {
        heading: '2. Canada: Post-Graduation Work Permit (PGWP) & November 2024 IRCC Reforms',
        body: 'Immigration, Refugees and Citizenship Canada (IRCC) overhauled PGWP eligibility for study permit applicants on November 1, 2024. University graduates completing a Bachelor’s, Master’s, or Doctoral degree at a PGWP-eligible Designated Learning Institution (DLI) remain exempt from field-of-study restrictions, but must submit an official English or French language test taken within the past 2 years demonstrating Canadian Language Benchmarks (CLB) Level 7 (or NCLC 7 in French) across all four abilities. Graduates of non-degree college diploma or certificate programs must demonstrate CLB/NCLC 5 AND graduate from an eligible Classification of Instructional Programs (CIP) field linked to Express Entry shortage categories (Healthcare, STEM, Trade, Transport, Agriculture). Crucially, IRCC allows graduates of recognized Master’s degree programs lasting at least 8 months (and 900+ hours in Quebec) to qualify for a full 3-year PGWP.',
      },
      {
        heading: '3. Australia: Temporary Graduate Visa (Subclass 485 — Post-Higher Education Work)',
        body: 'The Australian Department of Home Affairs restructured the Subclass 485 visa on July 1, 2024, renaming the Graduate Work and Post-Study Work streams to the Post-Vocational Education Work (PVEW) and Post-Higher Education Work (PHEW) streams. To qualify for the PHEW stream, graduates must have completed a CRICOS-registered Bachelor, Master, or Doctoral qualification meeting the 2-academic-year (92 weeks / 16 calendar months) Australian Study Requirement. The general maximum age limit was lowered from 50 to 35 years, though Masters by Research and PhD graduates (as well as Hong Kong and BNO passport holders) retain the 50-year age threshold. English proficiency requires an IELTS overall score of 6.5 (minimum 5.5 in each band) or equivalent PTE/TOEFL test taken within 12 months prior to filing. Graduates who studied at a regional campus and continue residing in a designated regional area can apply for a Second Post-Higher Education Work visa adding 1 to 2 years.',
      },
      {
        heading: '4. Long-Term Skilled Migration & Permanent Residency Transitions',
        body: 'Because none of the three post-study work visas directly grant permanent residence, students must plan their transition to skilled migration early. In the UK, Graduate Route holders typically transition to the Skilled Worker visa (which counts toward the 5-year Indefinite Leave to Remain qualifying period, whereas time on the Graduate Route counts only toward the 10-year Long Residence route). In Canada, Canadian work experience in TEER 0, 1, 2, or 3 occupations gained on a PGWP unlocks the Canadian Experience Class (CEC) under Express Entry and Provincial Nominee Programs (PNPs). In Australia, Subclass 485 holders accumulate Australian skilled work experience points toward SkillSelect General Skilled Migration (Subclass 189, 190, or 491) or employer-sponsored Skills in Demand / ENS Subclass 186 pathways.',
      },
    ],
    officialSources: [
      {
        label: 'UK GOV.UK — Graduate Visa Official Eligibility & Rules',
        authority: 'UK Visas and Immigration (Home Office)',
        url: 'https://www.gov.uk/graduate-visa',
      },
      {
        label: 'IRCC Canada — Post-Graduation Work Permit (PGWP) Eligibility',
        authority: 'Immigration, Refugees and Citizenship Canada (IRCC)',
        url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/eligibility.html',
      },
      {
        label: 'Australian Home Affairs — Temporary Graduate Visa (Subclass 485)',
        authority: 'Department of Home Affairs Australia',
        url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485',
      },
      {
        label: 'Student Visa & Post-Study Immigration Pathways',
        authority: 'VisaApply.org Global Immigration Reference',
        url: 'https://www.visaapply.org/student-visa-university',
      },
    ],
    relatedModuleLinks: [
      { label: 'Post-Study Work Visa Matrix (/post-study-work)', to: '/post-study-work' },
      { label: 'PR & Settlement Pathways (/pr-pathways)', to: '/pr-pathways' },
      { label: 'Compare Countries Side-by-Side (/compare)', to: '/compare' },
    ],
    faqs: [
      {
        question: 'Can a 1-year Master’s degree in Canada qualify for a 3-year PGWP?',
        answer:
          'Yes. Under IRCC policy effective February 15, 2024, graduates of Master’s degree programs at PGWP-eligible Designated Learning Institutions that are at least 8 months in duration (or 900 hours in Quebec) can apply for a 3-year PGWP, provided they also meet the CLB/NCLC 7 language benchmark.',
      },
      {
        question: 'Did Australia keep the 2-year Subclass 485 extension for select degrees?',
        answer:
          'No. The Australian Department of Home Affairs discontinued the temporary "select degrees" 2-year extension on July 1, 2024. Standard PHEW stay durations are now 2 years for Bachelor’s and Master’s by Coursework, and 3 years for Master’s by Research and PhD (with Indian nationals receiving 2–3 years under the Australia-India ECTA treaty, and regional campus graduates remaining eligible for the 1–2 year regional second 485 extension).',
      },
      {
        question: 'Does the UK Graduate Route require an employer sponsor or minimum salary?',
        answer:
          'No. The UK Graduate Route is an unsponsored visa with no minimum salary threshold or job offer requirement. Employer sponsorship and going-rate salary thresholds only apply when switching from the Graduate Route to a Skilled Worker visa.',
      },
    ],
  },
  {
    id: 'eg-03',
    number: 3,
    slug: 'fully-funded-government-scholarships-chevening-fulbright-daad-erasmus-mext',
    title:
      'Fully Funded Government Scholarships Guide: Chevening, Fulbright, DAAD, Erasmus Mundus & MEXT',
    category: 'Scholarships & Funding',
    readingTimeMinutes: 13,
    lastVerifiedDate: '2026-12-09',
    summary:
      'Comparative dossier on the world’s five flagship fully funded government scholarship programs—UK Chevening, U.S. Fulbright Foreign Student Program, Germany’s DAAD EPOS, EU Erasmus Mundus Joint Masters (EMJM), and Japan’s MEXT Scholarship—covering exact work-experience rules, home-residency conditions, stipend structures, and annual application timelines.',
    keyTakeaways: [
      'UK Chevening Scholarships fund 1-year taught Master’s degrees at any UK university and strictly require at least 2 years (2,800 hours) of cumulative work experience plus a mandatory 2-year return to your home country after graduation.',
      'The U.S. Fulbright Foreign Student Program funds Master’s and PhD studies across U.S. universities via binational Fulbright Commissions and U.S. Embassies, carrying the J-1 Exchange Visitor two-year home-country physical presence requirement (INA §212(e)).',
      'Germany’s DAAD EPOS (Development-Related Postgraduate Courses) covers 12–24 month Master’s degrees with a €992/month stipend (increasing to €1,300/month for doctoral candidates), requires at least 2 years of professional work experience, and imposes no mandatory post-study return bond under German visa law.',
      'Erasmus Mundus Joint Masters (EMJM) scholarships require studying across at least 2 different European programme countries, pay €1,400/month for up to 24 months plus a 100% tuition waiver, and require zero post-graduation work experience.',
      'Japan’s MEXT (Monbukagakusho) Scholarship offers both an Embassy-Recommended track (opening April–May) and a University-Recommended track (opening October–January), covering 100% tuition, round-trip flights, and ¥143,000–¥145,000/month tax-free stipend.',
    ],
    comparisonTable: {
      caption: 'Top 5 Flagship Government Scholarship Programs Compared',
      headers: ['Scholarship Program', 'Host Destination', 'Work Experience Required', 'Monthly Stipend & Coverage', 'Post-Study Return Bond'],
      rows: [
        ['Chevening Scholarships (FCDO)', 'United Kingdom', 'Min. 2,800 hours (~2 years)', '100% tuition + UK living stipend + flights + visa', 'Yes — 2 years in home country'],
        ['Fulbright Foreign Student Program', 'United States', 'Varies by commission (often 0–2 yrs)', 'Tuition + monthly J-1 living stipend + ASPE health + flights', 'Yes — 2-year J-1 home residency (212e)'],
        ['DAAD EPOS Postgraduate', 'Germany', 'Min. 2 years relevant professional work', '€992/month (Master) · €1,300/month (PhD) + insurance + flights', 'Focus on development impact'],
        ['Erasmus Mundus Joint Masters (EMJM)', 'European Union (2+ countries)', 'None required (final-year B.Sc. eligible)', '100% tuition waiver + €1,400/month (up to 24 months)', 'No return bond'],
        ['MEXT Scholarship (Embassy & University)', 'Japan', 'None required (age < 35 at April 1)', '100% tuition + ¥143,000–¥145,000/month + round-trip flights', 'No statutory return bond'],
      ],
    },
    sections: [
      {
        heading: '1. UK Chevening Scholarships (Foreign, Commonwealth & Development Office)',
        body: 'Chevening is the UK government’s flagship international awards programme funded by the FCDO and partner organizations. It funds one-year taught Master’s degrees at any accredited UK university. Eligibility requires applicants to hold an undergraduate degree qualifying for UK postgraduate entry AND at least 2,800 hours (equivalent to two years of full-time work) of work experience—which may include full-time employment, part-time jobs, voluntary work, or paid/unpaid internships completed before or after graduation. Applicants must select three eligible UK Master’s courses and secure an unconditional offer from at least one by the July reference deadline. Chevening scholars must return to their country of citizenship for a minimum of two years after their award ends.',
      },
      {
        heading: '2. U.S. Fulbright Foreign Student Program (Department of State / IIE)',
        body: 'Operating in over 160 countries, the Fulbright Foreign Student Program enables graduate students and young professionals to pursue Master’s or Doctoral degrees in the United States. Application deadlines and specific GPA/test thresholds are administered decentrally by bi-national Fulbright Commissions or the Public Affairs Section of the local U.S. Embassy (typically closing between February and October each year for the following fall). Fulbright scholars enter the United States on a J-1 Exchange Visitor visa sponsored by IIE/ECA, which triggers Section 212(e) of the Immigration and Nationality Act—requiring the scholar to reside physically in their home country for an aggregate of two years before becoming eligible for an H-1B temporary worker visa, L visa, or U.S. Lawful Permanent Residence.',
      },
      {
        heading: '3. Germany DAAD EPOS & Study Scholarships for All Disciplines',
        body: 'The German Academic Exchange Service (DAAD) operates two distinct flagship postgraduate lines: (1) the general Study Scholarships for Foreign Graduates in All Academic Disciplines (open to final-year undergraduates and recent graduates with no work experience requirement, closing around August–October via the DAAD portal), and (2) the Development-Related Postgraduate Courses (EPOS) scheme, where applicants apply directly to 40+ participating German universities between August and December. EPOS requires a four-year Bachelor’s degree (usually earned within the last 6 years) plus at least two years of professional post-graduation work experience in a developing or emerging country. Both tracks provide €992/month for Master’s students, full health/accident/liability insurance, and a round-trip travel allowance.',
      },
      {
        heading: '4. EU Erasmus Mundus Joint Masters (EMJM) & Japan MEXT Dual Tracks',
        body: 'Funded by the European Commission under Erasmus+, Erasmus Mundus Joint Masters (EMJM) are integrated transnational programmes delivered by consortia of at least three universities across different countries. Students study in at least two European countries and receive a joint or double Master’s degree. The EMJM scholarship covers 100% of participation/tuition costs, insurance, and a flat €1,400/month living allowance for up to 24 months; applications are submitted directly to each consortium from October to February (applicants can apply to multiple consortia). In Japan, the Ministry of Education, Culture, Sports, Science and Technology (MEXT) offers two distinct entry routes for applicants under age 35: the Embassy Recommendation track (applications submitted to the Japanese Embassy between April and May, including written exams and interviews) and the University Recommendation track (applications submitted directly to a Japanese university between October and January).',
      },
    ],
    officialSources: [
      {
        label: 'Chevening Scholarships Official Eligibility & Timeline',
        authority: 'UK Foreign, Commonwealth & Development Office (FCDO)',
        url: 'https://www.chevening.org/scholarships/',
      },
      {
        label: 'Fulbright Foreign Student Program Official Portal',
        authority: 'U.S. Department of State — Bureau of Educational and Cultural Affairs',
        url: 'https://foreign.fulbrightonline.org/',
      },
      {
        label: 'DAAD Scholarship Database & EPOS Directory',
        authority: 'German Academic Exchange Service (DAAD)',
        url: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/',
      },
      {
        label: 'Erasmus Mundus Catalogue (EMJM Official European Commission Registry)',
        authority: 'European Education and Culture Executive Agency (EACEA)',
        url: 'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en',
      },
      {
        label: 'Study in Japan — MEXT Scholarship Official Guide',
        authority: 'JASSO & Ministry of Education, Culture, Sports, Science and Technology (MEXT)',
        url: 'https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/',
      },
      {
        label: 'Student Visa & Scholarship Visa Sponsorship Guide',
        authority: 'VisaApply.org Global Immigration Reference',
        url: 'https://www.visaapply.org/student-visa-university',
      },
    ],
    relatedModuleLinks: [
      { label: '150 Verified Scholarships Directory (/scholarships)', to: '/scholarships' },
      { label: 'Fully Funded Scholarships Filter (/scholarships/fully-funded)', to: '/scholarships/fully-funded' },
      { label: 'Scholarship Eligibility Matcher (/scholarships/eligibility)', to: '/scholarships/eligibility' },
    ],
    faqs: [
      {
        question: 'Can part-time work and internships before graduation count toward Chevening’s 2,800-hour work requirement?',
        answer:
          'Yes. Chevening explicitly allows full-time employment, part-time employment, voluntary work, and paid or unpaid internships completed before, during, or after your undergraduate degree to be combined across up to 15 employment periods to reach the 2,800-hour minimum.',
      },
      {
        question: 'Can final-year undergraduate students apply for Erasmus Mundus (EMJM) scholarships?',
        answer:
          'Yes. Final-year Bachelor’s students can apply during the October–February window using their interim transcripts and an expected graduation certificate, provided they graduate before the EMJM consortium’s August/September enrollment deadline.',
      },
      {
        question: 'What is the difference between MEXT Embassy Recommendation and University Recommendation?',
        answer:
          'Embassy Recommendation opens in April–May through the Japanese Embassy in your home country and allows you to request placement at up to three Japanese universities after passing the embassy screening. University Recommendation opens in October–January directly through a single Japanese partner university that nominates you to MEXT.',
      },
    ],
  },
  {
    id: 'eg-04',
    number: 4,
    slug: 'ielts-vs-toefl-vs-pte-vs-duolingo-official-score-benchmarks',
    title:
      'IELTS vs. TOEFL vs. PTE vs. Duolingo: Official Score Benchmarks Across Top 20 Study Destinations',
    category: 'Language & Credentials',
    readingTimeMinutes: 10,
    lastVerifiedDate: '2026-12-09',
    summary:
      'Authoritative reference comparing IELTS Academic, TOEFL iBT, Pearson PTE Academic, and the Duolingo English Test (DET) across both university admissions and statutory immigration rules—highlighting where home-edition tests are barred (e.g., Australian Subclass 500 visa, UKVI SELT list) and how scores align to CEFR B2 and C1.',
    keyTakeaways: [
      'A distinction exists between University Admissions Acceptance and Immigration Authority Visa Acceptance: a university may accept Duolingo English Test (DET) or TOEFL iBT Home Edition for an offer letter, while the country’s immigration agency requires an in-person Secure English Language Test (SELT).',
      'For Australian Student Visas (Subclass 500), the Department of Home Affairs increased the minimum English threshold in March 2024 from IELTS 5.5 to IELTS 6.0 (or PTE Academic 50 / TOEFL iBT 64 taken strictly at an approved in-person test center; At-Home/Online editions and Duolingo are NOT accepted for Australian visa purposes).',
      'In the United Kingdom, degree-level students (RQF Level 6+) studying at a Higher Education Provider with a track record of compliance can have their English assessed directly by the university (which may accept standard IELTS Academic, TOEFL iBT, PTE, or DET), whereas pre-sessional or pathway students below degree level must take a UKVI-approved SELT at an authorized center.',
      'Canada’s IRCC accepts IELTS Academic, PTE Academic, and TOEFL iBT for study permit processing, while over 4,500 U.S. and Canadian universities accept the Duolingo English Test (110–125+) for direct academic admission.',
    ],
    comparisonTable: {
      caption: 'CEFR & Official Score Equivalency Matrix for University & Visa Thresholds',
      headers: ['CEFR Band / Academic Level', 'IELTS Academic', 'TOEFL iBT (In-Center)', 'Pearson PTE Academic', 'Duolingo (DET — University Only*)'],
      rows: [
        ['CEFR B2 (Standard Undergraduate / Australia Subclass 500 Min)', '6.0 overall (min 5.5 bands)', '64 – 78', '50 – 58', '105 – 115'],
        ['CEFR B2+ (Standard STEM & Business Master’s Benchmark)', '6.5 overall (min 6.0 bands)', '79 – 93', '59 – 64', '120 – 125'],
        ['CEFR C1 (Elite Research, Law, Medicine & Oxbridge/Ivy)', '7.0 – 7.5 overall (min 6.5–7.0)', '100 – 110+', '68 – 76+', '130 – 140+'],
        ['Australian Subclass 500 Visa Authority Acceptance', 'Accepted (In-person only; OSR valid)', 'Accepted (In-person from May 2024)', 'Accepted (In-person only)', 'NOT accepted by Home Affairs'],
        ['Ireland Stamp 2 Student Visa (ISD Acceptance)', 'Accepted (Min 6.0 / 5.0)', 'Accepted', 'Accepted', 'Accepted by ISD & Irish HEIs (DET 110+)'],
      ],
    },
    sections: [
      {
        heading: '1. University Admissions vs. Statutory Visa English Rules',
        body: 'International applicants frequently confuse a university’s admission language requirement with a national immigration ministry’s visa requirement. In the United States (F-1 visa) and most of the European Schengen area, embassies rely on the university’s admission confirmation (Form I-20 or official letter of admission) as primary evidence that the student meets the programme’s language standard—making tests like the Duolingo English Test (DET 110–125) widely usable for both admission and visa interviews. By contrast, immigration authorities in Australia (Department of Home Affairs), Ireland (Irish Immigration Service Delivery — ISD), and the UK (for below-degree pathways) maintain their own statutory lists of approved tests and minimum scores.',
      },
      {
        heading: '2. Australia’s March 2024 Subclass 500 & 485 English Reforms',
        body: 'On March 23, 2024, the Australian Department of Home Affairs raised the minimum English proficiency requirement for the Student Visa (Subclass 500) from IELTS 5.5 to IELTS 6.0 overall (or IELTS 5.0 if packaged with at least 10 weeks of ELICOS, or 5.5 with an approved Foundation/Pathway program), and raised the Temporary Graduate Visa (Subclass 485) minimum from IELTS 6.0 to 6.5 overall (with a minimum of 5.5 in each of the four components) with test validity shortened from 3 years to 1 year. Crucially, Home Affairs strictly rejects all "at-home" or online-proctored English tests (such as IELTS Online, TOEFL iBT Home Edition, and PTE Academic Online). However, Home Affairs does accept IELTS One Skill Retake (OSR) for Subclass 500 and 485 visas.',
      },
      {
        heading: '3. UKVI SELT vs. Higher Education Provider (HEP) Self-Assessment',
        body: 'Under UK Immigration Rules (Appendix Student), if you are applying to study a degree-level course (RQF Level 6 Bachelor’s, Level 7 Master’s, or Level 8 PhD) at a UK Higher Education Provider with a track record of compliance, the university is legally empowered to choose its own method of assessing your CEFR B2 English proficiency. Consequently, most UK universities accept standard IELTS Academic, TOEFL iBT, or PTE Academic without requiring the "IELTS for UKVI" SELT variant. However, if you are enrolling in a below-degree foundation course (RQF Level 3–5) or studying at an institution without HEP track-record status, you must sit an official UKVI Secure English Language Test (IELTS for UKVI or PTE Academic UKVI) at a UKVI-approved test center.',
      },
      {
        heading: '4. Ireland Stamp 2, Canada Study Permit & Continental Europe (CEFR B2/C1)',
        body: 'Ireland’s Immigration Service Delivery (ISD) explicitly recognizes IELTS Academic, TOEFL iBT, PTE Academic, Cambridge English, and the Duolingo English Test (DET) for Stamp 2 Student Visa applications, provided the test was taken within 2 years of course commencement. In Continental Europe (Germany, Netherlands, Sweden, Finland, Denmark, France, Italy), universities map their requirements directly to the Common European Framework of Reference for Languages (CEFR): B2 (equivalent to IELTS 6.0–6.5 / TOEFL iBT 80–90) is standard for STEM and Engineering, while C1 (IELTS 7.0+ / TOEFL iBT 95–100+) is standard for Law, Management, Psychology, and Humanities.',
      },
    ],
    officialSources: [
      {
        label: 'Australian Home Affairs — Subclass 500 English Language Requirements',
        authority: 'Department of Home Affairs Australia',
        url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500#Eligibility',
      },
      {
        label: 'UK GOV.UK — Prove Your English Language Abilities with a SELT',
        authority: 'UK Visas and Immigration (UKVI)',
        url: 'https://www.gov.uk/guidance/prove-your-english-language-abilities-with-a-secure-english-language-test-selt',
      },
      {
        label: 'Irish Immigration Service Delivery (ISD) — English Language Requirements',
        authority: 'Department of Justice Ireland',
        url: 'https://www.irishimmigration.ie/coming-to-study-in-ireland/what-are-my-study-options/a-fee-paying-private-higher-education-institution/information-on-english-language-requirements/',
      },
      {
        label: 'Student Visa English & Embassy Requirements',
        authority: 'VisaApply.org Global Immigration Reference',
        url: 'https://www.visaapply.org/student-visa-university',
      },
    ],
    relatedModuleLinks: [
      { label: 'Language & Test Requirements Explorer (/language-requirements)', to: '/language-requirements' },
      { label: 'Admissions & GPA Eligibility Checker (/admissions/eligibility)', to: '/admissions/eligibility' },
      { label: '560 Verified Degree Courses (/courses)', to: '/courses' },
    ],
    faqs: [
      {
        question: 'Is TOEFL iBT accepted again for Australian Student Visas (Subclass 500)?',
        answer:
          'Yes. After a temporary pause in July 2023 during test format updates, the Australian Department of Home Affairs resumed accepting TOEFL iBT scores for all Australian visas from May 5, 2024—provided the test was taken in person at an approved test center (TOEFL iBT Home Edition is not accepted).',
      },
      {
        question: 'Which study destinations accept the Duolingo English Test (DET) for both admission and student visas?',
        answer:
          'The United States (F-1 visa where accepted on the I-20), Ireland (officially listed by Irish Immigration Service Delivery for Stamp 2 visas), Canada (for direct study permit processing at DET-accepting DLIs), and numerous European universities accepting DET on their official admission letters.',
      },
      {
        question: 'How long are IELTS, TOEFL, PTE, and Duolingo scores valid?',
        answer:
          'For university admissions and most student visas, scores are valid for 24 months (2 years) from the test date. Note that for Australia’s Temporary Graduate Visa (Subclass 485), the test validity window was reduced to 12 months (1 year) prior to visa lodgement.',
      },
    ],
  },
  {
    id: 'eg-05',
    number: 5,
    slug: 'europe-study-destinations-without-ielts-moi-rules',
    title:
      'Europe Study Destinations Without IELTS: Official Medium-of-Instruction (MOI) Rules',
    category: 'Language & Credentials',
    readingTimeMinutes: 10,
    lastVerifiedDate: '2026-12-09',
    summary:
      'Evidence-based guide to official English proficiency waivers across European higher education systems—detailing which national admissions portals (Sweden’s Universityadmissions.se, Norway’s Nokut/Samordna opptak, German uni-assist, Italian Universitaly, and Polish/French/Estonian HEIs) waive IELTS/TOEFL based on prior English Medium of Instruction (MOI) or specific upper-secondary credentials.',
    keyTakeaways: [
      'A Medium-of-Instruction (MOI) Certificate is an official registrar statement confirming that your entire prior Bachelor’s degree (usually 3–4 years, 180–240 ECTS equivalent) was taught and examined 100% in English.',
      'Sweden’s national portal (Universityadmissions.se) grants formal English 6 equivalence without IELTS/TOEFL not only to graduates of degrees from the UK/US/CA/AU/NZ/IE, but also to holders of degrees taught in English in EU/EEA/Switzerland, or specific country-documented Bachelor’s degrees (such as 4-year Engineering/Technology/Pharmacy degrees from India/Pakistan taught in English, or 3+ years of English-medium degree study in designated African Commonwealth countries like Ghana, Nigeria, Kenya, Uganda, Tanzania, Zambia, and Botswana).',
      'In Germany, Italy, Poland, Hungary, and France (Campus France), many public universities accept an official university MOI certificate for Master’s admission—provided the embassy in your country of residence does not independently mandate an IELTS/TOEFL score at the visa interview stage.',
      'The Netherlands, Finland (Studyinfo.fi), and Denmark rarely accept generic MOI certificates from outside the EU/EEA or core Anglophone nations (AU, CA, IE, NZ, UK, US), requiring an official test unless you hold an International Baccalaureate (IB) or European Baccalaureate diploma.',
    ],
    comparisonTable: {
      caption: 'European National Admissions Portals: Official MOI & IELTS Waiver Policies',
      headers: ['European Destination', 'Central Portal / Authority', 'Official MOI Waiver Policy for Non-EU Students', 'Embassy Visa Stage Rule'],
      rows: [
        ['Sweden', 'Universityadmissions.se (UHR)', 'Yes — Country-specific rules (e.g., 60+ ECTS in EU/EEA, African Commonwealth degrees, Indian 4-yr STEM in English)', 'Migrationsverket accepts UHR admission letter'],
        ['Germany', 'uni-assist e.V. & Individual HEIs', 'Program-specific — Many M.Sc. programs accept 100% English Bachelor’s MOI; verify per module handbook', 'APS / Embassy may check MOI or IELTS if required by HEI'],
        ['Italy', 'Universitaly & Public Universities', 'Widely accepted — Most Italian public universities (Bologna, Sapienza, Padua) accept official MOI for M.Sc.', 'Consulate checks Universitaly pre-enrollment summary'],
        ['France', 'Études en France (Campus France)', 'Accepted by many Grandes Écoles & public M.Sc. tracks via MOI + Campus France interview', 'Campus France academic interview verifies spoken fluency'],
        ['Poland & Hungary', 'NAWA / Stipendium Hungaricum HEIs', 'Accepted by numerous public universities if prior degree was 100% English-medium', 'Consulate verifies official university acceptance letter'],
      ],
    },
    sections: [
      {
        heading: '1. What Constitutes an Officially Valid Medium-of-Instruction (MOI) Certificate?',
        body: 'European admissions offices and credential evaluators (such as uni-assist in Germany or UHR in Sweden) reject informal letters from individual professors. To qualify for an English test waiver, the Medium of Instruction must either be printed directly on your final official academic transcript / Diploma Supplement OR issued on official university letterhead signed and stamped by the University Registrar, Controller of Examinations, or Dean. The document must explicitly state that English was the sole language of instruction and assessment for all semesters of the completed degree.',
      },
      {
        heading: '2. Sweden (Universityadmissions.se) & Nordic Country-Specific Exemption Rules',
        body: 'The Swedish Council for Higher Education (UHR) publishes transparent, country-by-country English 6 exemption rules on Universityadmissions.se. Applicants automatically meet English 6 without IELTS/TOEFL if they have completed: (a) a degree of at least 3 years taught in English in an EU/EEA country, Switzerland, Australia, Canada, New Zealand, Great Britain, or the USA; (b) at least 3 years of higher education with English as the language of instruction in Botswana, Eritrea, Ethiopia, The Gambia, Ghana, Kenya, Lesotho, Liberia, Malawi, Namibia, Nigeria, Rwanda, Sierra Leone, South Africa, Tanzania, Uganda, Zambia, or Zimbabwe; or (c) from India or Pakistan, a 4-year Bachelor’s degree in Engineering, Computer Science, Technology, Pharmacy, Medicine, or Agriculture where English is documented as the language of instruction.',
      },
      {
        heading: '3. Italy (Universitaly), Germany (uni-assist) & France (Campus France)',
        body: 'In Italy, public universities (including Sapienza University of Rome, University of Padua, and University of Milan) frequently allow Master’s (Laurea Magistrale) applicants to satisfy the CEFR B2 English requirement by uploading an official MOI certificate from an accredited 3- or 4-year English-taught Bachelor’s degree, often paired with an online faculty Skype/Zoom admission interview. Once the university validates the MOI and issues the summary on the national Universitaly portal, the Italian consulate processes the Type D study visa on that basis. Similarly, under France’s Études en France (Campus France) procedure, candidates who studied entirely in English can present their MOI certificate during the mandatory Campus France in-person interview, where the academic advisor directly verifies their English proficiency.',
      },
      {
        heading: '4. Critical Warning: University Waiver vs. Consulate Visa Refusal Risk',
        body: 'Even when a European university waives IELTS/TOEFL on the basis of an MOI certificate, applicants must verify the specific checklist of the local embassy or consulate where they will apply for their National D-Visa. For example, while German universities may accept an MOI, certain German embassies in South Asia or the Middle East recommend or require a recognized language certificate unless the university’s unconditional admission letter explicitly states: "Language proficiency in English (CEFR B2/C1) has been verified and confirmed by the university." Always ensure that sentence is printed on your final admission letter.',
      },
    ],
    officialSources: [
      {
        label: 'Universityadmissions.se — Official Swedish English 6 Equivalence Rules',
        authority: 'Swedish Council for Higher Education (UHR)',
        url: 'https://www.universityadmissions.se/en/apply-to-studies/provide-application-documents-master/english-requirements/',
      },
      {
        label: 'uni-assist e.V. — Proof of Language Proficiency in Germany',
        authority: 'uni-assist e.V. Germany',
        url: 'https://www.uni-assist.de/en/',
      },
      {
        label: 'Universitaly — Official Italian Ministry of Universities Portal',
        authority: 'Ministry of University and Research (MUR Italy)',
        url: 'https://www.universitaly.it/',
      },
      {
        label: 'Campus France — Études en France Official Application Procedure',
        authority: 'Agence Campus France (MEAE / MESR)',
        url: 'https://www.campusfrance.org/en',
      },
      {
        label: 'Student Visa & Consulate Language Rules',
        authority: 'VisaApply.org Global Immigration Reference',
        url: 'https://www.visaapply.org/student-visa-university',
      },
    ],
    relatedModuleLinks: [
      { label: 'Language & Waiver Rules Explorer (/language-requirements)', to: '/language-requirements' },
      { label: 'Europe Country Hubs (/countries)', to: '/countries' },
      { label: 'Degree Recognition & ENIC-NARIC (/degree-recognition)', to: '/degree-recognition' },
    ],
    faqs: [
      {
        question: 'Do International Baccalaureate (IB) or Cambridge A-Level students need IELTS in Europe?',
        answer:
          'Generally no. Almost all European national admissions portals (including Netherlands Nuffic, Sweden UHR, Finland Studyinfo, Germany Anabin, and Ireland CAO) exempt applicants who completed the IB Diploma in English or achieved a qualifying grade in IGCSE / GCE O-Level or A-Level English.',
      },
      {
        question: 'What if my university gave me an MOI waiver, but the embassy visa checklist mentions IELTS?',
        answer:
          'Request that your host university’s International Office include the explicit clause on your official admission letter stating that your English proficiency has been formally assessed and confirmed at CEFR B2/C1 level by the admissions committee.',
      },
      {
        question: 'Does an MOI certificate expire after 2 years like IELTS or TOEFL?',
        answer:
          'Most European universities accept an MOI certificate for up to 3–5 years after graduation (or indefinitely if you have worked in an English-speaking environment), though individual university senates set their own recency policies.',
      },
    ],
  },
  {
    id: 'eg-06',
    number: 6,
    slug: 'stem-ai-masters-degrees-under-5000-eur-in-europe',
    title:
      "STEM & AI Master's Degrees Under €5,000/Year in Europe (Official Public Tuition Directory)",
    category: 'Tuition & Admissions',
    readingTimeMinutes: 11,
    lastVerifiedDate: '2026-12-09',
    summary:
      'Verified directory of accredited European public universities offering English-taught Master’s degrees in Computer Science, Artificial Intelligence, Data Science, and Engineering for under €5,000 per academic year—EVEN for non-EU/EEA international students—across Germany, Austria, Italy, Luxembourg, France, Portugal, Czech Republic, Poland, and Estonia.',
    keyTakeaways: [
      'While tuition in the Netherlands, Sweden, Finland, and Ireland typically ranges from €12,000 to €26,000/year for non-EU students, at least 10 European countries maintain statutory public university fees below €5,000/year for non-EU STEM Master’s students.',
      'In Austria (TU Wien, University of Vienna, TU Graz), non-EU/EEA international students pay a fixed federal statutory tuition fee of €726.72 per semester (€1,453.44/year) plus the €24.70 ÖH student union fee.',
      'At the University of Luxembourg, the Master in Information and Computer Sciences (MICS) and Master in Data Science charge a uniform €200–€400 per semester (€400–€800/year) for both EU and non-EU students.',
      'In Italy (University of Bologna, Sapienza Rome, Politecnico di Milano, University of Padua), public university tuition ranges from €156 to €3,900/year—and students from developing countries qualifying under ISEE Parificato pay a flat minimum fee (~€156–€500/year) plus eligibility for regional DSU grants.',
    ],
    comparisonTable: {
      caption: 'European Public Universities with English STEM/AI Master’s Under €5,000/Year (Non-EU Fees)',
      headers: ['Country & Public University', 'Flagship English STEM / AI Master’s', 'Official Non-EU Annual Tuition', 'Primary Regulator / Portal'],
      rows: [
        ['Germany — LMU Munich / RWTH Aachen / TU Berlin', 'M.Sc. Data Science / Computer Science', '€0 tuition (~€300–€700/yr semester fee)', 'DAAD & State Ministries'],
        ['Austria — TU Wien / University of Vienna', 'M.Sc. Data Science / Logic & Computation', '€1,453.44 / year (€726.72/semester)', 'BMBWF Austria'],
        ['Luxembourg — University of Luxembourg', 'Master in Information & Computer Sciences (MICS)', '€800 / year (€400/semester)', 'MESR Luxembourg'],
        ['Italy — University of Bologna / Sapienza Rome', 'M.Sc. Artificial Intelligence / Computer Science', '€156 – €3,900 / year (ISEE income-indexed)', 'MUR & Universitaly'],
        ['France — Sorbonne / Université Paris-Saclay', 'Master in Computer Science / AI (National Tariff)', '€243/yr (if differentiated fee waived) or €3,879/yr', 'MESR & Campus France'],
        ['Portugal — University of Porto / ULisboa (IST)', 'M.Sc. Data Science & Engineering', '€3,000 – €4,500 / year', 'DGES & A3ES Portugal'],
        ['Poland & Czechia — Warsaw UT / Charles University', 'M.Sc. Computer Science / AI', '€3,000 – €5,000 / year', 'NAWA / MŠMT'],
      ],
    },
    sections: [
      {
        heading: '1. Zero- to Ultra-Low-Fee Public Tier: Germany (€0), Luxembourg (€800) & Austria (€1,453)',
        body: 'For non-EU STEM graduates seeking high-ranking research institutions without taking on education debt, three central European systems lead the continent. First, public universities across 14 German states charge €0 tuition for English-taught Master’s degrees in Informatics, Data Science, and Robotics (paying only the ~€300–€700/year semester contribution). Second, the University of Luxembourg charges a flat €400 per semester (€800/year) for its English-taught M.Sc. in Information and Computer Sciences (MICS) and M.Sc. in Data Science, while providing free nationwide public transport. Third, Austria’s public technical and comprehensive universities (TU Wien, TU Graz, JKU Linz, University of Vienna) charge non-EU international students a statutory fee of exactly €726.72 per semester (€1,453.44/year) under the Austrian Universities Act (UG 2002).',
      },
      {
        heading: '2. Italy’s ISEE Parificato & Regional DSU Need/Merit Waivers (€156–€3,900/Year)',
        body: 'Italian public universities (such as Politecnico di Milano, Politecnico di Torino, University of Bologna, Sapienza University of Rome, and University of Padua) offer dozens of 120-ECTS English-taught Laurea Magistrale degrees in Artificial Intelligence, Cybersecurity, Data Science, and Energy Engineering. Standard maximum non-EU fees sit between €2,000 and €3,900 per year. Furthermore, under Italian law, international students can submit legalized family income and asset documentation to calculate an ISEE Parificato (Equivalent Economic Status Indicator) or benefit from flat-rate developing-country brackets, reducing annual fees to the regional tax minimum of roughly €156/year. Students with low ISEE Parificato values can also apply for regional Diritto allo Studio Universitario (DSU) scholarships, which provide a 100% fee waiver, free canteen meals, and €6,000–€7,000/year in maintenance support.',
      },
      {
        heading: '3. France’s National Master’s Tariff (€3,879/Year — or €243/Year with University Exemption)',
        body: 'Under France’s "Bienvenue en France" national tuition schedule set by the Ministry of Higher Education and Research (MESR), the standard differentiated fee for non-EU students in a state-accredited Master’s degree (Diplôme National de Master) at public universities is €3,879 per year (because the French state subsidizes two-thirds of the actual cost). Even better, dozens of French public universities (including tracks at Sorbonne Université, Université Paris-Saclay, Université Grenoble Alpes, and Université de Strasbourg) grant partial or full "exonération des frais différenciés" to admitted international students, dropping their annual cost to the domestic EU rate of €243/year plus the €103 CVEC student life contribution.',
      },
      {
        heading: '4. Central & Southern Europe Value Hubs (€2,500–€5,000/Year)',
        body: 'Additional high-value Bologna-accredited STEM Master’s programmes under €5,000/year are available at public universities in Portugal (University of Lisbon / Técnico Lisboa, University of Porto, University of Coimbra — €3,000 to €4,500/year), Poland (Warsaw University of Technology, AGH University of Krakow, University of Warsaw — €3,000 to €4,400/year), Estonia (University of Tartu and TalTech — €4,000 to €6,000/year with automatic tuition-waiver scholarships for top admits), and Slovenia/Croatia/Romania (€2,500 to €5,000/year). All of these degrees carry 120 ECTS at EQF Level 7 and grant access to EU post-study job-seeker residence permits (9 to 18 months).',
      },
    ],
    officialSources: [
      {
        label: 'Study in Austria (OeAD) — Official Statutory Tuition Fee Schedule',
        authority: 'Austrian Agency for Education and Internationalisation (OeAD)',
        url: 'https://studyinaustria.at/en/study/tuition-fees',
      },
      {
        label: 'University of Luxembourg — Official MICS & Master’s Tuition Fees',
        authority: 'University of Luxembourg',
        url: 'https://www.uni.lu/fstm-en/study-programs/master-in-information-and-computer-sciences/',
      },
      {
        label: 'Campus France — Tuition Fees and Partial Exemption Rules in France',
        authority: 'Agence Campus France (MESR)',
        url: 'https://www.campusfrance.org/en/tuition-fees-France',
      },
      {
        label: 'Universitaly — Official Italian Higher Education Course Directory',
        authority: 'Ministry of University and Research (MUR Italy)',
        url: 'https://www.universitaly.it/',
      },
      {
        label: 'Student Visa & European Residence Permit Pathways',
        authority: 'VisaApply.org Global Immigration Reference',
        url: 'https://www.visaapply.org/student-visa-university',
      },
    ],
    relatedModuleLinks: [
      { label: '560 Verified Degree Courses Directory (/courses)', to: '/courses' },
      { label: '280 Accredited Universities (/universities)', to: '/universities' },
      { label: 'Program & Country Finder (/finder)', to: '/finder' },
    ],
    faqs: [
      {
        question: 'Are €800–€3,879/year European public Master’s degrees recognized worldwide?',
        answer:
          'Yes. State universities in Germany, Austria, Luxembourg, Italy, and France issue Bologna-compliant 120-ECTS Master’s degrees at EQF Level 7, which are legally equivalent to 2-year Master’s degrees across the EU, UK ENIC, and U.S./Canadian WES evaluations.',
      },
      {
        question: 'Why are public STEM Master’s degrees so inexpensive in Europe compared to the US or UK?',
        answer:
          'Continental European governments treat higher education as public infrastructure funded directly from national or state tax budgets rather than student tuition revenue—subsidizing 80% to 100% of instructional costs even for international students.',
      },
      {
        question: 'What academic background is required for European public Computer Science / AI Master’s degrees?',
        answer:
          'Unlike UK conversion Master’s courses, European consecutive M.Sc. programmes strictly require a related Bachelor’s degree (180–240 ECTS) with specific minimum ECTS credits in Mathematics (Linear Algebra, Calculus, Probability/Statistics) and Computer Science (Algorithms, Programming, Software Engineering).',
      },
    ],
  },
  {
    id: 'eg-07',
    number: 7,
    slug: 'studying-medicine-mbbs-md-abroad-accreditation-licensing',
    title:
      'Studying Medicine (MBBS/MD) Abroad: Official Accreditation, Licensing & Language Rules',
    category: 'Tuition & Admissions',
    readingTimeMinutes: 12,
    lastVerifiedDate: '2026-12-09',
    summary:
      'Mandatory regulatory compliance guide for students pursuing 6-year English-taught Medical Degrees (MBBS / MD) abroad—covering the World Directory of Medical Schools (WDOMS), WFME 2024+ ECFMG/USMLE accreditation rules, India’s NMC Foreign Medical Graduate Licentiate (FMGL) Regulations 2021, UK GMC PLAB/UKMLA criteria, and patient-bedside host language requirements.',
    keyTakeaways: [
      'Before applying to any foreign medical university, verify that the school is listed in the World Directory of Medical Schools (WDOMS) AND accredited by an agency recognized by the World Federation for Medical Education (WFME).',
      'Under the U.S. Educational Commission for Foreign Medical Graduates (ECFMG) Recognized Accreditation Policy, international medical graduates (IMGs) applying for ECFMG Certification and USMLE Steps must attend a medical school accredited by a WFME-recognized agency.',
      'Indian citizens studying medicine abroad must strictly comply with the National Medical Commission (NMC) Foreign Medical Graduate Licentiate (FMGL) Regulations 2021: minimum 54 months (4.5 years) academic study + 12 months rotating clinical internship in the SAME foreign institution, English medium of instruction, and eligibility for full medical registration/licensure in the host country where the degree was awarded.',
      'Even in "English-taught" 6-year MD programs in Europe (Italy IMAT, Czechia, Hungary, Poland, Georgia, Romania, Latvia), students MUST learn the local national language to B1/B2 level by Year 3 to communicate with hospital patients during clinical clerkships.',
    ],
    comparisonTable: {
      caption: 'International Medical Licensing & Accreditation Compliance Checklist',
      headers: ['Licensing Jurisdiction / Body', 'Core Statutory Requirement for Foreign MD/MBBS', 'Mandatory Internship / Language Rule', 'Official Verification Registry'],
      rows: [
        ['Global Baseline (WDOMS & WFME)', 'Listed in WDOMS with active Sponsor Note & WFME-recognized accreditor', 'Min. 5,500 hours / 6 years (EU Directive 2005/36/EC)', 'wdoms.org & wfme.org'],
        ['United States (ECFMG / USMLE)', 'Medical school accredited by WFME-recognized accrediting agency', 'Pass USMLE Step 1, Step 2 CK & OET Medicine', 'ecfmg.org'],
        ['United Kingdom (GMC — UKMLA)', 'Acceptable primary medical qualification (min 5,500 hours, WDOMS listed)', 'IELTS 7.5 (min 7.0) or OET B + UKMLA (AKT & CPSA)', 'gmc-uk.org'],
        ['India (NMC — FMGL Regulations 2021)', 'Min. 54 months study + 12 months internship in SAME institution', 'Must be eligible for full license to practice in host country', 'nmc.org.in'],
        ['European Union (Directive 2005/36/EC)', 'Automatic recognition across EU/EEA for degrees earned inside EU member states', 'C1 local language test required by national medical chamber', 'europa.eu'],
      ],
    },
    sections: [
      {
        heading: '1. World Directory of Medical Schools (WDOMS) & WFME Accreditation',
        body: 'No international student should ever pay a deposit to a foreign medical school without first looking up the institution in the World Directory of Medical Schools (WDOMS, jointly managed by WFME and FAIMER). Beyond a basic listing, check the "Sponsor Notes" tab in WDOMS to confirm that the ECFMG and Canadian medical notes are active, and verify that the country’s national medical accreditor holds current recognition from the World Federation for Medical Education (WFME). If an agency loses or lacks WFME recognition, graduates from that jurisdiction may be barred from ECFMG Certification and the United States Medical Licensing Examination (USMLE).',
      },
      {
        heading: '2. India NMC Foreign Medical Graduate Licentiate (FMGL) Regulations 2021',
        body: 'For students intending to return to India to sit the National Exit Test (NExT) / FMGE and register with the National Medical Commission (NMC), the legally binding FMGL Regulations 2021 (Notification dated November 18, 2021) enforce five strict conditions: (1) the medical course must have a minimum duration of 54 months (4.5 years) excluding internship; (2) the student must complete a mandatory 12-month clinical internship in the exact same foreign medical institution where the academic coursework was completed (transferring between universities or countries invalidates eligibility); (3) the entire programme must be taught in English; (4) the curriculum must cover the 19 mandatory clinical subjects listed in Schedule I; and (5) the graduate must be registered or legally eligible to receive a license to practice medicine in the host country where the degree was awarded on par with local citizens.',
      },
      {
        heading: '3. Top Accredited English-Taught Public MD Pathways in Europe (Italy IMAT & EU Directive 2005/36/EC)',
        body: 'Within the European Union, medical degrees (6 years / 360 ECTS / minimum 5,500 hours of theoretical and practical training) comply with EU Professional Qualifications Directive 2005/36/EC, meaning an MD earned in an EU member state (such as Italy, Hungary, Czech Republic, Poland, Romania, Croatia, Latvia, or Bulgaria) enjoys mutual qualification recognition across the EU/EEA. Italy offers the most affordable public English-taught MD pathway in Western Europe: 15+ state universities (including University of Milan, Sapienza Rome, University of Bologna, University of Pavia, and University of Padua) admit non-EU students via the annual International Medical Admissions Test (IMAT), with public tuition ranging from €156 to €4,000/year.',
      },
      {
        heading: '4. The Clinical Language Reality: Why Local Language Mastery Is Mandatory',
        body: 'Unscrupulous recruitment agents often market foreign medical degrees as "100% English with no local language needed." In reality, while Years 1 and 2 (pre-clinical anatomy, physiology, biochemistry) are taught in English, Years 3 through 6 take place inside public teaching hospitals where patients speak Italian, German, Czech, Hungarian, Polish, Georgian, or Russian. Every accredited medical faculty mandates local language modules during Years 1–3 so students can take patient histories during bedside clerkships. Furthermore, if you plan to obtain your post-graduation medical license in that host country (or satisfy India NMC’s host-country licensing rule), you must check whether the host country requires a national licensing exam in the local language.',
      },
    ],
    officialSources: [
      {
        label: 'World Directory of Medical Schools (WDOMS Official Search)',
        authority: 'WFME & FAIMER',
        url: 'https://www.wdoms.org/',
      },
      {
        label: 'World Federation for Medical Education (WFME) Recognition Programme',
        authority: 'WFME',
        url: 'https://wfme.org/recognition/',
      },
      {
        label: 'ECFMG — Recognized Accreditation Policy for International Medical Graduates',
        authority: 'Educational Commission for Foreign Medical Graduates (INTEALTH / ECFMG)',
        url: 'https://www.ecfmg.org/accreditation/',
      },
      {
        label: 'National Medical Commission (NMC India) — FMGL Regulations',
        authority: 'National Medical Commission of India',
        url: 'https://www.nmc.org.in/',
      },
      {
        label: 'UK General Medical Council (GMC) — Acceptable Overseas Qualifications',
        authority: 'General Medical Council (UK)',
        url: 'https://www.gmc-uk.org/registration-and-licensing/join-the-register/before-you-apply/acceptable-overseas-qualifications',
      },
      {
        label: 'Student Visa & Medical Student Immigration Guide',
        authority: 'VisaApply.org Global Immigration Reference',
        url: 'https://www.visaapply.org/student-visa-university',
      },
    ],
    relatedModuleLinks: [
      { label: 'Degree Recognition & Regulated Professions (/degree-recognition)', to: '/degree-recognition' },
      { label: 'Admissions & Eligibility Checker (/admissions/eligibility)', to: '/admissions/eligibility' },
      { label: 'Verify University Accreditation (/universities)', to: '/universities' },
    ],
    faqs: [
      {
        question: 'Can I transfer from one foreign medical university to another midway through my MBBS/MD?',
        answer:
          'If you are subject to India’s NMC FMGL Regulations 2021, transferring between institutions or countries is strictly prohibited: the entire 54-month course and 12-month internship must be completed at the same foreign medical institution. UK GMC and U.S. state medical boards also heavily scrutinize or reject multi-school transfer transcripts.',
      },
      {
        question: 'How does the Italian IMAT (International Medical Admissions Test) work for non-EU students?',
        answer:
          'Non-EU students residing abroad must first pre-enroll for ONE chosen Italian public medical university on the Universitaly portal (typically between April and July), then register and sit the 60-question in-person IMAT exam in September at an international test center.',
      },
      {
        question: 'What is the UKMLA for international medical graduates?',
        answer:
          'The UK Medical Licensing Assessment (UKMLA), introduced by the General Medical Council (GMC) in 2024 to replace the legacy PLAB framework, consists of an Applied Knowledge Test (AKT) and a Clinical and Professional Skills Assessment (CPSA) required of international medical graduates seeking GMC registration.',
      },
    ],
  },
  {
    id: 'eg-08',
    number: 8,
    slug: 'part-time-work-rights-minimum-wage-international-students-30-countries',
    title:
      'Part-Time Work Rights & Minimum Wage Rules for International Students Across 30 Countries',
    category: 'Post-Study Work & Visas',
    readingTimeMinutes: 11,
    lastVerifiedDate: '2026-12-09',
    summary:
      'Statutory reference table of international student part-time work caps, vacation rules, and national minimum wage frameworks across 30 major study destinations—including Canada’s November 2024 24-hour/week off-campus cap, Australia’s 48-hour/fortnight cap, Germany’s 140-full-day rule, and the U.S. F-1 on-campus restriction.',
    keyTakeaways: [
      'Never budget your tuition or mandatory visa proof-of-funds assuming part-time earnings will pay your university fees; student work caps are legally designed only to supplement incidental living expenses.',
      'Effective November 8, 2024, Canada’s IRCC permanently updated the off-campus work limit for eligible study permit holders from 20 hours/week to 24 hours/week during regular academic sessions (with unlimited hours during scheduled academic breaks).',
      'Australia enforces a statutory cap of 48 hours per fortnight during study terms across all visa subclasses 500 (except Masters by Research and PhD students, who have unlimited work hours once their course commences).',
      'Under Germany’s reformed §16b AufenthG, international students may work 140 full days (or 280 half days) per calendar year OR up to 20 hours per week during lecture periods.',
      'In the United States, F-1 students are legally restricted to 20 hours/week strictly ON-CAMPUS during their first academic year; off-campus employment requires USCIS/DSO authorization via Curricular Practical Training (CPT) or Optional Practical Training (OPT).',
    ],
    comparisonTable: {
      caption: 'Statutory Student Part-Time Work Caps & Minimum Wage Frameworks (Top Destinations)',
      headers: ['Destination', 'Term-Time Statutory Work Cap', 'Vacation / Break Rule', 'Statutory Minimum Wage Reference'],
      rows: [
        ['United States (F-1)', '20 hrs/week ON-CAMPUS only (1st year); CPT/OPT required off-campus', '40 hrs/week on-campus during breaks', 'Federal ($7.25/hr) or State/City Minimum ($15–$20/hr in CA/MA/NY)'],
        ['United Kingdom (Student Visa)', '20 hrs/week (Degree level RQF 6+ at compliant HEP)', 'Full-time permitted during official university vacations', 'UK National Living Wage (£11.44+/hr for age 21+)'],
        ['Canada (Study Permit)', '24 hrs/week off-campus (updated Nov 8, 2024) + on-campus allowed', 'Full-time during scheduled academic breaks', 'Federal/Provincial Minimum (CAD $16.55–$17.40+/hr in ON/BC)'],
        ['Australia (Subclass 500)', '48 hours per fortnight (Unlimited for PhD / Masters by Research)', 'Unlimited hours during scheduled course breaks', 'Australian National Minimum Wage (AUD $24.10/hr + 25% casual loading)'],
        ['Germany (§16b AufenthG)', '140 full days / 280 half days per year (or up to 20 hrs/week)', 'Full-time during semester recesses within 140-day cap', 'German Statutory Minimum Wage (Mindestlohn — €12.41–€12.82/hr)'],
        ['Ireland (Stamp 2)', '20 hrs/week during academic terms', '40 hrs/week only during Jun–Sep & Dec 15–Jan 15', 'Irish National Minimum Wage (€13.50/hr effective Jan 2025)'],
        ['New Zealand (Fee-Paying Student)', '20 hrs/week during semesters', 'Full-time during scheduled breaks (120+ credit courses)', 'NZ Adult Minimum Wage (NZD $23.15/hr)'],
        ['France (VLS-TS Étudiant)', '964 hours per year (~60% of statutory annual full-time)', 'Flexible distribution within 964-hour annual limit', 'French SMIC Gross Minimum Wage (~€11.88/hr)'],
      ],
    },
    sections: [
      {
        heading: '1. Anglophone Destinations: US (On-Campus Only), UK (20h), Canada (24h) & Australia (48h/Fortnight)',
        body: 'Work authorization rules vary sharply across English-speaking nations. In the United States, U.S. Citizenship and Immigration Services (USCIS) regulations (8 CFR 214.2(f)(9)) permit F-1 students to work up to 20 hours per week exclusively on the campus of their SEVP-certified school during the academic term; working even one hour off-campus (including gig-economy delivery or remote freelancing) without CPT or OPT authorization printed on Form I-20 terminates SEVIS status. In the UK, degree-level Student visa holders may work up to 20 hours/week during term time (excluding self-employment, professional sports, or gig freelancing). In Canada, IRCC raised the off-campus work cap to 24 hours per week in November 2024. In Australia, Condition 8105 caps work at 48 hours per fortnight (any consecutive 14-day period) while the course is in session, except for Masters by Research and Doctoral candidates who hold unrestricted work rights.',
      },
      {
        heading: '2. European Union & Schengen Study Residence Permit Work Rights',
        body: 'Under the EU Students and Researchers Directive (EU) 2016/801, EU member states must grant third-country degree students at least 15 hours per week of labor market access—and most member states grant significantly more. Germany allows 140 full days (or 280 half days) per calendar year (and treats student jobs up to 20 hours/week during lecture periods favorably), plus unlimited hours for mandatory academic assistantships. France authorizes 964 hours per year (60% of the legal working year) without requiring an employer work permit. Sweden, Estonia, and Lithuania impose no fixed statutory weekly hour cap on degree students holding a valid residence permit, provided academic progress (ECTS completion) is maintained. By contrast, the Netherlands limits non-EU students to 16 hours per week year-round (or full-time in June, July, and August) and requires the employer to apply for a free TWV work permit from UWV.',
      },
      {
        heading: '3. Asia-Pacific & Middle East Student Work Rules (Japan, South Korea, Singapore, UAE, Malaysia)',
        body: 'In Japan, international students on a "Student" status of residence must apply for a stamp of "Permission to Engage in Activity Other Than That Permitted Under the Status of Residence Previously Granted" (Shikakugai Katsudo Kyoka) at airport arrival or regional immigration, which authorizes up to 28 hours per week during terms and up to 8 hours per day (40 hours/week) during official university vacations. In South Korea, D-2 visa holders who hold TOPIK language certification and maintain a C/2.0+ GPA may apply for immigration part-time work permission (20–30 hours/week depending on degree level and TOPIK grade). In Singapore, full-time students at approved Autonomous Universities (NUS, NTU, SMU, SUTD) may work up to 16 hours/week during term time without a work pass. In Malaysia, regular term-time work is barred (20 hours/week is permitted only during semester breaks exceeding 7 days in approved sectors).',
      },
      {
        heading: '4. Tax IDs, Social Security Exemptions & Strict Prohibition on Self-Employment',
        body: 'Before starting any part-time job, students must obtain the local tax and social insurance identifier: a Social Insurance Number (SIN) in Canada, National Insurance Number (NIN) in the UK, Tax File Number (TFN) in Australia, Steuer-ID in Germany, or PPS Number in Ireland. Equally important, most student visas (including UK Student visas, U.S. F-1 visas, and Australian Subclass 500 where ABN contractor hours count toward the 48-hour fortnightly cap) strictly regulate or prohibit independent contracting, Uber/Deliveroo gig accounts, or running a business while on student status. Always verify whether a role is classified as a PAYE/W-2 employee contract versus self-employment before signing.',
      },
    ],
    officialSources: [
      {
        label: 'IRCC Canada — Work Off Campus as an International Student (24-Hour Rule)',
        authority: 'Immigration, Refugees and Citizenship Canada (IRCC)',
        url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html',
      },
      {
        label: 'Australian Home Affairs — Visa Condition 8105 (48 Hours per Fortnight)',
        authority: 'Department of Home Affairs Australia',
        url: 'https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/see-your-visa-conditions',
      },
      {
        label: 'U.S. ICE / Study in the States — F-1 Student Employment Rules',
        authority: 'U.S. Department of Homeland Security (SEVP)',
        url: 'https://studyinthestates.dhs.gov/students/work',
      },
      {
        label: 'Make it in Germany — Working While Studying (§16b AufenthG 140-Day Rule)',
        authority: 'Federal Government of Germany',
        url: 'https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/work',
      },
      {
        label: 'Student Visa Work Rights & Compliance Directory',
        authority: 'VisaApply.org Global Immigration Reference',
        url: 'https://www.visaapply.org/student-visa-university',
      },
    ],
    relatedModuleLinks: [
      { label: '130-Country Student Work Rights Directory (/student-life)', to: '/student-life' },
      { label: '150-City Student Living Cost Explorer (/costs)', to: '/costs' },
      { label: 'Graduate Jobs & Salaries (/jobs-salaries)', to: '/jobs-salaries' },
    ],
    faqs: [
      {
        question: 'Does remote freelance work for an overseas client count toward student visa work limits?',
        answer:
          'In the UK, US, Australia, and most jurisdictions, physical location determines labor jurisdiction: performing remote freelance or self-employed work while physically inside the host country violates student visa prohibitions on self-employment or counts against your weekly hourly cap.',
      },
      {
        question: 'How is a "fortnight" calculated under Australia’s 48-hour Subclass 500 work rule?',
        answer:
          'Home Affairs defines a fortnight as any rolling 14-day period starting on a Monday. You cannot exceed 48 hours of work in Weeks 1+2 OR in Weeks 2+3 while your course is in session.',
      },
      {
        question: 'Do mandatory degree internships count toward weekly part-time work caps?',
        answer:
          'In almost all jurisdictions (including Australia, Germany, France, Ireland, and Canada via a co-op work permit), credit-bearing internships that are an official, compulsory part of your registered degree curriculum do not deduct from your regular part-time work hour allowance.',
      },
    ],
  },
  {
    id: 'eg-09',
    number: 9,
    slug: 'sop-academic-transcript-verification-wes-enic-naric-apostille',
    title:
      'Statement of Purpose (SOP) & Academic Transcript Verification Standards (WES, ENIC-NARIC, Apostille)',
    category: 'Language & Credentials',
    readingTimeMinutes: 11,
    lastVerifiedDate: '2026-12-09',
    summary:
      'End-to-end compliance guide for authenticating foreign academic degrees and writing evidence-backed Statements of Purpose (SOPs)—explaining NACES / WES Course-by-Course evaluations (US & Canada), the Lisbon Recognition Convention & ENIC-NARIC networks (Europe & UK ENIC), Hague Apostille vs. Consular Legalization, and Anabin / ZAB Statement of Comparability.',
    keyTakeaways: [
      'Never pay for a credential evaluation before checking which exact agency your target university or immigration authority mandates: U.S. universities require a NACES or AICE member (most commonly WES ICAP Course-by-Course or ECE), whereas Canadian Express Entry/immigration requires an IRCC-designated ECA (WES, IQAS, ICES, CES, or ICAS).',
      'Under the 1997 Lisbon Recognition Convention, 55+ European and partner countries coordinate academic recognition through the ENIC-NARIC network (such as ZAB/Anabin in Germany, Nuffic in the Netherlands, Nokut in Norway, CIMEA in Italy, and UK ENIC in the United Kingdom).',
      'If both your home country and your study destination are signatories to the 1961 Hague Apostille Convention (over 125 countries, including India, China, Pakistan, Saudi Arabia, Indonesia, Canada, and all EU/US/UK/AU states), a single Hague Apostille stamp from your Ministry of Foreign Affairs replaces multi-step embassy consular legalization.',
      'An effective Statement of Purpose (SOP) or Motivation Letter should be 600–1,000 words structured around verifiable academic preparation, specific faculty/laboratory fit, and concrete career outcomes—avoiding generic clichés or AI-generated boilerplate.',
    ],
    comparisonTable: {
      caption: 'Global Academic Credential Evaluation & Legalization Authorities',
      headers: ['Region / Purpose', 'Official Evaluating Authority / Network', 'Required Evaluation Type', 'Official Verification Portal'],
      rows: [
        ['United States (University Admissions)', 'NACES Members (WES, ECE, SpanTran/TEC, Josef Silny)', 'Course-by-Course (ICAP) with 4.0 GPA conversion', 'naces.org & wes.org'],
        ['Canada (University vs. IRCC Immigration)', 'WES Canada, IQAS, ICES, CES, ICAS', 'Course-by-Course (University) / ECA (IRCC Express Entry)', 'wes.org/ca & canada.ca'],
        ['United Kingdom (University & Skilled Visas)', 'UK ENIC (formerly UK NARIC / Ecctis)', 'Statement of Comparability / Visas and Nationality', 'enic.org.uk'],
        ['Germany (Admissions & Blue Card Visas)', 'ZAB (KMK Anabin) & uni-assist e.V.', 'Anabin H+ Printout / VPD / ZAB Zeugnisbewertung', 'anabin.kmk.org'],
        ['Italy (Universitaly & DSU Scholarships)', 'CIMEA (ENIC-NARIC Italy) or Italian Consulate', 'CIMEA Statement of Comparability & Verification / DoV', 'cimea.it'],
        ['Document Legalization (125+ States)', 'Ministry of Foreign Affairs / Designated Competent Authority', 'Hague Convention Apostille (or Consular Legalization)', 'hcch.net'],
      ],
    },
    sections: [
      {
        heading: '1. WES & NACES Credential Evaluations for the United States and Canada',
        body: 'When applying to graduate programs in the United States or Canada with a 3-year or 4-year degree earned outside North America, universities frequently require an independent credential evaluation to verify institutional accreditation and convert your percentage or 10-point CGPA to the 4.0 scale. In the United States, always confirm that the evaluator is a member of NACES (National Association of Credential Evaluation Services), such as World Education Services (WES) or Educational Credential Evaluators (ECE). For university admissions, always select the "Course-by-Course" evaluation (preferably WES ICAP, which stores your verified sealed/electronic university transcripts and forwards them directly to universities) rather than a "Document-by-Document" report, which does not include subject grades or cumulative GPA.',
      },
      {
        heading: '2. Europe’s ENIC-NARIC Network, UK ENIC, ZAB Anabin & CIMEA Italy',
        body: 'Across the European Higher Education Area (EHEA), academic credential recognition is governed by the Lisbon Recognition Convention and administered through national ENIC-NARIC centers (enic-naric.net). In the United Kingdom, UK ENIC (operated by Ecctis) issues the official Statement of Comparability benchmarking foreign degrees against RQF/FHEQ Levels 6, 7, and 8. In Germany, the Central Office for Foreign Education (ZAB) maintains the free public Anabin database; if your university is rated "H+" and your exact degree is rated "entspricht" (equivalent), an Anabin printout suffices for most visas, whereas unlisted degrees require an individual ZAB Statement of Comparability (Zeugnisbewertung). In Italy, universities accept either a Declaration of Value (Dichiarazione di Valore — DoV) issued by the Italian Embassy OR a digital CIMEA Statement of Comparability and Statement of Verification.',
      },
      {
        heading: '3. Hague Apostille Convention vs. Embassy Consular Legalization',
        body: 'To prevent diploma fraud, many ministries of education (in Spain, Italy, Poland, Czechia, Austria, South Korea, and Latin America) require foreign diplomas and transcripts to be internationally legalized before enrollment. Check whether both your country of degree issuance and your destination country are Contracting Parties to the 1961 Hague Apostille Convention (hcch.net). Because countries such as India, China (since November 2023), Pakistan (since March 2023), Saudi Arabia, Indonesia, the Philippines, and Canada are now full Hague Apostille members, documents from those nations require only a single Hague Apostille sticker/e-Apostille from the home Ministry of Foreign Affairs (e.g., MEA e-Sanad in India)—eliminating the need for a separate embassy legalization stamp. If either country is NOT in the Apostille Convention (e.g., UAE, Qatar, Kuwait, Malaysia, Vietnam, Egypt), you must follow the two-step Consular Legalization chain: Home Ministry of Foreign Affairs attestation followed by the destination country’s embassy stamp.',
      },
      {
        heading: '4. Statement of Purpose (SOP) / Motivation Letter Architecture That Passes Faculty Review',
        body: 'Admissions committees across Europe, North America, and Asia read thousands of applications and immediately penalize generic childhood stories or AI-generated platitudes. A high-scoring academic Statement of Purpose (typically 750–1,000 words, or 1–2 pages) follows a rigorous 4-part structure: (1) Academic & Technical Foundation—cite your specific thesis title, quantitative coursework (ECTS/credits in math, coding, or lab methods), and verifiable project outcomes; (2) Research or Industry Experience—quantify methodologies, datasets, or engineering systems you built; (3) Programme & Faculty Fit—name 2–3 specific modules from the university’s official curriculum handbook and 1–2 professors or research groups whose recent papers align with your proposed Master’s thesis; and (4) Concrete Career Trajectory—define your 3-year post-graduation target role and how the degree bridges your current skill gap.',
      },
    ],
    officialSources: [
      {
        label: 'ENIC-NARIC Networks — Official European & Global Recognition Portal',
        authority: 'Council of Europe, UNESCO & European Commission',
        url: 'https://www.enic-naric.net/',
      },
      {
        label: 'World Education Services (WES) — Official Credential Evaluations',
        authority: 'World Education Services (NACES Member & IRCC Designated)',
        url: 'https://www.wes.org/',
      },
      {
        label: 'National Association of Credential Evaluation Services (NACES)',
        authority: 'NACES United States',
        url: 'https://www.naces.org/',
      },
      {
        label: 'UK ENIC — Official UK National Information Centre for Global Qualifications',
        authority: 'UK ENIC (Ecctis)',
        url: 'https://www.enic.org.uk/',
      },
      {
        label: 'HCCH — Official Hague Apostille Convention Contracting States Table',
        authority: 'Hague Conference on Private International Law (HCCH)',
        url: 'https://www.hcch.net/en/instruments/conventions/status-table/?cid=41',
      },
      {
        label: 'Student Visa Document Verification & Legalization Guide',
        authority: 'VisaApply.org Global Immigration Reference',
        url: 'https://www.visaapply.org/student-visa-university',
      },
    ],
    relatedModuleLinks: [
      { label: 'Degree Recognition & Equivalence Hub (/degree-recognition)', to: '/degree-recognition' },
      { label: 'SOP & Application Guides (/knowledge-centre/sop-writing-guide)', to: '/knowledge-centre/sop-writing-guide' },
      { label: 'Admissions & GPA Eligibility (/admissions/eligibility)', to: '/admissions/eligibility' },
    ],
    faqs: [
      {
        question: 'Does WES evaluate 3-year Bachelor’s degrees from India, Europe, or Commonwealth countries as equivalent to a 4-year U.S. Bachelor’s?',
        answer:
          'WES treats 180-ECTS Bologna three-year degrees from the European Higher Education Area—and three-year Indian Bachelor’s degrees (B.A., B.Com., B.Sc.) earned in Division I / First Class from NAAC "A" or higher accredited universities—as equivalent to a 4-year U.S. Bachelor’s degree. However, individual university graduate schools retain final discretion.',
      },
      {
        question: 'Can I upload a PDF of my transcript myself to WES?',
        answer:
          'No. For a WES evaluation to be completed, your degree-granting university (or autonomous examination board) must transmit your official academic transcript directly to WES either through a verified electronic digital partner channel (such as Digilocker/NAML/Parchment/CSSD) or in a physically sealed, registrar-stamped envelope.',
      },
      {
        question: 'What is the difference between a CIMEA Statement of Comparability and a Declaration of Value (DoV) for Italy?',
        answer:
          'A Declaration of Value (Dichiarazione di Valore) is a paper certificate issued in person by the Italian Embassy/Consulate in the country where your degree was awarded, whereas a CIMEA Statement of Comparability & Verification is issued online via the Diplome blockchain platform by Italy’s official ENIC-NARIC center and is accepted by virtually all Italian universities as a faster alternative to the DoV.',
      },
    ],
  },
  {
    id: 'eg-10',
    number: 10,
    slug: 'affordable-english-taught-degrees-asia-middle-east',
    title:
      "Affordable English-Taught Bachelor's & Master's Programs in Asia & Middle East (Japan, South Korea, Malaysia, UAE, Taiwan)",
    category: 'Tuition & Admissions',
    readingTimeMinutes: 12,
    lastVerifiedDate: '2026-12-09',
    summary:
      'Comprehensive guide to accredited English-medium degree programmes across Asia and the Middle East—comparing statutory national tuition at Japanese National Universities (¥535,800/year — ~$3,600), South Korea’s KAIST/SNU/Yonsei tracks, Malaysia’s EMGS public & international branch campuses, Taiwan’s NTU/NTHU English programs, and fully funded STEM fellowships in the UAE and Saudi Arabia.',
    keyTakeaways: [
      'All 86 Japanese National Universities (including the University of Tokyo PEAK/IST, Kyoto University iUP/ICP, Science Tokyo GSEP/IGP, Osaka University, and Tohoku University) charge the exact same statutory baseline tuition of ¥535,800 per year (~USD $3,600/year) for both domestic and international students—with 30% to 100% tuition waivers widely granted.',
      'In Taiwan, top national research universities (NTU, NTHU, NYCU, NCKU) offer full English-taught STEM, Semiconductor, and Management degrees with international tuition of USD $1,800–$4,200/year, backed by MOE Taiwan and TaiwanICDF scholarships.',
      'Malaysia combines top-100 QS public research universities (Universiti Malaya, UPM, UKM, USM, UTM — tuition $2,500–$5,500/year) with accredited UK and Australian international branch campuses (Monash Malaysia, Nottingham Malaysia, Southampton Malaysia, Heriot-Watt) that award identical parent-campus degrees at 40%–60% lower tuition and living costs.',
      'In the Middle East (UAE, Saudi Arabia, Qatar), elite research universities such as KAUST, KFUPM, Khalifa University, MBZUAI, and HBKU offer 100% English-medium STEM/AI Master’s and PhD programmes where admitted graduate fellows receive 100% tuition waivers, free housing, health insurance, and tax-free monthly stipends.',
    ],
    comparisonTable: {
      caption: 'English-Taught Degree Costs, Scholarships & Visa Rules Across Asia & Middle East',
      headers: ['Destination & Flagship Universities', 'Typical English-Taught Annual Tuition', 'Flagship Scholarships & Waivers', 'Part-Time & Post-Study Work Pathway'],
      rows: [
        ['Japan (UTokyo, Kyoto, Science Tokyo, Tohoku)', '¥535,800 / year (~USD $3,600) at National Universities', 'MEXT (100% + ¥144k/mo), JASSO & 50%–100% National Fee Waivers', '28 hrs/week work · Designated Activities 1-yr job search → Engineer/Specialist Visa'],
        ['South Korea (SNU, KAIST, Yonsei, Korea Univ)', 'USD $4,500 – $9,500 / year (KAIST waives tuition for GPA ≥ 2.7/4.3)', 'Global Korea Scholarship (GKS) & KAIST International Scholarship', '20–30 hrs/week (with TOPIK) · D-10 Job Seeker Visa (up to 2–3 yrs) → E-7 Visa'],
        ['Malaysia (Universiti Malaya, UPM, Monash/Nottingham MY)', 'USD $2,800 – $5,500/yr (Public) · $8,000–$12,000/yr (UK/AU Branch)', 'Malaysia International Scholarship (MIS) & MTCP', '20 hrs/week during semester breaks · 1-yr Graduate Pass (eligible nationalities) / Employment Pass'],
        ['Taiwan (NTU, NTHU, NYCU, NCKU)', 'NTD 100,000 – 140,000 / year (~USD $3,100 – $4,400)', 'MOE Taiwan Scholarship, TaiwanICDF & Academia Sinica TIGP', '20 hrs/week with work permit · 1+1 Year Post-Study ARC Extension → Points-Based Work Permit'],
        ['UAE (Khalifa University, UAEU, AUS, MBZUAI)', 'USD $12,000 – $28,000/yr (100% waived on KU/MBZUAI Grad Fellowships)', 'Khalifa University Tier-1/2 Graduate Fellowships & UAE Golden Visa (3.8+ GPA)', 'Part-time with MOHRE permit · 5- or 10-Year UAE Golden Visa for Outstanding Graduates'],
      ],
    },
    sections: [
      {
        heading: '1. Japan’s English-Taught G30 / JYPE Tracks & ¥535,800/Year National Tuition Standard',
        body: 'Japan hosts over 1,000 degree programmes taught entirely in English—requiring zero prior Japanese language proficiency at the time of application. Across all Japanese National Universities (such as the University of Tokyo’s PEAK undergraduate and IST/GSFS graduate tracks, Kyoto University’s ICP/IES, Institute of Science Tokyo’s GSEP/IGP, Tohoku University’s FGL, and Kyushu/Nagoya/Osaka international programs), the Ministry of Education (MEXT) regulates standard annual tuition at ¥535,800 (~USD $3,600/year), plus a one-time ¥282,000 admission fee (with individual universities permitted only minor statutory adjustments). Furthermore, self-financed international students with strong grades routinely qualify for 50% or 100% National University tuition exemptions and JASSO Honors Scholarships (¥48,000/month), while enjoying the statutory right to work up to 28 hours per week.',
      },
      {
        heading: '2. South Korea (KAIST Tuition Waiver & GKS) and Taiwan (Semiconductor & STEM Hubs)',
        body: 'At the Korea Advanced Institute of Science and Technology (KAIST) in Daejeon, over 80% of lectures are delivered in English, and the KAIST International Student Scholarship waives 100% of tuition fees for every admitted international undergraduate and graduate student (provided they maintain a 2.7/4.3 CGPA) while adding a monthly living allowance and national health insurance contribution. Meanwhile, Taiwan’s National Taiwan University (NTU), National Tsing Hua University (NTHU), and National Yang Ming Chiao Tung University (NYCU) offer world-leading English-taught Master’s and PhD tracks in Semiconductor Engineering, IC Design, AI, and Computer Science for USD $3,100–$4,400 per year, with international graduates benefiting from Taiwan’s points-based Employment Gold Card and New Scoring Criteria for Foreign and Overseas Chinese Graduates.',
      },
      {
        heading: '3. Malaysia: Public Research Giants (UM/UPM) & UK/Australian Transnational Branch Campuses',
        body: 'Regulated by the Malaysian Qualifications Agency (MQA) and processed through the centralized Education Malaysia Global Services (EMGS) visa portal, Malaysia offers two compelling English-medium value tracks. First, Malaysia’s five public research universities—led by Universiti Malaya (UM, ranked inside the global QS top 65) and Universiti Putra Malaysia (UPM)—deliver English-medium Bachelor’s and Master’s degrees for $2,800 to $5,500 per year. Second, accredited international branch campuses in Greater Kuala Lumpur (Monash University Malaysia, University of Nottingham Malaysia, Heriot-Watt University Malaysia, and University of Southampton Malaysia) award the exact same degree parchment and transcript as their Australian or UK home campus at less than half the tuition cost, with optional 1- or 2-semester inter-campus exchange to Melbourne or the UK.',
      },
      {
        heading: '4. UAE, Saudi Arabia & Qatar: Fully Funded STEM Graduate Fellowships & Golden Visas',
        body: 'For high-GPA STEM, AI, Robotics, Energy, and Biosciences graduates, the Gulf Cooperation Council (GCC) region now offers some of the most generous fully funded English-medium graduate fellowships in the world. In the United Arab Emirates, Khalifa University and the Mohamed bin Zayed University of Artificial Intelligence (MBZUAI) in Abu Dhabi provide admitted Master’s and PhD fellows with 100% tuition waivers, free campus accommodation, annual flights, comprehensive UAE medical insurance, and tax-free monthly stipends; moreover, outstanding graduates achieving a 3.8+ GPA from accredited UAE universities (or top-100 global universities) can apply for the 10-year UAE Golden Residence Visa. Similarly, King Abdullah University of Science and Technology (KAUST) and KFUPM in Saudi Arabia, as well as Hamad Bin Khalifa University (HBKU) in Qatar’s Education City, provide full tuition, housing, and generous tax-free stipends ($20,000–$30,000/year at KAUST) to every admitted graduate fellow.',
      },
    ],
    officialSources: [
      {
        label: 'Study in Japan (JASSO) — Official English-Taught Degree Search',
        authority: 'Japan Student Services Organization (JASSO)',
        url: 'https://www.studyinjapan.go.jp/en/',
      },
      {
        label: 'Study in Korea (NIIED) — Official Portal & GKS Scholarships',
        authority: 'National Institute for International Education (NIIED Korea)',
        url: 'https://www.studyinkorea.go.kr/',
      },
      {
        label: 'Education Malaysia Global Services (EMGS) — Official Student Pass & Institutions',
        authority: 'Ministry of Higher Education Malaysia (EMGS)',
        url: 'https://educationmalaysia.gov.my/',
      },
      {
        label: 'Study in Taiwan (FICHET / MOE) — English-Taught Program Finder',
        authority: 'Foundation for International Cooperation in Higher Education of Taiwan',
        url: 'https://www.studyintaiwan.org/',
      },
      {
        label: 'UAE ICP — Golden Visa for Outstanding University Students & Graduates',
        authority: 'Federal Authority for Identity, Citizenship, Customs & Port Security (UAE)',
        url: 'https://icp.gov.ae/en/services/golden-visa/',
      },
      {
        label: 'Student Visa & Asia / Middle East Immigration Guide',
        authority: 'VisaApply.org Global Immigration Reference',
        url: 'https://www.visaapply.org/student-visa-university',
      },
    ],
    relatedModuleLinks: [
      { label: 'Explore 130 Verified Countries (/countries)', to: '/countries' },
      { label: '150 Verified Scholarships (/scholarships)', to: '/scholarships' },
      { label: '150-City Living Cost Comparison (/costs)', to: '/costs' },
    ],
    faqs: [
      {
        question: 'Do I need to speak Japanese or Korean to be admitted to English-taught degree tracks in Japan or South Korea?',
        answer:
          'No. English-taught degree programs (such as UTokyo PEAK/IST, Kyoto ICP/iUP, Science Tokyo GSEP/IGP, and KAIST/Yonsei UIC) admit students solely on English proficiency (IELTS/TOEFL) and academic transcripts. However, taking complimentary beginner Japanese or Korean classes during your degree significantly expands part-time job and post-study corporate hiring opportunities.',
      },
      {
        question: 'Does a degree from Monash University Malaysia or University of Nottingham Malaysia state "Malaysia" on the degree certificate?',
        answer:
          'No. Accredited UK and Australian international branch campuses in Malaysia operate under unified academic senates and award the exact same degree testamur/certificate issued by Monash University (Australia) or the University of Nottingham (UK).',
      },
      {
        question: 'Who qualifies for the UAE 10-Year Golden Visa for Outstanding University Graduates?',
        answer:
          'Under UAE ICP criteria, graduates of Ministry-accredited A- or B-class universities inside the UAE with a cumulative GPA of at least 3.5–3.8 (or graduates of the top 100 global universities worldwide with a GPA ≥ 3.5 within 2 years of graduation) are eligible to apply for the 10-year self-sponsored UAE Golden Residence Visa.',
      },
    ],
  },
  ...BATCH_5_EVERGREEN_GUIDES,
];

export const EVERGREEN_GUIDES_BY_SLUG: Record<string, EvergreenGuideRecord> =
  Object.fromEntries(EVERGREEN_GUIDES.map((g) => [g.slug, g]));
