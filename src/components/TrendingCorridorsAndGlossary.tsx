import { ArrowRight, BookOpen, ExternalLink, Globe2, HelpCircle } from 'lucide-react';
import { Link } from '@/src/lib/router';

export interface BilateralStudentCorridor {
  id: string;
  originName: string;
  originIso: string;
  destinationName: string;
  destId: string;
  routeSlug: string;
  visaCategorySummary: string;
  proofOfFundsSummary: string;
}

export const TRENDING_GSC_VISA_CORRIDORS: BilateralStudentCorridor[] = [
  {
    id: 'qa-de',
    originName: 'Qatar',
    originIso: 'QA',
    destinationName: 'Germany',
    destId: 'DE',
    routeSlug: 'qatar-to-germany',
    visaCategorySummary: 'German National Student Visa (§16b AufenthG) via German Embassy Doha',
    proofOfFundsSummary: '€11,904/year (€992/month) Sperrkonto Blocked Account or Qatari scholarship guarantee',
  },
  {
    id: 'qa-nz',
    originName: 'Qatar',
    originIso: 'QA',
    destinationName: 'New Zealand',
    destId: 'NZ',
    routeSlug: 'qatar-to-new-zealand',
    visaCategorySummary: 'Fee Paying Student Visa via Immigration New Zealand (INZ Online)',
    proofOfFundsSummary: 'NZ$20,000/year living maintenance + paid first-year tuition receipt',
  },
  {
    id: 'qa-ie',
    originName: 'Qatar',
    originIso: 'QA',
    destinationName: 'Ireland',
    destId: 'IE',
    routeSlug: 'qatar-to-ireland',
    visaCategorySummary: 'Long Stay D Study Visa via AVATS & VFS Global Doha + IRP Registration',
    proofOfFundsSummary: '€10,000/year living funds (or Education Bond) + €6,000+ tuition fee payment',
  },
  {
    id: 'bd-ae',
    originName: 'Bangladesh',
    originIso: 'BD',
    destinationName: 'United Arab Emirates',
    destId: 'AE',
    routeSlug: 'bangladesh-to-united-arab-emirates',
    visaCategorySummary: 'UAE Student Residence Visa (ICP / GDRFA Dubai University-Sponsored Entry Permit)',
    proofOfFundsSummary: 'University sponsorship deposit + Emirates ID medical fitness & mandatory UAE health insurance',
  },
  {
    id: 'ph-jp',
    originName: 'Philippines',
    originIso: 'PH',
    destinationName: 'Japan',
    destId: 'JP',
    routeSlug: 'philippines-to-japan',
    visaCategorySummary: 'Certificate of Eligibility (CoE) Student Status via ISA Japan & Embassy of Japan Manila',
    proofOfFundsSummary: '¥2,000,000/year (~US$13,500) financial sponsor bank balance or MEXT scholarship certificate',
  },
  {
    id: 'ph-sg',
    originName: 'Philippines',
    originIso: 'PH',
    destinationName: 'Singapore',
    destId: 'SG',
    routeSlug: 'philippines-to-singapore',
    visaCategorySummary: 'ICA Student’s Pass via SOLAR (Student’s Pass Online Application & Registration)',
    proofOfFundsSummary: 'IHL SOLAR registration + S$15,000–S$25,000/year living & tuition verification where requested',
  },
  {
    id: 'pk-kr',
    originName: 'Pakistan',
    originIso: 'PK',
    destinationName: 'South Korea',
    destId: 'KR',
    routeSlug: 'pakistan-to-south-korea',
    visaCategorySummary: 'D-2 Degree Student Visa (or D-4-1 Korean Language) via Republic of Korea Embassy Islamabad',
    proofOfFundsSummary: 'US$20,000 (or KRW equivalent) bank balance certificate + HEC & MOFA Apostille verification',
  },
  {
    id: 'pk-au',
    originName: 'Pakistan',
    originIso: 'PK',
    destinationName: 'Australia',
    destId: 'AU',
    routeSlug: 'pakistan-to-australia',
    visaCategorySummary: 'Student Visa (Subclass 500) with CoE & Genuine Student (GS) assessment via ImmiAccount',
    proofOfFundsSummary: 'AU$29,710/year statutory living cost + 1st-year tuition + mandatory upfront OSHC health cover',
  },
  {
    id: 'in-es',
    originName: 'India',
    originIso: 'IN',
    destinationName: 'Spain',
    destId: 'ES',
    routeSlug: 'india-to-spain',
    visaCategorySummary: 'National Long-Stay Student Visa (Visado de Estudios >180 Days) via BLS Spain India',
    proofOfFundsSummary: '100% IPREM (~€600/month = €7,200/year) + Hague Apostilled PCC & medical certificate',
  },
  {
    id: 'in-de',
    originName: 'India',
    originIso: 'IN',
    destinationName: 'Germany',
    destId: 'DE',
    routeSlug: 'india-to-germany',
    visaCategorySummary: 'Mandatory APS India Certificate (aps-india.de) + German National Student Visa (§16b AufenthG)',
    proofOfFundsSummary: '€11,904/year (€992/month) German Blocked Account (Sperrkonto) + statutory health insurance',
  },
  {
    id: 'br-nl',
    originName: 'Brazil',
    originIso: 'BR',
    destinationName: 'Netherlands',
    destId: 'NL',
    routeSlug: 'brazil-to-netherlands',
    visaCategorySummary: 'TEV Procedure (MVV Entry Visa + VVR Study Residence Permit) sponsored by Dutch university via IND',
    proofOfFundsSummary: '€1,225+/month (~€14,700/year) IND study norm transferred to university or verified bank account',
  },
  {
    id: 'pk-in',
    originName: 'Pakistan',
    originIso: 'PK',
    destinationName: 'India (Cross-Border Eligibility Guide)',
    destId: 'IN',
    routeSlug: 'pakistan-to-india',
    visaCategorySummary: 'Indian Student Visa (S-1) under MHA Prior Reference Category (PRC) & High Commission of India Islamabad',
    proofOfFundsSummary: 'Confirmed admission at UGC/AICTE-recognized institution + MHA security clearance & mandatory FRRO registration within 14 days',
  },
];

export const GSC_EVERGREEN_GLOSSARY_FAQS: Array<{
  question: string;
  answer: string;
  relatedGuideSlug: string;
  relatedGuideLabel: string;
}> = [
  {
    question: 'What does an IELTS Waiver (MOI — Medium of Instruction) mean, and which countries accept it?',
    answer:
      'An IELTS Waiver (or Medium of Instruction / MOI certificate waiver) allows international applicants who completed a full 3- to 4-year Bachelor’s degree taught and examined 100% in English to satisfy university English proficiency requirements without sitting IELTS, TOEFL, or PTE. Official MOI waivers are widely accepted by accredited universities in Germany (for many English-taught Master’s tracks alongside APS), Italy (Sapienza, UniBo, Polimi pre-selection), Poland, Hungary, France (Campus France English tracks), Malaysia, and selected UK universities, whereas student visa authorities in Australia (Subclass 500), Canada (SDS/Study Permit), and the Netherlands typically mandate a standardized secure English test score.',
    relatedGuideSlug: 'europe-study-destinations-without-ielts-moi-rules',
    relatedGuideLabel: 'Read Official MOI & IELTS Waiver Country Rules',
  },
  {
    question: 'What are International Qualification Equivalents (ENIC-NARIC, WES, ZAB Anabin & Hague Apostille)?',
    answer:
      'International qualification equivalency is the formal process used by host-country ministries and universities to map a foreign secondary diploma or Bachelor’s degree to their National Qualifications Framework (e.g., EQF Levels 6–8 in Europe, FHEQ in the UK, or U.S./Canadian 4.0 GPA scale). Official evaluators include ZAB Anabin (Germany H+ institution database & APS verification), UK ENIC (United Kingdom), Nuffic (Netherlands), CIMEA / DOV (Italy), SAQA (South Africa), and WES / ECE (NACES members for the USA and Canada). Countries party to the 1961 Hague Convention require an Apostille stamp from the home Ministry of External Affairs (such as MEA e-Sanad in India or MOFA in Pakistan) rather than embassy legalization.',
    relatedGuideSlug: 'sop-academic-transcript-verification-wes-enic-naric-apostille',
    relatedGuideLabel: 'Read Official WES, ENIC-NARIC & Apostille Verification Guide',
  },
  {
    question: 'What is a Blocked Account (Sperrkonto) and how do Student Visa Proof of Funds requirements work in 2026–2027?',
    answer:
      'A Blocked Account (Sperrkonto) is a ring-fenced bank account required by immigration authorities—most notably Germany (§16b AufenthG, requiring €11,904/year or €992/month for 2026–2027) and Belgium/Austria—that restricts withdrawals to a fixed monthly living allowance after arrival. Other major study destinations enforce statutory maintenance thresholds via liquid bank statements or GICs: Canada requires CA$20,635/year (outside Quebec) plus first-year tuition, Australia requires AU$29,710/year, the UK requires £1,483/month in London (£1,136/month outside London) held for 28 consecutive days, and Ireland requires €10,000/year.',
    relatedGuideSlug: 'study-in-germany-for-free-tuition-aps-blocked-account',
    relatedGuideLabel: 'Read Blocked Account & Proof of Funds Statutory Thresholds',
  },
];

export function TrendingCorridorsAndGlossary() {
  return (
    <div className="space-y-10">
      {/* Trending Bilateral Student Visa Pathways */}
      <section className="border border-slate-200 rounded-lg p-5 sm:p-6 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-mono font-semibold text-blue-800 uppercase">
              High-Demand Bilateral Corridors · 2026–2027
            </p>
            <h2 className="mt-1 font-display font-bold text-xl sm:text-2xl text-slate-950 flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
              <span>Trending Origin-to-Destination Student Visa Pathways</span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Direct bilateral student visa checklists, proof-of-funds rules, and embassy filing pathways across 12 high-search student corridors.
            </p>
          </div>
          <Link
            to="/visa"
            className="text-xs sm:text-sm font-semibold text-blue-700 hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>Explore All 61,752 Visa Routes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRENDING_GSC_VISA_CORRIDORS.map((corridor) => (
            <div
              key={corridor.id}
              className="border border-slate-200 rounded-lg p-4 bg-slate-50/70 hover:border-blue-300 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                  <span>
                    {corridor.originIso} → {corridor.destId}
                  </span>
                  <span>2026–2027 Route</span>
                </div>
                <Link
                  to={`/routes/${corridor.routeSlug}`}
                  className="mt-1 block font-display font-bold text-base text-slate-950 hover:text-blue-700"
                >
                  {corridor.originName} → {corridor.destinationName}
                </Link>
                <p className="mt-2 text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">Visa Track:</span>{' '}
                  {corridor.visaCategorySummary}
                </p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-800">Funds Rule:</span>{' '}
                  {corridor.proofOfFundsSummary}
                </p>
              </div>

              <div className="mt-3.5 pt-2.5 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
                <Link
                  to={`/routes/${corridor.routeSlug}`}
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                >
                  <span>Full Corridor Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`https://www.visaapply.org/immigration/${corridor.destId.toLowerCase()}/student`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-600 hover:text-blue-700 hover:underline"
                >
                  <span>VisaApply.org ({corridor.destId})</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Evergreen Glossary & High-Frequency Student Visa FAQ Micro-Section */}
      <section className="border border-slate-200 rounded-lg p-5 sm:p-6 bg-white">
        <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono font-semibold text-emerald-800 uppercase">
              Official Regulatory Glossary · Schema.org FAQPage Verified
            </p>
            <h2 className="mt-1 font-display font-bold text-xl sm:text-2xl text-slate-950 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
              <span>
                IELTS Waiver (MOI), Degree Equivalency (ENIC-NARIC/WES) &amp; Blocked Account Rules
              </span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Concise statutory definitions for the three most-searched international admissions and student visa compliance terms.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold shrink-0">
            <Link to="/language-requirements" className="text-blue-700 hover:underline">
              MOI Waiver Matrix →
            </Link>
            <Link to="/degree-recognition" className="text-blue-700 hover:underline">
              ENIC-NARIC &amp; WES Directory →
            </Link>
            <Link to="/visa/proof-of-funds" className="text-blue-700 hover:underline">
              Proof of Funds Calculator →
            </Link>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {GSC_EVERGREEN_GLOSSARY_FAQS.map((item) => (
            <div
              key={item.question}
              className="border border-slate-200 rounded-lg p-4 bg-slate-50/60 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-950 leading-snug">
                  {item.question}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {item.answer}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200">
                <Link
                  to={`/guides/${item.relatedGuideSlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.relatedGuideLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
