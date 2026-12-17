import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { LANGUAGE_RULES } from '@/src/data/immigration/languageRules';
import {
  PROOF_OF_FUNDS_BY_COUNTRY_ID,
  TIER_1_VISA_BY_COUNTRY_ID,
  type ResolvedRouteIntelligence,
} from '@/src/data/visaRules';
import { STUDENT_WORK_RIGHTS } from '@/src/data/studentLife/livingCostsAndWork';
import { POST_STUDY_WORK_RECORDS } from '@/src/data/postStudy/postStudyWork';
import { PR_CITIZENSHIP_PATHWAYS } from '@/src/data/postStudy/prCitizenshipAndFamily';
import type { CountryFaqItem, CountryRecord } from '@/src/types/education';

export const TOP_ORIGIN_ROUTE_TARGETS: Array<{ id: string; slug: string; name: string }> = [
  { id: 'IN', slug: 'india', name: 'India' },
  { id: 'NG', slug: 'nigeria', name: 'Nigeria' },
  { id: 'PK', slug: 'pakistan', name: 'Pakistan' },
  { id: 'BD', slug: 'bangladesh', name: 'Bangladesh' },
  { id: 'VN', slug: 'vietnam', name: 'Vietnam' },
  { id: 'PH', slug: 'philippines', name: 'Philippines' },
  { id: 'BR', slug: 'brazil', name: 'Brazil' },
  { id: 'AE', slug: 'united-arab-emirates', name: 'UAE' },
  { id: 'CN', slug: 'china', name: 'China' },
  { id: 'KR', slug: 'south-korea', name: 'South Korea' },
];

const LANGUAGE_BY_COUNTRY_ID = Object.fromEntries(
  LANGUAGE_RULES.map((rule) => [rule.countryId, rule])
);

const WORK_RIGHTS_BY_COUNTRY_ID = Object.fromEntries(
  STUDENT_WORK_RIGHTS.map((rule) => [rule.countryId, rule])
);

const PSW_BY_COUNTRY_ID = Object.fromEntries(
  POST_STUDY_WORK_RECORDS.map((rec) => [rec.countryId, rec])
);

const PR_BY_COUNTRY_ID = Object.fromEntries(
  PR_CITIZENSHIP_PATHWAYS.map((rec) => [rec.countryId, rec])
);

/**
 * Generates 6–8 factual People-Also-Ask (PAA) questions and answers for a verified country
 * using only verified dataset records (zero fabricated fees, quotas, or pass rates).
 */
export function buildCountryPaaFaqs(country: CountryRecord): CountryFaqItem[] {
  const visa = TIER_1_VISA_BY_COUNTRY_ID[country.id];
  const pof = PROOF_OF_FUNDS_BY_COUNTRY_ID[country.id];
  const lang = LANGUAGE_BY_COUNTRY_ID[country.id];
  const work = WORK_RIGHTS_BY_COUNTRY_ID[country.id];
  const psw = PSW_BY_COUNTRY_ID[country.id];
  const pr = PR_BY_COUNTRY_ID[country.id];
  const scholarships = VERIFIED_SCHOLARSHIPS.filter((s) => s.countryId === country.id);

  if (country.verificationStatus !== 'OFFICIALLY_VERIFIED') {
    const baseline: CountryFaqItem[] = [
      {
        question: `How can international students verify universities in ${country.name}?`,
        answer: `Consult the national education authority (${country.educationRegulator.name}) before applying or paying tuition deposits. Detailed course and visa thresholds for ${country.name} are marked Awaiting Official Verification under our zero-fabrication policy.`,
      },
      {
        question: `Where do I check official ${country.name} student visa requirements?`,
        answer: `All student entry rules, fees, and financial thresholds must be verified directly with ${country.immigrationAuthority.name}.`,
      },
      {
        question: `Can I check origin-to-${country.name} student visa routes?`,
        answer: `Yes. Use the StudyAbroadFinder.com route selector to inspect passport nationality, country of current residence, and destination baseline rules for ${country.name}.`,
      },
      {
        question: `What currency, tuition policy, and qualification recognition rules apply in ${country.name}?`,
        answer: `Local currency is ${country.currencyCode} (${country.currencySymbol}). Confirm institutional tuition schedules, degree equivalency, and credit transfer directly with ${country.educationRegulator.name} and your home-country ENIC-NARIC / WES recognition center.`,
      },
    ];
    const seenUnverified = new Set<string>();
    const combinedUnverified: CountryFaqItem[] = [];
    for (const item of [...country.faqs, ...baseline]) {
      const key = item.question.toLowerCase().slice(0, 40);
      if (!seenUnverified.has(key)) {
        seenUnverified.add(key);
        combinedUnverified.push(item);
      }
    }
    return combinedUnverified.slice(0, 6);
  }

  const generated: CountryFaqItem[] = [
    {
      question: `How much does it cost to study in ${country.name} for international students in 2026–2027?`,
      answer: `${country.tuitionOverview.summary} Currency used is ${country.currencyCode} (${country.currencySymbol}). Always confirm final per-credit fees on the admitting university's official tuition schedule.`,
    },
    {
      question: `What are the ${country.name} student visa requirements and official application fees?`,
      answer: visa
        ? `International students apply under the ${visa.visaSubclassOrName} (${visa.visaFeeLocal}) via ${country.immigrationAuthority.name}. Mandatory requirements include: ${visa.healthInsuranceRequirement}`
        : `${country.visaSummary.summary} Official portal oversight is managed by ${country.immigrationAuthority.name}.`,
    },
    {
      question: `How much bank balance or proof of funds is required for a ${country.name} student visa?`,
      answer: pof
        ? `Under the ${pof.schemeName}, the statutory minimum financial threshold is ${pof.officialMinimumLabel}. Holding rule: ${pof.holdingPeriodRule}`
        : `Verify current living-maintenance thresholds directly with ${country.immigrationAuthority.name} (${country.currencyCode}).`,
    },
    {
      question: `Can I study in ${country.name} without IELTS, and what are the English requirements?`,
      answer: lang
        ? `Standard benchmarks: IELTS Academic (${lang.ieltsAcademic}), TOEFL iBT (${lang.toeflIbt}), PTE Academic (${lang.pteAcademic}). Medium of Instruction (MOI) waiver status: ${lang.moiWaiverAccepted} — ${lang.moiWaiverPolicy}`
        : `${country.educationSystem.summary} Official English or national-language proficiency requirements are set individually by accredited institutions under ${country.educationRegulator.name}.`,
    },
    {
      question: `How many hours can international students work part-time in ${country.name}?`,
      answer: work
        ? `${work.termTimeHoursLimit} During official breaks: ${work.vacationWorkRules} Wage reference: ${work.minimumWageReference}.`
        : country.workRights.summary,
    },
    {
      question: `What post-study work visa options are available after graduating in ${country.name}?`,
      answer: psw
        ? `Graduates may apply for the ${psw.permitName} (validity: ${psw.validityDuration}; official fee: ${psw.officialFee}). Coverage summary: ${psw.validityByLevelSummary}`
        : country.postStudyWork.summary,
    },
    {
      question: `What are the Permanent Residency (PR) and long-term pathways in ${country.name}?`,
      answer: pr
        ? `Statutory PR track: ${pr.qualifyingPrResidenceDuration}. Student residence credit rule: ${pr.studentResidenceCreditRule} Citizenship track: ${pr.citizenshipQualifyingDuration}.`
        : country.prPathways.summary,
    },
  ];

  if (scholarships.length > 0) {
    const names = scholarships.slice(0, 4).map((s) => `${s.name} (${s.fundingType.replace('_', ' ')})`);
    generated.push({
      question: `Are there government or university scholarships to study in ${country.name} in 2026–2027?`,
      answer: `Yes. Verified awards indexed for ${country.name} include ${names.join(', ')}. Review exact nationality and deadline rules on each scholarship detail page before applying.`,
    });
  }

  // Append curated country.faqs first if distinct, keeping 6-8 clean PAA entries
  const seen = new Set<string>();
  const combined: CountryFaqItem[] = [];
  for (const item of [...country.faqs, ...generated]) {
    const key = item.question.toLowerCase().slice(0, 40);
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(item);
    }
  }
  return combined.slice(0, 8);
}

/**
 * Generates factual People-Also-Ask FAQs for an Origin-to-Destination student visa route.
 */
export function buildRoutePaaFaqs(resolved: ResolvedRouteIntelligence): CountryFaqItem[] {
  const { origin, destination, residence, rule, tier1Profile, proofOfFunds } = resolved;
  const work = WORK_RIGHTS_BY_COUNTRY_ID[destination.id];
  const psw = PSW_BY_COUNTRY_ID[destination.id];

  return [
    {
      question: `What student visa do ${origin.name} citizens need to study in ${destination.name}?`,
      answer: tier1Profile
        ? `${origin.name} nationals apply for the ${tier1Profile.visaSubclassOrName} (${tier1Profile.visaFeeLocal}) administered by ${destination.immigrationAuthority.name}.`
        : `${rule.visaCategoryName}. Always confirm visa requirements via ${destination.immigrationAuthority.name}.`,
    },
    {
      question: `How much bank balance is required for ${origin.name} students applying to ${destination.name}?`,
      answer: proofOfFunds
        ? `${proofOfFunds.schemeName}: ${proofOfFunds.officialMinimumLabel}. Holding rule: ${proofOfFunds.holdingPeriodRule} Sponsor rules: ${proofOfFunds.sponsorRules}`
        : rule.financialRequirementNote,
    },
    {
      question: `Does applying from ${residence.name} instead of ${origin.name} change the student visa process?`,
      answer: rule.processingNote,
    },
    {
      question: `Can ${origin.name} students work part-time while studying in ${destination.name}?`,
      answer: work
        ? `${work.termTimeHoursLimit} Holiday allowance: ${work.vacationWorkRules}`
        : rule.workPermissionNote,
    },
    {
      question: `What post-study work permit is available in ${destination.name} after graduation?`,
      answer: psw
        ? `${psw.permitName} (${psw.validityDuration}). ${psw.guaranteeNotice}`
        : destination.postStudyWork.summary,
    },
  ];
}
