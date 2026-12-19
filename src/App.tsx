import { AnimatePresence, MotionConfig } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { CustomCursor } from './components/ui/CustomCursor';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { PageTransition } from './components/ui/PageTransition';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { HomePage } from './pages/HomePage';

// Route-level code splitting keeps initial load fast while keeping Home immediate
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const JourneyPage = lazy(() =>
  import('./pages/JourneyPage').then((m) => ({ default: m.JourneyPage })),
);
const VisionMissionPage = lazy(() =>
  import('./pages/VisionMissionPage').then((m) => ({ default: m.VisionMissionPage })),
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage })),
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })),
);
const TechnologyPage = lazy(() =>
  import('./pages/TechnologyPage').then((m) => ({ default: m.TechnologyPage })),
);
const ApplicationsPage = lazy(() =>
  import('./pages/ApplicationsPage').then((m) => ({ default: m.ApplicationsPage })),
);
const PrivateLabelPage = lazy(() =>
  import('./pages/PrivateLabelPage').then((m) => ({ default: m.PrivateLabelPage })),
);
const DistributorPage = lazy(() =>
  import('./pages/DistributorPage').then((m) => ({ default: m.DistributorPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoader() {
  return (
    <div
      className="min-h-[70vh] bg-[#16161D] flex items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-4">
        <span className="h-[2px] w-16 bg-[#43101F] overflow-hidden relative block">
          <span className="absolute inset-y-0 left-0 w-1/2 bg-[#D91E2A] animate-pulse" />
        </span>
        <span className="font-descriptor text-[0.62rem] text-[#F6F3F1]/55">
          Loading
        </span>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteLoader />} key={location.pathname}>
        <Routes location={location}>
          <Route
            path="/"
            element={
              <PageTransition>
                <HomePage />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <AboutPage />
              </PageTransition>
            }
          />
          <Route
            path="/journey"
            element={
              <PageTransition>
                <JourneyPage />
              </PageTransition>
            }
          />
          <Route
            path="/vision-mission"
            element={
              <PageTransition>
                <VisionMissionPage />
              </PageTransition>
            }
          />
          <Route
            path="/products"
            element={
              <PageTransition>
                <ProductsPage />
              </PageTransition>
            }
          />
          <Route
            path="/products/:slug"
            element={
              <PageTransition>
                <ProductDetailPage />
              </PageTransition>
            }
          />
          <Route
            path="/technology"
            element={
              <PageTransition>
                <TechnologyPage />
              </PageTransition>
            }
          />
          <Route
            path="/applications"
            element={
              <PageTransition>
                <ApplicationsPage />
              </PageTransition>
            }
          />
          <Route
            path="/private-label"
            element={
              <PageTransition>
                <PrivateLabelPage />
              </PageTransition>
            }
          />
          <Route
            path="/distributors"
            element={
              <PageTransition>
                <DistributorPage />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <ContactPage />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFoundPage />
              </PageTransition>
            }
          />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen w-full bg-[#16161D] text-[#F6F3F1] overflow-x-clip flex flex-col">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#D91E2A] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-white"
            >
              Skip to main content
            </a>

            <CustomCursor />
            <ScrollProgress />
            <Navbar />

            <main id="main-content" className="flex-1">
              <AnimatedRoutes />
            </main>

            <Footer />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
