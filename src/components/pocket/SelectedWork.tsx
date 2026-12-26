import { ChevronDown } from 'lucide-react';
import { projects, type Project } from '../../content';

const featured = projects.filter(({ id }) => id === 'calmtrade' || id === 'first-face');
const index = projects.filter(project => !featured.some(({ id }) => id === project.id));

function Contribution({ project }: { project: Project }) {
  return (
    <div className="contribution">
      <p>{project.context ?? project.shortDescription}</p>
      <div>
        <p className="eyebrow">iOS engineering</p>
        <p>{project.solution}</p>
      </div>
    </div>
  );
}

export default function SelectedWork() {
  return (
    <section className="shell editorial-section selected" id="nodes" tabIndex={-1} aria-labelledby="work-heading">
      <div className="section-heading">
        <h2 id="work-heading" data-reveal>Selected <em>work</em></h2>
        <p>Native iOS products from my commercial practice, spanning wearable data, backstage operations, and everyday tools.</p>
      </div>
      <div className="featured-work">
        {featured.map(project => (
          <article key={project.id} className={`feature feature--${project.id}`}>
            <div className="feature-title">
              <p className="eyebrow">{project.category}</p>
              <h3>{project.title}</h3>
            </div>
            <Contribution project={project} />
          </article>
        ))}
      </div>
      <div className="project-index">
        <h3 className="eyebrow">More commercial work</h3>
        <div>
          {index.map(project => (
            <details key={project.id}>
              <summary>
                <span>{project.title}</span><span className="project-category">{project.category}</span>
                <ChevronDown aria-hidden="true" size={18} />
              </summary>
              <Contribution project={project} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
