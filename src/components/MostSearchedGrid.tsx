import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from '@/src/lib/router';

interface MostSearchedLink {
  to: string;
  category: string;
  anchorText: string;
  highlight: string;
}

const MOST_SEARCHED_LINKS: MostSearchedLink[] = [
  {
    to: '/universities/american-university-in-cairo',
    category: 'University & Fees',
    anchorText: 'American University in Cairo (AUC) 2026 Tuition Fees & Admission',
    highlight: '$700–$735/credit UG & Grad · MSCHE & NAQAAE',
  },
  {
    to: '/universities/unam-mexico',
    category: 'University & Fees',
    anchorText: 'UNAM University Mexico Tuition, Courses & DGAE Admission',
    highlight: 'Public Autonomous Charter · Ciudad Universitaria',
  },
  {
    to: '/universities/national-taiwan-university',
    category: 'University & Fees',
    anchorText: 'National Taiwan University (NTU) 2026 Fees & Scholarships',
    highlight: 'NTD 50,460–79,120/sem · English-taught degrees',
  },
  {
    to: '/universities/university-of-cambridge',
    category: 'University & Fees',
    anchorText: 'University of Cambridge 2026–2027 International Tuition Fees',
    highlight: '£29,052–£70,554/yr + College fees · Gates Cambridge',
  },
  {
    to: '/courses/unimelb-master-of-business-administration',
    category: 'MBA Programme',
    anchorText: 'MBA in Melbourne (MBS) 2026 Tuition Fees & GMAT',
    highlight: 'AUD $120,384 total · 12–24m · Subclass 485 PSW',
  },
  {
    to: '/countries/australia',
    category: 'Student Visa',
    anchorText: 'Australia Student Visa (Subclass 500) Requirements & Fee (2026)',
    highlight: 'AU$1,600 fee · AU$29,710 PoF · OSHC & GS rules',
  },
  {
    to: '/routes/india-to-australia',
    category: 'Visa Corridor',
    anchorText: 'India to Australia Student Visa (Subclass 500) Checklist',
    highlight: 'Step-by-step CoE, HAP medicals & Subclass 485',
  },
  {
    to: '/scholarships/deutschlandstipendium-germany',
    category: 'Scholarship',
    anchorText: 'Deutschlandstipendium (2026) €300/Month Stipend Guide',
    highlight: '€150 private + €150 federal · Non-means-tested',
  },
  {
    to: '/countries/germany',
    category: 'Destination Hub',
    anchorText: 'Study in Germany 2026: Free Tuition & €11,904 Sperrkonto',
    highlight: 'Public university €0 tuition · 18-mo job seeker',
  },
  {
    to: '/countries/singapore',
    category: 'Destination Hub',
    anchorText: 'Study in Singapore 2026: NUS, NTU & Student’s Pass Guide',
    highlight: 'ASEAN & MOE Tuition Grant · SOLAR+ STP portal',
  },
  {
    to: '/countries/netherlands',
    category: 'Destination Hub',
    anchorText: 'Study in the Netherlands 2026: MVV Visa & NL Scholarship',
    highlight: '2,100+ English degrees · Orientation Year permit',
  },
  {
    to: '/countries/new-zealand',
    category: 'Destination Hub',
    anchorText: 'Study in New Zealand 2026: Fee-Paying Visa & 3-Yr PSW',
    highlight: 'NZD $20,000/yr PoF · 8 QS-ranked universities',
  },
  {
    to: '/countries/greece',
    category: 'Destination Hub',
    anchorText: 'Study in Greece 2026: Athens Living Costs & Visa D.4.1',
    highlight: '€675–€1,165/mo · €7,800/yr PoF · 12m PSW',
  },
  {
    to: '/countries/philippines',
    category: 'Destination Hub',
    anchorText: 'Study in the Philippines 2026: English Degrees & 9(f) Visa',
    highlight: 'Manila PHP 23.5k–48.2k/mo · ACR I-Card guide',
  },
  {
    to: '/degree-recognition',
    category: 'Qualifications',
    anchorText: 'International Qualifications Comparison & GPA/ECTS Guide',
    highlight: 'US 4.0 GPA · UK 2:1 · ECTS · Indian CGPA · IB',
  },
  {
    to: '/scholarships/eligibility',
    category: 'Scholarships',
    anchorText: 'Scholarships by Degree Level (UG, Masters & PhD 2026)',
    highlight: 'Interactive eligibility check across 150 awards',
  },
];

export function MostSearchedGrid({ className = 'mt-8' }: { className?: string }) {
  return (
    <section
      aria-label="Most Searched Universities, Courses and Visa Guides"
      className={`${className} border border-slate-200 rounded-lg p-5 sm:p-6 bg-slate-50/70`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-800 uppercase">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>High-Demand 2026–2027 Guides</span>
          </p>
          <h2 className="mt-1 font-display font-bold text-lg sm:text-xl text-slate-950">
            Most Searched Universities, Courses &amp; Visa Guides (2026)
          </h2>
        </div>
        <Link to="/guides" className="text-xs font-semibold text-blue-700 hover:underline shrink-0">
          All Evergreen Study Guides →
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {MOST_SEARCHED_LINKS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group border border-slate-200 rounded-md p-3.5 bg-white hover:border-blue-300 hover:bg-blue-50/30 transition-colors flex flex-col justify-between gap-2"
          >
            <div>
              <span className="text-[11px] font-mono font-semibold text-blue-800 uppercase">
                {item.category}
              </span>
              <p className="mt-1 font-display font-semibold text-xs sm:text-sm text-slate-950 group-hover:text-blue-700 leading-snug">
                {item.anchorText}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
              <span className="truncate">{item.highlight}</span>
              <ArrowRight className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
