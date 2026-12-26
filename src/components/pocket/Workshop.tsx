import { ArrowUpRight } from 'lucide-react';
import { notes } from '../../content';
import { workshopProjects } from '../../content/workshop';

export default function Workshop() {
  return (
    <section className="shell editorial-section workshop" id="journal" tabIndex={-1} aria-labelledby="workshop-title">
      <div className="workshop-title">
        <h1 id="workshop-title">The <em>Workshop</em></h1>
        <p>A place for projects in progress and notes from building digital products.</p>
        {workshopProjects.map(project => (
          <article className="workshop-project" key={project.id}>
            <p className="eyebrow">{project.kind}</p>
            <h2><a href={project.href}>{project.title} <ArrowUpRight size={19} aria-hidden="true" /></a></h2>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
      <div className="workshop-notes">
        <h2 className="eyebrow">Working notes</h2>
        {notes.map(note => (
          <article className="workshop-note" key={note.id}>
            <h3>{note.title}</h3>
            <p>{note.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
