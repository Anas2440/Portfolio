import { projects } from '../content/projects';
import { illustrations, projectHref, tableArt } from '../content/workingTable';
import type { ProjectId } from '../content/types';

export default function CommercialCollection({ only }: { only?: ProjectId[] }) {
  const entries = only
    ? only.map(id => projects.find(project => project.id === id)!)
    : projects;

  return (
    <ul className="commercial-reel">
      {entries.map(project => {
        const art = illustrations[project.id];
        return (
          <li key={project.id}>
            <a href={projectHref(project.slug)}>
              <span className="reel-image">
                <img src={tableArt(art.file)} alt="" width="1536" height="1024" loading="lazy" decoding="async" />
              </span>
              <span className="reel-text">
                <strong>{project.title}</strong>
                <span>{art.summary}</span>
              </span>
              <span className="reel-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
