import { useRef } from 'react';
import type { Project } from '../content/types';
import { illustrations, projectHref, tableArt } from '../content/workingTable';
import RealityScrubber from '../components/collection/RealityScrubber';
import CommercialExhibit from '../components/exhibits/CommercialExhibits';
import { engineering } from '../content/projectEngineering';
import { workshopProjects } from '../content/workshop';

export function CommercialProject({ project, returnToIndex }: { project: Project; returnToIndex: boolean }) {
  const art = illustrations[project.id];
  const links = project.links;
  const product = links?.live ?? art.source;
  const store = links?.appStore ?? art.appStore;
  const record = engineering[project.id];
  const engineeringStart = useRef<HTMLHeadingElement>(null);
  const related = project.id === 'calmtrade' ? 'first-face' : project.id === 'first-face' ? 'chatalif' : 'calmtrade';
  const relatedTitle = related === 'chatalif' ? 'ChatAlif' : related === 'first-face' ? 'First Face' : 'CalmTrade';

  return (
    <article className="shell reading detail commercial-detail">
      <a className="return-link" href={returnToIndex ? '#work/all' : '#work'}>← {returnToIndex ? 'All work' : 'Selected work'}</a>
      <h1>{project.title}<span className="accent">.</span></h1>
      <div className="project-access" aria-label="Project resources" role="group">
        <button type="button" onClick={() => {
          engineeringStart.current?.scrollIntoView({ block: 'start' });
          engineeringStart.current?.focus({ preventScroll: true });
        }}>{record.contribution ? 'My contribution' : 'iOS engineering'} ↓</button>
        {project.id === 'first-face' && <a href="https://www.firstface.app/getting-started.html">App tutorials ↗</a>}
        {product && <a href={product}>{project.id === 'stuudje' ? 'Archived listing' : 'Product site'} ↗</a>}
        {store && <a href={store}>App Store ↗</a>}
      </div>
      <div className="project-display">
        <figure className="detail-art">
          <img src={tableArt(art.file)} alt={art.alt} width="1536" height="1024" />
          <figcaption>Concept illustration <span aria-hidden="true">·</span> <a href={tableArt(art.file)} target="_blank" rel="noreferrer">View full artwork</a></figcaption>
        </figure>
        <CommercialExhibit key={project.id} id={project.id} />
      </div>
      <div className="detail-copy">
        <p className="detail-intro">{art.summary}</p>
        {record.contribution && (
          <><h2 ref={engineeringStart} tabIndex={-1}>My contribution</h2><p>{record.contribution}</p></>
        )}
        <h2 ref={record.contribution ? undefined : engineeringStart} tabIndex={record.contribution ? undefined : -1}>iOS engineering</h2>
        {project.role && <p>{project.role.join(' · ')}</p>}
        <p>{record.implementation}</p>
        <details>
          <summary>Challenge and project notes</summary>
          {project.problem && <p>{project.problem}</p>}
          {project.id !== 'cliqk' && project.decisions?.map(decision => <p key={decision}>{decision}</p>)}
          <p>{record.documentation}</p>
        </details>
        <nav className="related-links" aria-label="Related work">
          <a href={projectHref(related)}>{relatedTitle} ↗</a>
          <a href="#work/all">All work ↗</a>
        </nav>
      </div>
    </article>
  );
}

export function IndependentProject({ realityFit }: { realityFit: boolean }) {
  const entry = workshopProjects.find(project => project.id === (realityFit ? 'realityfit' : 'picklerpro'))!;
  const art = illustrations.picklerpro;

  return (
    <article className="shell reading detail">
      <a className="return-link" href="#workshop">← Workshop</a>
      <h1>{entry.title}<span className="accent">.</span></h1>
      {realityFit ? <RealityScrubber /> : (
        <figure className="detail-art">
          <img src={tableArt(art.file)} alt={art.alt} />
          <figcaption><strong>Concept illustration</strong> · Miniature interpretation of the product idea.</figcaption>
        </figure>
      )}
      <div className="detail-copy">
        <p className="detail-status">{entry.kind}</p>
        <p className="detail-intro">{entry.description}</p>
        <h2>{realityFit ? 'The Blender study' : 'The prototype'}</h2>
        <p>{realityFit
          ? 'The 7½-second Blender visualization follows a chair from a translucent placement preview to the furnished room. The four steps explore how someone might judge where a piece of furniture fits.'
          : 'I explored recording or importing a match on iOS, keeping score manually, and using audio and motion to suggest highlights. The prototype supports exporting clips.'}</p>
        <nav className="related-links" aria-label="Related experiments">
          <a href={realityFit ? '#project/picklerpro' : '#realityfit'}>{realityFit ? 'PicklerPro' : 'RealityFit'} ↗</a>
        </nav>
      </div>
    </article>
  );
}
