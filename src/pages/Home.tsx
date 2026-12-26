import TableLighting from '../components/pocket/TableLighting';
import { tableArt } from '../content/workingTable';

const objects = [
  { name: 'Commercial work', className: 'phone', href: '#work' },
  { name: 'RealityFit — in development', className: 'room', href: '#realityfit' },
  { name: 'Workshop', className: 'notebook', href: '#workshop' },
  { name: 'PicklerPro', className: 'paddle', href: '#project/picklerpro' },
];

export default function Home() {
  return (
    <section className="table-scene" aria-labelledby="opening-title">
      <picture className="scene-art">
        <source media="(max-width: 600px)" srcSet={tableArt('hero-mobile.webp')} width="852" height="1846" />
        <img src={tableArt('hero-desktop.webp')} width="1536" height="1024" alt="" fetchPriority="high" />
      </picture>
      <TableLighting />
      <div className="table-copy">
        <h1 id="opening-title">I build apps.<span>I keep asking why.</span></h1>
        <p>iOS engineer. Exploring how ideas become products.</p>
        <a className="table-cta" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
      </div>
      <nav className="object-links" aria-label="Explore the tabletop">
        {objects.map(object => (
          <a key={object.className} className={`object-link object-link--${object.className}`} data-table-object={object.className} href={object.href}>
            <span className="object-label">{object.name}</span>
          </a>
        ))}
      </nav>
      <nav className="table-paths" aria-label="Explore">
        <a href="#work"><span className="commercial-word">Commercial work</span><span className="short-work">Work</span></a>
        <a href="#realityfit">RealityFit</a>
        <a href="#workshop">Workshop</a>
      </nav>
    </section>
  );
}
