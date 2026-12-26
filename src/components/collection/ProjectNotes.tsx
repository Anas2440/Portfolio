import { ArrowLeft } from 'lucide-react';
import { exhibitionHref, type ExhibitionEntry } from '../../content/collection';

export default function ProjectNotes({ entry }: { entry: ExhibitionEntry }) {
  return (
    <article className="shell narrative" aria-labelledby="narrative-title">
      <a className="quiet-link" href={exhibitionHref(entry.slug)}><ArrowLeft size={17} aria-hidden="true" /> Back to The Collection</a>
      <header>
        <p className="eyebrow">{entry.category}</p>
        <h1 id="narrative-title">{entry.title}</h1>
        <p>{entry.summary}</p>
      </header>
      <div className="narrative-body">
        {entry.sections.map(({ title, body }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
