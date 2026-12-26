import { ArrowUpRight } from 'lucide-react';
import { notes } from '../../content';
import { workshopProjects } from '../../content/workshop';

export default function Workshop() {
  return (
    <section className="shell editorial-section workshop" id="journal" tabIndex={-1} aria-labelledby="workshop-title">
      <div className="workshop-title">
        <h2 id="workshop-title" data-reveal>The <em>Workshop</em></h2>
        <p>A place for projects in progress and notes from building digital products.</p>
        {workshopProjects.map(project => (
          <article className="workshop-project" key={project.id}>
            <p className="eyebrow">{project.kind}</p>
            <h3><a href={project.href}>{project.title} <ArrowUpRight size={19} aria-hidden="true" /></a></h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
      <div className="workshop-notes">
        <h3 className="eyebrow">Working notes</h3>
        {notes.map(note => (
          <article className="workshop-note" key={note.id}>
            <h4>{note.title}</h4>
            <p>{note.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
