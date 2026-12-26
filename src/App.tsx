import Contact from './components/pocket/Contact';
import { useScrollOrchestrator } from './motion/scroll';
import Home from './pages/Home';

export default function App() {
  useScrollOrchestrator();

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="shell masthead">
        <a className="site-brand" href="#">Pocket Universe</a>
        <nav aria-label="Main navigation">
          <a href="#nodes">Work</a>
          <a href="#journal">Workshop</a>
          <a href="#timeline">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}><Home /></main>
      <Contact />
    </>
  );
}
