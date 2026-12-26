import { useLayoutEffect, useRef } from 'react';
import About from './components/pocket/About';
import Contact from './components/pocket/Contact';
import Workshop from './components/pocket/Workshop';
import { projects } from './content/projects';
import Home from './pages/Home';
import { CommercialProject, IndependentProject } from './pages/Project';
import { Folio, WorkIndex } from './pages/Work';

import { getTableObject, useTableRoute } from './hooks/useTableRoute';

export default function App() {
  const hash = useTableRoute();
  const [path, slug] = hash.split('/');
  const project = (path === 'project' || path === 'collection')
    ? projects.find(entry => entry.slug === slug || (entry.id === 'chatalif' && slug === 'chat-alif'))
    : undefined;
  const realityFit = path === 'realityfit' || ((path === 'collection' || path === 'project') && slug === 'realityfit');
  const pickler = path === 'project' && slug === 'picklerpro';
  const page = project ? 'project'
    : realityFit || pickler ? 'independent'
    : path === 'work' && slug === 'all' ? 'index'
    : ['work', 'collection', 'nodes'].includes(path) ? 'folio'
    : path === 'about' || path === 'timeline' ? 'about'
    : path === 'workshop' || path === 'journal' ? 'workshop'
    : path === 'contact' ? 'contact'
    : 'home';
  const scene = page === 'home' || page === 'folio';
  const workCurrent = page === 'folio' || page === 'index' || page === 'project';
  const main = useRef<HTMLElement>(null);
  const navigation = useRef<HTMLDetailsElement>(null);
  const previousHash = useRef<string>();
  const returnSource = useRef('work');
  const title = project?.title ?? ({
    home: 'Pocket Universe', folio: 'Selected work', index: 'All work', project: 'Project',
    independent: realityFit ? 'RealityFit' : 'PicklerPro', about: 'About', workshop: 'Workshop', contact: 'Contact',
  }[page]);

  useLayoutEffect(() => {
    document.title = page === 'home' ? 'Anas Parekh — Pocket Universe' : `${title} · Anas Parekh`;
    if (hash !== previousHash.current && (hash || previousHash.current !== undefined)) {
      window.scrollTo(0, 0);
      const object = hash === '' && previousHash.current ? getTableObject(previousHash.current) : undefined;
      const returnTarget = object ? main.current?.querySelector<HTMLElement>(`[data-table-object="${object}"]`) : null;
      (returnTarget ?? main.current)?.focus({ preventScroll: true });
    }
    previousHash.current = hash;
    if (navigation.current) navigation.current.open = false;
  }, [hash, page, title]);

  const navLinks = () => (
    <>
      <a href="#work" aria-current={workCurrent ? 'page' : undefined}>Work</a>
      <a href="#about" aria-current={page === 'about' ? 'page' : undefined}>About</a>
      <a href="#contact" className="accent" aria-current={page === 'contact' ? 'page' : undefined}>Contact <span aria-hidden="true">↗</span></a>
    </>
  );

  return (
    <div className={scene ? `site site--${page}` : 'site'} onClick={event => {
      if ((event.target as HTMLElement).closest('a[href^="#project/"]')) returnSource.current = page === 'index' ? 'index' : 'work';
    }}>
      <a href="#main-content" className="skip-link" onClick={event => {
        event.preventDefault();
        main.current?.scrollIntoView();
        main.current?.focus({ preventScroll: true });
      }}>Skip to content</a>
      <header className="working-masthead">
        <a className="working-brand" href="#" aria-label="Anas Parekh, home">Anas Parekh<span className="accent">.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{navLinks()}</nav>
        <details className="phone-menu" ref={navigation}>
          <summary>Menu</summary>
          <nav aria-label="Main navigation" onClick={() => {
            if (navigation.current) navigation.current.open = false;
          }}>{navLinks()}</nav>
        </details>
      </header>
      <main id="main-content" tabIndex={-1} ref={main}>
        {page === 'home' && <Home />}
        {page === 'folio' && <Folio />}
        {page === 'index' && <WorkIndex />}
        {project && <CommercialProject key={project.id} project={project} returnToIndex={returnSource.current === 'index'} />}
        {page === 'independent' && <IndependentProject key={title} realityFit={realityFit} />}
        {page === 'about' && <About />}
        {page === 'workshop' && <Workshop />}
        {page === 'contact' && <Contact />}
      </main>
    </div>
  );
}
