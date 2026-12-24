import { ALL_COUNTRIES, COUNTRIES_BY_ID, getVerificationAuditStats } from '@/src/data/countries/registry';
import { VERIFIED_COURSES, VERIFIED_INSTITUTIONS, INSTITUTIONS_BY_ID } from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { CITY_LIVING_COSTS } from '@/src/data/studentLife/livingCostsAndWork';
import { KNOWLEDGE_GUIDES } from '@/src/data/postStudy/knowledgeCentre';
import { EVERGREEN_GUIDES } from '@/src/data/postStudy/evergreenGuides';
import { TIER_1_VISA_BY_COUNTRY_ID } from '@/src/data/immigration/visaRules';
import { PROOF_OF_FUNDS_BY_COUNTRY_ID } from '@/src/data/immigration/proofOfFunds';
import { resolveRouteIntelligence } from '@/src/data/visaRules';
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
      links: [
        { label: 'Study in Germany (2026)', href: '/countries/germany' },
        { label: 'Study in United States (2026)', href: '/countries/united-states' },
        { label: 'Study in United Kingdom (2026)', href: '/countries/united-kingdom' },
        { label: 'Study in Canada (2026)', href: '/countries/canada' },
      ],
    },
    {
      path: '/universities',
      title: `${VERIFIED_INSTITUTIONS.length} Verified Universities Worldwide — StudyAbroadFinder.com`,
      description: `Browse ${VERIFIED_INSTITUTIONS.length} officially accredited universities across global destinations with verified tuition, intake calendars, and accreditation links.`,
      h1: `Global Directory of ${VERIFIED_INSTITUTIONS.length} Verified Universities`,
      lead: `Inspect statutory accreditation authorities, official 2026–2027 international tuition fee schedules, and verified degree programmes across ${VERIFIED_INSTITUTIONS.length} universities.`,
      facts: [
        { label: 'Verified Institutions', value: String(VERIFIED_INSTITUTIONS.length) },
        { label: 'Verified Courses', value: String(VERIFIED_COURSES.length) },
      ],
      links: [
        { label: 'MIT Fees & Admissions', href: '/universities/mit' },
        { label: 'University of Cambridge', href: '/universities/university-of-cambridge' },
        { label: 'National Taiwan University', href: '/universities/national-taiwan-university' },
      ],
    },
    {
      path: '/courses',
      title: `${VERIFIED_COURSES.length} Official Degree Courses Worldwide — StudyAbroadFinder.com`,
      description: `Compare ${VERIFIED_COURSES.length} officially verified Bachelor’s, Master’s, MBA, and PhD degree programmes with international tuition and eligibility criteria.`,
      h1: `Official Degree Courses Catalog (${VERIFIED_COURSES.length} Programmes)`,
      lead: `Search accredited undergraduate and postgraduate degrees by field of study, tuition currency, English requirement, and intake cycle.`,
      facts: [{ label: 'Total Verified Courses', value: String(VERIFIED_COURSES.length) }],
      links: [
        { label: 'Browse Verified Universities', href: '/universities' },
        { label: 'Explore Scholarships', href: '/scholarships' },
      ],
    },
    {
      path: '/scholarships',
      title: `${VERIFIED_SCHOLARSHIPS.length} Global Study Abroad Scholarships (2026–2027) — StudyAbroadFinder.com`,
      description: `Explore ${VERIFIED_SCHOLARSHIPS.length} verified government, bilateral, and university fellowships with monthly stipend rates, eligibility, and official application links.`,
      h1: `Global Scholarship Finder (${VERIFIED_SCHOLARSHIPS.length} Verified Programmes)`,
      lead: `Verified government and institutional fellowships worldwide with official funding coverage, stipend values, and application deadlines.`,
      facts: [{ label: 'Verified Scholarships', value: String(VERIFIED_SCHOLARSHIPS.length) }],
      links: [
        { label: 'Fully Funded Scholarships', href: '/scholarships/fully-funded' },
        { label: 'Scholarship Eligibility Checker', href: '/scholarships/eligibility' },
      ],
    },
    {
      path: '/scholarships/fully-funded',
      title: 'Fully Funded Scholarships for International Students (2026–2027) — StudyAbroadFinder.com',
      description:
        'Verified full-tuition, stipend, healthcare, and airfare scholarships including Fulbright, Chevening, DAAD, MEXT, Erasmus Mundus, and Türkiye Bursları.',
      h1: 'Fully Funded Scholarships (Full Tuition & Stipend 2026–2027)',
      lead: 'Official government and multilateral fellowships covering tuition waivers, living stipends, health coverage, and international travel.',
      facts: [{ label: 'Funding Tier', value: 'Full Tuition + Living Stipend' }],
      links: [{ label: 'All 150 Scholarships', href: '/scholarships' }],
    },
    {
      path: '/scholarships/eligibility',
      title: 'Scholarship Eligibility Checker (2026–2027) — StudyAbroadFinder.com',
      description:
        'Match your degree level, citizenship, and target destination against official government and university scholarship eligibility rules.',
      h1: 'International Scholarship Eligibility Checker',
      lead: 'Filter verified fellowships by study level, nationality scope, GPA/academic threshold, and official nomination process.',
      facts: [{ label: 'Total Verified Awards', value: String(VERIFIED_SCHOLARSHIPS.length) }],
      links: [{ label: 'All Scholarships', href: '/scholarships' }],
    },
    {
      path: '/deadlines',
      title: '2026–2027 Admission & Scholarship Deadline Calendar — StudyAbroadFinder.com',
      description:
        'Track verified international university intake windows and major government scholarship submission deadlines across Fall and Spring 2026–2027 cycles.',
      h1: '2026–2027 Admission & Scholarship Deadlines',
      lead: 'Compare official Fall, Spring, UCAS, Common App, DAAD, Fulbright, MEXT, and university funding cutoff windows.',
      facts: [{ label: 'Academic Cycle', value: '2026–2027 Intakes' }],
      links: [
        { label: 'Universities Directory', href: '/universities' },
        { label: 'Scholarships Directory', href: '/scholarships' },
      ],
    },
    {
      path: '/compare',
      title: 'Compare Study Abroad Countries Side by Side (2026) — StudyAbroadFinder.com',
      description:
        'Side-by-side comparison of international tuition fees, statutory proof of funds, student visa charges, part-time work caps, and post-study work visas.',
      h1: 'Side-by-Side Study Destination Comparator (2026)',
      lead: 'Compare statutory tuition, living costs, financial proof thresholds, part-time work allowances, and post-graduation work rights across countries.',
      facts: [{ label: 'Destinations Available', value: `${COUNTRIES_SEO_PATHS.size} verified hubs` }],
      links: [{ label: 'All Countries', href: '/countries' }],
    },
    {
      path: '/tools',
      title: '15 Free Study Abroad Calculators & Budget Planners (2026) — StudyAbroadFinder.com',
      description:
        'Free client-side study abroad calculators for total 1–4 year budgets, visa proof of funds, German blocked account, GPA/CGPA conversion, and education loans.',
      h1: '15 Free Study Abroad Cost, Visa & GPA Calculators',
      lead: 'Calculate tuition and living budgets, check statutory embassy bank balance requirements, convert GPA/CGPA scales, and estimate post-study savings.',
      facts: [{ label: 'Interactive Calculators', value: '15 free client-side tools' }],
      links: [{ label: 'Proof of Funds Directory', href: '/visa/proof-of-funds' }],
    },
    {
      path: '/guides',
      title: '16 Evergreen Official-Source Study-Abroad Guides (2026) — StudyAbroadFinder.com',
      description:
        'In-depth official-source guides covering zero-tuition countries, APS & blocked accounts, post-study work visas, part-time wages, and credential evaluation.',
      h1: '16 Evergreen Official-Source Study-Abroad Guides',
      lead: 'Citation-backed reference guides built strictly from government ministries, national accreditation bodies, and immigration authorities.',
      facts: [{ label: 'Evergreen Guides', value: String(EVERGREEN_GUIDES.length) }],
      links: [{ label: 'Knowledge Centre', href: '/knowledge-centre' }],
    },
    {
      path: '/knowledge-centre',
      title: 'International Student Knowledge Centre (15 Handbooks) — StudyAbroadFinder.com',
      description:
        '15 structured student handbooks covering country selection, statutory accreditation checks, housing, student rights, healthcare, and visa compliance.',
      h1: 'International Student Knowledge Centre',
      lead: 'Practical step-by-step handbooks for choosing accredited universities, verifying visa financial rules, and understanding student rights.',
      facts: [{ label: 'Handbook Guides', value: String(KNOWLEDGE_GUIDES.length) }],
      links: [{ label: 'Evergreen Official Guides', href: '/guides' }],
    },
    {
      path: '/data-audit',
      title: 'Live Launch Readiness, 249-Country Data Audit & Link Health — StudyAbroadFinder.com',
      description:
        'Inspect live verification audit coverage across 249 ISO-3166 countries, 350 universities, 700 courses, 150 scholarships, and weekly automated link health checks.',
      h1: 'Live Verification Audit & Weekly Link Health Console',
      lead: 'Public transparency dashboard auditing every government regulator, accreditation register, university portal, and immigration URL across 249 countries.',
      facts: [
        { label: 'Countries Audited', value: `${stats.total} ISO-3166 jurisdictions` },
        { label: 'Verified Institutions & Courses', value: `${VERIFIED_INSTITUTIONS.length} universities · ${VERIFIED_COURSES.length} courses` },
      ],
      links: [{ label: 'Verification Methodology', href: '/methodology' }],
    },
    {
      path: '/about',
      title: 'About StudyAbroadFinder.com — Independent Higher Education Reference',
      description:
        'An independent, public-information global higher education index built with zero agency gatekeeping and zero invented statistics.',
      h1: 'About StudyAbroadFinder.com',
      lead: 'Independent non-commercial public directory linking international students directly to official education regulators, accredited universities, scholarships, and student visa rules.',
      facts: [
        { label: 'Scope', value: 'Public reference only (non-agency, zero logins)' },
        { label: 'Contact', value: 'info@studyabroadfinder.com' },
      ],
      links: [
        { label: 'Verification Methodology', href: '/methodology' },
        { label: 'Live Data Audit', href: '/data-audit' },
      ],
    },
    {
      path: '/methodology',
      title: 'Verification Methodology & Evidence Standards — StudyAbroadFinder.com',
      description:
        'How StudyAbroadFinder.com classifies Tier 1, Tier 2, and Tier 3 jurisdictions, audits external official links weekly, and guards against fabricated metrics.',
      h1: 'Verification Methodology & Evidence Standards',
      lead: 'Strict source hierarchy prioritizing national immigration ministries, statutory accreditation registers, and university tuition schedules, audited weekly.',
      facts: [
        { label: 'Priority Tiers', value: 'Tier 1 (20), Tier 2 (110), Tier 3 (119)' },
        { label: 'Link Health Pipeline', value: 'Weekly automated Node.js verification audit' },
      ],
      links: [
        { label: 'Live Data Audit', href: '/data-audit' },
        { label: 'About Us', href: '/about' },
      ],
    },
    {
      path: '/privacy-policy',
      title: 'Privacy Policy — StudyAbroadFinder.com',
      description:
        'How StudyAbroadFinder.com protects visitor privacy with zero user accounts, minimal browser storage, and transparent Google AdSense disclosures.',
      h1: 'Privacy Policy',
      lead: 'Zero user accounts, zero document uploads, and client-side calculator execution with transparent cookie and advertising disclosures.',
      facts: [{ label: 'Account Requirement', value: 'None — 100% public read-only access' }],
      links: [{ label: 'Terms of Use', href: '/terms-of-use' }],
    },
    {
      path: '/terms-of-use',
      title: 'Terms of Use — StudyAbroadFinder.com',
      description:
        'Terms of use and public informational disclaimers governing StudyAbroadFinder.com.',
      h1: 'Terms of Use',
      lead: 'Informational scope, third-party official government and university portal attribution, and non-legal disclaimer.',
      facts: [{ label: 'Advisory Scope', value: 'Public reference only — not legal or immigration advice' }],
      links: [{ label: 'Privacy Policy', href: '/privacy-policy' }],
    },
    {
      path: '/affiliate-disclosure',
      title: 'Advertising & Affiliate Disclosure — StudyAbroadFinder.com',
      description:
        'Editorial independence, Google AdSense placement governance, and non-commercial ranking policy on StudyAbroadFinder.com.',
      h1: 'Advertising & Affiliate Disclosure',
      lead: 'StudyAbroadFinder.com never accepts payment to alter university facts, scholarship eligibility, or statutory immigration benchmarks.',
      facts: [{ label: 'Editorial Policy', value: 'Strict separation between advertising and verified data' }],
      links: [{ label: 'Methodology', href: '/methodology' }],
    },
    {
      path: '/contact',
      title: 'Contact & Corrections — StudyAbroadFinder.com',
      description:
        'Contact StudyAbroadFinder.com for official regulator updates, university tuition corrections, or privacy inquiries.',
      h1: 'Contact & Official Corrections Desk',
      lead: 'Accredited institutions, ministries, and users can submit official link updates or data corrections to info@studyabroadfinder.com.',
      facts: [{ label: 'Official Email', value: 'info@studyabroadfinder.com' }],
      links: [{ label: 'Live Data Audit', href: '/data-audit' }],
    },
  ];

  for (const page of corePages) {
    const gscOverride = getGscSeoOverride(page.path);
    const effectiveH1 = gscOverride?.h1 ?? page.h1;
    register(page.path, {
      canonicalPath: page.path,
      title: gscOverride?.title ?? page.title,
      description: gscOverride?.description ?? page.description,
      robots: 'index, follow',
      h1: effectiveH1,
      lead: page.lead,
      quickAnswer: gscOverride?.quickAnswer,
      facts: page.facts,
      faqs: gscOverride?.faqs ?? [],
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
        ...(gscOverride
          ? [
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: gscOverride.faqs.map((faq) => ({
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

  for (const mod of CORE_MODULES) {
    if (routes[mod.path]) continue;
    const gscOverride = getGscSeoOverride(mod.path);
    const effectiveH1 = gscOverride?.h1 ?? mod.title;
    register(mod.path, {
      canonicalPath: mod.path,
      title: gscOverride?.title ?? `${mod.title} (2026) — StudyAbroadFinder.com`,
      description:
        gscOverride?.description ??
        `${mod.shortDescription} Official citation-backed directory covering 50 full-depth verified destinations and global education benchmarks.`,
      robots: 'index, follow',
      h1: effectiveH1,
      lead: mod.shortDescription,
      quickAnswer: gscOverride?.quickAnswer,
      facts: [
        { label: 'Module Category', value: mod.category },
        { label: 'Verified Core Destinations', value: `${COUNTRIES_SEO_PATHS.size} countries` },
      ],
      faqs: gscOverride?.faqs ?? [],
      links: [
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
        ...(gscOverride
          ? [
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: gscOverride.faqs.map((faq) => ({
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
      links: [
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
  for (const g of KNOWLEDGE_GUIDES) {
    const pathUrl = `/knowledge-centre/${g.slug}`;
    const gscOverride = getGscSeoOverride(pathUrl);
    register(pathUrl, {
      canonicalPath: pathUrl,
      title: gscOverride?.title ?? `${g.title} — StudyAbroadFinder.com`,
      description: gscOverride?.description ?? g.summary,
      robots: 'index, follow',
      h1: gscOverride?.h1 ?? g.title,
      lead: g.summary,
      quickAnswer: gscOverride?.quickAnswer,
      facts: [
        { label: 'Category', value: g.category },
        { label: 'Reading Time', value: `${g.readingTimeMinutes} min` },
      ],
      faqs: gscOverride?.faqs ?? [],
      links: g.relatedModuleLinks.map((l) => ({ label: l.label, href: l.to })),
    });
  }

  for (const g of EVERGREEN_GUIDES) {
    const pathUrl = `/guides/${g.slug}`;
    const gscOverride = getGscSeoOverride(pathUrl);
    register(pathUrl, {
      canonicalPath: pathUrl,
      title: gscOverride?.title ?? `${g.title} — StudyAbroadFinder.com`,
      description: gscOverride?.description ?? g.summary,
      robots: 'index, follow',
      h1: gscOverride?.h1 ?? g.title,
      lead: g.summary,
      quickAnswer: gscOverride?.quickAnswer,
      facts: [
        { label: 'Category', value: g.category },
        { label: 'Last Verified', value: g.lastVerifiedDate },
      ],
      faqs: gscOverride?.faqs ?? g.faqs.slice(0, 3),
      links: g.relatedModuleLinks.map((l) => ({ label: l.label, href: l.to })),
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
    'united-states', 'united-kingdom', 'canada', 'australia', 'germany', 'france',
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
