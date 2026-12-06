import type { KnowledgeGuideRecord } from '@/src/types/education';

export const KNOWLEDGE_GUIDES: KnowledgeGuideRecord[] = [
  {
    id: 'kc-01',
    number: '01',
    slug: 'how-to-choose-a-country',
    title: 'How to Choose a Study Abroad Country',
    category: 'Planning & Discovery',
    summary: 'Evaluate total multi-year cost, instruction language, statutory part-time work caps, post-study permit validity, and visa acceptance rules before applying.',
    readingTimeMinutes: 5,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Compare total multi-year net cost (tuition + living + mandatory health insurance) rather than tuition alone.',
      'Distinguish between study-period work limits and post-study work visa length before expecting self-funding.',
      'Check whether student residence years actually count toward permanent residence in that jurisdiction.',
    ],
    sections: [
      {
        heading: '1. Total Financial Capacity vs. Headline Tuition',
        body: 'Public universities in countries like Germany, France, Italy, or Norway may charge zero or low statutory tuition, yet embassies still mandate €10,000–€14,600+ per year in liquid Proof of Funds. Conversely, three-year Bachelor’s or one-year Master’s degrees in the UK or Ireland can reduce total living outlays compared to two- or four-year degrees.',
      },
      {
        heading: '2. Language of Instruction & Labor Market Reality',
        body: 'While English-taught degrees exist across Europe and East Asia, local graduate employment often requires conversational or professional fluency in the host language (German B2/C1, French B2, Japanese N2, Korean TOPIK 4+). Plan language learning alongside your degree.',
      },
      {
        heading: '3. Family, Visa Jurisdiction & Long-Term Rules',
        body: 'Verify whether spouses can accompany you or work at your chosen study level (for example, UK taught Master’s and general Canadian Bachelor’s tracks restrict spousal permits), and confirm post-study permit conditions early.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Compare Countries Side-by-Side', to: '/compare' },
      { label: 'Explore 249 Countries', to: '/countries' },
    ],
  },
  {
    id: 'kc-02',
    number: '02',
    slug: 'how-to-choose-a-university',
    title: 'How to Choose a Legally Accredited University',
    category: 'Planning & Discovery',
    summary: 'How to verify statutory university accreditation in national registers, inspect public vs. private status, and avoid unrecognized diploma mills.',
    readingTimeMinutes: 4,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Always verify every campus and programme inside the host government’s official accreditation register.',
      'Check whether the university holds visa-sponsorship authority (e.g., IRCC DLI, CRICOS, OfS, or ILEP).',
      'Inspect faculty research output, campus facilities, and transparent official tuition fee schedules.',
    ],
    sections: [
      {
        heading: '1. Verify Statutory Registration First',
        body: 'Never rely solely on commercial league tables or promotional flyers. Confirm institutional status in official databases: DAPIP (USA), Office for Students (UK), IRCC DLI list (Canada), CRICOS (Australia), Hochschulkompass/Anabin (Germany), CROHO (Netherlands), or MQR (Malaysia).',
      },
      {
        heading: '2. Confirm Visa & Post-Study Eligibility',
        body: 'In countries such as Canada, Ireland, and Singapore, graduating from a non-approved private college may make you ineligible for a post-study work permit (such as PGWP or Stamp 1G) even if the school issued a certificate.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Verified University Directory', to: '/universities' },
      { label: 'Degree Recognition Authorities', to: '/degree-recognition' },
    ],
  },
  {
    id: 'kc-03',
    number: '03',
    slug: 'how-to-compare-courses',
    title: 'How to Compare University Courses Objective by Objective',
    category: 'Planning & Discovery',
    summary: 'Compare syllabus modules, ECTS/credit weight, thesis vs. coursework tracks, internship requirements, and official fee schedules.',
    readingTimeMinutes: 4,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Check whether a Master’s is Coursework or Research (this directly affects PhD entry, scholarships, and spousal work rights).',
      'Review core vs. elective syllabus credits and mandatory industrial placements.',
      'Confirm whether domestic/EU vs. non-EU tuition tiers apply to your passport and residence.',
    ],
    sections: [
      {
        heading: '1. Curriculum Depth & Credit Structure',
        body: 'Two degrees with the same title ("MSc Data Science") can differ sharply: one may require theoretical statistical proofs and a 30-ECTS thesis, while another is an applied 60-ECTS conversion course. Inspect the official module handbook before applying.',
      },
      {
        heading: '2. Intake Timing & Co-op Options',
        body: 'Verify whether September/August is the primary intake or whether January/February carries fewer electives or reduced scholarship allocations.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Search Verified Courses', to: '/courses' },
      { label: 'Compare 3 Courses', to: '/compare' },
    ],
  },
  {
    id: 'kc-04',
    number: '04',
    slug: 'admission-application-guidance',
    title: 'Admission Application Step-by-Step Guidance',
    category: 'Applications & Essays',
    summary: 'Timeline, official credential authentication (APS, WES, CIMEA, uni-assist), direct university portals, and intake planning.',
    readingTimeMinutes: 5,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Start credential checks (Anabin/APS, WES, CIMEA, or UNEDasiss) 6–9 months before deadlines.',
      'Apply directly through official university portals or national centralized hubs (UCAS, Universityadmissions.se, uni-assist, Studielink).',
      'Watch priority scholarship cutoffs, which often close 2–4 months earlier than general admission deadlines.',
    ],
    sections: [
      {
        heading: '1. Direct vs. National Centralized Portals',
        body: 'Several Tier-1 countries route applications through public centralized systems: UCAS (UK undergraduate), Universityadmissions.se (Sweden), Studielink (Netherlands), uni-assist (many German universities), Universitaly (Italy non-EU), and Études en France (Campus France).',
      },
      {
        heading: '2. Certified Translations & Apostilles',
        body: 'Documents not issued in the host country’s accepted language require certified/sworn translations and often Hague Apostille or consular legalization prior to enrollment or visa filing.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Admission Eligibility Checker', to: '/admissions/eligibility' },
      { label: 'Deadline Calendar', to: '/deadlines' },
    ],
  },
  {
    id: 'kc-05',
    number: '05',
    slug: 'scholarship-application-guidance',
    title: 'Scholarship & Fellowship Application Guidance',
    category: 'Applications & Essays',
    summary: 'How to prepare competitive applications for fully funded government fellowships (Chevening, DAAD, Fulbright, MEXT, Australia Awards) and university merit awards.',
    readingTimeMinutes: 5,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Government fellowships open 9–14 months before enrollment — check exact windows early.',
      'Separate automatic university tuition discounts from competitive national/bilateral fellowships.',
      'Read return-home service requirements (e.g., Fulbright J-1 2-year rule or Chevening/Australia Awards conditions) before accepting.',
    ],
    sections: [
      {
        heading: '1. Four Real Categories of Funding',
        body: 'International funding falls into four verified buckets: Government/Bilateral Fellowships (DAAD, Chevening, Fulbright, MEXT), Multilateral Consortiums (Erasmus Mundus), University Endowment Awards (Gates Cambridge, Knight-Hennessy, ETH ESOP), and Doctoral Assistantships (PhD RA/TA salaries).',
      },
      {
        heading: '2. Zero-Fee Rule',
        body: 'Legitimate national scholarships NEVER charge third-party agent "processing fees" or guarantee selection.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Scholarship Eligibility Checker', to: '/scholarships/eligibility' },
      { label: 'Fully Funded Directory', to: '/scholarships/fully-funded' },
    ],
  },
  {
    id: 'kc-06',
    number: '06',
    slug: 'sop-guidance',
    title: 'Writing a High-Integrity Statement of Purpose (SOP)',
    category: 'Applications & Essays',
    summary: 'Structure a clear, specific academic Statement of Purpose focused on research/career logic, prerequisite preparation, and programme fit without AI clichés.',
    readingTimeMinutes: 5,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Explain your academic trajectory with concrete projects, coursework, and measurable outcomes — not childhood anecdotes.',
      'Name specific faculty labs, core modules, or thesis tracks inside the target programme.',
      'Address any study gap, career pivot, or backlog objectively in one factual sentence.',
    ],
    sections: [
      {
        heading: '1. Clear 4-Part Academic Structure',
        body: 'Open with your focused academic/career question; follow with prior undergraduate/work evidence proving readiness; detail exactly why specific courses, methods, or labs at the host university bridge the gap; and close with realistic post-graduation career direction.',
      },
      {
        heading: '2. Originality & Word-Limit Discipline',
        body: 'Admissions committees reject generic, template-written essays. Respect strict character or word caps (commonly 500–1,000 words) and cite only courses and professors verified on the university’s current department website.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Browse Verified Courses', to: '/courses' },
      { label: 'Admission Eligibility Checker', to: '/admissions/eligibility' },
    ],
  },
  {
    id: 'kc-07',
    number: '07',
    slug: 'lor-guidance',
    title: 'Letters of Recommendation (LOR) Guidance',
    category: 'Applications & Essays',
    summary: 'Choose referees who supervised your graded academic or technical work, brief them early with a brag sheet, and respect confidential portal submission.',
    readingTimeMinutes: 4,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Academic applications typically require 2–3 letters; at least 2 should come from professors who taught or supervised your projects.',
      'Provide referees with your transcript, CV, and target deadlines 4–6 weeks ahead.',
      'Always use institutional email domains (.edu, .ac, corporate domain) rather than generic webmail when submitting referee details.',
    ],
    sections: [
      {
        heading: '1. Selecting the Right Referees',
        body: 'An assistant professor who supervised your bachelor’s thesis and can describe specific analytical strengths carries far more weight than a senior official who barely knows your work.',
      },
      {
        heading: '2. Confidential Verification',
        body: 'Top universities email secure upload links directly to referees and verify institutional domains. Never ask to write or upload a letter on your referee’s behalf.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Explore Universities', to: '/universities' },
    ],
  },
  {
    id: 'kc-08',
    number: '08',
    slug: 'cv-guidance',
    title: 'Academic & Student Visa CV Guidance',
    category: 'Applications & Essays',
    summary: 'Format a crisp, chronological CV highlighting degrees, GPA, coursework, research outputs, internships, and technical tools without unnecessary graphics.',
    readingTimeMinutes: 4,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Keep Master’s/Bachelor’s admission CVs to 1–2 pages (European Europass or clean reverse-chronological style).',
      'List exact institution names, grading scales, graduation dates, and thesis titles.',
      'Never leave unexplained multi-year timeline gaps — embassies cross-check CV dates against visa forms.',
    ],
    sections: [
      {
        heading: '1. Clarity for Admissions & Consular Review',
        body: 'Avoid multi-column infographics, skill percentage bars, or hobbies. Present Education (with grading scale), Research/Projects, Work/Internships, Publications/Awards, and Verified Languages clearly.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Language & IELTS Finder', to: '/language-requirements' },
    ],
  },
  {
    id: 'kc-09',
    number: '09',
    slug: 'visa-checklist',
    title: 'Student Visa Filing & Proof of Funds Checklist',
    category: 'Visas & Rights',
    summary: 'Prepare I-20 / CAS / LOA / CoE, financial holding-period proofs, biometrics, TB/panel medicals, police clearances, and mandatory health insurance.',
    readingTimeMinutes: 5,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Check jurisdiction rules separately for passport citizenship vs. current country of lawful residence.',
      'Respect exact holding-period rules (e.g., UK 28 days, Ireland 6 months, Germany Sperrkonto pre-funded).',
      'Never book non-refundable flights before receiving official visa approval.',
    ],
    sections: [
      {
        heading: '1. Five Core Consular Pillars',
        body: 'Nearly every Tier-1 student visa evaluates five pillars: Genuine Unconditional Offer (I-20/CAS/CoE/LOA), Liquid Compliant Proof of Funds, Language Proficiency, Clean Academic & Police/Medical Background, and Credible Study Intent.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Global Student Visa Finder', to: '/visa' },
      { label: 'Proof of Funds Checker', to: '/visa/proof-of-funds' },
    ],
  },
  {
    id: 'kc-10',
    number: '10',
    slug: 'interview-preparation',
    title: 'Consular & University Interview Preparation',
    category: 'Visas & Rights',
    summary: 'Prepare honest, concise, fact-based answers for U.S. F-1 consular interviews, UK credibility interviews, and German/French Campus France academic screenings.',
    readingTimeMinutes: 4,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Know your exact course modules, tuition cost, and funding source figures without reading memorized scripts.',
      'Articulate clear academic progression from your prior qualification to your target curriculum.',
      'Avoid vague answers about post-study return or sponsor finances.',
    ],
    sections: [
      {
        heading: '1. What Interviewers Actually Test',
        body: 'Consular interviews (such as U.S. F-1 or Campus France) are typically 2–10 minutes long. Officers verify that you are a genuine student who understands your curriculum, speaks the language of instruction, and has credible liquid funds.',
      },
    ],
    relatedModuleLinks: [
      { label: '3-Dimension Route Explorer', to: '/routes/india-to-united-states' },
    ],
  },
  {
    id: 'kc-11',
    number: '11',
    slug: 'education-fraud-awareness',
    title: 'Education Fraud, Ghost Colleges & Visa Scam Awareness',
    category: 'Visas & Rights',
    summary: 'Recognize common study-abroad scams: fake offer letters, forged bank statements, guaranteed visa/PR promises, and unrecognized diploma mills.',
    readingTimeMinutes: 5,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'A forged bank statement, bogus employment letter, or fake IELTS certificate triggers multi-year immigration bans.',
      'No private agency can guarantee a university offer, scholarship, or government visa outcome.',
      'Always pay tuition directly to the official university bank portal — never to a personal or agent account.',
    ],
    sections: [
      {
        heading: '1. Zero Tolerance for Document Fabrication',
        body: 'Embassies routinely verify bank certificates directly with issuing banks and cross-check LOA/CAS/CoE identifiers with universities. Misrepresentation under immigration statutes (such as Canada Section 40 or US 212(a)(6)(C)) carries 5-year to lifetime inadmissibility bans.',
      },
      {
        heading: '2. Direct Verification Safeguards',
        body: 'Use your own personal email address inside every university and visa portal so you directly receive every official university invoice, offer update, and consular alert.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Public Data Audit Registry', to: '/data-audit' },
      { label: 'Degree Recognition Authorities', to: '/degree-recognition' },
    ],
  },
  {
    id: 'kc-12',
    number: '12',
    slug: 'student-rights',
    title: 'International Student Rights, Wages & Workplace Protections',
    category: 'Visas & Rights',
    summary: 'Statutory minimum wage rights, workplace safety, housing deposit rules, and official ombudsman channels in major study destinations.',
    readingTimeMinutes: 4,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'International student workers hold the exact same statutory minimum wage and workplace safety rights as domestic workers.',
      'Cash-in-hand work below minimum wage or exceeding visa weekly hour limits puts both your legal pay and visa status at risk.',
      'Every Tier-1 jurisdiction maintains public higher-education and fair-work ombudsmen.',
    ],
    sections: [
      {
        heading: '1. Equal Statutory Labor Protections',
        body: 'Employers cannot legally pay international students below national/provincial minimum wages (e.g., Fair Work Australia, ACAS UK, German Mindestlohn, Canadian provincial labor boards) or withhold passports.',
      },
      {
        heading: '2. Tuition Protection & Ombudsman Recourse',
        body: 'Review student consumer protections such as Australia’s ESOS Tuition Protection Service (TPS), the UK Office of the Independent Adjudicator (OIA), and Ireland’s Learner Protection rules.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Student Work Rights & Healthcare', to: '/student-life' },
    ],
  },
  {
    id: 'kc-13',
    number: '13',
    slug: 'travel-preparation',
    title: 'Travel Preparation & Port-of-Entry Compliance',
    category: 'Travel & Settlement',
    summary: 'Border arrival documents (passport, eVisa/I-20/LOA, financial proof, insurance), earliest entry window rules, and customs rules.',
    readingTimeMinutes: 4,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Respect earliest-entry windows (e.g., U.S. F-1 students may enter at most 30 days before I-20 start date).',
      'Carry physical copies of your admission letter, tuition receipt, accommodation proof, and insurance in carry-on luggage.',
      'Declare currency above customs thresholds (typically $10,000 / €10,000 equivalent) honestly.',
    ],
    sections: [
      {
        heading: '1. Carry-On Border Dossier',
        body: 'Border officers can re-verify your admission and funding at the airport. Never pack your I-20, CAS, CoE, financial bank statements, or prescription medical documentation in checked baggage.',
      },
    ],
    relatedModuleLinks: [
      { label: 'Global Student Visa Finder', to: '/visa' },
    ],
  },
  {
    id: 'kc-14',
    number: '14',
    slug: 'accommodation-guidance',
    title: 'Student Accommodation & Lease Safety Guide',
    category: 'Travel & Settlement',
    summary: 'Apply early for public student unions/university halls (CROUS, Studierendenwerk, SSH, campus halls) and avoid remote rental deposit scams.',
    readingTimeMinutes: 4,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Apply for public student housing (Studierendenwerk, CROUS, campus dorms) immediately upon receiving your admission offer.',
      'NEVER wire international rent deposits for private listings you or a trusted contact have not inspected via live video/verified platform.',
      'Check whether municipal address registration (Anmeldung / BRP / Padrón) is permitted at your lease address.',
    ],
    sections: [
      {
        heading: '1. Public Halls vs. Private Shared Housing',
        body: 'In tight student rental markets (Amsterdam, Dublin, Munich, London, Sydney, Toronto), booking initial university residence or short-term flexible arrival housing gives you time to inspect permanent apartments locally.',
      },
    ],
    relatedModuleLinks: [
      { label: '40-City Living Cost Comparator', to: '/costs' },
    ],
  },
  {
    id: 'kc-15',
    number: '15',
    slug: 'pre-departure-checklist',
    title: 'Complete International Student Pre-Departure Checklist',
    category: 'Travel & Settlement',
    summary: 'Step-by-step countdown covering post-arrival residence registration, bank account activation, health insurance activation, and tax ID setup.',
    readingTimeMinutes: 4,
    lastUpdatedDate: '2026-12-01',
    keyTakeaways: [
      'Complete mandatory post-arrival immigration steps on time (UK eVisa check, Germany Anmeldung, Italy Permesso within 8 days, Spain TIE within 30 days, Japan Zairyu within 14 days).',
      'Activate statutory health insurance and local bank/tax number (SSN, NI number, SIN, TFN, BSN, Steuer-ID) before starting part-time work.',
      'Maintain continuous full-time enrollment to protect visa compliance.',
    ],
    sections: [
      {
        heading: '1. First 14 Days After Landing',
        body: 'Your immediate arrival checklist should cover: (1) Municipal/police address registration if required; (2) University international office check-in; (3) Biometric residence card pickup or eVisa activation; (4) Local SIM & student bank account opening; and (5) Mandatory health insurance activation.',
      },
    ],
    relatedModuleLinks: [
      { label: '15 Free Student Calculators', to: '/tools' },
      { label: 'Student Work Rights', to: '/student-life' },
    ],
  },
];

export const KNOWLEDGE_GUIDES_BY_SLUG: Record<string, KnowledgeGuideRecord> = Object.fromEntries(
  KNOWLEDGE_GUIDES.map((g) => [g.slug, g])
);
