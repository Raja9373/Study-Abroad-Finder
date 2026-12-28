import React from 'react';
import { ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { Link, useRouter } from '@/src/lib/router';
import { getEntityUiStrings, getLocalizedHubMeta, type HubKey } from '@/src/lib/i18n';
import { SeoHead } from '@/src/components/SeoHead';
import { CONTACT_EMAIL, SISTER_SITE_NAME, SISTER_SITE_URL } from '@/src/config/site';

const LEGAL_PATH_TO_HUB: Record<string, HubKey> = {
  '/about': 'about',
  '/methodology': 'methodology',
  '/privacy-policy': 'privacy-policy',
  '/terms-of-use': 'terms-of-use',
  '/affiliate-disclosure': 'affiliate-disclosure',
  '/contact': 'contact',
};

function LegalShell({
  title,
  breadcrumb,
  description,
  canonicalPath,
  lastUpdated,
  children,
}: {
  title: string;
  breadcrumb: string;
  description: string;
  canonicalPath: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  const { locale } = useRouter();
  const ui = getEntityUiStrings(locale);
  const hubKey = LEGAL_PATH_TO_HUB[canonicalPath] ?? 'about';
  const localized = getLocalizedHubMeta(hubKey, locale, {
    title: `${title} — StudyAbroadFinder.com`,
    description,
    h1: title,
    subtitle: description,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.studyabroadfinder.com/' },
      { '@type': 'ListItem', position: 2, name: breadcrumb, item: `https://www.studyabroadfinder.com${canonicalPath}` },
    ],
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <SeoHead
        title={localized.title}
        description={localized.description}
        canonicalPath={canonicalPath}
        jsonLd={jsonLd}
      />

      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          <Link to="/" className="hover:underline">{ui.home}</Link> / {breadcrumb}
        </p>
        <h1 className="mt-2 font-display font-bold text-3xl text-slate-950">{localized.h1}</h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">{localized.subtitle ?? description}</p>
        <p className="mt-2 text-xs font-mono text-slate-500">Last Updated: {lastUpdated}</p>
      </div>

      <div className="mt-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
        {children}
      </div>

      <nav
        aria-label="Trust & Policy Directory"
        className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-medium text-slate-600"
      >
        <Link to="/about" className="hover:text-blue-700 hover:underline">About Us</Link>
        <Link to="/methodology" className="hover:text-blue-700 hover:underline">Verification Methodology</Link>
        <Link to="/privacy-policy" className="hover:text-blue-700 hover:underline">Privacy Policy</Link>
        <Link to="/terms-of-use" className="hover:text-blue-700 hover:underline">Terms of Use</Link>
        <Link to="/affiliate-disclosure" className="hover:text-blue-700 hover:underline">Advertising &amp; Affiliate Disclosure</Link>
        <Link to="/contact" className="hover:text-blue-700 hover:underline">Contact &amp; Corrections</Link>
        <Link to="/data-audit" className="hover:text-blue-700 hover:underline">Live Launch Readiness &amp; Link Audit</Link>
      </nav>
    </article>
  );
}

export function AboutPage() {
  return (
    <LegalShell
      title="About StudyAbroadFinder.com"
      breadcrumb="About"
      description="An independent, public-information global higher education index built with zero agency gatekeeping and zero invented statistics."
      canonicalPath="/about"
      lastUpdated="2026-12-28"
    >
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">Our Public Mission</h2>
        <p>
          <strong>StudyAbroadFinder.com</strong> ("Find Your Future. Anywhere in the World.") exists to give prospective international students, parents, and academic advisors direct, plain-English access to official higher education regulators, statutory university accreditation lists, government scholarship portals, student visa rules, and post-study immigration frameworks across all 249 ISO-3166 countries and territories.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">What We Are Not (Strict Non-Agency Scope)</h2>
        <ul className="list-disc ps-5 space-y-2">
          <li>We are <strong>not</strong> an education consultancy, visa brokerage, recruitment agency, or immigration law firm.</li>
          <li>We do <strong>not</strong> operate student accounts, document upload portals, agent CRM logins, or application submission intermediaries.</li>
          <li>We do <strong>not</strong> sell university rankings or charge fees to students for accessing information or calculators.</li>
        </ul>
      </section>

      <section className="border border-slate-200 bg-slate-50 rounded-lg p-5 space-y-2">
        <div className="flex items-center gap-2 font-display font-bold text-base text-slate-950">
          <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
          <h2>Zero-Fabrication &amp; Direct Official Portal Policy</h2>
        </div>
        <p className="text-sm text-slate-700">
          Every verified university, degree course, tuition figure, visa fee, scholarship, and salary benchmark cites its primary government, statutory regulator, or university source. Where data for a country or module has not yet undergone primary verification, we display an explicit <strong>Awaiting Official Verification</strong> status badge and link strictly to the relevant national ministry or immigration portal.
        </p>
        <p className="text-sm text-slate-700">
          Accredited universities and government agencies wishing to submit official prospectus, tuition schedule, or accreditation register updates may email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono font-semibold text-blue-700 hover:underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">Our Public Information Network</h2>
        <p>
          Alongside StudyAbroadFinder.com (focused on international higher education, university admissions, scholarships, and student study permits), we also operate{' '}
          <a
            href={SISTER_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
          >
            <span>{SISTER_SITE_NAME}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>{' '}
          (<span className="font-mono text-xs">{SISTER_SITE_URL}</span>), our sister public visa information portal covering general tourist, visitor, transit, and short-stay entry requirements worldwide. Both portals operate independently as informational references and never act as paid visa brokerages or immigration agencies.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">Editorial Review &amp; Accountability</h2>
        <p>
          All country profiles, scholarship records, visa fee tables, and evergreen handbooks are maintained by the StudyAbroadFinder.com editorial desk using the primary-source hierarchy documented on our{' '}
          <Link to="/methodology" className="text-blue-700 font-semibold hover:underline">Verification Methodology</Link> page. Records undergo scheduled weekly automated link-health checks published on the{' '}
          <Link to="/data-audit" className="text-blue-700 font-semibold hover:underline">Launch Readiness &amp; Data Audit Console</Link>.
        </p>
        <p>
          We do not attribute content to fictional personas or unverified guest contributors. Readers, universities, or government offices who spot an outdated fee, deadline, or broken statutory link can submit a correction directly via{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono font-semibold text-blue-700 hover:underline">
            {CONTACT_EMAIL}
          </a>{' '}
          or our{' '}
          <Link to="/contact" className="text-blue-700 font-semibold hover:underline">Contact &amp; Corrections</Link> page.
        </p>
      </section>
    </LegalShell>
  );
}

export function MethodologyPage() {
  return (
    <LegalShell
      title="Verification Methodology & Evidence Standards"
      breadcrumb="Methodology"
      description="How StudyAbroadFinder.com classifies Tier 1, Tier 2, and Tier 3 jurisdictions, audits external official links weekly, and guards against fabricated metrics."
      canonicalPath="/methodology"
      lastUpdated="2026-12-28"
    >
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">1. Source Hierarchy</h2>
        <ol className="list-decimal ps-5 space-y-2">
          <li>
            <strong>Primary Government &amp; Statutory Authorities (Highest Priority):</strong> National immigration ministries (e.g., USCIS, UKVI, IRCC, Australian Home Affairs, BMI/BAMF, INZ, IND), national accreditation registers (DAPIP, OfS, CRICOS, DLI, Anabin, CROHO, MQR), and official national labour statistics offices (BLS, ONS, StatCan, ABS, Destatis, MHLW).
          </li>
          <li>
            <strong>Official Accredited Universities:</strong> Institutional admissions offices, published academic calendars, and official tuition schedules. We never mirror or re-host third-party PDF prospectuses.
          </li>
          <li>
            <strong>Secondary Intergovernmental Sources:</strong> UNESCO, OECD, and ENIC-NARIC networks used strictly where flagged as <span className="font-mono text-xs bg-sky-50 border border-sky-200 px-1.5 py-0.5 rounded">SECONDARY_VERIFIED</span>.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">2. Global Tier Coverage Policy (249 Jurisdictions)</h2>
        <ul className="list-disc ps-5 space-y-2">
          <li><strong>Tier 1 (20 Priority Destinations):</strong> Full multi-module verification covering accredited universities, official degree programs, scholarships, student visa checklists, proof-of-funds rules, language/MOI guidance, city living benchmarks, work rights, post-study work permits, graduate wage statistics, PR/citizenship rules, family dependant policies, and degree recognition bodies.</li>
          <li><strong>Tier 2 (110 Secondary Destinations):</strong> Verified country profiles, accredited universities, degree courses, scholarships, city living benchmarks, student work rights, statutory regulators, and official immigration portals.</li>
          <li><strong>Tier 3 (119 Regional &amp; Specialised Territories &amp; States):</strong> Verified ISO-3166 country and territory hubs with official higher-education ministries, regional university systems (UWI, USP, Campus France, Study in the UK/US/AU/NZ), student visa pathways, city living benchmarks, and student work-rights profiles (bringing total verified coverage to 249/249 jurisdictions).</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">3. Weekly Automated Link Health Auditing</h2>
        <p>
          An automated Node.js verification workflow runs weekly every Sunday at 02:30 UTC via GitHub Actions to inspect external government and university links across all 19 structured datasets and publish live status diagnostics on our <Link to="/data-audit" className="text-blue-700 font-semibold hover:underline">Launch Readiness &amp; Data Audit Console</Link>. Accredited institutions or regulators requesting record verification or URL updates can reach the editorial desk at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono font-semibold text-blue-700 hover:underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      breadcrumb="Privacy Policy"
      description="How StudyAbroadFinder.com protects visitor privacy with zero user accounts, minimal browser storage, and transparent Google AdSense disclosures."
      canonicalPath="/privacy-policy"
      lastUpdated="2026-12-06"
    >
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">1. No User Accounts or Sensitive Document Collection</h2>
        <p>
          StudyAbroadFinder.com does not offer user logins, student dashboards, or file uploads. All 15 study abroad calculators and filters execute directly inside your browser without transmitting your personal GPA, financial amounts, or passport selections to any external CRM or broker database.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">2. Browser Preferences &amp; Essential Storage</h2>
        <p>
          We may store non-sensitive display preferences (such as your chosen interface language or display currency) locally in your browser so your interface remains consistent between page views.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">3. Google AdSense &amp; Third-Party Advertising Cookies</h2>
        <p>
          We use Google AdSense to help fund ongoing verification and hosting without charging students. Third-party vendors, including Google, use cookies to serve ads based on a visitor&apos;s prior visits to this website or other websites.
        </p>
        <ul className="list-disc ps-5 space-y-2">
          <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visits to StudyAbroadFinder.com and/or other sites on the Internet.</li>
          <li>
            Visitors in the EEA, UK, and globally may opt out of personalized advertising by visiting{' '}
            <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-1">
              <span>Google Ads Settings</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>{' '}
            or{' '}
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-semibold hover:underline inline-flex items-center gap-1">
              <span>YourAdChoices</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            .
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">4. GDPR &amp; International Privacy Inquiries</h2>
        <p>
          For any privacy, cookie, or data inquiries, please contact us directly at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono font-semibold text-blue-700 hover:underline">
            {CONTACT_EMAIL}
          </a>
          . If you email us regarding a correction or privacy request, we use your address solely to respond to your inquiry and never sell or share contact details with third parties.
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsOfUsePage() {
  return (
    <LegalShell
      title="Terms of Use & Educational Disclaimer"
      breadcrumb="Terms of Use"
      description="Important legal terms governing use of StudyAbroadFinder.com: informational guidance only, no immigration or legal advice, and official source precedence."
      canonicalPath="/terms-of-use"
      lastUpdated="2026-12-06"
    >
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">1. Educational Reference Only — Not Legal or Visa Advice</h2>
        <p>
          All content, calculators, checklists, salary benchmarks, and immigration summaries published on StudyAbroadFinder.com are provided strictly for general educational and public-research purposes. Nothing on this website constitutes legal, immigration, tax, or financial advice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">2. Official Government &amp; University Precedence</h2>
        <p>
          Immigration statutes, visa fees, proof-of-funds thresholds, scholarship deadlines, and university tuition schedules change frequently by official decree. Before submitting any application or paying any deposit, you must confirm current rules directly on the linked official government or university portal.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">3. No Guarantee of Outcomes</h2>
        <p>
          Meeting minimum eligibility criteria listed on StudyAbroadFinder.com does <strong>not</strong> guarantee university admission, scholarship funding, visa approval, post-study employment, employer sponsorship, or permanent residence.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">4. External Links, Intellectual Property &amp; Inquiries</h2>
        <p>
          StudyAbroadFinder.com links directly to external university and government web pages rather than re-hosting copyrighted prospectuses or forms. External sites are governed by their own respective terms and privacy policies. For terms or intellectual property inquiries, write to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono font-semibold text-blue-700 hover:underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}

export function AffiliateDisclosurePage() {
  return (
    <LegalShell
      title="Advertising, Google AdSense & Affiliate Disclosure"
      breadcrumb="Advertising & Affiliate Disclosure"
      description="Transparent explanation of how StudyAbroadFinder.com remains 100% free for students through clearly labeled ads while protecting editorial neutrality."
      canonicalPath="/affiliate-disclosure"
      lastUpdated="2026-12-06"
    >
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">1. Editorial Independence Guarantee</h2>
        <p>
          StudyAbroadFinder.com operates on a strict separation between educational data and monetization:
        </p>
        <ul className="list-disc ps-5 space-y-2">
          <li>No university, government body, test provider, or lender can pay to alter its organic search placement, filter results, tuition listing, or verification badge.</li>
          <li>Every advertisement placement renders inside an explicitly labeled <strong>Advertisement</strong> container and never renders inside policy pages or empty search results.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">2. Google AdSense &amp; Potential Referral Links</h2>
        <p>
          We participate in Google AdSense (verified via <a href="/ads.txt" className="text-blue-700 font-semibold hover:underline">/ads.txt</a>) and may occasionally reference vetted student services (such as regulated remittance, insurance, or language preparation tools). Where any commercial referral link is ever used, it is transparently labeled as sponsored or affiliate, and never influences our official university, scholarship, or government directories. For partnership or sponsorship inquiries, contact{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono font-semibold text-blue-700 hover:underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">3. Our Public Information Network (Sister Site Disclosure)</h2>
        <p>
          For full transparency to readers and advertising reviewers, StudyAbroadFinder.com shares common editorial ownership with{' '}
          <a
            href={SISTER_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
          >
            <span>{SISTER_SITE_NAME}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>{' '}
          (<span className="font-mono text-xs">{SISTER_SITE_URL}</span>), a sister global visa and travel entry information resource. Contextual cross-links to {SISTER_SITE_NAME} on student visa or travel-preparation pages are editorial network references—never paid placements—and never replace official government immigration authority portals.
        </p>
      </section>
    </LegalShell>
  );
}

export function ContactPage() {
  return (
    <LegalShell
      title="Contact & Official Link Corrections"
      breadcrumb="Contact"
      description="Report an outdated official government URL, tuition update, or scholarship deadline directly to the StudyAbroadFinder.com editorial team."
      canonicalPath="/contact"
      lastUpdated="2026-12-06"
    >
      <section className="border border-slate-200 bg-slate-50 rounded-lg p-6 space-y-3">
        <div className="flex items-center gap-2 font-display font-bold text-lg text-slate-950">
          <Mail className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
          <h2>Official Contact, Data Updates &amp; Broken-Link Reports</h2>
        </div>
        <p className="text-sm text-slate-700">
          We welcome broken-link reports, university or government data updates, and general inquiries backed by primary official sources:
        </p>
        <dl className="text-sm space-y-2 pt-2">
          <div>
            <dt className="font-semibold text-slate-950">Official Contact Email</dt>
            <dd className="mt-0.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-mono font-semibold text-blue-700 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-slate-950">What to Include When Reporting a Data Update</h2>
        <ul className="list-disc ps-5 space-y-2">
          <li>The page URL on StudyAbroadFinder.com where the item appears.</li>
          <li>The primary official <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">.gov</code> / <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">.edu</code> / university link showing the updated policy, fee, or deadline.</li>
          <li>Effective academic year or immigration statutory date.</li>
        </ul>
      </section>
    </LegalShell>
  );
}
