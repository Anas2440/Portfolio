import { ArrowDown } from 'lucide-react';
import { profile } from '../../content';

export default function Identity() {
  return (
    <section className="hero shell" aria-labelledby="identity" id="top" tabIndex={-1}>
      <div className="hero-copy">
        <p className="eyebrow hero-label" data-hero>Ahmedabad, India</p>
        <h1 id="identity" aria-label={profile.name} data-hero>Anas <em>Parekh</em></h1>
        <p className="hero-intro" data-hero>{profile.positioning}</p>
        <a className="arrow-link" href="#nodes" data-hero>
          <ArrowDown aria-hidden="true" size={19} /> Explore the work
        </a>
      </div>
      <figure className="hero-figure" data-hero>
        <div className="hero-backdrop">
          <img src={`${import.meta.env.BASE_URL}media/avatar.webp`} alt="Miniature Anas in an olive jacket and tan trousers on a round oak plinth" width="790" height="900" fetchPriority="high" />
        </div>
        <figcaption>Self-portrait in miniature</figcaption>
      </figure>
    </section>
  );
}
