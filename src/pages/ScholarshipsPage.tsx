import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { Link, useRouter } from '@/src/lib/router';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import type { ScholarshipEligibilityGroup, ScholarshipFundingType } from '@/src/types/education';

export function ScholarshipsPage({ fullyFundedOnly = false }: { fullyFundedOnly?: boolean }) {
  const { search } = useRouter();
  const initialQ = new URLSearchParams(search).get('q') ?? '';
  const [q, setQ] = useState(initialQ);
  const [hostCountry, setHostCountry] = useState('ALL');
  const [fundingType, setFundingType] = useState<'ALL' | ScholarshipFundingType>(
    fullyFundedOnly ? 'FULLY_FUNDED' : 'ALL'
  );
  const [studyLevel, setStudyLevel] = useState<'ALL' | 'Bachelor' | 'Master' | 'Doctorate' | 'Research'>('ALL');
  const [nationalityGroup, setNationalityGroup] = useState<'ALL' | ScholarshipEligibilityGroup>('ALL');

  const hostCountries = useMemo(
    () => Array.from(new Set(VERIFIED_SCHOLARSHIPS.map((s) => s.hostCountry))).sort(),
    []
  );

  const effectiveFunding = fullyFundedOnly ? 'FULLY_FUNDED' : fundingType;

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return VERIFIED_SCHOLARSHIPS.filter((s) => {
      if (hostCountry !== 'ALL' && s.hostCountry !== hostCountry) return false;
      if (effectiveFunding !== 'ALL' && s.fundingType !== effectiveFunding) return false;
      if (studyLevel !== 'ALL' && !s.studyLevels.includes(studyLevel)) return false;
      if (nationalityGroup !== 'ALL' && s.eligibleNationalities !== nationalityGroup) return false;
      if (
        query &&
        !s.name.toLowerCase().includes(query) &&
        !s.provider.toLowerCase().includes(query) &&
        !s.hostCountry.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });
  }, [q, hostCountry, effectiveFunding, studyLevel, nationalityGroup]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={
          fullyFundedOnly
            ? 'Fully Funded Scholarships (Verified) — StudyAbroadFinder.com'
            : 'Global Scholarship Finder (28 Verified Programs) — StudyAbroadFinder.com'
        }
        description="Search verified international government and flagship scholarships, clearly separating fully funded awards from partial grants and tuition discounts."
        canonicalPath={fullyFundedOnly ? '/scholarships/fully-funded' : '/scholarships'}
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">Home</Link> / Scholarships
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          {fullyFundedOnly
            ? 'Fully Funded Scholarship Intelligence'
            : `Global Scholarship Finder (${VERIFIED_SCHOLARSHIPS.length} Verified Awards)`}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          Verified government, bilateral, and institutional awards. Fully funded scholarships (tuition + stipend) are explicitly separated from partial stipends and tuition discounts.
        </p>

        <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
          <Link
            to="/scholarships"
            className={!fullyFundedOnly ? 'text-blue-700 underline' : 'text-slate-600 hover:text-slate-950'}
          >
            All Scholarships ({VERIFIED_SCHOLARSHIPS.length})
          </Link>
          <span aria-hidden="true">·</span>
          <Link
            to="/scholarships/fully-funded"
            className={fullyFundedOnly ? 'text-blue-700 underline' : 'text-slate-600 hover:text-slate-950'}
          >
            Fully Funded Only ({VERIFIED_SCHOLARSHIPS.filter((s) => s.fundingType === 'FULLY_FUNDED').length})
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/scholarships/eligibility" className="text-slate-700 hover:text-blue-700">
            Interactive Eligibility Checker →
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/deadlines" className="text-slate-700 hover:text-blue-700">
            Deadline Calendar →
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="relative">
          <label htmlFor="sch-q" className="block text-xs font-semibold text-slate-700 mb-1">
            Keyword or Provider
          </label>
          <Search className="w-4 h-4 text-slate-400 absolute start-3 bottom-3 pointer-events-none" />
          <input
            id="sch-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. Chevening, DAAD..."
            className="w-full h-10 ps-9 pe-3 bg-white border border-slate-300 rounded-md text-sm"
          />
        </div>

        <div>
          <label htmlFor="sch-host" className="block text-xs font-semibold text-slate-700 mb-1">
            Host Country
          </label>
          <select
            id="sch-host"
            value={hostCountry}
            onChange={(e) => setHostCountry(e.target.value)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Host Countries</option>
            {hostCountries.map((h) => (
              <option key={h} value={h}>{h}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sch-fund" className="block text-xs font-semibold text-slate-700 mb-1">
            Funding Type
          </label>
          <select
            id="sch-fund"
            disabled={fullyFundedOnly}
            value={effectiveFunding}
            onChange={(e) => setFundingType(e.target.value as typeof fundingType)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm disabled:opacity-60"
          >
            <option value="ALL">All Funding Types</option>
            <option value="FULLY_FUNDED">Fully Funded</option>
            <option value="PARTIALLY_FUNDED">Partially Funded</option>
            <option value="TUITION_DISCOUNT">Tuition Discount</option>
          </select>
        </div>

        <div>
          <label htmlFor="sch-lvl" className="block text-xs font-semibold text-slate-700 mb-1">
            Study Level
          </label>
          <select
            id="sch-lvl"
            value={studyLevel}
            onChange={(e) => setStudyLevel(e.target.value as typeof studyLevel)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Study Levels</option>
            <option value="Bachelor">Bachelor</option>
            <option value="Master">Master</option>
            <option value="Doctorate">Doctorate</option>
            <option value="Research">Research</option>
          </select>
        </div>

        <div>
          <label htmlFor="sch-nat" className="block text-xs font-semibold text-slate-700 mb-1">
            Nationality Group
          </label>
          <select
            id="sch-nat"
            value={nationalityGroup}
            onChange={(e) => setNationalityGroup(e.target.value as typeof nationalityGroup)}
            className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All Eligibility Groups</option>
            <option value="ALL_INTERNATIONAL">All International</option>
            <option value="DEVELOPING_AND_PARTNER">Partner / Developing Countries</option>
            <option value="COMMONWEALTH">Commonwealth Citizens</option>
            <option value="NON_EEA">Non-EEA Nationals</option>
            <option value="ASEAN">ASEAN Nationals</option>
          </select>
        </div>
      </div>

      <p className="mt-4 text-xs font-mono tabular-nums text-slate-600">
        Showing {filtered.length} of {VERIFIED_SCHOLARSHIPS.length} verified scholarships
      </p>

      <div className="mt-4">
        <AdSlot slotId="scholarships-top-inline" format="inline" />
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((sch) => (
          <article key={sch.id} className="border border-slate-200 rounded-lg p-5 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-mono text-slate-600">
                  {sch.hostCountry} · {sch.fundingType.replace('_', ' ')}
                </span>
                <VerificationBadge status={sch.verificationStatus} compact />
              </div>
              <h2 className="mt-2 font-display font-bold text-lg text-slate-950">
                <Link to={`/scholarships/${sch.slug}`} className="hover:text-blue-700">
                  {sch.name}
                </Link>
              </h2>
              <p className="mt-1 text-xs font-medium text-slate-600">Provider: {sch.provider}</p>
              <dl className="mt-3 space-y-1 text-xs text-slate-700">
                <div>
                  <dt className="inline font-semibold">Tuition: </dt>
                  <dd className="inline">{sch.tuitionCoverage}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Stipend: </dt>
                  <dd className="inline">{sch.livingStipend}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Typical Window: </dt>
                  <dd className="inline">{sch.typicalDeadlineWindow}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Levels: </dt>
                  <dd className="inline">{sch.studyLevels.join(', ')}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
              <Link to={`/scholarships/${sch.slug}`} className="inline-flex items-center gap-1 text-blue-700 hover:underline">
                <span>Full Rules & Breakdown</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={sch.officialApplicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-950"
              >
                <span>Official Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
