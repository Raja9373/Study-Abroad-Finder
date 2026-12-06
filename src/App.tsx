import { Layout } from '@/src/components/Layout';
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
import {
  CountryDimensionModulePage,
  ExchangeResearchPage,
  FinderModulePage,
  KnowledgeCentrePage,
  VisaModulePage,
} from '@/src/pages/ModuleHubPages';

function AppRoutes() {
  const { pathname } = useRouter();
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';

  if (cleanPath === '/') return <HomePage />;
  if (cleanPath === '/countries') return <CountriesPage />;
  if (cleanPath.startsWith('/countries/')) {
    return <CountryDetailPage slug={cleanPath.slice('/countries/'.length)} />;
  }
  if (cleanPath.startsWith('/routes/')) {
    return <RoutePage routeSlug={cleanPath.slice('/routes/'.length)} />;
  }

  // Phase 2: Universities & Courses
  if (cleanPath === '/universities') return <UniversitiesPage />;
  if (cleanPath.startsWith('/universities/')) {
    return <UniversityDetailPage slug={cleanPath.slice('/universities/'.length)} />;
  }
  if (cleanPath === '/courses') return <CoursesPage />;
  if (cleanPath.startsWith('/courses/')) {
    return <CourseDetailPage slug={cleanPath.slice('/courses/'.length)} />;
  }

  // Phase 3: Scholarships & Deadlines
  if (cleanPath === '/scholarships') return <ScholarshipsPage />;
  if (cleanPath === '/scholarships/fully-funded') return <ScholarshipsPage fullyFundedOnly />;
  if (cleanPath === '/scholarships/eligibility') return <ScholarshipEligibilityPage />;
  if (cleanPath.startsWith('/scholarships/')) {
    return <ScholarshipDetailPage slug={cleanPath.slice('/scholarships/'.length)} />;
  }
  if (cleanPath === '/deadlines') return <DeadlinesPage />;

  // Core Hubs
  if (cleanPath === '/compare') return <ComparePage />;
  if (cleanPath === '/tools') return <ToolsPage />;
  if (cleanPath === '/data-audit') return <DataAuditPage />;

  // Remaining Modules
  if (cleanPath === '/finder') return <FinderModulePage />;
  if (cleanPath === '/admissions/eligibility') return <AdmissionsEligibilityPage />;
  if (cleanPath === '/visa') return <VisaModulePage />;

  if (cleanPath === '/visa/proof-of-funds') return <ProofOfFundsPage />;
  if (cleanPath === '/language-requirements') return <LanguageRequirementsPage />;
  if (cleanPath === '/costs') return <LivingCostsPage />;
  if (cleanPath === '/student-life') return <StudentWorkRightsPage />;
  if (cleanPath === '/post-study-work') {
    return (
      <CountryDimensionModulePage
        moduleId={14}
        title="Post-Study Work Permit Finder"
        description="Official post-graduation job search and work permit routes (OPT, Graduate Route, PGWP, Subclass 485, and more)."
        canonicalPath="/post-study-work"
        sectionKey="postStudyWork"
      />
    );
  }
  if (cleanPath === '/jobs-salaries') {
    return (
      <CountryDimensionModulePage
        moduleId={15}
        title="Graduate Jobs & Salary Explorer"
        description="Post-study employment transition rules and official skilled-migration frameworks."
        canonicalPath="/jobs-salaries"
        sectionKey="postStudyWork"
      />
    );
  }
  if (cleanPath === '/pr-pathways') {
    return (
      <CountryDimensionModulePage
        moduleId={16}
        title="Study-to-PR Pathways"
        description="Long-term permanent residence transitions and skilled immigration programs after graduation."
        canonicalPath="/pr-pathways"
        sectionKey="prPathways"
      />
    );
  }
  if (cleanPath === '/citizenship-family') {
    return (
      <CountryDimensionModulePage
        moduleId={17}
        title="Citizenship & Family Benefits"
        description="Official immigration authority guidance on residence continuity, family rules, and naturalization."
        canonicalPath="/citizenship-family"
        sectionKey="prPathways"
      />
    );
  }
  if (cleanPath === '/degree-recognition') {
    return (
      <CountryDimensionModulePage
        moduleId={18}
        title="Degree Recognition & Qualification Equivalency"
        description="National qualification frameworks (AQF, FHEQ, DQR, NFQ, NZQCF) and official equivalency bodies."
        canonicalPath="/degree-recognition"
        sectionKey="qualificationFramework"
      />
    );
  }

  if (cleanPath === '/exchange-research') return <ExchangeResearchPage />;
  if (cleanPath === '/knowledge-centre') return <KnowledgeCentrePage />;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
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
