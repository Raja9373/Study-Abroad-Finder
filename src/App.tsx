import { Suspense, lazy, useEffect } from 'react';
import { Layout } from '@/src/components/Layout';
import { SeoHead } from '@/src/components/SeoHead';
import { RouterProvider, useRouter, Link } from '@/src/lib/router';
import { trackPageView } from '@/src/lib/analytics';

const HomePage = lazy(() =>
  import('@/src/pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const CountriesPage = lazy(() =>
  import('@/src/pages/CountriesPage').then((m) => ({ default: m.CountriesPage }))
);
const CountryDetailPage = lazy(() =>
  import('@/src/pages/CountryDetailPage').then((m) => ({ default: m.CountryDetailPage }))
);
const RoutePage = lazy(() =>
  import('@/src/pages/RoutePage').then((m) => ({ default: m.RoutePage }))
);
const ComparePage = lazy(() =>
  import('@/src/pages/ComparePage').then((m) => ({ default: m.ComparePage }))
);
const ToolsPage = lazy(() =>
  import('@/src/pages/ToolsPage').then((m) => ({ default: m.ToolsPage }))
);
const GpaConverterPage = lazy(() =>
  import('@/src/pages/GpaConverterPage').then((m) => ({ default: m.GpaConverterPage }))
);
const GlobalGradingScalesPage = lazy(() =>
  import('@/src/pages/GlobalGradingScalesPage').then((m) => ({
    default: m.GlobalGradingScalesPage,
  }))
);
const DataAuditPage = lazy(() =>
  import('@/src/pages/DataAuditPage').then((m) => ({ default: m.DataAuditPage }))
);
const UniversitiesPage = lazy(() =>
  import('@/src/pages/UniversitiesPage').then((m) => ({ default: m.UniversitiesPage }))
);
const UniversityDetailPage = lazy(() =>
  import('@/src/pages/UniversityDetailPage').then((m) => ({ default: m.UniversityDetailPage }))
);
const CoursesPage = lazy(() =>
  import('@/src/pages/CoursesPage').then((m) => ({ default: m.CoursesPage }))
);
const CourseDetailPage = lazy(() =>
  import('@/src/pages/CourseDetailPage').then((m) => ({ default: m.CourseDetailPage }))
);
const ScholarshipsPage = lazy(() =>
  import('@/src/pages/ScholarshipsPage').then((m) => ({ default: m.ScholarshipsPage }))
);
const ScholarshipDetailPage = lazy(() =>
  import('@/src/pages/ScholarshipDetailPage').then((m) => ({ default: m.ScholarshipDetailPage }))
);
const ScholarshipEligibilityPage = lazy(() =>
  import('@/src/pages/ScholarshipEligibilityPage').then((m) => ({
    default: m.ScholarshipEligibilityPage,
  }))
);
const DeadlinesPage = lazy(() =>
  import('@/src/pages/DeadlinesPage').then((m) => ({ default: m.DeadlinesPage }))
);
const AdmissionsEligibilityPage = lazy(() =>
  import('@/src/pages/AdmissionsEligibilityPage').then((m) => ({
    default: m.AdmissionsEligibilityPage,
  }))
);
const ProofOfFundsPage = lazy(() =>
  import('@/src/pages/ProofOfFundsPage').then((m) => ({ default: m.ProofOfFundsPage }))
);
const LanguageRequirementsPage = lazy(() =>
  import('@/src/pages/LanguageRequirementsPage').then((m) => ({
    default: m.LanguageRequirementsPage,
  }))
);
const LivingCostsPage = lazy(() =>
  import('@/src/pages/LivingCostsPage').then((m) => ({ default: m.LivingCostsPage }))
);
const StudentWorkRightsPage = lazy(() =>
  import('@/src/pages/StudentWorkRightsPage').then((m) => ({ default: m.StudentWorkRightsPage }))
);
const VisaModulePage = lazy(() =>
  import('@/src/pages/ModuleHubPages').then((m) => ({ default: m.VisaModulePage }))
);
const FinderPage = lazy(() =>
  import('@/src/pages/FinderPage').then((m) => ({ default: m.FinderPage }))
);
const PostStudyWorkPage = lazy(() =>
  import('@/src/pages/PostStudyWorkPage').then((m) => ({ default: m.PostStudyWorkPage }))
);
const JobsSalariesPage = lazy(() =>
  import('@/src/pages/JobsSalariesPage').then((m) => ({ default: m.JobsSalariesPage }))
);
const CitizenshipFamilyPage = lazy(() =>
  import('@/src/pages/PrCitizenshipFamilyPage').then((m) => ({
    default: m.CitizenshipFamilyPage,
  }))
);
const PrPathwaysPage = lazy(() =>
  import('@/src/pages/PrCitizenshipFamilyPage').then((m) => ({ default: m.PrPathwaysPage }))
);
const DegreeRecognitionPage = lazy(() =>
  import('@/src/pages/DegreeRecognitionExchangePage').then((m) => ({
    default: m.DegreeRecognitionPage,
  }))
);
const ExchangeResearchPage = lazy(() =>
  import('@/src/pages/DegreeRecognitionExchangePage').then((m) => ({
    default: m.ExchangeResearchPage,
  }))
);
const KnowledgeCentrePage = lazy(() =>
  import('@/src/pages/KnowledgeCentrePage').then((m) => ({ default: m.KnowledgeCentrePage }))
);
const EvergreenGuidesPage = lazy(() =>
  import('@/src/pages/EvergreenGuidesPage').then((m) => ({ default: m.EvergreenGuidesPage }))
);
const AboutPage = lazy(() =>
  import('@/src/pages/TrustLegalPages').then((m) => ({ default: m.AboutPage }))
);
const AffiliateDisclosurePage = lazy(() =>
  import('@/src/pages/TrustLegalPages').then((m) => ({ default: m.AffiliateDisclosurePage }))
);
const ContactPage = lazy(() =>
  import('@/src/pages/TrustLegalPages').then((m) => ({ default: m.ContactPage }))
);
const MethodologyPage = lazy(() =>
  import('@/src/pages/TrustLegalPages').then((m) => ({ default: m.MethodologyPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('@/src/pages/TrustLegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsOfUsePage = lazy(() =>
  import('@/src/pages/TrustLegalPages').then((m) => ({ default: m.TermsOfUsePage }))
);

function RouteLoadingFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12" aria-busy="true">
      <div className="h-7 w-72 bg-slate-100 rounded animate-pulse" />
      <div className="mt-4 h-4 w-full max-w-2xl bg-slate-100 rounded animate-pulse" />
      <div className="mt-2 h-4 w-2/3 bg-slate-100 rounded animate-pulse" />
    </div>
  );
}

function AppRoutes() {
  const { pathname } = useRouter();
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';

  useEffect(() => {
    trackPageView(cleanPath);
  }, [cleanPath]);

  if (cleanPath === '/') return <HomePage />;
  if (cleanPath === '/countries') return <CountriesPage />;
  if (cleanPath.startsWith('/countries/')) {
    return <CountryDetailPage slug={cleanPath.slice('/countries/'.length)} />;
  }
  if (cleanPath.startsWith('/country/')) {
    return <CountryDetailPage slug={cleanPath.slice('/country/'.length)} />;
  }
  if (cleanPath.startsWith('/routes/')) {
    return <RoutePage routeSlug={cleanPath.slice('/routes/'.length)} />;
  }

  // Phase 2: Universities & Courses
  if (cleanPath === '/universities') return <UniversitiesPage />;
  if (cleanPath.startsWith('/universities/')) {
    return <UniversityDetailPage slug={cleanPath.slice('/universities/'.length)} />;
  }
  if (cleanPath.startsWith('/university/')) {
    return <UniversityDetailPage slug={cleanPath.slice('/university/'.length)} />;
  }
  if (cleanPath === '/courses') return <CoursesPage />;
  if (cleanPath.startsWith('/courses/')) {
    return <CourseDetailPage slug={cleanPath.slice('/courses/'.length)} />;
  }
  if (cleanPath.startsWith('/course/')) {
    return <CourseDetailPage slug={cleanPath.slice('/course/'.length)} />;
  }

  // Phase 3: Scholarships & Deadlines
  if (cleanPath === '/scholarships') return <ScholarshipsPage />;
  if (cleanPath === '/scholarships/fully-funded') return <ScholarshipsPage fullyFundedOnly />;
  if (cleanPath === '/scholarships/eligibility') return <ScholarshipEligibilityPage />;
  if (cleanPath.startsWith('/scholarships/')) {
    return <ScholarshipDetailPage slug={cleanPath.slice('/scholarships/'.length)} />;
  }
  if (cleanPath.startsWith('/scholarship/')) {
    return <ScholarshipDetailPage slug={cleanPath.slice('/scholarship/'.length)} />;
  }
  if (cleanPath === '/deadlines') return <DeadlinesPage />;

  // Core Hubs
  if (cleanPath === '/compare') return <ComparePage />;
  if (cleanPath === '/tools') return <ToolsPage />;
  if (cleanPath === '/gpa-converter') return <GpaConverterPage />;
  if (cleanPath === '/gpa-converter/global-grading-scales-comparison') {
    return <GlobalGradingScalesPage />;
  }
  if (cleanPath.startsWith('/gpa-converter/')) {
    return <GpaConverterPage pairSlug={cleanPath.slice('/gpa-converter/'.length)} />;
  }
  if (cleanPath === '/data-audit') return <DataAuditPage />;

  // Phase 1–8 Modules
  if (cleanPath === '/finder') return <FinderPage />;
  if (cleanPath === '/admissions/eligibility') return <AdmissionsEligibilityPage />;
  if (cleanPath === '/visa') return <VisaModulePage />;

  if (cleanPath === '/visa/proof-of-funds') return <ProofOfFundsPage />;
  if (cleanPath === '/language-requirements') return <LanguageRequirementsPage />;
  if (cleanPath === '/costs') return <LivingCostsPage />;
  if (cleanPath.startsWith('/costs/')) {
    return <LivingCostsPage citySlug={cleanPath.slice('/costs/'.length)} />;
  }
  if (cleanPath === '/student-life') return <StudentWorkRightsPage />;
  if (cleanPath === '/post-study-work') return <PostStudyWorkPage />;
  if (cleanPath === '/jobs-salaries') return <JobsSalariesPage />;
  if (cleanPath === '/pr-pathways') return <PrPathwaysPage />;
  if (cleanPath === '/citizenship-family') return <CitizenshipFamilyPage />;
  if (cleanPath === '/degree-recognition') return <DegreeRecognitionPage />;
  if (cleanPath === '/exchange-research') return <ExchangeResearchPage />;
  if (cleanPath === '/knowledge-centre') return <KnowledgeCentrePage />;
  if (cleanPath.startsWith('/knowledge-centre/')) {
    return <KnowledgeCentrePage slug={cleanPath.slice('/knowledge-centre/'.length)} />;
  }
  if (cleanPath === '/guides') return <EvergreenGuidesPage />;
  if (cleanPath.startsWith('/guides/')) {
    return <EvergreenGuidesPage slug={cleanPath.slice('/guides/'.length)} />;
  }

  // Phase 9: Legal, Compliance & Public Trust Pages
  if (cleanPath === '/about') return <AboutPage />;
  if (cleanPath === '/methodology') return <MethodologyPage />;
  if (cleanPath === '/privacy-policy') return <PrivacyPolicyPage />;
  if (cleanPath === '/terms-of-use') return <TermsOfUsePage />;
  if (cleanPath === '/affiliate-disclosure') return <AffiliateDisclosurePage />;
  if (cleanPath === '/contact') return <ContactPage />;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
      <SeoHead
        title="Page Not Found (404) — StudyAbroadFinder.com"
        description="The requested URL does not exist on StudyAbroadFinder.com."
        canonicalPath={cleanPath}
        noindex
      />
      <h1 className="font-display font-bold text-2xl text-slate-950">Page Not Found</h1>
      <p className="mt-2 text-sm text-slate-600">
        The requested route ({cleanPath}) is not registered. Return to the global homepage or explore all 249 countries.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link to="/" className="px-4 py-2 bg-blue-700 text-white rounded-lg text-sm font-semibold">
          Home
        </Link>
        <Link to="/countries" className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-semibold text-slate-800">
          249 Countries
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Layout>
        <Suspense fallback={<RouteLoadingFallback />}>
          <AppRoutes />
        </Suspense>
      </Layout>
    </RouterProvider>
  );
}
