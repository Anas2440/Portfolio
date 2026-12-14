import { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import { useScrollOrchestrator } from './motion/scroll';
import Home from './pages/Home';

const Footer = lazy(() => import('./components/Footer'));

function App() {
  useScrollOrchestrator();

  return (
    <div className="dark min-h-screen bg-void">
      <a href="#main-content" className="site-skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Home />
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
