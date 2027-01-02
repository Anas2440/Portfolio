import type { Project, ProjectId } from '../content/types';
import { illustrations, projectHref, tableArt } from '../content/workingTable';
import RealityScrubber from '../components/collection/RealityScrubber';
import CommercialExhibit from '../components/exhibits/CommercialExhibits';
import { engineering } from '../content/projectEngineering';
import { workshopProjects } from '../content/workshop';
import CommercialCollection from '../components/CommercialCollection';

const relatedProjects: Record<ProjectId, ProjectId[]> = {
  calmtrade: ['fettle', 'first-face'],
  'first-face': ['bookbag', 'mnd-movers-n-dolly'],
  chatalif: ['cliqk', 'stuudje'],
  wingr: ['cliqk', 'chatalif'],
  stuudje: ['bookbag', 'chatalif'],
  cliqk: ['wingr', 'chatalif'],
  bookbag: ['stuudje', 'first-face'],
  fettle: ['calmtrade', 'stuudje'],
  'mnd-movers-n-dolly': ['first-face', 'bookbag'],
};

export function CommercialProject({ project, returnTo }: { project: Project; returnTo: string }) {
  const art = illustrations[project.id];
  const product = project.links?.live ?? art.source;
  const store = project.links?.appStore ?? art.appStore;
  const record = engineering[project.id];
  const engineeringHref = `${projectHref(project.slug)}/engineering`;
  const backLabel = returnTo === '#toolkit' ? 'Technical toolkit'
    : returnTo === '#about' ? 'Career'
    : returnTo === '#calmtrade' ? 'CalmTrade story'
    : returnTo === '#thinking' ? 'Product thinking'
    : returnTo === '#work/all' ? 'All work'
    : 'Commercial work';

  return (
    <article className="commercial-detail story-case">
      <div className="case-hero">
        <div className="case-heading">
          <a className="case-return" href={returnTo}>← {backLabel}</a>
          <p className="case-category">{project.category}</p>
          <h1>{project.title}<span>.</span></h1>
          <p className="case-intro">{art.summary}</p>
          <div className="case-access" role="group" aria-label="Project resources">
            <a href={engineeringHref}>iOS engineering ↓</a>
            {project.id === 'first-face' && <a href="https://www.firstface.app/getting-started.html">App tutorials ↗</a>}
            {product && <a href={product}>{project.id === 'stuudje' ? 'Archived listing' : 'Product site'} ↗</a>}
            {store && <a href={store}>App Store ↗</a>}
          </div>
        </div>
        <figure className="case-art">
          <img src={tableArt(art.file)} alt={art.alt} width="1536" height="1024" fetchPriority="high" />
          <figcaption><a href={tableArt(art.file)} target="_blank" rel="noreferrer">View concept illustration ↗</a></figcaption>
        </figure>
      </div>
      <div className="case-evidence">
        <section className="case-engineering" id="engineering" aria-labelledby="engineering-title" tabIndex={-1}>
          <h2 id="engineering-title">iOS engineering</h2>
          {project.role && <p className="case-role">{project.role.join(' · ')}</p>}
          {record.contribution && <><h3>My contribution</h3><p>{record.contribution}</p></>}
          <p>{record.implementation}</p>
          <details>
            <summary>Challenge and project notes</summary>
            {project.problem && <p>{project.problem}</p>}
            {project.id !== 'cliqk' && project.decisions?.map(decision => <p key={decision}>{decision}</p>)}
            <p>{record.documentation}</p>
          </details>
        </section>
        <div className="case-demo">
          <CommercialExhibit id={project.id} />
        </div>
      </div>
      <section className="all-work case-related" aria-labelledby="related-title">
        <h2 id="related-title">Related work</h2>
        <CommercialCollection only={relatedProjects[project.id]} />
        <a className="case-return" href="#all-work">All commercial work ↗</a>
      </section>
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
