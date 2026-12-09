import { Layout } from '@/src/components/Layout';
import { SeoHead } from '@/src/components/SeoHead';
import { RouterProvider, useRouter, Link } from '@/src/lib/router';
import { HomePage } from '@/src/pages/HomePage';
import { CountriesPage } from '@/src/pages/CountriesPage';
import { CountryDetailPage } from '@/src/pages/CountryDetailPage';
import { RoutePage } from '@/src/pages/RoutePage';
import { ComparePage } from '@/src/pages/ComparePage';
import { ToolsPage } from '@/src/pages/ToolsPage';
import { DataAuditPage } from '@/src/pages/DataAuditPage';
import { UniversitiesPage } from '@/src/pages/UniversitiesPage';
import { UniversityDetailPage } from '@/src/pages/UniversityDetailPage';
import { CoursesPage } from '@/src/pages/CoursesPage';
import { CourseDetailPage } from '@/src/pages/CourseDetailPage';
import { ScholarshipsPage } from '@/src/pages/ScholarshipsPage';
import { ScholarshipDetailPage } from '@/src/pages/ScholarshipDetailPage';
import { ScholarshipEligibilityPage } from '@/src/pages/ScholarshipEligibilityPage';
import { DeadlinesPage } from '@/src/pages/DeadlinesPage';
import { AdmissionsEligibilityPage } from '@/src/pages/AdmissionsEligibilityPage';
import { ProofOfFundsPage } from '@/src/pages/ProofOfFundsPage';
import { LanguageRequirementsPage } from '@/src/pages/LanguageRequirementsPage';
import { LivingCostsPage } from '@/src/pages/LivingCostsPage';
import { StudentWorkRightsPage } from '@/src/pages/StudentWorkRightsPage';
import { VisaModulePage } from '@/src/pages/ModuleHubPages';
import { FinderPage } from '@/src/pages/FinderPage';
import { PostStudyWorkPage } from '@/src/pages/PostStudyWorkPage';
import { JobsSalariesPage } from '@/src/pages/JobsSalariesPage';
import { CitizenshipFamilyPage, PrPathwaysPage } from '@/src/pages/PrCitizenshipFamilyPage';
import {
  DegreeRecognitionPage,
  ExchangeResearchPage,
} from '@/src/pages/DegreeRecognitionExchangePage';
import { KnowledgeCentrePage } from '@/src/pages/KnowledgeCentrePage';
import { EvergreenGuidesPage } from '@/src/pages/EvergreenGuidesPage';
import {
  AboutPage,
  AffiliateDisclosurePage,
  ContactPage,
  MethodologyPage,
  PrivacyPolicyPage,
  TermsOfUsePage,
} from '@/src/pages/TrustLegalPages';

function AppRoutes() {
  const { pathname } = useRouter();
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';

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
        <AppRoutes />
      </Layout>
    </RouterProvider>
  );
}
