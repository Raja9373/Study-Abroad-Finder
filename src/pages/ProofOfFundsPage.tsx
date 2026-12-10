import { useMemo, useState } from 'react';
import { CheckSquare, ExternalLink, Info } from 'lucide-react';
import { ALL_COUNTRIES, COUNTRIES_BY_ID } from '@/src/data/countries/registry';
import { PROOF_OF_FUNDS_BY_COUNTRY_ID, PROOF_OF_FUNDS_RECORDS } from '@/src/data/immigration/proofOfFunds';
import { CURRENCY_OPTIONS, getEntityUiStrings, getLocalizedHubMeta } from '@/src/lib/i18n';
import { Link, useRouter } from '@/src/lib/router';
import { SeoHead } from '@/src/components/SeoHead';
import { VerificationBadge } from '@/src/components/VerificationBadge';
import { CiteDataBox } from '@/src/components/CiteDataBox';
import type { DisplayCurrency } from '@/src/types/education';

const APPROX_TO_USD: Record<string, number> = {
  USD: 1,
  EUR: 1.09,
  GBP: 1.27,
  CAD: 0.72,
  AUD: 0.65,
  NZD: 0.59,
  CHF: 1.13,
  SEK: 0.095,
  JPY: 0.0066,
  SGD: 0.74,
  MYR: 0.225,
  AED: 0.272,
  CNY: 0.138,
  KRW: 0.00072,
  RUB: 0.0102,
  DKK: 0.146,
  NOK: 0.092,
  PLN: 0.248,
  CZK: 0.0425,
  HUF: 0.00265,
  HKD: 0.1285,
  TWD: 0.031,
  TRY: 0.029,
  SAR: 0.2666,
  QAR: 0.2747,
  ZAR: 0.0555,
  INR: 0.0118,
  THB: 0.029,
  IDR: 0.000063,
  VND: 0.000039,
  PHP: 0.017,
  EGP: 0.02,
  MAD: 0.1,
  KES: 0.0077,
  GHS: 0.065,
  BRL: 0.165,
  MXN: 0.049,
  ARS: 0.00098,
  CLP: 0.00102,
  COP: 0.00023,
};

export function ProofOfFundsPage() {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const [countryId, setCountryId] = useState('DE');
  const [displayCurr, setDisplayCurr] = useState<DisplayCurrency>('USD');
  const [annualTuitionInput, setAnnualTuitionInput] = useState<number>(0);

  const selectedCountry = COUNTRIES_BY_ID[countryId] ?? COUNTRIES_BY_ID.DE;
  const pof = PROOF_OF_FUNDS_BY_COUNTRY_ID[countryId] ?? null;

  const convertedSummary = useMemo(() => {
    if (!pof || pof.officialMinimumAmount === null) return null;
    const totalLocal = pof.officialMinimumAmount + Math.max(0, annualTuitionInput);
    const localToUsd = APPROX_TO_USD[pof.currency] ?? 1;
    const usdAmount = totalLocal * localToUsd;
    const targetCfg = CURRENCY_OPTIONS.find((c) => c.code === displayCurr) ?? CURRENCY_OPTIONS[0];
    const targetAmount = Math.round(usdAmount * targetCfg.approxPerUsd);
    return {
      totalLocal,
      targetAmount,
      targetSymbol: targetCfg.symbol,
      targetCode: targetCfg.code,
    };
  }, [annualTuitionInput, displayCurr, pof]);

  const hubMeta = getLocalizedHubMeta('proof-of-funds', locale, {
    title: 'Financial Requirements & Proof of Funds Checker (Module 10) — StudyAbroadFinder.com',
    description: `Official student visa financial maintenance thresholds, blocked account norms, accepted bank documents, and holding periods across ${PROOF_OF_FUNDS_RECORDS.length} verified destinations.`,
    h1: 'Financial Requirements & Proof of Funds Checker',
    subtitle:
      'Inspect official government immigration financial thresholds separately from practical city living estimates, with accepted document formats, holding periods, and sponsor rules.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={hubMeta.title}
        description={hubMeta.description}
        canonicalPath="/visa/proof-of-funds"
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> / {hubMeta.h1}
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">
          {hubMeta.h1}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">
          {hubMeta.subtitle}
        </p>
      </div>

      {/* Interactive Calculator Strip */}
      <section className="mt-6 bg-slate-50 border border-slate-200 rounded-lg p-5">
        <h2 className="font-display font-semibold text-base text-slate-950">
          Statutory Proof-of-Funds Calculator
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="pof-country" className="block text-xs font-semibold text-slate-700 mb-1">
              Destination Country
            </label>
            <select
              id="pof-country"
              value={countryId}
              onChange={(e) => {
                setCountryId(e.target.value);
                setAnnualTuitionInput(0);
              }}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              {ALL_COUNTRIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.currencyCode}) — Tier {c.tier}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pof-tuition" className="block text-xs font-semibold text-slate-700 mb-1">
              1st-Year Unpaid Tuition ({pof?.currency ?? selectedCountry.currencyCode})
            </label>
            <input
              id="pof-tuition"
              type="number"
              min={0}
              step={100}
              value={annualTuitionInput}
              onChange={(e) => setAnnualTuitionInput(Number(e.target.value) || 0)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm font-mono tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="pof-disp" className="block text-xs font-semibold text-slate-700 mb-1">
              Display Reference Currency
            </label>
            <select
              id="pof-disp"
              value={displayCurr}
              onChange={(e) => setDisplayCurr(e.target.value as DisplayCurrency)}
              className="w-full h-10 px-3 bg-white border border-slate-300 rounded-md text-sm"
            >
              {CURRENCY_OPTIONS.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Selected Country Result */}
        {pof ? (
          <div className="mt-5 bg-white border border-slate-200 rounded-lg p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-slate-500">
                  {selectedCountry.name} · Effective: {pof.effectiveDate} · Checked: {pof.lastCheckedDate}
                </p>
                <h3 className="mt-1 font-display font-bold text-lg text-slate-950">{pof.schemeName}</h3>
              </div>
              <VerificationBadge status={pof.verificationStatus} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-blue-200 bg-blue-50/60 rounded-md p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-900">
                  Official Government Minimum
                </p>
                <p className="mt-1 text-base font-bold text-slate-950">{pof.officialMinimumLabel}</p>
                <p className="mt-2 text-xs text-slate-700 leading-relaxed">{pof.officialMinimumNote}</p>
                {convertedSummary && (
                  <p className="mt-3 pt-2 border-t border-blue-200 text-xs font-mono tabular-nums text-blue-950">
                    Total with entered tuition: {pof.currency}{' '}
                    {convertedSummary.totalLocal.toLocaleString()} (approx. {convertedSummary.targetSymbol}
                    {convertedSummary.targetAmount.toLocaleString()} {convertedSummary.targetCode})
                  </p>
                )}
              </div>

              <div className="border border-slate-200 bg-slate-50 rounded-md p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                  Practical Living Estimate (Separate from Law)
                </p>
                <p className="mt-1 text-sm text-slate-800 leading-relaxed">{pof.practicalLivingEstimateNote}</p>
                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                  <Link to="/costs" className="font-semibold text-blue-700 hover:underline">
                    Compare City Living Costs →
                  </Link>
                  <a
                    href={pof.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Official Rule Source</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-700 pt-2">
              <div>
                <h4 className="font-semibold text-slate-950 mb-1.5">Accepted Financial Documents</h4>
                <ul className="space-y-1">
                  {pof.acceptedDocuments.map((doc) => (
                    <li key={doc} className="flex items-start gap-1.5">
                      <CheckSquare className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-950 mb-1.5">Holding Period / Seasoning</h4>
                <p className="leading-relaxed">{pof.holdingPeriodRule}</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-950 mb-1.5">Permitted Sponsors</h4>
                <p className="leading-relaxed">{pof.sponsorRules}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 bg-white border border-slate-300 rounded-lg p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-semibold text-base text-slate-950">
                {selectedCountry.name} — Financial Maintenance Thresholds
              </h3>
              <VerificationBadge status="AWAITING_VERIFICATION" compact />
            </div>
            <p className="mt-2 text-sm text-slate-700">
              Awaiting Official Verification — detailed blocked-account and bank-statement holding rules for Tier-{selectedCountry.tier} destinations are not yet audited. Consult the official immigration authority directly.
            </p>
            {selectedCountry.immigrationAuthority.url && (
              <a
                href={selectedCountry.immigrationAuthority.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>{selectedCountry.immigrationAuthority.name}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </section>

      {/* Currency Disclaimer */}
      <div className="mt-4 flex items-start gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-md p-3">
        <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Reference currency conversions use approximate indicative mid-market benchmarks solely for planning. Visa offices assess funds using official daily exchange rates on the date of lodgement.
        </p>
      </div>

      {/* All Verified Proof of Funds Overview Table */}
      <section className="mt-8">
        <h2 className="font-display font-bold text-lg text-slate-950">
          All {PROOF_OF_FUNDS_RECORDS.length} Officially Verified Proof of Funds Rules
        </h2>
        <div className="mt-4 overflow-x-auto border border-slate-200 rounded-lg bg-white">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Country</th>
                <th className="py-3 px-4">Official Scheme</th>
                <th className="py-3 px-4">Statutory Threshold</th>
                <th className="py-3 px-4">Holding Period</th>
                <th className="py-3 px-4">Official Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PROOF_OF_FUNDS_RECORDS.map((r) => {
                const c = COUNTRIES_BY_ID[r.countryId];
                return (
                  <tr key={r.id} className="hover:bg-slate-50/70 align-top">
                    <td className="py-3 px-4 font-medium text-slate-950 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setCountryId(r.countryId)}
                        className="text-blue-700 hover:underline font-semibold text-left"
                      >
                        {c?.name ?? r.countryId}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-700">{r.schemeName}</td>
                    <td className="py-3 px-4 text-xs font-medium text-slate-900">{r.officialMinimumLabel}</td>
                    <td className="py-3 px-4 text-xs text-slate-600">{r.holdingPeriodRule}</td>
                    <td className="py-3 px-4 text-xs whitespace-nowrap">
                      <a
                        href={r.officialSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline inline-flex items-center gap-1 font-semibold"
                      >
                        <span>Verify</span>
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

      <CiteDataBox
        pageTitle={`International Student Visa Proof of Funds & Bank Balance Rules (${PROOF_OF_FUNDS_RECORDS.length} Countries)`}
        canonicalPath="/visa/proof-of-funds"
        verifiedDate="2026-12-06"
      />
    </div>
  );
}
