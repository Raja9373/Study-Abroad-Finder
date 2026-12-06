import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, ShieldAlert } from 'lucide-react';
import { ALL_COUNTRIES, getCountryBySlug } from '@/src/data/countries/registry';
import { VERIFIED_INSTITUTIONS } from '@/src/data/institutions';
import { VERIFIED_SCHOLARSHIPS } from '@/src/data/scholarships';
import { OFFICIAL_SOURCES } from '@/src/data/sources';
import { Link, useRouter } from '@/src/lib/router';
import { usePageSeo } from '@/src/lib/seo';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { AdSlot } from '@/src/components/AdSlot';
import type { CountrySectionSummary } from '@/src/types/education';

export function CountryDetailPage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const country = getCountryBySlug(slug);
  const [originSlug, setOriginSlug] = useState('india');

  const institutions = useMemo(
    () => (country ? VERIFIED_INSTITUTIONS.filter((i) => i.countryId === country.id) : []),
    [country]
  );

  const scholarships = useMemo(
    () => (country ? VERIFIED_SCHOLARSHIPS.filter((s) => s.countryId === country.id) : []),
    [country]
  );

  const sources = useMemo(
    () => (country ? OFFICIAL_SOURCES.filter((s) => s.countryId === country.id) : []),
    [country]
  );

  usePageSeo({
    title: country
      ? `Study in ${country.name} — Official Guide, Visas & Regulators | StudyAbroadFinder.com`
      : 'Country Not Found — StudyAbroadFinder.com',
    description: country
      ? `Verified international education overview for ${country.name} (${country.id}): official education regulator, immigration portal, tuition framework, work rights, and post-study options.`
      : 'Requested country record was not found in the ISO-3166 registry.',
    canonicalPath: country ? `/countries/${country.slug}` : '/countries',
    jsonLd: country
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://studyabroadfinder.com/' },
              { '@type': 'ListItem', position: 2, name: 'Countries', item: 'https://studyabroadfinder.com/countries' },
              { '@type': 'ListItem', position: 3, name: country.name, item: `https://studyabroadfinder.com/countries/${country.slug}` },
            ],
          },
          ...(country.faqs.length > 0
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  mainEntity: country.faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.question,
                    acceptedAnswer: { '@type': 'Answer', text: f.answer },
                  })),
                },
              ]
            : []),
        ]
      : undefined,
  });

  if (!country) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display font-bold text-2xl text-slate-950">Country record not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested jurisdiction slug (&ldquo;{slug}&rdquo;) does not match our 249-country ISO-3166 directory.
        </p>
        <Link
          to="/countries"
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-semibold"
        >
          Browse All 249 Countries
        </Link>
      </div>
    );
  }

  const sections: Array<{ title: string; data: CountrySectionSummary }> = [
    { title: '1. Education System & Accreditation', data: country.educationSystem },
    { title: '2. Qualification Framework', data: country.qualificationFramework },
    { title: '3. Tuition & Cost Overview', data: country.tuitionOverview },
    { title: '4. Student Visa Summary', data: country.visaSummary },
    { title: '5. Work Rights While Studying', data: country.workRights },
    { title: '6. Post-Study Work Options', data: country.postStudyWork },
    { title: '7. Study-to-PR & Long-Term Pathways', data: country.prPathways },
  ];

  const availableOrigins = ALL_COUNTRIES.filter((c) => c.slug !== country.slug);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
        <Link to="/" className="hover:underline">Home</Link>
        <span className="mx-1.5">/</span>
        <Link to="/countries" className="hover:underline">Countries</Link>
        <span className="mx-1.5">/</span>
        <span className="text-slate-900">{country.name}</span>
      </nav>

      {/* Country Header */}
      <div className="mt-4 border-b border-slate-200 pb-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-slate-950">
              Study in {country.name}
            </h1>
            <VerificationBadge status={country.verificationStatus} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 font-mono tabular-nums">
            <span>ISO: {country.id} / {country.alpha3}</span>
            <span>·</span>
            <span className="font-sans">{country.region} ({country.subregion})</span>
            <span>·</span>
            <span>Currency: {country.currencyCode} ({country.currencySymbol})</span>
            <span>·</span>
            <span className="font-sans">Languages: {country.officialLanguages.join(', ')}</span>
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 min-w-[240px]">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>Data Coverage</span>
            <span className="font-mono tabular-nums font-semibold text-slate-950">
              {country.dataCoveragePercent}%
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-700"
              style={{ width: `${country.dataCoveragePercent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-500 font-mono tabular-nums">
            Last verified: {country.lastVerifiedDate ?? 'Pending initial audit'}
          </p>
        </div>
      </div>

      {country.verificationStatus === 'AWAITING_VERIFICATION' && (
        <div className="mt-6 border border-amber-200 bg-amber-50 rounded-lg p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-amber-950">
            <p className="font-semibold">Awaiting Official Verification</p>
            <p className="mt-1 text-amber-900">
              This jurisdiction is currently indexed at ISO-3166 baseline level. Under our zero-fabrication policy, we do not publish estimated tuition, deadlines, or visa thresholds until verified against primary government sources.
            </p>
          </div>
        </div>
      )}

      {/* Official Authorities Box */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border border-slate-200 rounded-lg p-4 bg-white">
          <p className="text-xs font-semibold text-slate-500">Official Education Regulator</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">{country.educationRegulator.name}</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <VerificationBadge status={country.educationRegulator.verificationStatus} compact />
            {country.educationRegulator.url && (
              <a
                href={country.educationRegulator.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>Official Site</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg p-4 bg-white">
          <p className="text-xs font-semibold text-slate-500">Official Immigration Authority</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">{country.immigrationAuthority.name}</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <VerificationBadge status={country.immigrationAuthority.verificationStatus} compact />
            {country.immigrationAuthority.url && (
              <a
                href={country.immigrationAuthority.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>Visa Portal</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg p-4 bg-white">
          <p className="text-xs font-semibold text-slate-500">National Study Portal</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">
            {country.officialStudyPortal?.name ?? 'Awaiting Official Verification'}
          </p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <VerificationBadge
              status={country.officialStudyPortal?.verificationStatus ?? 'AWAITING_VERIFICATION'}
              compact
            />
            {country.officialStudyPortal?.url && (
              <a
                href={country.officialStudyPortal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>Open Portal</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Route Quick Launcher */}
      <section className="mt-6 border border-slate-200 rounded-lg p-5 bg-slate-50">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex-1">
            <h2 className="font-display font-semibold text-base text-slate-950">
              Check Student Visa Route to {country.name}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Select your citizenship country to open the dedicated nationality-to-destination route intelligence page.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <select
              aria-label="Your Nationality"
              value={originSlug}
              onChange={(e) => setOriginSlug(e.target.value)}
              className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              {availableOrigins.map((o) => (
                <option key={o.id} value={o.slug}>
                  From: {o.name} ({o.id})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => navigate(`/routes/${originSlug}-to-${country.slug}`)}
              className="h-10 px-4 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-md inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <span>Open Route</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Structured 7 Sections */}
      <section className="mt-8 space-y-4">
        <h2 className="font-display font-bold text-xl text-slate-950">
          Structured Country Intelligence
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {sections.map((sec) => (
            <details
              key={sec.title}
              open
              className="border border-slate-200 rounded-lg bg-white p-5"
            >
              <summary className="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2 font-display font-semibold text-base text-slate-950">
                <span>{sec.title}</span>
                <VerificationBadge status={sec.data.verificationStatus} compact />
              </summary>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">{sec.data.summary}</p>
              {sec.data.officialGuidanceUrl && (
                <a
                  href={sec.data.officialGuidanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <span>Verify on official authority portal</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </details>
          ))}
        </div>
      </section>

      <div className="my-8">
        <AdSlot slotId={`country-${country.id}-inline`} format="inline" />
      </div>

      {/* Verified Universities & Scholarships in this country */}
      {(institutions.length > 0 || scholarships.length > 0) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {institutions.length > 0 && (
            <div className="border border-slate-200 rounded-lg p-5 bg-white">
              <h2 className="font-display font-semibold text-lg text-slate-950">
                Verified Public & National Institutions
              </h2>
              <ul className="mt-3 divide-y divide-slate-100">
                {institutions.map((inst) => (
                  <li key={inst.id} className="py-3">
                    <Link
                      to={`/universities/${inst.slug}`}
                      className="font-semibold text-sm text-slate-950 hover:text-blue-700"
                    >
                      {inst.name}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {inst.city} · {inst.publicOrPrivate}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold">
                      <Link to={`/universities/${inst.slug}`} className="text-blue-700 hover:underline">
                        Profile & Courses →
                      </Link>
                      <a
                        href={inst.officialWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-700 hover:underline inline-flex items-center gap-1"
                      >
                        <span>Official Site</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      {inst.tuitionScheduleUrl && (
                        <a
                          href={inst.tuitionScheduleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-700 hover:underline inline-flex items-center gap-1"
                        >
                          <span>Tuition Schedule</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {scholarships.length > 0 && (
            <div className="border border-slate-200 rounded-lg p-5 bg-white">
              <h2 className="font-display font-semibold text-lg text-slate-950">
                Official Government & National Scholarships
              </h2>
              <ul className="mt-3 divide-y divide-slate-100">
                {scholarships.map((sch) => (
                  <li key={sch.id} className="py-3">
                    <Link
                      to={`/scholarships/${sch.slug}`}
                      className="font-semibold text-sm text-slate-950 hover:text-blue-700"
                    >
                      {sch.name}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {sch.provider} · {sch.fundingType.replace('_', ' ')}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">{sch.tuitionCoverage}</p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold">
                      <Link to={`/scholarships/${sch.slug}`} className="text-blue-700 hover:underline">
                        Rules & Eligibility →
                      </Link>
                      <a
                        href={sch.officialApplicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-700 hover:underline"
                      >
                        <span>Official Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Official Sources Table */}
      <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-white">
        <h2 className="font-display font-semibold text-lg text-slate-950">
          Official Government & Regulator Sources
        </h2>
        {sources.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">
            Awaiting Official Verification — external primary source URLs will be added once verified by editorial audit.
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2 pe-4">Authority / Publisher</th>
                  <th className="py-2 pe-4">Scope</th>
                  <th className="py-2 pe-4">Status</th>
                  <th className="py-2">Verified Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sources.map((src) => (
                  <tr key={src.id}>
                    <td className="py-2.5 pe-4 font-medium text-slate-900">{src.publisherName}</td>
                    <td className="py-2.5 pe-4 text-slate-600">{src.scope}</td>
                    <td className="py-2.5 pe-4">
                      <VerificationBadge status={src.verificationStatus} compact />
                    </td>
                    <td className="py-2.5">
                      <a
                        href={src.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                      >
                        <span>Visit</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* FAQs */}
      {country.faqs.length > 0 && (
        <section className="mt-8 border border-slate-200 rounded-lg p-5 bg-white">
          <h2 className="font-display font-semibold text-lg text-slate-950">
            Frequently Asked Questions
          </h2>
          <dl className="mt-4 space-y-4">
            {country.faqs.map((faq) => (
              <div key={faq.question} className="border-t border-slate-100 pt-3 first:border-t-0 first:pt-0">
                <dt className="font-semibold text-sm text-slate-950">{faq.question}</dt>
                <dd className="mt-1 text-sm text-slate-600">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}
