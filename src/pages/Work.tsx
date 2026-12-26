import { projects } from '../content/projects';
import { illustrations, projectHref, tableArt } from '../content/workingTable';

const featured = [projects[0], projects[1]];

export function Folio() {
  return (
    <section className="folio" aria-labelledby="folio-title">
      <picture className="folio-art">
        <img src={tableArt('work-folio.webp')} width="1536" height="1024" alt="" fetchPriority="high" />
      </picture>
      <div className="folio-title">
        <h1 id="folio-title">Selected <span>work.</span></h1>
        <p>Commercial iOS engineering</p>
      </div>
      <div className="folio-entries">
        {featured.map(project => (
          <article key={project.id}>
            <h2>{project.title}</h2>
            <p>{project.category}</p>
            <a className="accent-link" href={projectHref(project.slug)} aria-label={`Read project: ${project.title}`}>Read project <span aria-hidden="true">↗</span></a>
          </article>
        ))}
        <ul className="folio-links" aria-label="More commercial projects">
          {projects.filter(project => !featured.some(entry => entry.id === project.id)).map(project => (
            <li key={project.id}><a href={projectHref(project.slug)}>{project.title}</a></li>
          ))}
        </ul>
        <a className="accent-link folio-index-link" href="#work/all">View all work <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}

export function WorkIndex() {
  return (
    <section className="shell reading work-index">
      <a className="return-link" href="#work">← Selected work</a>
      <h1>All work<span className="accent">.</span></h1>
      <ul>
        {projects.map(project => (
          <li key={project.id}>
            <a href={projectHref(project.slug)}>
              <img src={tableArt(illustrations[project.id].file)} alt="" width="160" height="110" loading="lazy" />
              <span><strong>{project.title}</strong><span>{project.category}</span></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
