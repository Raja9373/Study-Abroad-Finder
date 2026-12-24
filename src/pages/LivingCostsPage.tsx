import { useMemo, useState } from 'react';
import { ExternalLink, Info } from 'lucide-react';
import { COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { CITY_LIVING_COSTS } from '@/src/data/studentLife/livingCostsAndWork';
import { Link, useRouter } from '@/src/lib/router';
import { buildLocalizedCitySeo, getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { isFullDepthVerifiedCountry } from '@/src/lib/seo';
import { CiteDataBox } from '@/src/components/CiteDataBox';
import { getGscSeoOverride } from '@/src/data/seoOverrides';
import { buildCityCostProgrammaticSeo } from '@/src/utils/programmaticSeo';
import { QuickAnswerBox } from '@/src/components/QuickAnswerBox';
import { FaqSection } from '@/src/components/FaqSection';

export function LivingCostsPage({ citySlug }: { citySlug?: string }) {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const matchedCity = useMemo(
    () => (citySlug ? CITY_LIVING_COSTS.find((c) => c.id.toLowerCase() === citySlug.toLowerCase()) : undefined),
    [citySlug]
  );
  const matchedCountry = matchedCity ? COUNTRIES_BY_ID[matchedCity.countryId] : undefined;
  const isFullDepthCityCountry = matchedCountry ? isFullDepthVerifiedCountry(matchedCountry) : true;

  const [countryFilter, setCountryFilter] = useState(matchedCity?.countryId ?? 'ALL');
  const [cityA, setCityA] = useState(matchedCity?.id ?? 'city-de-munich');
  const [cityB, setCityB] = useState('city-gb-london');
  const [cityC, setCityC] = useState('city-ca-toronto');

  const countriesWithCities = useMemo(() => {
    const ids = Array.from(new Set(CITY_LIVING_COSTS.map((c) => c.countryId)));
    return ids.map((id) => COUNTRIES_BY_ID[id]).filter(Boolean);
  }, []);

  const filteredCities = useMemo(() => {
    if (countryFilter === 'ALL') return CITY_LIVING_COSTS;
    return CITY_LIVING_COSTS.filter((c) => c.countryId === countryFilter);
  }, [countryFilter]);

  const compareList = useMemo(() => {
    const activeA = matchedCity?.id ?? cityA;
    return [activeA, cityB, cityC]
      .map((id) => CITY_LIVING_COSTS.find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
  }, [matchedCity, cityA, cityB, cityC]);

  const hubCostsMeta = getLocalizedHubMeta('costs', locale, {
    title: 'Education Cost & City Living Comparator (Module 12) — StudyAbroadFinder.com',
    description: `Compare city-by-city student accommodation, food, transit, utilities, and mandatory healthcare across ${CITY_LIVING_COSTS.length} major international study cities in ${countriesWithCities.length} verified countries.`,
    h1: 'City-by-City Student Living Cost Comparator',
    subtitle: `Inspect monthly student living benchmarks across ${CITY_LIVING_COSTS.length} major university cities in ${countriesWithCities.length} verified destinations — strictly separated from statutory visa proof-of-funds rules.`,
  });

  const gscOverride = matchedCity ? getGscSeoOverride(`/costs/${matchedCity.id}`) : undefined;
  const effectiveSeo =
    matchedCity && isFullDepthCityCountry
      ? (gscOverride ?? buildCityCostProgrammaticSeo(matchedCity, matchedCountry))
      : null;

  const citySeo = matchedCity
    ? buildLocalizedCitySeo({
        city: matchedCity.city,
        countryName: matchedCountry?.name ?? matchedCity.countryId,
        monthlyTotalRange: matchedCity.monthlyTotalRange,
        locale,
        englishTitle:
          effectiveSeo?.title ??
          `Student Cost of Living in ${matchedCity.city}, ${matchedCountry?.name ?? matchedCity.countryId} (${matchedCity.monthlyTotalRange}/mo) — StudyAbroadFinder.com`,
        englishDescription:
          effectiveSeo?.description ??
          `Monthly international student cost of living in ${matchedCity.city} (${matchedCountry?.name ?? matchedCity.countryId}): accommodation (${matchedCity.accommodationRange}), food (${matchedCity.foodRange}), transit (${matchedCity.transportRange}), utilities (${matchedCity.utilitiesRange}), and health insurance.`,
      })
    : null;

  const jsonLdPayload = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
        { '@type': 'ListItem', position: 2, name: 'City Living Costs', item: 'https://www.studyabroadfinder.com/costs' },
        ...(matchedCity
          ? [
              {
                '@type': 'ListItem',
                position: 3,
                name: `${matchedCity.city} Student Living Costs`,
                item: `https://www.studyabroadfinder.com/costs/${matchedCity.id}`,
              },
            ]
          : []),
      ],
    },
    ...(effectiveSeo
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: effectiveSeo.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={citySeo ? citySeo.title : hubCostsMeta.title}
        description={citySeo ? citySeo.description : hubCostsMeta.description}
        canonicalPath={matchedCity ? `/costs/${matchedCity.id}` : '/costs'}
        noindex={Boolean(matchedCity) && !isFullDepthCityCountry}
        robots={matchedCity && !isFullDepthCityCountry ? 'noindex, follow' : 'index, follow'}
        jsonLd={jsonLdPayload}
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> /{' '}
          <Link to="/costs" className="hover:underline">{ui.cityCosts}</Link>
          {matchedCity ? ` / ${matchedCity.city}` : ''}
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          {matchedCity
            ? locale === 'en' && effectiveSeo?.h1
              ? effectiveSeo.h1
              : ui.cityCostH1(matchedCity.city, matchedCountry?.name ?? matchedCity.countryId)
            : hubCostsMeta.h1}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          {matchedCity
            ? `Verified monthly student budget profile for ${matchedCity.city} (${matchedCity.monthlyTotalRange}/month in ${matchedCity.currency}), including rent, food, transit, utilities, and mandatory student health insurance.`
            : hubCostsMeta.subtitle}
        </p>
      </div>

      {effectiveSeo && matchedCity && (
        <QuickAnswerBox
          label={effectiveSeo.quickAnswerLabel}
          answer={effectiveSeo.quickAnswer}
        />
      )}

      {/* Transparent Estimate Notice */}
      <div className="mt-6 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          All monthly figures below carry an explicit <strong className="text-slate-950">Planning Estimate (Ref: 2026-11)</strong> label derived from public university Cost-of-Attendance (CoA) and national study portal guides. For legally binding visa bank-balance requirements, use the{' '}
          <Link to="/visa/proof-of-funds" className="text-blue-700 font-semibold hover:underline">
            Proof of Funds Checker
          </Link>
          .
        </p>
      </div>

      {/* 3-City Side-by-Side Comparator */}
      <section className="mt-6 border border-slate-200 rounded-lg bg-white p-5">
        <h2 className="font-display font-bold text-lg text-slate-950">
          Side-by-Side 3-City Living Cost Comparison
        </h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: 'cmp-a', label: 'City 1', val: cityA, setter: setCityA },
            { id: 'cmp-b', label: 'City 2', val: cityB, setter: setCityB },
            { id: 'cmp-c', label: 'City 3', val: cityC, setter: setCityC },
          ].map((slot) => (
            <div key={slot.id}>
              <label htmlFor={slot.id} className="block text-xs font-semibold text-slate-700 mb-1">
                {slot.label}
              </label>
              <select
                id={slot.id}
                value={slot.val}
                onChange={(e) => slot.setter(e.target.value)}
                className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
              >
                {CITY_LIVING_COSTS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.city} ({COUNTRIES_BY_ID[c.countryId]?.name ?? c.countryId})
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          {compareList.map((city) => {
            const country = COUNTRIES_BY_ID[city.countryId];
            return (
              <div key={city.id} className="border border-slate-200 rounded-lg p-4 bg-slate-50/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-slate-950">{city.city}</h3>
                    <span className="font-mono text-xs text-slate-500">
                      {country?.id} · Estimate
                    </span>
                  </div>
                  <p className="mt-1 text-lg font-mono tabular-nums font-bold text-blue-800">
                    {city.monthlyTotalRange} / mo
                  </p>

                  <dl className="mt-3 space-y-1.5 text-xs text-slate-700">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Accommodation</dt>
                      <dd className="font-mono tabular-nums text-right">{city.accommodationRange}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Food &amp; Groceries</dt>
                      <dd className="font-mono tabular-nums text-right">{city.foodRange}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Local Transit</dt>
                      <dd className="font-mono tabular-nums text-right">{city.transportRange}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Utilities</dt>
                      <dd className="font-mono tabular-nums text-right">{city.utilitiesRange}</dd>
                    </div>
                  </dl>

                  <div className="mt-3 pt-2 border-t border-slate-200 text-xs text-slate-700">
                    <span className="font-semibold text-slate-900">Mandatory Health Insurance: </span>
                    {city.mandatoryInsuranceNote}
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-500">Ref: {city.priceReferenceDate}</span>
                  <a
                    href={city.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Source Guide</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Directory Filter */}
      <section className="mt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display font-bold text-lg text-slate-950">
            All Indexed Study Cities ({filteredCities.length})
          </h2>
          <select
            aria-label="Filter cities by country"
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="ALL">All {countriesWithCities.length} Indexed Countries</option>
            {countriesWithCities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 overflow-x-auto border border-slate-200 rounded-lg bg-white">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">City / Country</th>
                <th className="py-3 px-4">Accommodation</th>
                <th className="py-3 px-4">Food</th>
                <th className="py-3 px-4">Transit</th>
                <th className="py-3 px-4">Monthly Estimate</th>
                <th className="py-3 px-4">Official Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCities.map((city) => {
                const country = COUNTRIES_BY_ID[city.countryId];
                return (
                  <tr key={city.id} className="hover:bg-slate-50/70 align-top">
                    <td className="py-3 px-4">
                      <Link to={`/costs/${city.id}`} className="font-semibold text-slate-950 hover:text-blue-700">
                        {city.city}
                      </Link>
                      <p className="text-xs text-slate-500">
                        {country?.name ?? city.countryId} · {city.sourceLabel}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-xs font-mono tabular-nums text-slate-700">{city.accommodationRange}</td>
                    <td className="py-3 px-4 text-xs font-mono tabular-nums text-slate-700">{city.foodRange}</td>
                    <td className="py-3 px-4 text-xs text-slate-700">{city.transportRange}</td>
                    <td className="py-3 px-4 text-xs font-mono tabular-nums font-bold text-slate-950">
                      {city.monthlyTotalRange}
                    </td>
                    <td className="py-3 px-4 text-xs whitespace-nowrap">
                      <a
                        href={city.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
                      >
                        <span>Guide</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {effectiveSeo && matchedCity && (
        <FaqSection
          title={`Frequently Asked Questions — Student Living Costs in ${matchedCity.city} (2026)`}
          subtitle={`Verified monthly expense ranges, official proof-of-funds thresholds, and student health insurance notes.`}
          faqs={effectiveSeo.faqs}
        />
      )}

      <CiteDataBox
        pageTitle={`Cost of Studying & City Living Benchmarks (${CITY_LIVING_COSTS.length} Student Cities)`}
        canonicalPath={matchedCity ? `/costs/${matchedCity.id}` : '/costs'}
        verifiedDate="2026-12-06"
      />
    </div>
  );
}
