import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { directions } from './content';
import './screen.css';

const pages = {
  engineer: lazy(() => import('./Engineer')),
  'world-builder': lazy(() => import('./WorldBuilder')),
  'product-lab': lazy(() => import('./ProductLab')),
};

export function Comparison() {
  return <main id="main" className="comparison wrap">
    <p className="eyebrow">Private design review</p>
    <h1>Three ways<br />into the work<span>.</span></h1>
    <div className="compare-list">{directions.map(({ slug, title, prompt }, index) =>
      <a href={`/experiments/${slug}`} key={slug}><span className="compare-letter">{'ABC'[index]}</span><div><strong>{title}</strong><small>{prompt}</small></div><span aria-hidden="true">↗</span></a>
    )}</div>
  </main>;
}

const slug = location.pathname.split('/')[2] as keyof typeof pages;
const Page = pages[slug];
const title = directions.find((direction) => direction.slug === slug)?.title;
document.title = `${title ?? 'Cinematic experiments'} · Anas Parekh`;

createRoot(document.getElementById('root')!).render(<>
  <a className="skip" href="#main">Skip to content</a>
  <header className="mast"><a className="brand" href="/experiments">Anas Parekh<span>iOS engineer · Independent product builder</span></a>
    <nav aria-label="Experiments"><a href="/experiments" aria-current={!Page ? 'page' : undefined}>Compare</a>{directions.map((direction, index) =>
      <a key={direction.slug} href={`/experiments/${direction.slug}`} aria-label={direction.title} aria-current={slug === direction.slug ? 'page' : undefined}><span className="nav-letter" aria-hidden="true">{'ABC'[index]}</span><span className="nav-title" aria-hidden="true">{direction.title.replace('The ', '')}</span></a>
    )}</nav>
  </header>
  <Suspense fallback={<main id="main" className="wrap" aria-busy="true"><h1>{title}</h1></main>}>{Page ? <Page /> : <Comparison />}</Suspense>
</>);
