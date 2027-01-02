import { useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import type { MouseEvent } from 'react';
import StoryHeader from './components/StoryHeader';
import Workshop from './components/pocket/Workshop';
import { projects } from './content/projects';
import PersonalStory from './pages/PersonalStory';
import { CommercialProject, IndependentProject } from './pages/Project';
import { WorkIndex } from './pages/Work';

function subscribeToHashChange(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

function readHash() {
  return window.location.hash.slice(1);
}

const storyAliases: Record<string, string> = { timeline: 'about', collection: 'work', nodes: 'work' };

export default function App() {
  const hash = useSyncExternalStore(subscribeToHashChange, readHash);
  const [path, slug, section] = hash.split('/');
  const project = (path === 'project' || path === 'collection')
    ? projects.find(entry => entry.slug === slug || (entry.id === 'chatalif' && slug === 'chat-alif'))
    : undefined;
  const realityFit = path === 'realityfit' || ((path === 'collection' || path === 'project') && slug === 'realityfit');
  const pickler = path === 'project' && slug === 'picklerpro';
  const page = project ? 'project'
    : realityFit || pickler ? 'independent'
    : path === 'work' && slug === 'all' ? 'index'
    : path === 'workshop' || path === 'journal' ? 'workshop'
    : 'home';

  const main = useRef<HTMLElement>(null);
  const navigation = useRef<HTMLDetailsElement>(null);
  const previousPage = useRef<string>();
  const returnSource = useRef('#all-work');
  const storyDeparture = useRef<{ hash: string; href: string; source: string; position: number }>();
  const title = project?.title ?? {
    home: 'iOS engineer & product builder', index: 'All work', project: 'Project',
    independent: realityFit ? 'RealityFit' : 'PicklerPro', workshop: 'Workshop',
  }[page];

  useLayoutEffect(() => {
    document.title = page === 'home' ? `Anas Parekh — ${title}` : `${title} · Anas Parekh`;
    const lastPage = previousPage.current;
    previousPage.current = page;

    if (page === 'home') {
      const anchor = storyAliases[path] ?? path;
      const destination = document.getElementById(anchor || 'home');
      const departure = storyDeparture.current;
      if (lastPage && lastPage !== 'home' && departure?.hash === hash) {
        window.scrollTo({ top: departure.position, behavior: 'instant' });
        const origin = document.getElementById(departure.source.slice(1))
          ?.querySelector<HTMLAnchorElement>(`a[href="${CSS.escape(departure.href)}"]`);
        origin?.focus({ preventScroll: true });
      } else if (destination && (lastPage !== 'home' || anchor !== path)) {
        destination.scrollIntoView({ behavior: 'instant' });
        if (lastPage && lastPage !== 'home') {
          destination.tabIndex = -1;
          destination.focus({ preventScroll: true });
        }
      }
    } else if (page === 'project' && section === 'engineering') {
      const engineering = document.getElementById('engineering');
      engineering?.scrollIntoView({ behavior: 'instant' });
      engineering?.focus({ preventScroll: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      main.current?.focus({ preventScroll: true });
    }

    if (navigation.current) navigation.current.open = false;
  }, [hash, page, path, section, title]);

  if (page === 'home') {
    return (
      <PersonalStory intro={previousPage.current === undefined} onProjectOpen={(source, href) => {
        returnSource.current = source;
        storyDeparture.current = { hash, href, source, position: window.scrollY };
      }} />
    );
  }

  function skipToContent(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    main.current?.scrollIntoView({ behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
  }

  if (project || page === 'index') {
    return (
      <div className="story story-subpage" onClick={event => {
        if (page === 'index' && (event.target as Element).closest('a[href^="#project/"]')) {
          returnSource.current = '#work/all';
        }
      }}>
        <a className="skip" href="#main-content" onClick={skipToContent}>Skip to content</a>
        <StoryHeader project />
        <main id="main-content" ref={main} tabIndex={-1}>
          {project ? <CommercialProject key={project.id} project={project} returnTo={returnSource.current} /> : <WorkIndex />}
        </main>
      </div>
    );
  }

  const navLinks = (
    <>
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a href="#contact" className="accent">Contact <span aria-hidden="true">↗</span></a>
    </>
  );

  return (
    <div className="site">
      <a href="#main-content" className="skip-link" onClick={skipToContent}>Skip to content</a>
      <header className="working-masthead">
        <a className="working-brand" href="#" aria-label="Anas Parekh, home">Anas Parekh<span className="accent">.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{navLinks}</nav>
        <details className="phone-menu" ref={navigation}>
          <summary>Menu</summary>
          <nav aria-label="Main navigation" onClick={() => {
            if (navigation.current) navigation.current.open = false;
          }}>{navLinks}</nav>
        </details>
      </header>
      <main id="main-content" tabIndex={-1} ref={main}>
        {page === 'independent' && <IndependentProject key={title} realityFit={realityFit} />}
        {page === 'workshop' && <Workshop />}
      </main>
    </div>
  );
}
