import type { CSSProperties } from 'react';
import type { ExhibitionEntry } from '../../content/collection';
import RealityScrubber from './RealityScrubber';

export default function ExhibitionArt({ entry }: { entry: ExhibitionEntry }) {
  if (entry.experience === 'realityfit') return <RealityScrubber />;

  const image = entry.media?.find(item => item.type === 'image');
  if (image) {
    return (
      <figure className="project-image">
        <img src={image.src} alt={image.alt ?? entry.title} />
        {image.caption && <figcaption>{image.caption}</figcaption>}
      </figure>
    );
  }

  const artwork = entry.artwork;
  return (
    <div className={`specimen specimen--${artwork?.style ?? 'line'}`}
      style={{ '--specimen-bg': artwork?.paper, '--specimen-ink': artwork?.ink } as CSSProperties}
      aria-hidden="true">
      <span className="specimen-category">{entry.category}</span>
      <div className="specimen-word">
        {(artwork?.lines ?? [entry.title]).map(line => <span key={line}>{line}</span>)}
      </div>
      <span className="specimen-mark" />
    </div>
  );
}
