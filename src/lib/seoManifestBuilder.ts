import { ALL_COUNTRIES, COUNTRIES_BY_ID, getVerificationAuditStats } from '@/src/data/countries/registry';
import { VERIFIED_COURSES, VERIFIED_INSTITUTIONS, INSTITUTIONS_BY_ID } from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { CITY_LIVING_COSTS } from '@/src/data/studentLife/livingCostsAndWork';
import { KNOWLEDGE_GUIDES } from '@/src/data/postStudy/knowledgeCentre';
import { EVERGREEN_GUIDES } from '@/src/data/postStudy/evergreenGuides';
import { TIER_1_VISA_BY_COUNTRY_ID } from '@/src/data/immigration/visaRules';
import { PROOF_OF_FUNDS_BY_COUNTRY_ID } from '@/src/data/immigration/proofOfFunds';
import { resolveRouteIntelligence } from '@/src/data/visaRules';
import { getRelatedGpaPairs, GPA_HUB_SEO, GPA_MATRIX_SEO, GPA_PAIR_PAGES } from '@/src/data/gradeSystems';
import {
  getInstitutionAcademicCalendar2026,
  getInstitutionTuitionAndCostBreakdown,
} from '@/src/data/institutions/gscPriorityEnrichment';
import {
  COUNTRY_SEO_OVERRIDES,
  COURSE_SEO_OVERRIDES,
  ROUTE_SEO_OVERRIDES,
  SCHOLARSHIP_SEO_OVERRIDES,
  UNIVERSITY_SEO_OVERRIDES,
} from '@/src/lib/gscStrikingDistance';
import { buildCountrySeoSnippetFacts } from '@/src/lib/quickFactsBuilder';
import { buildCountryPaaFaqs } from '@/src/lib/seoContent';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import {
  buildCityCostProgrammaticSeo,
  buildCountryProgrammaticSeo,
  buildCourseProgrammaticSeo,
  buildRouteProgrammaticSeo,
  buildScholarshipProgrammaticSeo,
  buildUniversityProgrammaticSeo,
} from '@/src/utils/programmaticSeo';
import { CORE_MODULES } from '@/src/data/modules';
import { SITE_URL } from '@/src/config/site';

export interface PrerenderRouteEntry {
  canonicalPath: string;
  title: string;
  description: string;
  robots: 'index, follow' | 'noindex, follow';
  h1: string;
  lead: string;
  quickAnswer?: string;
  facts?: Array<{ label: string; value: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  links?: Array<{ label: string; href: string }>;
  dateModified?: string;
  jsonLd?: Array<Record<string, unknown>>;
}

export const COUNTRIES_SEO_PATHS = new Set(
  ALL_COUNTRIES.filter(
    (c) =>
      c.verificationStatus === 'OFFICIALLY_VERIFIED' &&
      Boolean(TIER_1_VISA_BY_COUNTRY_ID[c.id]) &&
      Boolean(PROOF_OF_FUNDS_BY_COUNTRY_ID[c.id])
  ).map((c) => c.id)
);

export function buildStaticRouteMeta(): Record<string, PrerenderRouteEntry> {
  const routes: Record<string, PrerenderRouteEntry> = {};
  const stats = getVerificationAuditStats();

  const register = (pathKey: string, entry: PrerenderRouteEntry) => {
    routes[pathKey] = entry;
  };

  // Core static & trust routes
  const corePages: Array<{
    path: string;
    title: string;
    description: string;
    h1: string;
    lead: string;
    quickAnswer?: string;
    faqs?: Array<{ question: string; answer: string }>;
    facts: Array<{ label: string; value: string }>;
    links: Array<{ label: string; href: string }>;
  }> = [
    {
      path: '/countries',
      title: 'All 249 Countries & Territories — StudyAbroadFinder.com',
      description:
        'Search and filter all 249 ISO-3166 countries and territories by region, priority tier, currency, and official verification status.',
      h1: `Global Countries & Territories Directory (${stats.total})`,
      lead: `Compare ${COUNTRIES_SEO_PATHS.size} full-depth officially verified core study destinations alongside all 249 ISO-3166 jurisdictions, regulators, and immigration authorities.`,
      facts: [
        { label: 'Full-Depth Verified Destinations', value: `${COUNTRIES_SEO_PATHS.size} countries` },
        { label: 'ISO-3166 Registry Coverage', value: `${stats.total} countries and territories` },
      ],
      links: ALL_COUNTRIES.filter((c) => COUNTRIES_SEO_PATHS.has(c.id))
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((c) => ({
          label: `Study in ${c.name} (2026)`,
          href: `/countries/${c.slug}`,
        })),
    },
    {
      path: '/universities',
      title: `${VERIFIED_INSTITUTIONS.length} Verified Universities Worldwide (2026) | Fees & Links`,
      description: `Browse ${VERIFIED_INSTITUTIONS.length} officially accredited universities across global destinations with verified tuition, intake calendars, and accreditation links.`,
      h1: `Global Directory of ${VERIFIED_INSTITUTIONS.length} Verified Universities`,
      lead: `Inspect statutory accreditation authorities, official 2026–2027 international tuition fee schedules, and verified degree programmes across ${VERIFIED_INSTITUTIONS.length} universities.`,
      facts: [
        { label: 'Verified Institutions', value: String(VERIFIED_INSTITUTIONS.length) },
        { label: 'Verified Courses', value: String(VERIFIED_COURSES.length) },
      ],
      links: [
        { label: 'Exchange & Research Fellowships', href: '/exchange-research' },
        ...VERIFIED_INSTITUTIONS.map((u) => ({
          label: u.name,
          href: `/universities/${u.slug}`,
        })),
      ],
    },
    {
      path: '/courses',
      title: '700 Official Degree Courses Worldwide (2026) | Compare Fees',
      description:
        'Compare 700 verified Bachelor’s, Master’s, MBA & PhD degree programmes worldwide with duration, language, intakes & official university fee links.',
      h1: `Official Degree Courses Catalog (${VERIFIED_COURSES.length} Programmes)`,
      lead: `Search accredited undergraduate and postgraduate degrees by field of study, tuition currency, English requirement, and intake cycle.`,
      quickAnswer:
        `StudyAbroadFinder indexes ${VERIFIED_COURSES.length} officially verified degree courses across ${VERIFIED_INSTITUTIONS.length} accredited universities worldwide. Filter Bachelor’s, Master’s, MBA, and PhD programmes by discipline, instruction language, intake window, and fee currency. Every listing links directly to the university’s official prospectus and fee schedule so you never rely on outdated third-party estimates.`,
      faqs: [
        {
          question: 'How many verified degree courses are indexed in 2026?',
          answer: `The catalog currently covers ${VERIFIED_COURSES.length} officially verified Bachelor’s, Master’s, MBA, and PhD programmes linked directly to ${VERIFIED_INSTITUTIONS.length} accredited universities worldwide.`,
        },
        {
          question: 'How are international tuition fees displayed for each degree?',
          answer: 'Courses list their billing currency and either published official tuition ranges or a direct “Check Official Fee Schedule” reference to the university’s own prospectus page so fee data stays accurate.',
        },
        {
          question: 'Can I filter courses by English instruction and intake cycle?',
          answer: 'Yes. Browse programmes by degree level, discipline, host country, instruction language (including English-taught tracks), and September, January, or August intake cycles.',
        },
      ],
      facts: [{ label: 'Total Verified Courses', value: String(VERIFIED_COURSES.length) }],
      links: [
        { label: 'Browse Verified Universities', href: '/universities' },
        { label: 'Explore Scholarships', href: '/scholarships' },
        { label: 'TU Delft M.Sc. Computer Science', href: '/courses/tu-delft-msc-computer-science' },
        { label: 'UBC Master of Data Science', href: '/courses/ubc-master-of-data-science' },
        { label: 'IE International MBA', href: '/courses/ie-international-mba' },
        { label: 'LSE Master of Public Policy', href: '/courses/lse-master-of-public-policy-mpp' },
        { label: 'Melbourne MBA (MBS)', href: '/courses/unimelb-master-of-business-administration' },
        { label: 'ELTE B.Sc. Computer Science', href: '/courses/elte-bsc-computer-science' },
      ],
    },
    {
      path: '/scholarships',
      title: `${VERIFIED_SCHOLARSHIPS.length} Global Study Abroad Scholarships 2026–2027: Full List`,
      description: `Explore ${VERIFIED_SCHOLARSHIPS.length} verified government, bilateral, and university fellowships with monthly stipend rates, eligibility, and official application links.`,
      h1: `Global Scholarship Finder (${VERIFIED_SCHOLARSHIPS.length} Verified Programmes)`,
      lead: `Verified government and institutional fellowships worldwide with official funding coverage, stipend values, and application deadlines.`,
      facts: [{ label: 'Verified Scholarships', value: String(VERIFIED_SCHOLARSHIPS.length) }],
      links: [
        { label: 'Fully Funded Scholarships', href: '/scholarships/fully-funded' },
        { label: 'Scholarship Eligibility Checker', href: '/scholarships/eligibility' },
        ...VERIFIED_SCHOLARSHIPS.filter((s) => s.fundingType !== 'FULLY_FUNDED').map((s) => ({
          label: s.name,
          href: `/scholarships/${s.slug}`,
        })),
      ],
    },
    {
      path: '/scholarships/fully-funded',
      title: 'Fully Funded Scholarships 2026–2027: Full Tuition & Stipend',
      description:
        'Explore verified fully funded government scholarships covering 100% tuition, monthly stipend, health cover & airfare: Chevening, DAAD, MEXT & Erasmus.',
      h1: 'Fully Funded Scholarships (Full Tuition & Stipend 2026–2027)',
      lead: 'Official government and multilateral fellowships covering tuition waivers, living stipends, health coverage, and international travel.',
      quickAnswer:
        'This hub groups fully funded government and multilateral scholarships covering tuition waivers, monthly living stipends, health insurance, and often return airfare for 2026–2027 intakes. Compare flagship awards including Chevening (UK), DAAD EPOS (Germany), Erasmus Mundus (EU), MEXT (Japan), CSC (China), HKPFS (Hong Kong), RTP (Australia), and Swiss Excellence (ESKAS) via official portals.',
      faqs: [
        {
          question: 'What counts as a fully funded scholarship in this directory?',
          answer: 'Fully funded awards cover full tuition (or fee waiver/offset) together with a published monthly or annual living stipend, plus health insurance and travel support where stated by the official funder.',
        },
        {
          question: 'Which fully funded scholarships are open worldwide in 2026?',
          answer: 'Major worldwide awards include Erasmus Mundus Joint Masters (EU), HKPFS (Hong Kong), Australian Government RTP International, Chinese Government Scholarship (CSC), and Swiss Government Excellence Scholarships (ESKAS).',
        },
        {
          question: 'When should applicants prepare for 2026–2027 deadlines?',
          answer: 'Most flagship government fellowships open between August and December for the following academic year—verify exact cutoff dates on each programme’s official portal listed in our directory.',
        },
      ],
      facts: [{ label: 'Funding Tier', value: 'Full Tuition + Living Stipend' }],
      links: [
        { label: 'All 150 Scholarships', href: '/scholarships' },
        { label: 'Scholarship Eligibility Checker', href: '/scholarships/eligibility' },
        ...VERIFIED_SCHOLARSHIPS.filter((s) => s.fundingType === 'FULLY_FUNDED').map((s) => ({
          label: s.name,
          href: `/scholarships/${s.slug}`,
        })),
      ],
    },
    {
      path: '/scholarships/eligibility',
      title: 'Scholarship Eligibility Checker (2026–2027) — StudyAbroadFinder.com',
      description:
        'Match your degree level, citizenship, and target destination against official government and university scholarship eligibility rules.',
      h1: 'International Scholarship Eligibility Checker',
      lead: 'Filter verified fellowships by study level, nationality scope, GPA/academic threshold, and official nomination process.',
      facts: [{ label: 'Total Verified Awards', value: String(VERIFIED_SCHOLARSHIPS.length) }],
      links: [
        { label: 'All Scholarships', href: '/scholarships' },
        { label: 'Fully Funded Scholarships', href: '/scholarships/fully-funded' },
        { label: 'Admission & Scholarship Deadlines', href: '/deadlines' },
        { label: 'DAAD EPOS Eligibility', href: '/scholarships/daad-epos-postgraduate-scholarships' },
        { label: 'Chevening UK Eligibility', href: '/scholarships/chevening-scholarships-uk' },
      ],
    },
    {
      path: '/deadlines',
      title: '2026–2027 Study Abroad & Scholarship Deadlines Calendar',
      description:
        'Track official 2026–2027 university intake windows and major scholarship deadlines for DAAD, Chevening, Erasmus Mundus, CSC, HKPFS & RTP awards.',
      h1: '2026–2027 Admission & Scholarship Deadlines',
      lead: 'Compare official Fall, Spring, UCAS, Common App, DAAD, Fulbright, MEXT, and university funding cutoff windows.',
      quickAnswer:
        'Use this 2026–2027 deadline calendar to align university admission windows with major government scholarship cutoffs. Fall degree intakes commonly open November to March, while flagship awards such as DAAD EPOS (Aug–Nov), HKPFS (initial registration Dec 1), Erasmus Mundus (Oct–Feb), and CSC Type A/B (Nov–Mar) run on separate early schedules.',
      faqs: [
        {
          question: 'When do major 2026–2027 government scholarships close?',
          answer: 'DAAD EPOS closes August–November by course, Swiss ESKAS closes August–December by country embassy, HKPFS initial registration closes December 1, Erasmus Mundus runs October–February, and CSC runs November–March.',
        },
        {
          question: 'Should I apply for university admission before a scholarship?',
          answer: 'It depends on the award. Programmes like HKPFS and Chevening require separate university applications, while CSC Type B and DAAD EPOS are submitted directly to designated universities or courses.',
        },
        {
          question: 'Are exact deadlines identical every academic year?',
          answer: 'No. Institutions adjust specific day-of-month cutoffs annually—always verify final submission timestamps directly on the official university or scholarship portal linked on each record.',
        },
      ],
      facts: [{ label: 'Academic Cycle', value: '2026–2027 Intakes' }],
      links: [
        { label: 'Universities Directory', href: '/universities' },
        { label: 'Scholarships Directory', href: '/scholarships' },
        { label: 'DAAD EPOS Deadlines', href: '/scholarships/daad-epos-postgraduate-scholarships' },
        { label: 'Erasmus Mundus Deadlines', href: '/scholarships/erasmus-mundus-joint-masters-scholarships' },
        { label: 'HKPFS December 1 Deadline', href: '/scholarships/hong-kong-phd-fellowship-scheme-hkpfs' },
        { label: 'CSC Type A & B Deadlines', href: '/scholarships/chinese-government-scholarship-csc' },
      ],
    },
    {
      path: '/compare',
      title: 'Compare Study Abroad Countries 2026: Visa, Funds & Work',
      description:
        'Compare top study abroad destinations side by side for 2026: student visa fees, statutory proof of funds, part-time work caps & post-study stay-back.',
      h1: 'Side-by-Side Study Destination Comparator (2026)',
      lead: 'Compare statutory tuition, living costs, financial proof thresholds, part-time work allowances, and post-graduation work rights across countries.',
      quickAnswer:
        `Compare our ${COUNTRIES_SEO_PATHS.size} full-depth verified study destinations side by side using official immigration benchmarks. Evaluate student visa fees, statutory proof-of-funds minimums (such as Germany’s €11,904 blocked account, Canada’s CA$20,635 outside Quebec, UK’s £1,483/month London rate, and Ireland’s €10,000/year), term-time work hours, and post-study work permit durations in one view.`,
      faqs: [
        {
          question: 'How many countries can I compare with full visa and funds data?',
          answer: `This comparator draws from ${COUNTRIES_SEO_PATHS.size} full-depth officially verified core study destinations that carry both statutory student visa rules and official proof-of-funds thresholds.`,
        },
        {
          question: 'Which costs differ most between major study destinations?',
          answer: 'Tuition structure and proof-of-funds minimums vary sharpest—for example, Germany offers €0 public tuition with a €11,904/year blocked account, whereas the UK, US, Canada, and Australia pair international tuition with separate maintenance thresholds.',
        },
        {
          question: 'Does the comparator include post-study work visas?',
          answer: 'Yes. Each verified destination lists its official graduate work pathway, such as the UK Graduate Route (2–3 yrs), Ireland Stamp 1G (12–24 mos), Hungary 9-month job-search permit, and Netherlands Zoekjaar.',
        },
      ],
      facts: [{ label: 'Destinations Available', value: `${COUNTRIES_SEO_PATHS.size} verified hubs` }],
      links: [
        { label: 'All Countries Directory', href: '/countries' },
        { label: 'Study in Germany (2026)', href: '/countries/germany' },
        { label: 'Study in UK (2026)', href: '/countries/united-kingdom' },
        { label: 'Study in Canada (2026)', href: '/countries/canada' },
        { label: 'Study in Australia (2026)', href: '/countries/australia' },
        { label: 'Study in France (2026)', href: '/countries/france' },
        { label: 'Study in Ireland (2026)', href: '/countries/ireland' },
      ],
    },
    {
      path: '/tools',
      title: '15 Free Study Abroad Calculators 2026: Budget, PoF & GPA',
      description:
        'Use 15 free client-side study abroad calculators for total tuition budgets, visa proof of funds, blocked accounts, GPA/ECTS conversion & loan plans.',
      h1: '15 Free Study Abroad Cost, Visa & GPA Calculators',
      lead: 'Calculate tuition and living budgets, check statutory embassy bank balance requirements, convert GPA/CGPA scales, and estimate post-study savings.',
      quickAnswer:
        'StudyAbroadFinder offers 15 free, browser-based study abroad calculators with zero login and zero data uploads. Estimate 1–4 year total budgets, verify statutory visa proof-of-funds thresholds, convert GPA, CGPA, and ECTS grades, compare city living expenses, and review scholarship funding gaps using official 2026–2027 reference figures.',
      faqs: [
        {
          question: 'Are the 15 study abroad calculators completely free without sign-up?',
          answer: 'Yes. Every calculator runs locally in your browser with no account creation, no email gate, and no document uploads required.',
        },
        {
          question: 'What can I calculate with the 2026 planning tools?',
          answer: 'You can estimate total degree costs, check statutory proof-of-funds requirements by destination, compare city monthly budgets, and convert GPA, CGPA, or ECTS grading scales.',
        },
        {
          question: 'Do calculator outputs replace official university or embassy quotes?',
          answer: 'No. Outputs are planning benchmarks built from published official rates—always confirm final tuition invoices and embassy bank-balance letters directly with your institution and immigration authority.',
        },
      ],
      facts: [{ label: 'Interactive Calculators', value: '15 free client-side tools' }],
      links: [
        { label: 'Global GPA & CGPA Converter (10 Scales)', href: '/gpa-converter' },
        { label: 'Global Grading Scales Comparison Matrix', href: '/gpa-converter/global-grading-scales-comparison' },
        { label: 'India CGPA to US 4.0 GPA', href: '/gpa-converter/india-cgpa-to-us-gpa' },
        { label: 'Percentage to German Grade', href: '/gpa-converter/percentage-to-german-grade' },
        { label: 'Proof of Funds Directory', href: '/visa/proof-of-funds' },
        { label: 'ECTS to GPA Conversion Guide', href: '/guides/credit-transfer-ects-grading-scale-and-gpa-conversion-guide' },
        { label: 'London Student Living Cost', href: '/costs/city-gb-london' },
        { label: 'Copenhagen Living Cost', href: '/costs/city-dk-copenhagen' },
        { label: 'Vancouver Living Cost', href: '/costs/city-ca-vancouver' },
        { label: 'Stockholm Living Cost', href: '/costs/city-se-stockholm' },
      ],
    },
    {
      path: '/guides',
      title: '16 Official Study Abroad Guides 2026: Visas, Aid & Work',
      description:
        'Read 16 official-source study abroad guides covering €0 German tuition, APS & blocked accounts, post-study work visas, IELTS rules & AI Master’s.',
      h1: '16 Evergreen Official-Source Study-Abroad Guides',
      lead: 'Citation-backed reference guides built strictly from government ministries, national accreditation bodies, and immigration authorities.',
      quickAnswer:
        `Browse ${EVERGREEN_GUIDES.length} evergreen, citation-backed study abroad guides written directly from official government ministries, accreditation agencies, and immigration portals. Topics include zero-tuition study in Germany (APS and €11,904 blocked account), UK vs. Canada vs. Australia post-study work visas, flagship fully funded scholarships, IELTS/TOEFL/PTE/Duolingo benchmarks, and STEM/AI Master’s under €5,000/year in Europe.`,
      faqs: [
        {
          question: 'How are the 16 evergreen study abroad guides sourced?',
          answer: 'Every guide cites official national ministries, immigration agencies, accreditation bodies, and university portals rather than agent blogs or unverified rankings.',
        },
        {
          question: 'Which topics receive the deepest 2026–2027 coverage?',
          answer: 'Top guides cover tuition-free study in Germany, UK Graduate Route vs. Canada PGWP vs. Australia Subclass 485, major government scholarships (Chevening, DAAD, Erasmus, MEXT), IELTS/MOI rules, and Europe AI Master’s under €5,000/year.',
        },
        {
          question: 'What is the difference between /guides and /knowledge-centre?',
          answer: 'Evergreen guides (/guides) dive deep into cross-country policy and cost comparisons, while the Knowledge Centre (/knowledge-centre) offers 15 step-by-step student handbooks covering SOPs, LORs, CVs, and checklists.',
        },
      ],
      facts: [{ label: 'Evergreen Guides', value: String(EVERGREEN_GUIDES.length) }],
      links: [
        { label: 'Knowledge Centre Handbooks', href: '/knowledge-centre' },
        ...EVERGREEN_GUIDES.map((g) => ({
          label: g.title,
          href: `/guides/${g.slug}`,
        })),
      ],
    },
    {
      path: '/knowledge-centre',
      title: 'Student Knowledge Centre 2026: 15 Step-by-Step Handbooks',
      description:
        'Explore 15 international student handbooks covering country choice, accredited universities, SOP, LOR, CV guidance, visa checklists & student rights.',
      h1: 'International Student Knowledge Centre',
      lead: 'Practical step-by-step handbooks for choosing accredited universities, verifying visa financial rules, and understanding student rights.',
      quickAnswer:
        `The International Student Knowledge Centre provides ${KNOWLEDGE_GUIDES.length} structured, independent handbooks guiding applicants from initial research through departure. Learn how to choose a country, verify legal university accreditation, compare courses objectively, write honest SOPs, LORs, and academic CVs, prepare for consular interviews, and avoid education fraud—all free with zero agency bias.`,
      faqs: [
        {
          question: 'What handbooks are included in the Knowledge Centre?',
          answer: `It includes ${KNOWLEDGE_GUIDES.length} step-by-step guides spanning country selection, university accreditation verification, course comparison, applications, scholarships, SOP/LOR/CV writing, interviews, fraud awareness, and checklists.`,
        },
        {
          question: 'Who writes and reviews these international student handbooks?',
          answer: 'Handbooks are compiled strictly from official public education regulators, university admissions guidance, and immigration checklists—with zero paid agency sponsorships.',
        },
        {
          question: 'Where can I compare policy data alongside these handbooks?',
          answer: 'Pair the handbooks with our 16 Evergreen Official-Source Guides (/guides), 50 verified country hubs (/countries), and 15 free calculators (/tools).',
        },
      ],
      facts: [{ label: 'Handbook Guides', value: String(KNOWLEDGE_GUIDES.length) }],
      links: [
        { label: 'Evergreen Official Guides', href: '/guides' },
        ...KNOWLEDGE_GUIDES.map((g) => ({
          label: g.title,
          href: `/knowledge-centre/${g.slug}`,
        })),
      ],
    },
    {
      path: '/data-audit',
      title: '249-Country Data Audit & Official Link Health Check 2026',
      description:
        'Live transparency audit of 249 ISO-3166 countries, 350 universities, 700 courses, 150 scholarships & weekly official government link health checks.',
      h1: 'Live Verification Audit & Weekly Link Health Console',
      lead: 'Public transparency dashboard auditing every government regulator, accreditation register, university portal, and immigration URL across 249 countries.',
      quickAnswer:
        `Inspect StudyAbroadFinder’s live verification audit covering ${stats.total} ISO-3166 jurisdictions, ${VERIFIED_INSTITUTIONS.length} universities, ${VERIFIED_COURSES.length} degree courses, and ${VERIFIED_SCHOLARSHIPS.length} scholarships. Only the ${COUNTRIES_SEO_PATHS.size} full-depth officially verified destinations with complete visa and proof-of-funds rules are indexed and monetized; thinner records remain marked and excluded from search indexing.`,
      faqs: [
        {
          question: 'Why are only 50 of 249 countries indexed for search?',
          answer: `Only the ${COUNTRIES_SEO_PATHS.size} full-depth destinations currently hold both verified statutory visa rules and official proof-of-funds thresholds. Remaining records stay browsable for reference while marked noindex, follow to maintain quality.`,
        },
        {
          question: 'How often are external university and ministry links audited?',
          answer: 'An automated Node.js link-health script runs weekly across official regulator, accreditation, immigration, and university URLs, recording status checks inside the audit console.',
        },
        {
          question: 'How can an institution report an outdated official link?',
          answer: 'Ministries, regulators, universities, and students can email official URL updates or tuition corrections directly to info@studyabroadfinder.com.',
        },
      ],
      facts: [
        { label: 'Countries Audited', value: `${stats.total} ISO-3166 jurisdictions` },
        { label: 'Verified Institutions & Courses', value: `${VERIFIED_INSTITUTIONS.length} universities · ${VERIFIED_COURSES.length} courses` },
      ],
      links: [
        { label: 'Verification Methodology', href: '/methodology' },
        { label: 'About StudyAbroadFinder', href: '/about' },
        { label: 'Contact & Corrections', href: '/contact' },
        { label: 'All Verified Countries', href: '/countries' },
        { label: 'Verified Universities', href: '/universities' },
      ],
    },
    {
      path: '/about',
      title: 'About StudyAbroadFinder.com — Mission & Editorial Policy',
      description:
        'Learn how StudyAbroadFinder.com operates as an independent, non-agency global higher education reference citing official ministries and universities.',
      h1: 'About StudyAbroadFinder.com',
      lead: 'Independent non-commercial public directory linking international students directly to official education regulators, accredited universities, scholarships, and student visa rules.',
      quickAnswer:
        'StudyAbroadFinder.com is an independent, read-only public information index covering 50 full-depth verified study destinations inside a 249-country ISO-3166 registry. We operate with zero agency commissions, zero user logins, and zero fabricated rankings—linking every tuition, visa, proof-of-funds, and scholarship benchmark straight to its official ministry or university source.',
      faqs: [
        {
          question: 'Is StudyAbroadFinder.com a recruitment or visa agency?',
          answer: 'No. We never charge students, submit applications, collect personal documents, or act as a visa brokerage or immigration law firm.',
        },
        {
          question: 'How does the site stay independent without paid university rankings?',
          answer: 'Verified facts are separated strictly from display advertising, and we never accept payment to alter tuition schedules, scholarship eligibility, or immigration benchmarks.',
        },
        {
          question: 'How can institutions submit official corrections or URL updates?',
          answer: 'Ministries, regulators, accredited universities, and readers may email official updates directly to info@studyabroadfinder.com.',
        },
      ],
      facts: [
        { label: 'Scope', value: 'Public reference only (non-agency, zero logins)' },
        { label: 'Contact', value: 'info@studyabroadfinder.com' },
      ],
      links: [
        { label: 'Verification Methodology', href: '/methodology' },
        { label: 'Live Data Audit', href: '/data-audit' },
        { label: 'Advertising & Affiliate Disclosure', href: '/affiliate-disclosure' },
        { label: 'Contact & Corrections', href: '/contact' },
      ],
    },
    {
      path: '/methodology',
      title: 'Verification Methodology & Evidence Standards (2026–2027)',
      description:
        'How StudyAbroadFinder classifies Tier 1–3 jurisdictions, verifies official government links weekly & excludes fabricated tuition or ranking metrics.',
      h1: 'Verification Methodology & Evidence Standards',
      lead: 'Strict source hierarchy prioritizing national immigration ministries, statutory accreditation registers, and university tuition schedules, audited weekly.',
      quickAnswer:
        'StudyAbroadFinder classifies every ISO-3166 jurisdiction into Tier 1 (20), Tier 2 (110), or Tier 3 (119) priority bands. Tuition benchmarks, visa fees, proof-of-funds thresholds, and scholarship rules come strictly from official ministries, statutory regulators, and university portals—audited weekly—with zero invented rankings, estimates, or paid placement influence.',
      faqs: [
        {
          question: 'What sources qualify as official evidence on StudyAbroadFinder?',
          answer: 'National ministries of education, statutory accreditation councils, immigration departments, embassy fee schedules, and published university fee/admissions pages take top priority over all secondary summaries.',
        },
        {
          question: 'How do Tier 1, Tier 2, and Tier 3 country classifications work?',
          answer: 'The 249-country registry organizes 20 Tier 1 major hubs, 110 Tier 2 emerging destinations, and 119 Tier 3 territories. Only the 50 full-depth officially verified destinations carry search indexing and full visa/proof-of-funds records.',
        },
        {
          question: 'What happens when a course does not publish a flat tuition figure?',
          answer: 'Instead of guessing, we display “Check Official Fee Schedule” and link straight to the university’s published fee page so students verify exact academic-year charges.',
        },
      ],
      facts: [
        { label: 'Priority Tiers', value: 'Tier 1 (20), Tier 2 (110), Tier 3 (119)' },
        { label: 'Link Health Pipeline', value: 'Weekly automated Node.js verification audit' },
      ],
      links: [
        { label: 'Live Data Audit', href: '/data-audit' },
        { label: 'About Us', href: '/about' },
        { label: 'Advertising & Affiliate Disclosure', href: '/affiliate-disclosure' },
        { label: 'Contact & Corrections', href: '/contact' },
      ],
    },
    {
      path: '/privacy-policy',
      title: 'Privacy Policy — StudyAbroadFinder.com (Zero Login Data)',
      description:
        'Read how StudyAbroadFinder.com protects visitor privacy with zero user accounts, client-side tools, minimal storage & transparent cookie disclosures.',
      h1: 'Privacy Policy',
      lead: 'Zero user accounts, zero document uploads, and client-side calculator execution with transparent cookie and advertising disclosures.',
      quickAnswer:
        'StudyAbroadFinder.com requires zero user accounts, logins, emails, or document uploads. All 15 study abroad calculators execute locally in your browser without sending personal financial inputs to our servers. Optional locale preferences remain in localStorage, and display advertising disclosures follow Google AdSense transparency policies.',
      faqs: [
        {
          question: 'Does StudyAbroadFinder collect student documents or account passwords?',
          answer: 'No. The platform is 100% public and read-only, with no user registration, document storage, or account tracking database.',
        },
        {
          question: 'Where do my calculator inputs go when I use /tools?',
          answer: 'All budget, proof-of-funds, and GPA calculations execute locally inside your browser and are never transmitted to any server.',
        },
        {
          question: 'How are cookies and third-party advertising disclosed?',
          answer: 'Third-party ad serving (such as Google AdSense on verified indexed pages) follows standard browser consent and opt-out controls documented on this page.',
        },
      ],
      facts: [{ label: 'Account Requirement', value: 'None — 100% public read-only access' }],
      links: [
        { label: 'Terms of Use', href: '/terms-of-use' },
        { label: 'Advertising & Affiliate Disclosure', href: '/affiliate-disclosure' },
        { label: 'Contact & Corrections', href: '/contact' },
      ],
    },
    {
      path: '/terms-of-use',
      title: 'Terms of Use & Reference Disclaimer — StudyAbroadFinder',
      description:
        'Read the terms of use, official government portal attribution rules, and non-legal informational disclaimers covering StudyAbroadFinder.com.',
      h1: 'Terms of Use',
      lead: 'Informational scope, third-party official government and university portal attribution, and non-legal disclaimer.',
      quickAnswer:
        'Content on StudyAbroadFinder.com is provided strictly for public educational reference and does not constitute legal, immigration, tax, or financial advice. Official tuition invoices, scholarship eligibility, and student visa decisions are issued exclusively by accredited universities and sovereign government authorities—always confirm final rules on linked official portals.',
      faqs: [
        {
          question: 'Is StudyAbroadFinder a substitute for legal or immigration advice?',
          answer: 'No. Statutory immigration criteria change by nationality and intake; always verify binding rules directly with the relevant embassy, ministry, or licensed legal advisor.',
        },
        {
          question: 'Are external government and university links controlled by us?',
          answer: 'No. External links point to official public authorities and institutions for verification; we monitor link health weekly but do not control third-party sites.',
        },
        {
          question: 'How should users report inaccurate or outdated information?',
          answer: 'Email the affected URL together with the official ministry or university reference link to info@studyabroadfinder.com for editorial review.',
        },
      ],
      facts: [{ label: 'Advisory Scope', value: 'Public reference only — not legal or immigration advice' }],
      links: [
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Verification Methodology', href: '/methodology' },
        { label: 'Contact & Corrections', href: '/contact' },
      ],
    },
    {
      path: '/affiliate-disclosure',
      title: 'Advertising & Affiliate Disclosure — StudyAbroadFinder',
      description:
        'Editorial independence policy, Google AdSense placement rules, and non-commercial verification standards published by StudyAbroadFinder.com.',
      h1: 'Advertising & Affiliate Disclosure',
      lead: 'StudyAbroadFinder.com never accepts payment to alter university facts, scholarship eligibility, or statutory immigration benchmarks.',
      quickAnswer:
        'StudyAbroadFinder.com sustains free, public access primarily through clearly separated display advertising (Google AdSense) restricted strictly to full-depth verified indexed pages—never thin or noindex records. We never accept agency kickbacks, sponsored university rankings, or payments to alter tuition, scholarship, or visa facts.',
      faqs: [
        {
          question: 'Do advertisers influence university or scholarship listings?',
          answer: 'No. Inclusion, tuition benchmarks, accreditation status, and scholarship facts are governed exclusively by official public sources under our published methodology.',
        },
        {
          question: 'Are ads shown on unverified or thin territory pages?',
          answer: 'No. Pages outside the 50 full-depth officially verified destinations carry noindex, follow tags and have display advertising scripts stripped at render time.',
        },
        {
          question: 'Where can I inspect verification standards in full?',
          answer: 'Visit our Verification Methodology (/methodology) and Live Data Audit (/data-audit) pages to inspect source tiers and weekly link-health checks.',
        },
      ],
      facts: [{ label: 'Editorial Policy', value: 'Strict separation between advertising and verified data' }],
      links: [
        { label: 'Methodology', href: '/methodology' },
        { label: 'About Us', href: '/about' },
        { label: 'Live Data Audit', href: '/data-audit' },
      ],
    },
    {
      path: '/contact',
      title: 'Contact & Corrections Desk — StudyAbroadFinder.com (2026)',
      description:
        'Contact StudyAbroadFinder.com to submit official university tuition updates, ministry URL changes, link corrections, or privacy inquiries.',
      h1: 'Contact & Official Corrections Desk',
      lead: 'Accredited institutions, ministries, and users can submit official link updates or data corrections to info@studyabroadfinder.com.',
      quickAnswer:
        'Reach the StudyAbroadFinder editorial and corrections desk directly at info@studyabroadfinder.com. Accredited universities, government ministries, scholarship foundations, and students can report broken links, updated tuition schedules, or statutory visa policy changes by including the affected page URL and an official primary source link for verification.',
      faqs: [
        {
          question: 'What details speed up a data or link correction?',
          answer: 'Include the StudyAbroadFinder page URL, the specific fact or link to review, and the direct official government, regulator, or university URL confirming the update.',
        },
        {
          question: 'Does StudyAbroadFinder provide individual visa consulting over email?',
          answer: 'No. We do not offer personalized admission coaching, visa assessments, or legal representation—we review factual updates to our public reference database.',
        },
        {
          question: 'How can institutions monitor external link health?',
          answer: 'Our public Live Data Audit (/data-audit) dashboard records automated weekly checks across verified ministry, regulator, and university links.',
        },
      ],
      facts: [{ label: 'Official Email', value: 'info@studyabroadfinder.com' }],
      links: [
        { label: 'Live Data Audit', href: '/data-audit' },
        { label: 'About Us', href: '/about' },
        { label: 'Verification Methodology', href: '/methodology' },
        { label: 'Privacy Policy', href: '/privacy-policy' },
      ],
    },
  ];

  for (const page of corePages) {
    const gscOverride = getGscSeoOverride(page.path);
    const effectiveH1 = gscOverride?.h1 ?? page.h1;
    const effectiveFaqs = gscOverride?.faqs ?? page.faqs ?? [];
    register(page.path, {
      canonicalPath: page.path,
      title: gscOverride?.title ?? page.title,
      description: gscOverride?.description ?? page.description,
      robots: 'index, follow',
      h1: effectiveH1,
      lead: page.lead,
      quickAnswer: gscOverride?.quickAnswer ?? page.quickAnswer,
      facts: page.facts,
      faqs: effectiveFaqs,
      links: page.links,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: effectiveH1, item: `${SITE_URL}${page.path}` },
          ],
        },
        ...(effectiveFaqs.length > 0
          ? [
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: effectiveFaqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                })),
              },
            ]
          : []),
      ],
    });
  }

  const coreModuleEnrichment: Record<
    string,
    {
      title?: string;
      description?: string;
      quickAnswer?: string;
      faqs?: Array<{ question: string; answer: string }>;
      facts?: Array<{ label: string; value: string }>;
      links: Array<{ label: string; href: string }>;
    }
  > = {
    '/finder': {
      links: [
        { label: 'All Verified Countries', href: '/countries' },
        { label: 'Study in Germany (2026)', href: '/countries/germany' },
        { label: 'Study in UK (2026)', href: '/countries/united-kingdom' },
        { label: 'Study in Canada (2026)', href: '/countries/canada' },
        { label: 'Fully Funded Scholarships', href: '/scholarships/fully-funded' },
        { label: 'Free Study Abroad Calculators', href: '/tools' },
      ],
    },
    '/post-study-work': {
      title: 'Post-Study Work Visas 2026: 50 Countries Stay-Back Guide',
      description:
        'Compare 2026 post-study work permits across 50 verified countries: UK Graduate Route, Canada PGWP, Australia Subclass 485, Ireland Stamp 1G & more.',
      quickAnswer: `Compare official post-study work permits across ${COUNTRIES_SEO_PATHS.size} full-depth verified study destinations. Key statutory stay-back routes include the UK Graduate Route, Canada’s Post-Graduation Work Permit (PGWP), Australia’s Subclass 485, Ireland’s Stamp 1G, Germany’s job-search residence permit, and the Netherlands Orientation Year (Zoekjaar), each linked directly to its national immigration authority.`,
      faqs: [
        {
          question: 'Which verified destinations offer major post-study work visas?',
          answer: 'Major indexed pathways include the UK Graduate Route, Canada PGWP, Australia Subclass 485, Ireland Stamp 1G, Germany’s post-study job-search permit, the Netherlands Zoekjaar, and Hungary’s 9-month job-search permit.',
        },
        {
          question: 'How many countries have full post-study work and visa records?',
          answer: `All ${COUNTRIES_SEO_PATHS.size} full-depth officially verified destinations include statutory visa rules, financial minimums, and linked national immigration guidance for comparing post-graduation stay-back options.`,
        },
        {
          question: 'Should I verify post-study permit durations before enrolling?',
          answer: 'Yes. Stay-back eligibility can depend on degree level, accredited institution status, and programme length—always verify active rules on the official immigration portal linked from each country hub.',
        },
      ],
      facts: [
        { label: 'Verified Core Destinations', value: `${COUNTRIES_SEO_PATHS.size} countries` },
        { label: 'Flagship Comparisons', value: 'UK Graduate Route · Canada PGWP · AU Subclass 485' },
      ],
      links: [
        { label: 'UK vs Canada vs Australia PSW', href: '/guides/uk-graduate-route-vs-canada-pgwp-vs-australia-subclass-485' },
        { label: 'Study in United Kingdom (2026)', href: '/countries/united-kingdom' },
        { label: 'Study in Canada (2026)', href: '/countries/canada' },
        { label: 'Study in Australia (2026)', href: '/countries/australia' },
        { label: 'Study in Germany (2026)', href: '/countries/germany' },
        { label: 'Study in Ireland (2026)', href: '/countries/ireland' },
        { label: 'Study in Netherlands (2026)', href: '/countries/netherlands' },
      ],
    },
    '/student-life': {
      title: 'Student Life & Work Rights 2026: 50 Countries & 269 Cities',
      description:
        'Compare international student part-time work rights, housing and living costs across 50 verified destinations and 269 student cities for 2026–2027.',
      quickAnswer: `Evaluate international student life, statutory part-time work rules, and everyday living expenses across ${COUNTRIES_SEO_PATHS.size} full-depth verified countries and ${CITY_LIVING_COSTS.length} city benchmarks. Pair official term-time work policies with practical rent and budget snapshots to compare major hubs like London, Vancouver, Copenhagen, and Stockholm before applying.`,
      faqs: [
        {
          question: 'How many student cities are included in the living-cost benchmarks?',
          answer: `The directory tracks ${CITY_LIVING_COSTS.length} city living-cost records alongside ${COUNTRIES_SEO_PATHS.size} full-depth verified country hubs covering statutory visa and financial proof requirements.`,
        },
        {
          question: 'Can international students rely on part-time wages to cover proof of funds?',
          answer: 'No. Embassies require liquid statutory proof of funds upfront before visa approval; term-time work earnings should only supplement day-to-day living budgets where permitted by your visa.',
        },
        {
          question: 'Where can I compare part-time work rights across countries?',
          answer: 'Use our evergreen guide covering part-time work rights and minimum-wage benchmarks across 30 countries, linked directly from this hub alongside individual city cost profiles.',
        },
      ],
      facts: [
        { label: 'Verified Core Destinations', value: `${COUNTRIES_SEO_PATHS.size} countries` },
        { label: 'City Living-Cost Benchmarks', value: `${CITY_LIVING_COSTS.length} cities` },
      ],
      links: [
        { label: 'Part-Time Work Rights 30 Countries', href: '/guides/part-time-work-rights-minimum-wage-international-students-30-countries' },
        { label: 'London Student Living Cost', href: '/costs/city-gb-london' },
        { label: 'Vancouver Living Cost', href: '/costs/city-ca-vancouver' },
        { label: 'Copenhagen Living Cost', href: '/costs/city-dk-copenhagen' },
        { label: 'Stockholm Living Cost', href: '/costs/city-se-stockholm' },
        { label: 'Free Calculators', href: '/tools' },
        { label: 'Countries Directory', href: '/countries' },
      ],
    },
    '/visa/proof-of-funds': {
      title: 'Student Visa Proof of Funds 2026: 50 Countries Bank Minimums',
      description:
        'Check official 2026 student visa proof-of-funds minimums across 50 countries: Germany €11,904, Canada CA$20,635, UK £1,483/mo & Australia AU$29,710.',
      quickAnswer: `Compare official statutory student visa proof-of-funds minimums across ${COUNTRIES_SEO_PATHS.size} full-depth verified destinations. Verified reference floors include Germany’s €11,904/year blocked account (€992/month), Canada’s CA$20,635 first-year living minimum outside Quebec, the UK’s £1,483/month London rate (£1,136 outside London), Ireland’s €10,000/year, Australia’s AU$29,710/year, and the Netherlands’ approx. €14,616/year.`,
      faqs: [
        {
          question: 'What are the 2026 proof-of-funds minimums for top study destinations?',
          answer: 'Published floors include €11,904/year in Germany (Sperrkonto), CA$20,635/year outside Quebec in Canada, £1,483/month in London or £1,136/month outside London in the UK, €10,000/year in Ireland, and AU$29,710/year in Australia.',
        },
        {
          question: 'Does proof of funds include tuition fees as well as living costs?',
          answer: 'Usually yes. Most embassies require first-year unpaid tuition plus the statutory living-expense minimum and sometimes travel allowances—always check the exact document rule on your target country hub.',
        },
        {
          question: 'What documents are commonly accepted as student visa financial proof?',
          answer: 'Depending on the destination, accepted proof includes blocked accounts (such as Germany’s Sperrkonto), official bank statements meeting holding-period rules, approved sponsor obligation letters, or official scholarship award letters.',
        },
      ],
      facts: [
        { label: 'Verified Proof-of-Funds Rules', value: `${COUNTRIES_SEO_PATHS.size} countries` },
        { label: 'Sample Floors', value: 'DE €11,904 · CA CA$20,635 · AU AU$29,710' },
      ],
      links: [
        { label: 'Germany Blocked Account (€11,904)', href: '/countries/germany' },
        { label: 'UK Maintenance Funds (£1,483/mo)', href: '/countries/united-kingdom' },
        { label: 'Canada Living Funds (CA$20,635)', href: '/countries/canada' },
        { label: 'Australia Living Funds (AU$29,710)', href: '/countries/australia' },
        { label: 'Ireland Proof of Funds (€10,000)', href: '/countries/ireland' },
        { label: 'Netherlands Funds (€14,616/yr)', href: '/countries/netherlands' },
        { label: '15 Free Calculators', href: '/tools' },
      ],
    },
    '/admissions/eligibility': {
      title: 'Admission Eligibility Checker 2026: GPA, ECTS & Credits',
      description:
        'Check international university admission eligibility for 2026–2027: GPA & ECTS conversion, prerequisite rules, accredited degrees & intake windows.',
      quickAnswer: `Evaluate international admission eligibility across ${COUNTRIES_SEO_PATHS.size} full-depth verified destinations and ${VERIFIED_INSTITUTIONS.length} accredited universities. Compare Bachelor’s and Master’s prerequisite rules, GPA and ECTS grading conversions, academic credential verification standards (such as WES and ENIC-NARIC), and direct institutional portals before submitting your application.`,
      faqs: [
        {
          question: 'What factors determine international university admission eligibility?',
          answer: 'Universities assess accredited prior degrees, GPA or national grade equivalents, subject-specific ECTS/credit prerequisites, English or local language proficiency, and verified transcripts.',
        },
        {
          question: 'How do European universities evaluate foreign GPAs?',
          answer: 'Most European public universities apply national conversion scales (such as ECTS or the modified Bavarian formula in Germany) and check specific course credits in mathematics, science, or core majors.',
        },
        {
          question: 'Should I verify degree recognition before paying application fees?',
          answer: 'Yes. Use our Degree Recognition hub (/degree-recognition) and ECTS/GPA guide to confirm your institution and qualification level are recognized in your target country.',
        },
      ],
      facts: [
        { label: 'Verified Institutions', value: `${VERIFIED_INSTITUTIONS.length} universities` },
        { label: 'Core Destinations', value: `${COUNTRIES_SEO_PATHS.size} countries` },
      ],
      links: [
        { label: 'Degree Recognition Hub', href: '/degree-recognition' },
        { label: 'ECTS & GPA Conversion Guide', href: '/guides/credit-transfer-ects-grading-scale-and-gpa-conversion-guide' },
        { label: 'Verified Universities', href: '/universities' },
        { label: '700 Official Courses', href: '/courses' },
        { label: 'Language & IELTS Hub', href: '/language-requirements' },
        { label: 'Free Calculators', href: '/tools' },
      ],
    },
    '/visa': {
      title: 'Global Student Visa Finder 2026: 50 Countries & Fees',
      description:
        'Compare official 2026 student visa fees, document checklists, biometrics & proof-of-funds rules across 50 verified destinations and corridor guides.',
      quickAnswer: `Browse verified student visa requirements across ${COUNTRIES_SEO_PATHS.size} full-depth destinations inside our 249-country ISO-3166 registry. Compare national visa categories, statutory fee schedules, health insurance mandates, biometrics steps, proof-of-funds minimums, and nationality-specific origin-to-destination corridor checklists linked straight to government immigration portals.`,
      faqs: [
        {
          question: 'How many destinations have full student visa and funds rules?',
          answer: `All ${COUNTRIES_SEO_PATHS.size} full-depth officially verified destinations include verified student visa rules, fee schedules, step-by-step checklists, and proof-of-funds thresholds.`,
        },
        {
          question: 'Do student visa rules differ by applicant nationality?',
          answer: 'Yes. Reciprocity fees, APS verification (such as Germany for India, China, and Vietnam), biometrics locations, and financial proof rules vary by country of citizenship and residence.',
        },
        {
          question: 'Where should I verify final visa requirements before applying?',
          answer: 'Always confirm current fee tariffs, processing windows, and document lists directly on the national immigration authority portal linked on each country and corridor page.',
        },
      ],
      facts: [
        { label: 'Verified Visa Hubs', value: `${COUNTRIES_SEO_PATHS.size} countries` },
        { label: 'Proof of Funds Rules', value: `${COUNTRIES_SEO_PATHS.size} statutory floors` },
      ],
      links: [
        { label: 'Proof of Funds Hub', href: '/visa/proof-of-funds' },
        { label: 'Germany Type D Visa', href: '/countries/germany' },
        { label: 'UK Student Visa', href: '/countries/united-kingdom' },
        { label: 'Canada Study Permit', href: '/countries/canada' },
        { label: 'Australia Subclass 500', href: '/countries/australia' },
        { label: 'Visa Filing Checklist', href: '/knowledge-centre/visa-checklist' },
      ],
    },
    '/language-requirements': {
      title: 'Language & IELTS Alternatives 2026: TOEFL, PTE & MOI',
      description:
        'Compare official 2026 IELTS, TOEFL, PTE, Duolingo & Medium-of-Instruction (MOI) waiver policies across Europe, North America, UK & Australia.',
      quickAnswer: `Compare accepted English proficiency exams and official waiver rules for 2026–2027 study abroad admissions. Review IELTS, TOEFL iBT, PTE Academic, and Duolingo English Test score benchmarks alongside Medium-of-Instruction (MOI) policies across major national portals—including Sweden, Norway, Germany, the UK, and Canada—directly from verified guidance.`,
      faqs: [
        {
          question: 'Which English tests are most widely accepted worldwide?',
          answer: 'IELTS Academic and TOEFL iBT enjoy the broadest institutional and visa acceptance, while PTE Academic and Duolingo English Test are increasingly accepted depending on destination and embassy rules.',
        },
        {
          question: 'Can I study in Europe without IELTS using an MOI letter?',
          answer: 'Only in specific cases. Acceptance depends strictly on nationality, prior English-medium degree origin, and national admissions portal policies (for example, Sweden and Norway publish strict lists).',
        },
        {
          question: 'Are university language waivers always accepted for visas?',
          answer: 'Not always. Some embassies maintain separate statutory English-language requirements for student visa issuance even if a university grants an admissions waiver.',
        },
      ],
      facts: [
        { label: 'Exams Compared', value: 'IELTS · TOEFL · PTE · Duolingo · MOI' },
        { label: 'Verified Destinations', value: `${COUNTRIES_SEO_PATHS.size} countries` },
      ],
      links: [
        { label: 'IELTS vs TOEFL vs PTE vs Duolingo', href: '/guides/ielts-vs-toefl-vs-pte-vs-duolingo-official-score-benchmarks' },
        { label: 'Europe Without IELTS (MOI Rules)', href: '/guides/europe-study-destinations-without-ielts-moi-rules' },
        { label: 'Study in Sweden (2026)', href: '/countries/sweden' },
        { label: 'Study in Germany (2026)', href: '/countries/germany' },
        { label: 'Study in United Kingdom (2026)', href: '/countries/united-kingdom' },
        { label: 'Admissions Eligibility', href: '/admissions/eligibility' },
      ],
    },
    '/costs': {
      title: 'Student Cost of Living 2026: 70 Verified City Budgets',
      description:
        'Compare monthly international student living costs across 70 verified cities in 50 countries: rent, food, transit & utilities for 2026–2027.',
      quickAnswer: `Compare monthly international student living expenses across our 70 full-depth indexed city profiles spanning ${COUNTRIES_SEO_PATHS.size} verified study destinations. Each city profile breaks down realistic rent, food and groceries, public transit, and utility ranges alongside statutory visa proof-of-funds floors so you can budget accurately before choosing a city.`,
      faqs: [
        {
          question: 'What expenses are included in each city living-cost profile?',
          answer: 'Profiles list monthly ranges for student accommodation, groceries and food, local public transit, and essential utilities—separate from university tuition fees.',
        },
        {
          question: 'How do city living costs differ from embassy proof of funds?',
          answer: 'Embassy proof-of-funds thresholds are legal minimums (e.g., €11,904/year in Germany), while major cities such as Munich, London, or Vancouver often require higher practical monthly rent budgets.',
        },
        {
          question: 'How many city profiles are indexed for search?',
          answer: `All 70 city cost-of-living records belonging to our ${COUNTRIES_SEO_PATHS.size} full-depth verified destinations are indexed with full breakdowns and linked from their parent country pages.`,
        },
      ],
      facts: [
        { label: 'Indexed City Profiles', value: `${CITY_LIVING_COSTS.filter((c) => COUNTRIES_SEO_PATHS.has(c.countryId)).length} cities` },
        { label: 'Verified Countries', value: `${COUNTRIES_SEO_PATHS.size} hubs` },
      ],
      links: [
        { label: 'Proof of Funds Directory', href: '/visa/proof-of-funds' },
        { label: '15 Free Calculators', href: '/tools' },
        ...CITY_LIVING_COSTS.filter((c) => COUNTRIES_SEO_PATHS.has(c.countryId)).map((c) => ({
          label: `${c.city} Living Cost`,
          href: `/costs/${c.id}`,
        })),
      ],
    },
    '/jobs-salaries': {
      title: 'Graduate Jobs & Salary Explorer 2026: Global Guide',
      description:
        'Explore post-graduation work pathways, part-time minimum-wage benchmarks & graduate job context across 50 verified study abroad destinations.',
      quickAnswer: `Explore international graduate employment context across ${COUNTRIES_SEO_PATHS.size} full-depth verified study destinations. Compare statutory post-study stay-back permits, part-time student work rights and minimum-wage benchmarks across 30 countries, and transition pathways toward skilled-worker residence permits without relying on fabricated average salary claims.`,
      faqs: [
        {
          question: 'Does this hub publish invented graduate salary averages?',
          answer: 'No. We stick to verified statutory work permits, minimum-wage policies, and linked official national labour portals instead of guessing unverified average salaries.',
        },
        {
          question: 'Which countries combine strong post-study work rights and part-time work?',
          answer: 'Key verified destinations include the UK, Canada, Australia, Germany, Ireland, Netherlands, and Hungary—compare exact caps and permit durations inside our dedicated guides.',
        },
        {
          question: 'Where can I compare post-study stay-back durations side by side?',
          answer: 'Use our Post-Study Work hub (/post-study-work) and the UK vs. Canada vs. Australia comparison guide to evaluate official eligibility rules.',
        },
      ],
      facts: [
        { label: 'Verified Destinations', value: `${COUNTRIES_SEO_PATHS.size} countries` },
        { label: 'Policy Focus', value: 'Work caps · Stay-back permits · Skilled routes' },
      ],
      links: [
        { label: 'Post-Study Work Permits', href: '/post-study-work' },
        { label: 'Part-Time Work Rights 30 Countries', href: '/guides/part-time-work-rights-minimum-wage-international-students-30-countries' },
        { label: 'UK vs Canada vs Australia PSW', href: '/guides/uk-graduate-route-vs-canada-pgwp-vs-australia-subclass-485' },
        { label: 'PR Pathways Hub', href: '/pr-pathways' },
        { label: 'Student Life & Work', href: '/student-life' },
        { label: 'Countries Directory', href: '/countries' },
      ],
    },
    '/pr-pathways': {
      title: 'Study-to-PR Pathways 2026: Post-Study to Residency',
      description:
        'Compare official study-to-permanent-residence pathways for 2026 across Canada, Australia, Germany, UK, Ireland, New Zealand & European hubs.',
      quickAnswer: `Review official post-graduation immigration routes from student visa to skilled work permit and permanent residence across ${COUNTRIES_SEO_PATHS.size} verified destinations. Understand how graduate stay-back routes (such as UK Graduate Route, Canada PGWP, Australia Subclass 485, Ireland Stamp 1G, and Germany’s job-search permit) bridge toward long-term residency.`,
      faqs: [
        {
          question: 'Does graduating abroad automatically guarantee permanent residence?',
          answer: 'No. Permanent residence normally requires transitioning from a graduate work permit to qualifying skilled employment, language thresholds, and statutory residence periods.',
        },
        {
          question: 'Which verified destinations outline clear graduate-to-skilled pathways?',
          answer: 'Top indexed hubs include Germany, Canada, Australia, Ireland, New Zealand, Netherlands, and the United Kingdom—check each country page for official immigration portal links.',
        },
        {
          question: 'How do family and citizenship rules relate to PR pathways?',
          answer: 'Visit our Citizenship & Family Benefits hub (/citizenship-family) to inspect dependent rules and statutory naturalization frameworks separately from study permits.',
        },
      ],
      facts: [
        { label: 'Verified Destinations', value: `${COUNTRIES_SEO_PATHS.size} countries` },
        { label: 'Related Hub', value: 'Citizenship & Family Benefits' },
      ],
      links: [
        { label: 'Citizenship & Family Benefits', href: '/citizenship-family' },
        { label: 'Post-Study Work Permits', href: '/post-study-work' },
        { label: 'Study in Germany (2026)', href: '/countries/germany' },
        { label: 'Study in Canada (2026)', href: '/countries/canada' },
        { label: 'Study in Australia (2026)', href: '/countries/australia' },
        { label: 'Study in Ireland (2026)', href: '/countries/ireland' },
      ],
    },
    '/citizenship-family': {
      title: 'Citizenship & Family Benefits 2026: Dependants Guide',
      description:
        'Overview of international student dependant rules, spouse work context & long-term citizenship frameworks across 50 verified destinations.',
      quickAnswer: `Understand how international student dependant visas, spouse/family policies, and long-term naturalization frameworks operate alongside study and post-study permits across ${COUNTRIES_SEO_PATHS.size} full-depth verified destinations. Because family-accompaniment rules change frequently by degree level (e.g., research vs. taught Master’s), always confirm active eligibility via linked national immigration ministries.`,
      faqs: [
        {
          question: 'Can all international students bring spouses or dependants?',
          answer: 'No. Many countries restrict dependant visas to doctoral, research-based, or government-scholarship students and require additional proof-of-funds amounts per family member.',
        },
        {
          question: 'Does time spent on a student visa always count toward citizenship?',
          answer: 'Rules vary widely by jurisdiction—some countries exclude student years entirely or count them partially toward long-term residence and naturalization eligibility.',
        },
        {
          question: 'Where should families confirm current dependant financial thresholds?',
          answer: 'Follow the official immigration portal links inside each verified country guide and review baseline single-student minimums on /visa/proof-of-funds.',
        },
      ],
      facts: [
        { label: 'Verified Destinations', value: `${COUNTRIES_SEO_PATHS.size} countries` },
        { label: 'Scope', value: 'Dependants · Long-term residency context' },
      ],
      links: [
        { label: 'Study-to-PR Pathways', href: '/pr-pathways' },
        { label: 'Proof of Funds Hub', href: '/visa/proof-of-funds' },
        { label: 'Student Visa Finder', href: '/visa' },
        { label: 'Post-Study Work Permits', href: '/post-study-work' },
        { label: 'Countries Directory', href: '/countries' },
        { label: 'About & Disclaimers', href: '/terms-of-use' },
      ],
    },
    '/exchange-research': {
      title: 'Exchange, Research & Fellowships 2026: Global Guide',
      description:
        'Explore academic exchange tracks, visiting research fellowships, Erasmus Mundus mobility & doctoral funding rules across verified universities.',
      quickAnswer: `Discover international academic exchange programmes, joint Master’s mobility schemes, and doctoral research fellowships across ${VERIFIED_INSTITUTIONS.length} accredited universities and ${VERIFIED_SCHOLARSHIPS.length} verified scholarships. Compare flagship multilateral programmes such as Erasmus Mundus (EU), HKPFS (Hong Kong), Australia RTP, and Swiss Excellence (ESKAS) alongside credit-transfer and ECTS recognition rules.`,
      faqs: [
        {
          question: 'What is the difference between an exchange semester and a joint degree?',
          answer: 'An exchange semester transfers credits back to your home university (often via ECTS), whereas joint programmes like Erasmus Mundus award degrees across multiple European host institutions.',
        },
        {
          question: 'Are doctoral and research fellowships typically fully funded?',
          answer: 'Many flagship government PhD schemes—such as HKPFS, Australian Government RTP, and Swiss ESKAS—provide full tuition offsets alongside published living stipends.',
        },
        {
          question: 'How do I check credit transfer and degree recognition rules?',
          answer: 'Pair this hub with our Degree Recognition directory (/degree-recognition) and ECTS Grading Scale & GPA Conversion guide.',
        },
      ],
      facts: [
        { label: 'Verified Universities', value: `${VERIFIED_INSTITUTIONS.length} institutions` },
        { label: 'Global Scholarships', value: `${VERIFIED_SCHOLARSHIPS.length} awards` },
      ],
      links: [
        { label: 'Fully Funded Scholarships', href: '/scholarships/fully-funded' },
        { label: 'Degree Recognition Hub', href: '/degree-recognition' },
        { label: 'Erasmus Mundus Joint Masters', href: '/scholarships/erasmus-mundus-joint-masters-scholarships' },
        { label: 'HKPFS Hong Kong PhD', href: '/scholarships/hong-kong-phd-fellowship-scheme-hkpfs' },
        { label: 'Australia RTP International', href: '/scholarships/australian-government-rtp-international' },
        { label: 'ECTS & GPA Conversion Guide', href: '/guides/credit-transfer-ects-grading-scale-and-gpa-conversion-guide' },
      ],
    },
  };

  for (const mod of CORE_MODULES) {
    if (routes[mod.path]) continue;
    const gscOverride = getGscSeoOverride(mod.path);
    const enriched = coreModuleEnrichment[mod.path];
    const effectiveH1 = gscOverride?.h1 ?? mod.title;
    const effectiveFaqs = gscOverride?.faqs ?? enriched?.faqs ?? [];
    register(mod.path, {
      canonicalPath: mod.path,
      title: gscOverride?.title ?? enriched?.title ?? `${mod.title} (2026) — StudyAbroadFinder.com`,
      description:
        gscOverride?.description ??
        enriched?.description ??
        `${mod.shortDescription} Official citation-backed directory covering 50 full-depth verified destinations and global education benchmarks.`,
      robots: 'index, follow',
      h1: effectiveH1,
      lead: mod.shortDescription,
      quickAnswer: gscOverride?.quickAnswer ?? enriched?.quickAnswer,
      facts: enriched?.facts ?? [
        { label: 'Module Category', value: mod.category },
        { label: 'Verified Core Destinations', value: `${COUNTRIES_SEO_PATHS.size} countries` },
      ],
      faqs: effectiveFaqs,
      links: enriched?.links ?? [
        { label: 'Countries Directory', href: '/countries' },
        { label: 'Free Calculators', href: '/tools' },
      ],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: effectiveH1, item: `${SITE_URL}${mod.path}` },
          ],
        },
        ...(effectiveFaqs.length > 0
          ? [
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: effectiveFaqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                })),
              },
            ]
          : []),
      ],
    });
  }

  // Countries (249)
  for (const country of ALL_COUNTRIES) {
    const fullDepth = COUNTRIES_SEO_PATHS.has(country.id);
    const pathUrl = `/countries/${country.slug}`;
    const gscOverride = getGscSeoOverride(pathUrl);
    const progSeo = gscOverride || !fullDepth ? null : buildCountryProgrammaticSeo(country);
    const effectiveSeo = gscOverride ?? progSeo;
    const seoOverride = COUNTRY_SEO_OVERRIDES[country.slug];
    const snippets = buildCountrySeoSnippetFacts(country);
    const title =
      effectiveSeo?.title ??
      seoOverride?.title ??
      `Study in ${country.name} (2026): Tuition Fees, Student Visa Cost, Work Rights & Scholarships`;
    const description =
      effectiveSeo?.description ??
      seoOverride?.description ??
      (fullDepth && snippets
        ? `Study in ${country.name} (2026): ${snippets.tuitionShort}. Proof of funds: ${snippets.pofShort}; Visa fee: ${snippets.visaShort}; Work: ${snippets.workShort}; PSW: ${snippets.pswShort}.`
        : `Study in ${country.name} (${country.id}) for 2026: verified national education regulator, student visa portal, and official study resources.`);
    const h1 =
      effectiveSeo?.h1 ??
      seoOverride?.h1 ??
      `Study in ${country.name} for International Students (2026–2027)`;
    const faqs = fullDepth ? (effectiveSeo?.faqs ?? buildCountryPaaFaqs(country).slice(0, 3)) : [];

    const entry: PrerenderRouteEntry = {
      canonicalPath: pathUrl,
      title,
      description,
      robots: fullDepth ? 'index, follow' : 'noindex, follow',
      h1,
      lead: `${country.name} (${country.id}) — Official education regulator: ${country.educationRegulator.name}. Immigration authority: ${country.immigrationAuthority.name}.`,
      quickAnswer: fullDepth ? effectiveSeo?.quickAnswer : undefined,
      facts: fullDepth && snippets
        ? [
            { label: 'Tuition Benchmark', value: snippets.tuitionShort },
            { label: 'Proof of Funds', value: snippets.pofShort },
            { label: 'Student Visa Fee', value: snippets.visaShort },
            { label: 'Work Rights', value: snippets.workShort },
            { label: 'Post-Study Work', value: snippets.pswShort },
          ]
        : [
            { label: 'Education Regulator', value: country.educationRegulator.name },
            { label: 'Immigration Authority', value: country.immigrationAuthority.name },
            { label: 'Official Status', value: country.verificationStatus },
          ],
      faqs,
      links: fullDepth
        ? [
            { label: 'All Countries', href: '/countries' },
            { label: 'Student Visa Finder', href: '/visa' },
            { label: 'Verified Scholarships', href: '/scholarships' },
            ...CITY_LIVING_COSTS.filter((c) => c.countryId === country.id).map((c) => ({
              label: `${c.city} Living Cost`,
              href: `/costs/${c.id}`,
            })),
            ...['india', 'nigeria', 'pakistan', 'bangladesh', 'vietnam', 'brazil', 'china', 'philippines', 'ghana', 'kenya', 'qatar']
              .filter((orig) => orig !== country.slug)
              .filter((orig) => {
                if (['india', 'nigeria', 'pakistan', 'bangladesh'].includes(orig)) return true;
                if (orig === 'qatar') return ['germany', 'new-zealand', 'ireland'].includes(country.slug);
                return [
                  'usa', 'united-kingdom', 'canada', 'australia', 'germany', 'france',
                  'netherlands', 'ireland', 'sweden', 'finland', 'norway', 'denmark',
                  'switzerland', 'italy', 'spain', 'austria', 'belgium', 'poland',
                  'czechia', 'hungary', 'portugal', 'japan', 'south-korea', 'singapore',
                  'malaysia', 'united-arab-emirates', 'saudi-arabia', 'new-zealand', 'china', 'india',
                ].includes(country.slug);
              })
              .map((orig) => ({
                label: `Study in ${country.name} from ${orig.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}`,
                href: `/routes/${orig}-to-${country.slug}`,
              })),
          ]
        : [
            { label: 'All Countries', href: '/countries' },
            { label: 'Student Visa Finder', href: '/visa' },
            { label: 'Verified Scholarships', href: '/scholarships' },
          ],
    };

    register(pathUrl, entry);
  }

  // Universities (350)
  for (const inst of VERIFIED_INSTITUTIONS) {
    const pathUrl = `/universities/${inst.slug}`;
    const country = COUNTRIES_BY_ID[inst.countryId];
    const gscOverride = getGscSeoOverride(pathUrl);
    const seoOverride = UNIVERSITY_SEO_OVERRIDES[inst.slug];
    const cal = getInstitutionAcademicCalendar2026(inst, country);
    const cost = getInstitutionTuitionAndCostBreakdown(inst, country, CITY_LIVING_COSTS);
    const instCourses = VERIFIED_COURSES.filter((c) => c.institutionId === inst.id);
    const courseCount = instCourses.length;
    const englishCourseCount = instCourses.filter((c) =>
      c.instructionLanguage.toLowerCase().includes('english')
    ).length;
    const effectiveSeo =
      gscOverride ??
      buildUniversityProgrammaticSeo(inst, country, courseCount, englishCourseCount);

    const title = effectiveSeo.title;
    const description = effectiveSeo.description;
    const h1 = effectiveSeo.h1 ?? seoOverride?.h1 ?? `${inst.name} (2026): Tuition, Courses & Admissions`;
    const faqs = effectiveSeo.faqs;

    const entry: PrerenderRouteEntry = {
      canonicalPath: pathUrl,
      title,
      description,
      robots: 'index, follow',
      h1,
      lead: `${inst.name} is an accredited ${inst.publicOrPrivate.toLowerCase()} ${inst.institutionType.toLowerCase()} in ${inst.city}, ${country?.name ?? inst.countryId} (est. ${inst.establishmentYear}).`,
      quickAnswer: effectiveSeo.quickAnswer,
      facts: [
        { label: 'Location', value: `${inst.city}, ${country?.name ?? inst.countryId}` },
        { label: 'Accreditation', value: inst.accreditationAuthority },
        ...(cost
          ? [
              {
                label: 'Estimated 1-Year Total (Tuition + Living)',
                value: `US$${cost.annualTotalUsdLow.toLocaleString()}–$${cost.annualTotalUsdHigh.toLocaleString()}`,
              },
            ]
          : []),
        ...(cal ? [{ label: 'International Application Window', value: cal.internationalApplicationWindow }] : []),
      ],
      faqs,
      links: [
        ...(country ? [{ label: `Study in ${country.name}`, href: `/countries/${country.slug}` }] : []),
        { label: 'All Verified Universities', href: '/universities' },
        ...instCourses.map((c) => ({
          label: `${c.title} (${c.awardType})`,
          href: `/courses/${c.slug}`,
        })),
      ],
    };
    register(pathUrl, entry);
  }

  // Courses (699)
  for (const crs of VERIFIED_COURSES) {
    const pathUrl = `/courses/${crs.slug}`;
    const inst = INSTITUTIONS_BY_ID[crs.institutionId];
    const country = COUNTRIES_BY_ID[crs.countryId];
    const gscOverride = getGscSeoOverride(pathUrl);
    const seoOverride = COURSE_SEO_OVERRIDES[crs.slug];

    const effectiveSeo = gscOverride ?? buildCourseProgrammaticSeo(crs, inst, country);
    const title = effectiveSeo.title;
    const description = effectiveSeo.description;
    const h1 = effectiveSeo.h1 ?? seoOverride?.h1 ?? `${crs.title} — ${inst?.name ?? ''}`;

    const entry: PrerenderRouteEntry = {
      canonicalPath: pathUrl,
      title,
      description,
      robots: 'index, follow',
      h1,
      lead: `${crs.degreeLevel} (${crs.awardType}) in ${crs.fieldOfStudy} at ${inst?.name ?? crs.institutionId}, ${country?.name ?? crs.countryId}.`,
      quickAnswer: effectiveSeo.quickAnswer,
      facts: [
        { label: 'Duration & Mode', value: `${crs.durationLabel} (${crs.studyMode})` },
        { label: 'International Tuition', value: crs.internationalFee },
        { label: 'Instruction Language', value: crs.instructionLanguage },
        { label: 'Intakes', value: crs.intakes.join(', ') },
      ],
      faqs: effectiveSeo.faqs,
      links: [
        ...(inst ? [{ label: inst.name, href: `/universities/${inst.slug}` }] : []),
        ...(country ? [{ label: `Study in ${country.name}`, href: `/countries/${country.slug}` }] : []),
      ],
    };
    register(pathUrl, entry);
  }

  // Scholarships (150)
  for (const sch of VERIFIED_SCHOLARSHIPS) {
    const pathUrl = `/scholarships/${sch.slug}`;
    const country = COUNTRIES_BY_ID[sch.countryId];
    const gscOverride = getGscSeoOverride(pathUrl);
    const seoOverride = SCHOLARSHIP_SEO_OVERRIDES[sch.slug];

    const effectiveSeo = gscOverride ?? buildScholarshipProgrammaticSeo(sch, country);
    const title = effectiveSeo.title;
    const fundingLabel =
      sch.fundingType === 'FULLY_FUNDED'
        ? 'Fully funded'
        : sch.fundingType === 'PARTIALLY_FUNDED'
          ? 'Partially funded'
          : 'Tuition discount';
    const description = effectiveSeo.description;
    const h1 = effectiveSeo.h1 ?? seoOverride?.h1 ?? sch.name;

    const entry: PrerenderRouteEntry = {
      canonicalPath: pathUrl,
      title,
      description,
      robots: 'index, follow',
      h1,
      lead: `${sch.name} (${fundingLabel}) administered by ${sch.provider} for ${sch.studyLevels.join(', ')} study in ${country?.name ?? sch.countryId}.`,
      quickAnswer: effectiveSeo.quickAnswer,
      facts: [
        { label: 'Tuition Coverage', value: sch.tuitionCoverage },
        { label: 'Living Stipend', value: sch.livingStipend },
        { label: 'Typical Deadline', value: sch.typicalDeadlineWindow },
        { label: 'Eligible Nationalities', value: sch.eligibleNationalitySummary },
      ],
      faqs: effectiveSeo.faqs,
      links: [
        ...(country ? [{ label: `Study in ${country.name}`, href: `/countries/${country.slug}` }] : []),
        { label: 'All Scholarships', href: '/scholarships' },
      ],
    };
    register(pathUrl, entry);
  }

  // City Living Costs (269)
  for (const city of CITY_LIVING_COSTS) {
    const pathUrl = `/costs/${city.id}`;
    const country = COUNTRIES_BY_ID[city.countryId];
    const fullDepth = COUNTRIES_SEO_PATHS.has(city.countryId);
    const gscOverride = getGscSeoOverride(pathUrl);

    const effectiveSeo =
      gscOverride ?? (fullDepth ? buildCityCostProgrammaticSeo(city, country) : null);
    const title =
      effectiveSeo?.title ??
      `Student Cost of Living in ${city.city}, ${country?.name ?? city.countryId} (${city.monthlyTotalRange}/mo) — StudyAbroadFinder.com`;
    const description =
      effectiveSeo?.description ??
      `Monthly international student cost of living in ${city.city} (${country?.name ?? city.countryId}): accommodation (${city.accommodationRange}), food (${city.foodRange}), transit (${city.transportRange}), and utilities (${city.utilitiesRange}).`;

    register(pathUrl, {
      canonicalPath: pathUrl,
      title,
      description,
      robots: fullDepth ? 'index, follow' : 'noindex, follow',
      h1: effectiveSeo?.h1 ?? `${city.city} International Student Cost of Living (2026)`,
      lead: `Monthly student living cost breakdown in ${city.city}, ${country?.name ?? city.countryId}: ${city.monthlyTotalRange}.`,
      quickAnswer: fullDepth ? effectiveSeo?.quickAnswer : undefined,
      facts: [
        { label: 'Estimated Monthly Total', value: city.monthlyTotalRange },
        { label: 'Accommodation', value: city.accommodationRange },
        { label: 'Food & Groceries', value: city.foodRange },
        { label: 'Public Transit', value: city.transportRange },
      ],
      faqs: fullDepth ? (effectiveSeo?.faqs ?? []) : [],
      links: [
        ...(country ? [{ label: `Study in ${country.name}`, href: `/countries/${country.slug}` }] : []),
        { label: 'City Living Cost Comparator', href: '/costs' },
      ],
    });
  }

  // Guides (Knowledge Centre + Evergreen)
  const clampMeta = (text: string, maxLen: number): string => {
    const clean = text.replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return clean;
    const cut = clean.slice(0, maxLen - 1);
    const lastSpace = cut.lastIndexOf(' ');
    return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:—–-]+$/, '')}…`;
  };

  for (const g of KNOWLEDGE_GUIDES) {
    const pathUrl = `/knowledge-centre/${g.slug}`;
    const gscOverride = getGscSeoOverride(pathUrl);
    const fallbackTitle = clampMeta(`${g.title} (2026 Guide)`, 62);
    const fallbackDesc =
      g.summary.length >= 140 && g.summary.length <= 158
        ? g.summary
        : clampMeta(
            g.summary.length < 140
              ? `${g.summary} Official-source student handbook updated for 2026–2027.`
              : g.summary,
            158
          );
    register(pathUrl, {
      canonicalPath: pathUrl,
      title: gscOverride?.title ?? fallbackTitle,
      description: gscOverride?.description ?? fallbackDesc,
      robots: 'index, follow',
      h1: gscOverride?.h1 ?? g.title,
      lead: g.summary,
      quickAnswer:
        gscOverride?.quickAnswer ??
        `${g.summary} This independent ${g.readingTimeMinutes}-minute handbook in the StudyAbroadFinder Knowledge Centre covers ${g.category.toLowerCase()} using official public regulator guidance with zero agency bias, designed for international students preparing 2026–2027 applications.`,
      dateModified: '2026-12-28',
      facts: [
        { label: 'Category', value: g.category },
        { label: 'Reading Time', value: `${g.readingTimeMinutes} min` },
        { label: 'Last Reviewed', value: '2026-12-28' },
      ],
      faqs:
        gscOverride?.faqs ?? [
          {
            question: `What are the key takeaways from "${g.title}"?`,
            answer: g.keyTakeaways.join(' '),
          },
          {
            question: g.sections[0]?.heading
              ? `What should students know about ${g.sections[0].heading.replace(/^\d+\.\s*/, '')}?`
              : `How does this ${g.category.toLowerCase()} handbook help applicants?`,
            answer: g.sections[0]?.body ?? g.summary,
          },
          {
            question: g.sections[1]?.heading
              ? `What matters most regarding ${g.sections[1].heading.replace(/^\d+\.\s*/, '')}?`
              : 'Where can I verify official rules referenced in this handbook?',
            answer:
              g.sections[1]?.body ??
              'Cross-check every rule directly on official national ministry, accreditation register, and university admissions portals linked across StudyAbroadFinder.com.',
          },
        ],
      links: [
        { label: 'Knowledge Centre Hub', href: '/knowledge-centre' },
        ...g.relatedModuleLinks.map((l) => ({ label: l.label, href: l.to })),
      ],
    });
  }

  for (const g of EVERGREEN_GUIDES) {
    const pathUrl = `/guides/${g.slug}`;
    const gscOverride = getGscSeoOverride(pathUrl);
    const fallbackTitle = clampMeta(g.title, 62);
    const fallbackDesc = clampMeta(g.summary, 158);
    register(pathUrl, {
      canonicalPath: pathUrl,
      title: gscOverride?.title ?? fallbackTitle,
      description: gscOverride?.description ?? fallbackDesc,
      robots: 'index, follow',
      h1: gscOverride?.h1 ?? g.title,
      lead: g.summary,
      quickAnswer:
        gscOverride?.quickAnswer ??
        clampMeta(
          `${g.summary.split(/(?<=[.!?])\s+/)[0] ?? g.summary} Last verified ${g.lastVerifiedDate} against official national ministries and university portals.`,
          360
        ),
      dateModified: g.lastVerifiedDate,
      facts: [
        { label: 'Category', value: g.category },
        { label: 'Last Verified', value: g.lastVerifiedDate },
      ],
      faqs: gscOverride?.faqs ?? g.faqs.slice(0, 3),
      links: [
        { label: 'All 16 Official Guides', href: '/guides' },
        ...g.relatedModuleLinks.map((l) => ({ label: l.label, href: l.to })),
      ],
    });
  }

  // Curated Sitemap Routes
  const verifiedCountries = ALL_COUNTRIES.filter((c) => COUNTRIES_SEO_PATHS.has(c.id));
  const verifiedSlugs = new Set(verifiedCountries.map((c) => c.slug));
  const routeSlugs = new Set<string>();
  for (const orig of ['india', 'nigeria', 'pakistan', 'bangladesh']) {
    for (const dest of verifiedCountries) {
      if (orig !== dest.slug) routeSlugs.add(`${orig}-to-${dest.slug}`);
    }
  }
  const top30DestSlugs = [
    'usa', 'united-kingdom', 'canada', 'australia', 'germany', 'france',
    'netherlands', 'ireland', 'sweden', 'finland', 'norway', 'denmark',
    'switzerland', 'italy', 'spain', 'austria', 'belgium', 'poland',
    'czechia', 'hungary', 'portugal', 'japan', 'south-korea', 'singapore',
    'malaysia', 'united-arab-emirates', 'saudi-arabia', 'new-zealand', 'china', 'india',
  ];
  for (const orig of ['vietnam', 'brazil', 'china', 'philippines', 'ghana', 'kenya']) {
    for (const dest of top30DestSlugs) {
      if (orig !== dest && verifiedSlugs.has(dest)) routeSlugs.add(`${orig}-to-${dest}`);
    }
  }
  for (const extra of [
    'qatar-to-germany', 'qatar-to-new-zealand', 'qatar-to-ireland',
    'bangladesh-to-united-arab-emirates', 'philippines-to-japan', 'philippines-to-singapore',
    'pakistan-to-south-korea', 'pakistan-to-australia', 'india-to-spain',
    'india-to-germany', 'brazil-to-netherlands', 'pakistan-to-india',
  ]) {
    routeSlugs.add(extra);
  }

  for (const routeSlug of routeSlugs) {
    const parts = routeSlug.split('-to-');
    const origSlug = parts[0] || '';
    const destSlug = parts.slice(1).join('-to-') || '';
    const resolved = resolveRouteIntelligence(origSlug, destSlug, origSlug);
    if (!resolved) continue;
    const pathUrl = `/routes/${routeSlug}`;
    const fullDepth = COUNTRIES_SEO_PATHS.has(resolved.destination.id);
    const destFacts = buildCountrySeoSnippetFacts(resolved.destination);
    const gscOverride = getGscSeoOverride(pathUrl);
    const effectiveSeo =
      gscOverride ?? (fullDepth ? buildRouteProgrammaticSeo(resolved) : null);
    const routeOverride = ROUTE_SEO_OVERRIDES[routeSlug];
    register(pathUrl, {
      canonicalPath: pathUrl,
      title:
        effectiveSeo?.title ??
        routeOverride?.title ??
        `Study in ${resolved.destination.name} from ${resolved.origin.name} (2026): Total Cost, Visa Checklist & Post-Study Work Visa`,
      description:
        effectiveSeo?.description ??
        routeOverride?.description ??
        `Study in ${resolved.destination.name} from ${resolved.origin.name} (2026): ${destFacts?.pofShort ?? 'verified proof of funds'}, visa cost (${destFacts?.visaShort ?? 'official fee'}), ${destFacts?.workShort ?? 'work rights'} & ${destFacts?.pswShort ?? 'post-study work'}.`,
      robots: fullDepth ? 'index, follow' : 'noindex, follow',
      h1:
        effectiveSeo?.h1 ??
        routeOverride?.h1 ??
        `Study in ${resolved.destination.name} from ${resolved.origin.name} (2026): Total Cost, Visa Checklist & Post-Study Work Visa`,
      lead: resolved.rule.processingNote,
      quickAnswer: fullDepth ? effectiveSeo?.quickAnswer : undefined,
      facts: [
        { label: 'Visa Category', value: resolved.rule.visaCategoryName },
        ...(destFacts
          ? [
              { label: 'Proof of Funds', value: destFacts.pofShort },
              { label: 'Visa Fee', value: destFacts.visaShort },
              { label: 'Work Rights', value: destFacts.workShort },
            ]
          : []),
      ],
      faqs: fullDepth ? (effectiveSeo?.faqs ?? []) : [],
      links: [
        { label: `${resolved.destination.name} Country Guide`, href: `/countries/${resolved.destination.slug}` },
        { label: 'Student Visa Finder', href: '/visa' },
      ],
    });
  }

  // Global GPA / CGPA / Percentage Converter Hub + Matrix + 24 Programmatic Pair Pages
  register(GPA_HUB_SEO.path, {
    canonicalPath: GPA_HUB_SEO.path,
    title: GPA_HUB_SEO.title,
    description: GPA_HUB_SEO.description,
    robots: 'index, follow',
    h1: GPA_HUB_SEO.h1,
    lead: GPA_HUB_SEO.description,
    quickAnswer: GPA_HUB_SEO.quickAnswer,
    dateModified: '2026-12-29',
    facts: [
      { label: 'Grading Systems Supported', value: '10 major international scales' },
      { label: 'Calculator Modes', value: 'Converter + Semester GPA + Target Planner + Eligibility' },
      { label: 'Privacy', value: '100% client-side, zero uploads' },
    ],
    faqs: GPA_HUB_SEO.faqs,
    links: [
      { label: 'Global Grading Scales Comparison Matrix (10 Scales)', href: GPA_MATRIX_SEO.path },
      ...GPA_PAIR_PAGES.map((p) => ({ label: p.navLabel, href: p.path })),
      { label: '15 Free Study Abroad Calculators', href: '/tools' },
      { label: 'All 249 Countries', href: '/countries' },
      { label: 'Global Scholarships', href: '/scholarships' },
    ],
  });

  register(GPA_MATRIX_SEO.path, {
    canonicalPath: GPA_MATRIX_SEO.path,
    title: GPA_MATRIX_SEO.title,
    description: GPA_MATRIX_SEO.description,
    robots: 'index, follow',
    h1: GPA_MATRIX_SEO.h1,
    lead: GPA_MATRIX_SEO.description,
    quickAnswer: GPA_MATRIX_SEO.quickAnswer,
    dateModified: '2026-12-29',
    facts: [
      { label: 'Grading Systems Compared', value: '10 international university scales' },
      { label: 'Performance Tiers', value: 'First-Class, 2:1, 2:2, Pass, Fail' },
      { label: 'Method', value: 'Static published equivalence bands' },
    ],
    faqs: GPA_MATRIX_SEO.faqs,
    links: [
      { label: 'Global GPA Converter Hub (10 Scales)', href: '/gpa-converter' },
      ...GPA_PAIR_PAGES.slice(0, 8).map((p) => ({ label: p.navLabel, href: p.path })),
      { label: '15 Free Student Calculators', href: '/tools' },
    ],
  });

  for (const p of GPA_PAIR_PAGES) {
    register(p.path, {
      canonicalPath: p.path,
      title: p.title,
      description: p.description,
      robots: 'index, follow',
      h1: p.h1,
      lead: p.description,
      quickAnswer: p.quickAnswer,
      dateModified: '2026-12-29',
      facts: [
        { label: 'Conversion Pair', value: p.navLabel },
        { label: 'Reference Steps', value: `${p.tableSteps.length} benchmark scores` },
        { label: 'Method', value: 'Client-side formula estimate' },
      ],
      faqs: p.faqs,
      links: [
        { label: 'Global GPA Converter Hub (10 Scales)', href: '/gpa-converter' },
        { label: 'Compare All 10 Grading Scales', href: GPA_MATRIX_SEO.path },
        ...getRelatedGpaPairs(p.slug, 4).map((other) => ({ label: other.navLabel, href: other.path })),
        { label: '15 Free Student Calculators', href: '/tools' },
      ],
    });
  }

  return routes;
}

export function getSeoManifestSummary(routes: Record<string, PrerenderRouteEntry>) {
  let indexable = 0;
  let noindex = 0;
  for (const r of Object.values(routes)) {
    if (r.robots.startsWith('noindex')) noindex += 1;
    else indexable += 1;
  }
  return { total: indexable + noindex, indexable, noindex };
}
