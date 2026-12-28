import type { GscPageSeoOverride, SeoFaqItem } from '@/src/data/seoOverrides';
import type {
  CityLivingCostRecord,
  CountryRecord,
  CourseRecord,
  InstitutionRecord,
  ScholarshipRecord,
} from '@/src/types/education';
import {
  PROOF_OF_FUNDS_BY_COUNTRY_ID,
  TIER_1_VISA_BY_COUNTRY_ID,
  type ResolvedRouteIntelligence,
} from '@/src/data/visaRules';
import { STUDENT_WORK_RIGHTS } from '@/src/data/studentLife/livingCostsAndWork';
import { POST_STUDY_WORK_RECORDS } from '@/src/data/postStudy/postStudyWork';
import { PR_CITIZENSHIP_PATHWAYS } from '@/src/data/postStudy/prCitizenshipAndFamily';
import { buildCountrySeoSnippetFacts } from '@/src/lib/quickFactsBuilder';
import { isFullDepthVerifiedCountry } from '@/src/lib/seo';

const WORK_RIGHTS_BY_COUNTRY_ID = Object.fromEntries(
  STUDENT_WORK_RIGHTS.map((r) => [r.countryId, r])
);

const PSW_BY_COUNTRY_ID = Object.fromEntries(
  POST_STUDY_WORK_RECORDS.map((r) => [r.countryId, r])
);

const PR_BY_COUNTRY_ID = Object.fromEntries(
  PR_CITIZENSHIP_PATHWAYS.map((r) => [r.countryId, r])
);

const TITLE_MIN = 55;
const TITLE_MAX = 62;
const DESC_MIN = 140;
const DESC_MAX = 158;
const QA_WORDS_MIN = 40;
const QA_WORDS_MAX = 60;

function cleanText(input: string): string {
  return String(input ?? '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .trim();
}

function stripTrailingPunctuation(input: string): string {
  return input.replace(/[\s,;:/–—\-(&|]+$/g, '').trim();
}

function countWords(input: string): number {
  const cleaned = cleanText(input);
  if (!cleaned) return 0;
  return cleaned.split(' ').filter(Boolean).length;
}

const DANGLING_WORDS_RE = /\s+(?:and|or|of|in|for|at|to|the|with|including|plus|on|by|a|an|&|via|from|under|as|into|its|their)$/i;

function stripTrailingStopWords(input: string): string {
  let out = stripTrailingPunctuation(input);
  for (let i = 0; i < 3; i++) {
    const next = stripTrailingPunctuation(out.replace(DANGLING_WORDS_RE, ''));
    if (next === out) break;
    out = next;
  }
  return out;
}

function truncateAtWord(input: string, maxLen: number): string {
  const text = cleanText(input);
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen + 1);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > Math.floor(maxLen * 0.4) ? slice.slice(0, lastSpace) : text.slice(0, maxLen);
  return stripTrailingStopWords(cut);
}

function stripParenthetical(name: string): string {
  return cleanText(name.replace(/\s*\([^)]*\)/g, ' '));
}

function extractParenAcronym(name: string): string | null {
  const match = name.match(/\(([A-Z][A-Z0-9&\-]{1,10})\)/);
  return match ? match[1] : null;
}

function shortenLabel(raw: string, maxLen: number, preferAcronymWhenLong = false): string {
  let s = cleanText(raw);
  if (s.length <= maxLen) return s;

  const acronym = extractParenAcronym(s);
  if (preferAcronymWhenLong && acronym && acronym.length <= maxLen && acronym.length >= 2) {
    return acronym;
  }

  const noParen = stripParenthetical(s);
  if (noParen.length <= maxLen && noParen.length >= 3) return noParen;

  const abbreviated = noParen
    .replace(/\bUniversity of\b/gi, 'Univ. of')
    .replace(/\bUniversity\b/gi, 'Univ.')
    .replace(/\bInstitute of Technology\b/gi, 'Inst. of Tech')
    .replace(/\bInstitute of\b/gi, 'Inst. of')
    .replace(/\bNational University\b/gi, 'Nat. Univ.')
    .replace(/\bTechnology\b/gi, 'Tech')
    .replace(/\bInternational\b/gi, 'Intl.')
    .replace(/\bManagement\b/gi, 'Mgmt.')
    .replace(/\bEngineering\b/gi, 'Eng.')
    .replace(/\bComputer Science\b/gi, 'CS')
    .replace(/\bData Science\b/gi, 'Data Sci.')
    .replace(/\bArtificial Intelligence\b/gi, 'AI')
    .replace(/\bPublic Health\b/gi, 'Pub. Health')
    .replace(/\bScholarship(?:s)?\b/gi, 'Award')
    .replace(/\bFellowship(?:s)?\b/gi, 'Grant')
    .replace(/\bProgramme(?:s)?\b/gi, 'Prog.')
    .replace(/\bProgram(?:s)?\b/gi, 'Prog.')
    .replace(/\s+and\s+/gi, ' & ');

  if (abbreviated.length <= maxLen && abbreviated.length >= 3) return cleanText(abbreviated);
  if (acronym && acronym.length <= maxLen && acronym.length >= 2 && maxLen <= 18) return acronym;

  return truncateAtWord(abbreviated, maxLen);
}

function shortenDegree(degreeLevel: string, awardType: string): string {
  const award = stripParenthetical(awardType || '').split('/')[0]?.trim() || '';
  if (award && award.length <= 8) return award;
  const lvl = degreeLevel.toLowerCase();
  if (lvl.includes('bachelor') || lvl.includes('undergraduate')) return 'BSc';
  if (lvl.includes('master') || lvl.includes('postgraduate')) return 'MSc';
  if (lvl.includes('doctor') || lvl.includes('phd')) return 'PhD';
  if (lvl.includes('mba')) return 'MBA';
  if (lvl.includes('diploma')) return 'Diploma';
  return truncateAtWord(degreeLevel, 10);
}

function cleanCourseShortTitle(title: string, degreeShort: string): string {
  let t = stripParenthetical(title);
  const esc = degreeShort.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  t = t.replace(new RegExp(`^${esc}\\.?\\s*(?:in\\s+|of\\s+)?`, 'i'), '');
  t = t.replace(
    /^(?:Bachelor|Master|Doctor|Ph\.?\s*D\.?|M\.?\s*Sc\.?|B\.?\s*Sc\.?|M\.?\s*S\.?|B\.?\s*S\.?|M\.?\s*Eng\.?|B\.?\s*Eng\.?|M\.?\s*Tech\.?|B\.?\s*Tech\.?|M\.?\s*A\.?|B\.?\s*A\.?|LL\.?\s*M\.?|LL\.?\s*B\.?|M\.?\s*B\.?\s*A\.?|B\.?\s*B\.?\s*A\.?|M\.?\s*Phil\.?|B\.?\s*Com\.?|M\.?\s*Com\.?|M\.?\s*P\.?\s*H\.?|B\.?\s*E\.?|M\.?\s*E\.?|B\.?\s*Arch\.?|M\.?\s*Arch\.?)\s+(?:of\s+Science\s+in\s+|of\s+Arts\s+in\s+|of\s+Engineering\s+in\s+|of\s+Philosophy\s+in\s+|of\s+Laws\s+in\s+|of\s+|in\s+)?/i,
    ''
  );
  t = t.replace(/^(?:in|of)\s+/i, '');
  const cleaned = cleanText(t);
  if (cleaned && cleaned.toLowerCase() === degreeShort.toLowerCase()) return '';
  return cleaned || stripParenthetical(title);
}

function formatInstitutionType(publicOrPrivate: string, institutionType: string): string {
  const ownership = cleanText(publicOrPrivate).toLowerCase();
  const type = cleanText(institutionType).toLowerCase();
  if (!type) return ownership || 'accredited institution';
  if (type.startsWith(ownership)) return type;
  if (ownership.includes(type)) return ownership;
  return `${ownership} ${type}`.trim();
}

function canAppendPad(base: string, pad: string): boolean {
  const trimmedPad = pad.trimStart();
  if (trimmedPad.startsWith(':') && base.includes(':')) return false;
  if (trimmedPad.startsWith('|') && base.includes('|')) return false;
  if (trimmedPad.startsWith('—') && base.includes('—')) return false;
  const baseLower = base.toLowerCase();
  const tokens = pad
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length >= 3);
  return tokens.every((tok) => !new RegExp(`\\b${tok}\\b`, 'i').test(baseLower));
}

function fitTitle(candidates: string[], padWords: string[]): string {
  const cleaned = candidates.map((c) => cleanText(c)).filter(Boolean);
  for (const c of cleaned) {
    if (c.length >= TITLE_MIN && c.length <= TITLE_MAX) return c;
  }

  const allPads = [
    ...padWords,
    ': Tuition, Entry & Deadlines',
    ' | Fees & Entry Requirements',
    ' — Tuition & Visa Guide',
    ': Eligibility & Fees',
    ' | Admissions & Aid',
    ' — Complete Overview',
    ' | Official Details',
    ' & Scholarships',
    ' Requirements',
    ' Eligibility',
    ' Admissions',
    ' Deadlines',
    ' Overview',
    ' Details',
    ' (2026–2027)',
    ' Guide',
  ];

  // Try expanding any short candidate cleanly without repeating words
  const underMax = cleaned.filter((c) => c.length < TITLE_MIN).sort((a, b) => b.length - a.length);
  for (const base of underMax) {
    for (const pad of allPads) {
      if (!canAppendPad(base, pad)) continue;
      const next = cleanText(`${base}${pad}`);
      if (next.length >= TITLE_MIN && next.length <= TITLE_MAX) return next;
    }
    let grown = base;
    for (const pad of allPads) {
      if (grown.length >= TITLE_MIN) break;
      if (!canAppendPad(grown, pad)) continue;
      const attempt = cleanText(`${grown}${pad}`);
      if (attempt.length <= TITLE_MAX) grown = attempt;
    }
    if (grown.length >= TITLE_MIN && grown.length <= TITLE_MAX) return grown;
  }

  // Try shortening any over-max candidate cleanly, then padding without repetition
  const overMax = cleaned.filter((c) => c.length > TITLE_MAX).sort((a, b) => a.length - b.length);
  for (const base of overMax) {
    const cut = truncateAtWord(base, TITLE_MAX);
    if (cut.length >= TITLE_MIN && cut.length <= TITLE_MAX) return cut;
    for (const pad of allPads) {
      const trimmed = truncateAtWord(base, TITLE_MAX - pad.length);
      if (!canAppendPad(trimmed, pad)) continue;
      const refit = cleanText(`${trimmed}${pad}`);
      if (refit.length >= TITLE_MIN && refit.length <= TITLE_MAX) return refit;
    }
  }

  // Final deterministic fallback strictly in [55, 62]
  const seed = underMax[0] ?? overMax[0] ?? cleaned[0] ?? 'Study Abroad Guide 2026';
  let result = seed.length > TITLE_MAX ? truncateAtWord(seed, TITLE_MAX) : seed;
  for (const pad of allPads) {
    if (result.length >= TITLE_MIN) break;
    if (!canAppendPad(result, pad)) continue;
    const candidate = cleanText(`${result}${pad}`);
    if (candidate.length <= TITLE_MAX) result = candidate;
  }
  return result.length > TITLE_MAX ? truncateAtWord(result, TITLE_MAX) : result;
}

function fitDescription(base: string, fillers: string[]): string {
  let text = cleanText(base);
  if (text && !/[.!?]$/.test(text)) text += '.';

  for (const raw of fillers) {
    if (text.length >= DESC_MIN) break;
    const f = cleanText(raw);
    if (!f) continue;
    if (text.toLowerCase().includes(f.toLowerCase())) continue;
    const sep = text ? ' ' : '';
    const suffix = /[.!?]$/.test(f) ? f : `${f}.`;
    const attempt = `${text}${sep}${suffix}`;
    if (attempt.length <= DESC_MAX) {
      text = attempt;
    } else if (text.length < DESC_MIN) {
      const trimmed = truncateAtWord(f, DESC_MAX - text.length - 2);
      if (trimmed.length >= 12) {
        const joined = `${text}${sep}${trimmed}.`;
        if (joined.length <= DESC_MAX) text = joined;
      }
    }
  }

  if (text.length > DESC_MAX) {
    const cut = stripTrailingStopWords(truncateAtWord(text, DESC_MAX - 1));
    text = cut.endsWith('.') ? cut : `${cut}.`;
  }

  const safetyFillers = [
    'Verify official portal links and requirements for 2026.',
    'Check official 2026–2027 guidance before applying.',
    'Free independent reference.',
    'Updated 2026.',
  ];
  for (const sf of safetyFillers) {
    if (text.length >= DESC_MIN) break;
    const attempt = `${text} ${sf}`;
    if (attempt.length <= DESC_MAX) text = attempt;
  }

  while (text.length < DESC_MIN) {
    const add = ' Official links included.';
    if (text.length + add.length <= DESC_MAX) text += add;
    else {
      const tail = ' Official 2026 guide.';
      text = stripTrailingStopWords(text.slice(0, DESC_MAX - tail.length)) + '.' + tail;
      break;
    }
  }

  if (text.length > DESC_MAX) {
    text = `${stripTrailingStopWords(truncateAtWord(text, DESC_MAX - 1))}.`;
  }
  return text;
}

function fitQuickAnswer(coreSentences: string[], extraSentences: string[]): string {
  const cleanCore = coreSentences.map((s) => cleanText(s)).filter(Boolean);
  const ensurePeriod = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`);

  const parts: string[] = [];
  for (const s of cleanCore) {
    const p = ensurePeriod(s);
    const nextWords = countWords([...parts, p].join(' '));
    if (nextWords <= QA_WORDS_MAX) {
      parts.push(p);
    } else if (parts.length === 0 || countWords(parts.join(' ')) < QA_WORDS_MIN) {
      const remaining = QA_WORDS_MAX - countWords(parts.join(' '));
      if (remaining >= 6) {
        const words = p.split(' ').slice(0, remaining);
        parts.push(ensurePeriod(stripTrailingPunctuation(words.join(' '))));
      }
      break;
    } else {
      break;
    }
  }

  const extras = [
    ...extraSentences,
    'Always verify current fee schedules, intake dates, and legal requirements directly on the official authority portal before submitting any application or payment.',
    'Policies can vary by citizenship, study level, and academic year, so confirm every condition against official institutional guidance prior to applying.',
  ];

  for (const raw of extras) {
    const current = countWords(parts.join(' '));
    if (current >= QA_WORDS_MIN) break;
    const p = ensurePeriod(cleanText(raw));
    if (!p) continue;
    const nextWords = countWords([...parts, p].join(' '));
    if (nextWords <= QA_WORDS_MAX) {
      parts.push(p);
    } else {
      const allow = QA_WORDS_MAX - current;
      if (allow >= 5) {
        const trimmedWords = p.split(' ').slice(0, allow);
        parts.push(ensurePeriod(stripTrailingPunctuation(trimmedWords.join(' '))));
      }
      break;
    }
  }

  let out = cleanText(parts.join(' '));
  let words = out.split(' ').filter(Boolean);
  if (words.length > QA_WORDS_MAX) {
    words = words.slice(0, QA_WORDS_MAX);
    out = ensurePeriod(stripTrailingPunctuation(words.join(' ')));
  }
  if (countWords(out) < QA_WORDS_MIN) {
    const pad = 'Confirm official requirements, currency details, and deadlines directly with the authority before applying.'.split(' ');
    const needed = Math.min(QA_WORDS_MIN - countWords(out) + 2, pad.length);
    out = ensurePeriod(`${stripTrailingPunctuation(out)} ${pad.slice(0, needed).join(' ')}`);
  }
  return out;
}

function formatFundingTypeLabel(fundingType: ScholarshipRecord['fundingType']): string {
  if (fundingType === 'FULLY_FUNDED') return 'fully funded';
  if (fundingType === 'PARTIALLY_FUNDED') return 'partially funded';
  return 'tuition discount';
}

function cleanTuitionStatusNote(fee: string, currency: string): string {
  const lower = fee.toLowerCase();
  const isUnknown =
    !fee.trim() ||
    lower.includes('check official') ||
    lower.includes('tbd') ||
    lower.includes('varies') ||
    lower.includes('verify') ||
    lower.includes('not published') ||
    lower.includes('awaiting');
  if (isUnknown) {
    return `${fee ? `${cleanText(fee)} (${currency})` : `Not specified in directory (${currency})`} — check the official university prospectus for confirmed fees.`;
  }
  return `${cleanText(fee)} (currency: ${currency}). Confirm the latest academic-year schedule on the official prospectus.`;
}

function formatShortFaqAnswer(text: string, maxChars = 420): string {
  const c = cleanText(text);
  if (c.length <= maxChars) return /[.!?]$/.test(c) ? c : `${c}.`;
  return `${truncateAtWord(c, maxChars - 1)}.`;
}

/**
 * 1. Verified Full-Depth Countries (/countries/:slug)
 * Returns null for non-full-depth / noindex countries so no programmatic FAQ bloat is emitted.
 */
export function buildCountryProgrammaticSeo(country: CountryRecord): GscPageSeoOverride | null {
  if (!isFullDepthVerifiedCountry(country)) return null;

  const visa = TIER_1_VISA_BY_COUNTRY_ID[country.id];
  const pof = PROOF_OF_FUNDS_BY_COUNTRY_ID[country.id];
  const work = WORK_RIGHTS_BY_COUNTRY_ID[country.id];
  const psw = PSW_BY_COUNTRY_ID[country.id];
  const pr = PR_BY_COUNTRY_ID[country.id];
  const snippets = buildCountrySeoSnippetFacts(country);
  const shortCountry = shortenLabel(country.name, 22);

  const title = fitTitle(
    [
      `Study in ${country.name} 2026: Fees, Visa & PR Guide`,
      `Study in ${shortCountry} 2026: Fees, Visa & PR Guide`,
      `Study in ${country.name} 2026–2027: Tuition, Visa & PR Guide`,
      `Study in ${country.name} 2026: Tuition, Student Visa & PR`,
      `Study in ${country.name} 2026: Tuition Fees, Visa & Work Guide`,
      `Study in ${country.name} 2026: Fees, Student Visa & Work Rules`,
    ],
    [' — 2026–2027', ' | 2026 Guide', ' & Work Rights', ' Guide', ' 2026']
  );

  const description = fitDescription(
    `Study in ${country.name} 2026: ${snippets?.tuitionShort ?? `tuition overview (${country.currencyCode})`}, student visa pathway, work rights & official regulator links`,
    [
      snippets?.visaShort ? `Visa fee: ${snippets.visaShort}` : '',
      snippets?.workShort ? `Work: ${snippets.workShort}` : '',
      `Regulator: ${shortenLabel(country.educationRegulator.name, 34)}`,
      `Currency: ${country.currencyCode}. Verify official 2026–2027 immigration and tuition guidance.`,
    ]
  );

  const quickAnswer = fitQuickAnswer(
    [
      `Studying in ${country.name} operates in ${country.currencyCode} (${country.currencySymbol}) under ${country.educationRegulator.name}, with official student visas overseen by ${country.immigrationAuthority.name}.`,
      country.officialLanguages.length > 0
        ? `Primary official languages include ${country.officialLanguages.slice(0, 2).join(' and ')}.`
        : '',
      visa ? `Students typically apply via the ${visa.visaSubclassOrName} (${visa.visaFeeLocal}).` : '',
      psw ? `Post-study options include ${psw.permitName} (${psw.validityDuration}).` : '',
    ],
    [
      pof ? `Statutory financial proof scheme: ${pof.schemeName} (${pof.officialMinimumLabel}).` : '',
      work ? `Part-time work during study: ${truncateAtWord(work.termTimeHoursLimit, 90)}.` : '',
    ]
  );

  const faqs: [SeoFaqItem, SeoFaqItem, SeoFaqItem] = [
    {
      question: `What are the student visa requirements and official portal for ${country.name}?`,
      answer: formatShortFaqAnswer(
        visa
          ? `International students generally apply for the ${visa.visaSubclassOrName} (official fee: ${visa.visaFeeLocal}) through ${country.immigrationAuthority.name}${country.immigrationAuthority.url ? ` (${country.immigrationAuthority.url})` : ''}. ${pof ? `Financial proof benchmark: ${pof.schemeName} — ${pof.officialMinimumLabel}.` : ''} Requirements vary by nationality and must be verified on the official portal.`
          : `${country.visaSummary.summary} Check current requirements, fees, and documents directly with ${country.immigrationAuthority.name}${country.immigrationAuthority.url ? ` (${country.immigrationAuthority.url})` : ''}.`
      ),
    },
    {
      question: `Can international students work part-time while studying in ${country.name}?`,
      answer: formatShortFaqAnswer(
        work
          ? `${work.termTimeHoursLimit} During official breaks: ${work.vacationWorkRules} Wage reference: ${work.minimumWageReference}. Always verify exact work conditions on your student permit.`
          : `${country.workRights.summary} Confirm exact hour limits and sector restrictions with ${country.immigrationAuthority.name}.`
      ),
    },
    {
      question: `What post-study work and residency options exist after graduating in ${country.name}?`,
      answer: formatShortFaqAnswer(
        psw
          ? `Graduates may apply for the ${psw.permitName} (${psw.validityDuration}). ${pr ? `Long-term residency overview: ${pr.qualifyingPrResidenceDuration}. ` : ''}Policies vary by nationality, degree level, and current immigration law, so confirm eligibility via ${country.immigrationAuthority.name}.`
          : `${country.postStudyWork.summary} Eligibility varies by nationality and degree level; verify official post-study and residency rules before planning long-term stays.`
      ),
    },
  ];

  return {
    path: `/countries/${country.slug}`,
    title,
    description,
    h1: `Study in ${country.name} (2026): Tuition, Student Visa & Work Guide`,
    quickAnswerLabel: `Quick Answer — Study in ${country.name} 2026`,
    quickAnswer,
    faqs,
  };
}

/**
 * 2. Verified Universities (/universities/:slug)
 */
export function buildUniversityProgrammaticSeo(
  inst: InstitutionRecord,
  country?: CountryRecord,
  courseCount = 0,
  englishCourseCount = 0
): GscPageSeoOverride {
  const countryName = country?.name ?? inst.countryId;
  const shortName24 = shortenLabel(inst.name, 24);
  const shortName20 = shortenLabel(inst.name, 20);
  const shortName16 = shortenLabel(inst.name, 16);
  const parenAcronym = extractParenAcronym(inst.name);
  const cityShort = shortenLabel(inst.city.split(',')[0].trim(), 14);
  const campusMatch = inst.name.match(/,\s*([^,()]+?)(?:\s+Campus)?(?:\s*\(|$)/i);
  const campusTag = campusMatch ? shortenLabel(campusMatch[1].trim(), 14) : '';
  const distinctUniTag =
    parenAcronym && parenAcronym.length >= 2 && parenAcronym.length <= 12
      ? `${shortenLabel(inst.name, 14)} (${parenAcronym})`
      : campusTag && !shortName16.toLowerCase().includes(campusTag.toLowerCase())
        ? `${shortName16}, ${campusTag}`
        : cityShort && !shortName16.toLowerCase().includes(cityShort.toLowerCase())
          ? `${shortName16} (${cityShort})`
          : shortName24;
  const distinctShort =
    parenAcronym && parenAcronym.length >= 2 && parenAcronym.length <= 14 && !shortName20.includes(parenAcronym)
      ? `${parenAcronym} ${cityShort}`.trim()
      : campusTag
        ? `${shortName16} ${campusTag}`.trim()
        : cityShort
          ? `${shortName16} ${cityShort}`.trim()
          : shortName24;
  const cleanCountryShort = shortenLabel(countryName, 14);

  const shortFull = stripParenthetical(inst.name)
    .replace(/\bUniversity of\b/gi, 'Univ. of')
    .replace(/\bUniversity\b/gi, 'Univ.')
    .replace(/\bInstitute of Technology\b/gi, 'Inst. of Tech')
    .replace(/\bTechnological\b/gi, 'Tech.')
    .replace(/\bTecnológica\b/gi, 'Tec.')
    .replace(/\bTeknologi\b/gi, 'Tek.');
  const uniNameCompact =
    parenAcronym && parenAcronym.length >= 2 && parenAcronym.length <= 12
      ? `${parenAcronym} ${cityShort}`.trim()
      : campusTag
        ? `${shortenLabel(inst.name, 14)}, ${campusTag}`
        : shortenLabel(shortFull, 28);
  const cityOrCountry =
    cityShort && !uniNameCompact.toLowerCase().includes(cityShort.toLowerCase())
      ? cityShort
      : cleanCountryShort && !uniNameCompact.toLowerCase().includes(cleanCountryShort.toLowerCase())
        ? cleanCountryShort
        : '';
  const distinctWithPlace = cityOrCountry
    ? `${shortenLabel(shortFull, 18)} (${cityOrCountry})`
    : uniNameCompact;

  const cityFirst = cityShort.split('/')[0].trim();
  const acronymCountry =
    parenAcronym && parenAcronym.length >= 2 && parenAcronym.length <= 12
      ? `${parenAcronym} ${cleanCountryShort}`.trim()
      : '';
  const acronymCity =
    parenAcronym && parenAcronym.length >= 2 && parenAcronym.length <= 12
      ? `${parenAcronym} (${cityFirst})`.trim()
      : '';
  const title = fitTitle(
    [
      `${inst.name} 2026: Tuition, Courses & Admissions`,
      ...(inst.name.length > 30
        ? [
            ...(acronymCity
              ? [
                  `${acronymCity} 2026: Tuition, Courses & Admissions Guide`,
                  `${acronymCity} 2026: Tuition, Fees & Admissions Guide`,
                  `${acronymCity} 2026: Tuition, Courses & Admissions`,
                  `${acronymCity} 2026: Tuition, Fees & Courses Guide`,
                  `${acronymCity} 2026: Fees, Courses & Visa Guide`,
                ]
              : []),
            ...(acronymCountry
              ? [
                  `${acronymCountry} 2026: Tuition, Courses & Admissions Guide`,
                  `${acronymCountry} 2026: Tuition, Fees & Admissions Guide`,
                  `${acronymCountry} 2026: Tuition, Courses & Admissions`,
                ]
              : []),
            `${distinctWithPlace} 2026: Tuition, Fees & Guide`,
            `${distinctWithPlace} 2026: Tuition & Admissions`,
            `${distinctWithPlace} 2026: Fees & Courses Guide`,
            `${distinctUniTag} 2026: Tuition, Fees & Guide`,
            `${distinctUniTag} 2026: Tuition & Admissions`,
            `${distinctUniTag} 2026: Fees, Courses & Visa`,
            `${distinctShort} 2026: Tuition, Courses & Admissions`,
            `${distinctShort} 2026: Tuition, Degrees & Guide`,
            `${shortName16} ${cleanCountryShort} 2026: Fees & Guide`,
            `${uniNameCompact} 2026: Tuition, Fees & Admissions`,
            `${shortFull} 2026: Tuition & Fees`,
          ]
        : []),
      `${shortName24} 2026: Tuition, Courses & Admissions`,
      `${shortName20} 2026: Tuition, Courses & Admissions`,
      `${shortName16} 2026: Tuition, Courses & Admissions`,
      `${shortName24} 2026: Tuition, Degrees & Official Guide`,
      `${shortName24} 2026: Fees, Courses & Admissions Guide`,
    ],
    [' Guide', ' Overview', ' | 2026', ' Portal', ' Details', ' Facts']
  );

  const instTypeLabel = formatInstitutionType(inst.publicOrPrivate, inst.institutionType);

  const description = fitDescription(
    `Explore verified programmes, campuses, admissions portal & scholarships at ${inst.name} in ${countryName}`,
    [
      `Est. ${inst.establishmentYear} in ${inst.city}`,
      courseCount > 0 ? `${courseCount} verified courses indexed` : '',
      `Accredited by ${shortenLabel(inst.accreditationAuthority, 38)}.`,
      `Official site and tuition verification links included for 2026.`,
    ]
  );

  const quickAnswer = fitQuickAnswer(
    [
      `${inst.name} is a ${instTypeLabel} institution in ${inst.city}, ${countryName}, established in ${inst.establishmentYear} and accredited under ${inst.accreditationAuthority}.`,
      courseCount > 0
        ? `This directory currently indexes ${courseCount} verified ${courseCount === 1 ? 'programme' : 'programmes'}${englishCourseCount > 0 ? ` (${englishCourseCount} English-taught)` : ''}.`
        : 'Browse official admissions and programme pages via the verified links below.',
      inst.officialWebsite
        ? `Direct official website and admissions portal links are verified for reference.`
        : 'Official portal details should be confirmed directly with the institution.',
    ],
    [
      `Qualification framework level: ${inst.qualificationFrameworkLevel}.`,
      inst.lastVerifiedDate ? `Directory record last verified: ${inst.lastVerifiedDate}.` : '',
    ]
  );

  const faqs: [SeoFaqItem, SeoFaqItem, SeoFaqItem] = [
    {
      question: `Where is ${inst.name} located and how is it accredited?`,
      answer: formatShortFaqAnswer(
        `${inst.name} is located in ${inst.city}, ${inst.stateOrRegion} (${countryName}) and was established in ${inst.establishmentYear}. It is a ${instTypeLabel} institution accredited by ${inst.accreditationAuthority} (${inst.qualificationFrameworkLevel}).`
      ),
    },
    {
      question: `What programmes and English-taught options are listed for ${inst.name}?`,
      answer: formatShortFaqAnswer(
        courseCount > 0
          ? `This directory lists ${courseCount} verified ${courseCount === 1 ? 'programme' : 'programmes'} at ${inst.name}${englishCourseCount > 0 ? `, including ${englishCourseCount} taught in English` : ''}. Filter the course catalogue above by field or check the official university website for the complete degree roster.`
          : `Degree listings are being expanded for ${inst.name}. Visit the official website (${inst.officialWebsite}) to view current undergraduate, postgraduate, and English-taught offerings.`
      ),
    },
    {
      question: `Where can I verify official admissions and tuition fees for ${inst.name}?`,
      answer: formatShortFaqAnswer(
        `Always confirm tuition fees, intakes, and entry rules directly through ${inst.admissionsPortalUrl ?? inst.officialWebsite}${inst.tuitionScheduleUrl ? ` and the official fee schedule (${inst.tuitionScheduleUrl})` : ''}. Last directory check: ${inst.lastVerifiedDate ?? 'pending routine audit'}.`
      ),
    },
  ];

  return {
    path: `/universities/${inst.slug}`,
    title,
    description,
    h1: `${inst.name} (2026): Tuition, Courses & Admissions`,
    quickAnswerLabel: `Quick Answer — ${shortName24} 2026`,
    quickAnswer,
    faqs,
  };
}

/**
 * 3. Verified Courses (/courses/:slug)
 */
export function buildCourseProgrammaticSeo(
  course: CourseRecord,
  inst?: InstitutionRecord,
  country?: CountryRecord
): GscPageSeoOverride {
  const uniName = inst?.name ?? course.institutionId;
  const countryName = country?.name ?? course.countryId;
  const degShort = shortenDegree(course.degreeLevel, course.awardType);
  const rawShortTitle = cleanCourseShortTitle(course.title, degShort);
  // Preserve distinctive parenthetical tracks (e.g. Elite, ML Track) when present
  const trackMatch = course.title.match(/\(([^)]{5,40})\)\s*$/);
  const rawTrack = trackMatch ? trackMatch[1].trim() : '';
  const isTrackDistinct =
    rawTrack &&
    !/^(?:M\.?Sc\.?|B\.?Sc\.?|M\.?S\.?|B\.?S\.?|MPH|MBA|LL\.?M\.?|LL\.?B\.?|Ph\.?D\.?|Honours|Hons|Full-time|\d+\s*(?:ECTS|yrs|years))/i.test(rawTrack);
  const trackShort = isTrackDistinct
    ? rawTrack
        .replace(/\bProgramme\b|\bProgram\b/gi, '')
        .replace(/\bMaster[’']?s\b/gi, '')
        .replace(/\bData Science\s*&\s*Machine Learning\b/gi, 'DS & ML')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 14)
        .trim()
    : '';
  // Produce distinctive short university labels instead of generic "Univ."
  const uniParen = extractParenAcronym(uniName);
  const uniCleanBase = stripParenthetical(uniName)
    .replace(/^The\s+University\s+of\s+(?:the\s+)?/i, '')
    .replace(/^University\s+of\s+California,\s*/i, 'UC ')
    .replace(/^University\s+of\s+(?:the\s+)?/i, '');
  const uniShort18 =
    uniParen && uniParen.length >= 2 && uniParen.length <= 14
      ? uniParen
      : shortenLabel(uniCleanBase, 18, true);
  const uniShort14 =
    uniParen && uniParen.length >= 2 && uniParen.length <= 12
      ? uniParen
      : shortenLabel(uniCleanBase, 14, true);
  const courseWithTrack = trackShort ? `${rawShortTitle} (${trackShort})` : rawShortTitle;
  const courseShort28 = shortenLabel(rawShortTitle, 28);
  const courseShort22 = shortenLabel(rawShortTitle, 22);
  const courseShort18 = shortenLabel(rawShortTitle, 18);

  const title = fitTitle(
    [
      ...(trackShort
        ? [
            `${degShort} ${courseWithTrack} at ${uniShort14} (2026)`,
            `${degShort} ${shortenLabel(rawShortTitle, 18)} (${trackShort}) at ${uniShort14}`,
          ]
        : []),
      `${degShort} ${rawShortTitle} at ${uniShort18} (2026)`,
      `${degShort} ${courseShort28} at ${uniShort18} (2026)`,
      `${degShort} ${courseShort22} at ${uniShort18} (2026)`,
      `${degShort} ${courseShort22} at ${uniShort14} (2026)`,
      `${degShort} ${courseShort18} at ${uniShort14} (2026)`,
      `${degShort} ${courseShort28} at ${uniShort18}: Fees & Guide`,
    ],
    [' — 2026 Guide', ' Fees & Entry', ' Guide', ' (2026)', ' Details', ' 2026']
  );

  const feeBrief = cleanText(course.internationalFee).length <= 36
    ? `${cleanText(course.internationalFee)} (${course.currency})`
    : `currency ${course.currency}`;

  const description = fitDescription(
    `Check ${course.durationLabel} ${course.instructionLanguage}-taught ${courseShort28} at ${uniShort18}, ${countryName}: tuition ${feeBrief}, eligibility & official link`,
    [
      course.intakes.length > 0 ? `Intakes: ${course.intakes.slice(0, 2).join(', ')}` : '',
      `Confirm latest fees on the official university prospectus.`,
    ]
  );

  const quickAnswer = fitQuickAnswer(
    [
      `${course.title} is a ${course.degreeLevel} (${course.awardType}) programme in ${course.fieldOfStudy} offered by ${uniName} in ${countryName}.`,
      `Listed duration is ${course.durationLabel} (${course.studyMode}), taught in ${course.instructionLanguage}.`,
      `International fee note: ${cleanText(course.internationalFee)} (${course.currency}); confirm final academic-year charges on the official prospectus.`,
    ],
    [
      course.intakes.length > 0 ? `Standard intakes: ${course.intakes.join(', ')}.` : '',
      `Campus: ${course.campusName}.`,
    ]
  );

  const visa = country ? TIER_1_VISA_BY_COUNTRY_ID[country.id] : undefined;

  const faqs: [SeoFaqItem, SeoFaqItem, SeoFaqItem] = [
    {
      question: `What is the duration and instruction language of ${course.title}?`,
      answer: formatShortFaqAnswer(
        `${course.title} (${course.degreeLevel}, ${course.awardType}) has a listed duration of ${course.durationLabel} (${course.durationMonths} months, ${course.studyMode}) taught in ${course.instructionLanguage}. Standard intakes: ${course.intakes.length > 0 ? course.intakes.join(', ') : 'check official prospectus'}.`
      ),
    },
    {
      question: `What is the tuition fee status for ${course.title} at ${uniName}?`,
      answer: formatShortFaqAnswer(
        `International fee policy: ${cleanTuitionStatusNote(course.internationalFee, course.currency)} Domestic policy: ${cleanText(course.domesticFee)}. Academic year reference: ${course.academicYear}.`
      ),
    },
    {
      question: `Where do I apply officially and what visa rules apply in ${countryName}?`,
      answer: formatShortFaqAnswer(
        `Apply directly via the official course page (${course.officialCourseUrl}). English requirement: ${course.englishRequirements}. ${visa ? `International students in ${countryName} typically apply under the ${visa.visaSubclassOrName} via ${country?.immigrationAuthority.name}.` : `Confirm student visa rules with ${country?.immigrationAuthority.name ?? 'the host national immigration authority'}.`}`
      ),
    },
  ];

  return {
    path: `/courses/${course.slug}`,
    title,
    description,
    h1: `${course.title} at ${uniName} (2026)`,
    quickAnswerLabel: `Quick Answer — ${degShort} ${courseShort22} 2026`,
    quickAnswer,
    faqs,
  };
}

/**
 * 4. Verified Scholarships (/scholarships/:slug)
 */
export function buildScholarshipProgrammaticSeo(
  sch: ScholarshipRecord,
  country?: CountryRecord
): GscPageSeoOverride {
  const fundingLabel = formatFundingTypeLabel(sch.fundingType);
  const hostName = country?.name ?? sch.hostCountry;
  const schShort32 = shortenLabel(sch.name, 32);
  const schShort28 = shortenLabel(sch.name, 28);
  const schShort24 = shortenLabel(sch.name, 24);

  const title = fitTitle(
    [
      `${sch.name} 2026: Eligibility & Apply`,
      `${schShort32} 2026: Eligibility & Apply`,
      `${schShort28} 2026: Eligibility & Apply`,
      `${schShort24} 2026: Eligibility & Apply`,
      `${schShort32} 2026–2027: Eligibility & Apply`,
      `${schShort28} 2026: Coverage, Eligibility & Apply`,
    ],
    [' Guide', ' Details', ' Portal', ' Overview', ' Rules']
  );

  const description = fitDescription(
    `Verified ${fundingLabel} funding details, eligible levels (${sch.studyLevels.join(', ')}), typical deadline (${sch.typicalDeadlineWindow}), and official application link for ${sch.name}`,
    [
      `Host country: ${hostName}`,
      `Provider: ${shortenLabel(sch.provider, 34)}`,
      `Check official eligibility rules before submitting.`,
    ]
  );

  const quickAnswer = fitQuickAnswer(
    [
      `${sch.name} is a ${fundingLabel} scholarship administered by ${sch.provider} for study in ${hostName}.`,
      `Eligible degree levels include ${sch.studyLevels.join(', ')}.`,
      `Typical deadline window: ${sch.typicalDeadlineWindow}; tuition coverage is listed as ${cleanText(sch.tuitionCoverage)}.`,
    ],
    [
      `Eligible nationalities: ${truncateAtWord(sch.eligibleNationalitySummary, 100)}.`,
      `Always apply through the verified official portal below.`,
    ]
  );

  const faqs: [SeoFaqItem, SeoFaqItem, SeoFaqItem] = [
    {
      question: `What costs are covered by ${sch.name}?`,
      answer: formatShortFaqAnswer(
        `Funding tier: ${fundingLabel.replace(/^./, (c) => c.toUpperCase())}. Tuition coverage: ${sch.tuitionCoverage}. Living stipend: ${sch.livingStipend}. Travel and insurance: ${sch.travelAllowance}. Confirm current award amounts on the official portal.`
      ),
    },
    {
      question: `Who is eligible for ${sch.name} and which study levels qualify?`,
      answer: formatShortFaqAnswer(
        `Eligible nationalities: ${sch.eligibleNationalitySummary} Supported levels: ${sch.studyLevels.join(', ')}. Academic criteria: ${sch.academicRequirements}`
      ),
    },
    {
      question: `When is the typical deadline and where do I apply for ${sch.name}?`,
      answer: formatShortFaqAnswer(
        `Typical deadline window: ${sch.typicalDeadlineWindow}. Submit applications directly via the official portal (${sch.officialApplicationUrl}). Key conditions: ${sch.conditions}`
      ),
    },
  ];

  return {
    path: `/scholarships/${sch.slug}`,
    title,
    description,
    h1: `${sch.name} (2026): Eligibility & Application Guide`,
    quickAnswerLabel: `Quick Answer — ${schShort28} 2026`,
    quickAnswer,
    faqs,
  };
}

/**
 * 5. City Living Cost Profiles (/costs/:slug)
 * Returns null for cities outside full-depth verified countries (noindex pages).
 */
export function buildCityCostProgrammaticSeo(
  city: CityLivingCostRecord,
  country?: CountryRecord
): GscPageSeoOverride | null {
  if (!country || !isFullDepthVerifiedCountry(country)) return null;

  const pof = PROOF_OF_FUNDS_BY_COUNTRY_ID[city.countryId];
  const shortCity = shortenLabel(city.city, 18);

  const title = fitTitle(
    [
      `${city.city} Student Living Cost 2026: Rent & Budget`,
      `${shortCity} Student Living Cost 2026: Rent & Budget`,
      `${city.city} Student Living Costs 2026: Rent & Monthly Budget`,
      `${city.city} Living Cost for Students 2026: Rent & Budget`,
      `${shortCity}, ${country.id} Student Living Cost 2026: Budget`,
    ],
    [' Guide', ' Breakdown', ' Overview', ' | 2026']
  );

  const description = fitDescription(
    `${city.city}, ${country.name} monthly student living cost (${city.monthlyTotalRange}): rent, food, transit & official proof-of-funds links`,
    [
      `Rent: ${city.accommodationRange}`,
      `Food: ${city.foodRange}`,
      `Ref: ${city.priceReferenceDate}.`,
      `Compare estimates vs. statutory visa thresholds.`,
    ]
  );

  const quickAnswer = fitQuickAnswer(
    [
      `Planning estimates for international students in ${city.city}, ${country.name} average ${city.monthlyTotalRange} per month (${city.currency}), including rent (${city.accommodationRange}) and food (${city.foodRange}).`,
      `Local transit ranges around ${city.transportRange}, referenced from ${city.sourceLabel} (Ref: ${city.priceReferenceDate}).`,
      pof
        ? `Separate statutory visa proof-of-funds rule: ${pof.schemeName} (${pof.officialMinimumLabel}).`
        : `Verify statutory proof-of-funds thresholds directly with ${country.immigrationAuthority.name}.`,
    ],
    [
      `Actual monthly budgets vary by housing type, campus location, and lifestyle choices.`,
    ]
  );

  const faqs: [SeoFaqItem, SeoFaqItem, SeoFaqItem] = [
    {
      question: `How much do rent, food, transit, and utilities cost per month in ${city.city}?`,
      answer: formatShortFaqAnswer(
        `Planning estimates (${city.currency}, Ref: ${city.priceReferenceDate}) for ${city.city}: accommodation ${city.accommodationRange}, food and groceries ${city.foodRange}, local transit ${city.transportRange}, and utilities ${city.utilitiesRange}, totaling roughly ${city.monthlyTotalRange}/month.`
      ),
    },
    {
      question: `What health insurance notes and official cost sources apply to ${city.city}?`,
      answer: formatShortFaqAnswer(
        `Mandatory health insurance note: ${city.mandatoryInsuranceNote} Cost reference source: ${city.sourceLabel} (${city.sourceUrl}). Treat monthly figures as planning estimates rather than guaranteed rates.`
      ),
    },
    {
      question: `How do ${city.city} living estimates compare to ${country.name} student visa proof of funds?`,
      answer: formatShortFaqAnswer(
        pof
          ? `Visa proof of funds are statutory legal thresholds set by ${country.immigrationAuthority.name}, separate from city estimates. Under the ${pof.schemeName}, the minimum threshold is ${pof.officialMinimumLabel}. Holding rule: ${pof.holdingPeriodRule}`
          : `City living budgets are practical estimates, whereas visa proof of funds are set by ${country.immigrationAuthority.name}. Confirm statutory bank-balance rules on the official portal.`
      ),
    },
  ];

  return {
    path: `/costs/${city.id}`,
    title,
    description,
    h1: `${city.city} Student Living Cost (2026): Rent & Monthly Budget`,
    quickAnswerLabel: `Quick Answer — ${city.city} Living Cost 2026`,
    quickAnswer,
    faqs,
  };
}

/**
 * 6. Verified Visa Routes (/routes/:origin-to-:destination)
 * Returns null if destination is NOT full-depth verified (keeps noindex routes clean).
 */
export function buildRouteProgrammaticSeo(
  resolved: ResolvedRouteIntelligence
): GscPageSeoOverride | null {
  const { origin, destination, rule, tier1Profile, proofOfFunds } = resolved;
  if (!isFullDepthVerifiedCountry(destination)) return null;

  const work = WORK_RIGHTS_BY_COUNTRY_ID[destination.id];
  const psw = PSW_BY_COUNTRY_ID[destination.id];
  const origShort = shortenLabel(origin.name, 14);
  const destShort = shortenLabel(destination.name, 16);

  const title = fitTitle(
    [
      `${origin.name} to ${destination.name} Student Visa 2026`,
      `${origShort} to ${destShort} Student Visa 2026: Fees & Rules`,
      `${origin.name} to ${destination.name} Student Visa 2026 Guide`,
      `${origin.name} to ${destination.name} Student Visa 2026–2027`,
      `${origShort} to ${destShort} Student Visa 2026 Guide`,
    ],
    [': Costs & PoF', ' & Fees Guide', ' Checklist', ' Guide', ' 2026']
  );

  const description = fitDescription(
    `Step-by-step student visa pathway, proof of funds, official immigration portal, and work rights for ${origin.name} students going to ${destination.name} in 2026`,
    [
      tier1Profile ? `Visa fee: ${tier1Profile.visaFeeLocal}` : '',
      proofOfFunds ? `Proof of funds: ${proofOfFunds.officialMinimumLabel}` : '',
      `Authority: ${shortenLabel(destination.immigrationAuthority.name, 34)}.`,
    ]
  );

  const quickAnswer = fitQuickAnswer(
    [
      `Students from ${origin.name} studying in ${destination.name} generally apply under the ${rule.visaCategoryName}${tier1Profile ? ` (official fee: ${tier1Profile.visaFeeLocal})` : ''}, administered by ${destination.immigrationAuthority.name}.`,
      proofOfFunds
        ? `Statutory proof of funds: ${proofOfFunds.schemeName} (${proofOfFunds.officialMinimumLabel}).`
        : rule.financialRequirementNote,
      work ? `Part-time work: ${truncateAtWord(work.termTimeHoursLimit, 80)}.` : '',
    ],
    [
      `Exact processing times and documents vary by nationality and residence jurisdiction, so verify the official portal.`,
    ]
  );

  const faqs: [SeoFaqItem, SeoFaqItem, SeoFaqItem] = [
    {
      question: `Which student visa do ${origin.name} citizens need for ${destination.name}?`,
      answer: formatShortFaqAnswer(
        tier1Profile
          ? `${origin.name} nationals generally apply for the ${tier1Profile.visaSubclassOrName} (official fee: ${tier1Profile.visaFeeLocal}) via ${destination.immigrationAuthority.name}${rule.officialVisaPortalUrl ? ` (${rule.officialVisaPortalUrl})` : ''}. Requirements vary by study level and residence country.`
          : `${rule.visaCategoryName}. Confirm official visa requirements and documents directly with ${destination.immigrationAuthority.name}${rule.officialVisaPortalUrl ? ` (${rule.officialVisaPortalUrl})` : ''}.`
      ),
    },
    {
      question: `What proof of funds is required for ${origin.name} students going to ${destination.name}?`,
      answer: formatShortFaqAnswer(
        proofOfFunds
          ? `Under the ${proofOfFunds.schemeName}, the statutory minimum is ${proofOfFunds.officialMinimumLabel}. Holding period: ${proofOfFunds.holdingPeriodRule} Sponsors: ${proofOfFunds.sponsorRules}`
          : `${rule.financialRequirementNote} Confirm exact financial thresholds in ${destination.currencyCode} with ${destination.immigrationAuthority.name}.`
      ),
    },
    {
      question: `Can ${origin.name} students work during study and stay after graduating in ${destination.name}?`,
      answer: formatShortFaqAnswer(
        `${work ? `${work.termTimeHoursLimit} Breaks: ${work.vacationWorkRules}` : rule.workPermissionNote} ${psw ? `Post-study pathway: ${psw.permitName} (${psw.validityDuration}).` : destination.postStudyWork.summary} Eligibility varies by nationality and degree level.`
      ),
    },
  ];

  return {
    path: `/routes/${origin.slug}-to-${destination.slug}`,
    title,
    description,
    h1: `${origin.name} to ${destination.name} Student Visa Guide (2026)`,
    quickAnswerLabel: `Quick Answer — ${origin.name} to ${destination.name} 2026`,
    quickAnswer,
    faqs,
  };
}
