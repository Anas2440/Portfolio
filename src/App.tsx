import { Suspense, lazy, useEffect } from 'react';
import Navbar from './components/Navbar';
import { scrollToAnchor } from './utils/scrollToAnchor';

const Home = lazy(() => import('./pages/Home'));
const Footer = lazy(() => import('./components/Footer'));
const FloatingWidget = lazy(() => import('./components/FloatingWidget'));
const PortfolioGuide = lazy(() => import('./components/PortfolioGuide'));

const PageFallback = () => (
  <div className="min-h-screen bg-[#070b12]" aria-hidden>
    <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent" />
    </div>
  </div>
);

function App() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      event.preventDefault();
      scrollToAnchor(href);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <div className="dark min-h-screen bg-[#070b12]">
      <Navbar />
      <main>
        <Suspense fallback={<PageFallback />}>
          <Home />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <PortfolioGuide />
        <FloatingWidget />
      </Suspense>
    </div>
  );
}

export default App;
