import {CookieBanner} from './components/CookieBanner';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Link, RouterProvider, useRouter} from './components/Router';
import {AboutPage} from './pages/AboutPage';
import {ArticleDetailPage} from './pages/ArticleDetailPage';
import {CaseStudiesPage} from './pages/CaseStudiesPage';
import {CaseStudyDetailPage} from './pages/CaseStudyDetailPage';
import {ConsultationPage} from './pages/ConsultationPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {IndustriesPage} from './pages/IndustriesPage';
import {InsightsPage} from './pages/InsightsPage';
import {PrivacyPolicyPage, TermsPage} from './pages/LegalPages';
import {ProductsPage} from './pages/ProductsPage';
import {ServiceDetailPage} from './pages/ServiceDetailPage';
import {ServicesIndexPage} from './pages/ServicesIndexPage';

function RouteView() {
  const {pathname} = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/services') return <ServicesIndexPage />;
  if (pathname.startsWith('/services/')) {
    return <ServiceDetailPage slug={pathname.slice('/services/'.length)} />;
  }
  if (pathname === '/industries') return <IndustriesPage />;
  if (pathname === '/products') return <ProductsPage />;
  if (pathname === '/case-studies') return <CaseStudiesPage />;
  if (pathname.startsWith('/case-studies/')) {
    return <CaseStudyDetailPage slug={pathname.slice('/case-studies/'.length)} />;
  }
  if (pathname === '/insights') return <InsightsPage />;
  if (pathname.startsWith('/insights/')) {
    return <ArticleDetailPage slug={pathname.slice('/insights/'.length)} />;
  }
  if (pathname === '/consultation') return <ConsultationPage />;
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/privacy-policy') return <PrivacyPolicyPage />;
  if (pathname === '/terms') return <TermsPage />;

  return (
    <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-28 space-y-6">
      <p className="font-mono text-[12px] text-[#B85D00]">404</p>
      <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#080131]">Page not found</h1>
      <p className="text-[15.5px] text-[#52596A] max-w-lg">
        The page you requested could not be found. Return to the homepage to explore services, products, and consultation scheduling.
      </p>
      <Link
        to="/"
        className="inline-flex items-center px-6 py-3 text-[14px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] transition-colors"
      >
        Back to Home
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#080131]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <RouteView />
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </RouterProvider>
  );
}
