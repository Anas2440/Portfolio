import { useLayoutEffect, useRef, useState, type TouchEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { exhibition, exhibitionHref, projectHref, type ExhibitionEntry } from '../../content/collection';
import { gsap } from '../../motion/gsap';
import ExhibitionArt from './ExhibitionArt';

export default function Exhibition({ entry }: { entry: ExhibitionEntry }) {
  const current = exhibition.indexOf(entry);
  const display = useRef<HTMLDivElement>(null);
  const lastIndex = useRef(current);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const indexToggle = useRef<HTMLButtonElement>(null);
  const [indexOpen, setIndexOpen] = useState(false);

  const atOffset = (offset: number) => exhibition[(current + offset + exhibition.length) % exhibition.length];

  useLayoutEffect(() => {
    const previous = lastIndex.current;
    lastIndex.current = current;
    if (previous === current) return;
    const distance = (current - previous + exhibition.length) % exhibition.length;
    const direction = distance <= exhibition.length / 2 ? 1 : -1;
    const motion = gsap.matchMedia(display);
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.exhibit-art', { x: 21 * direction, opacity: 0.28, duration: 0.42, ease: 'power2.out' });
      gsap.from('.exhibit-caption', { y: 9, opacity: 0.42, duration: 0.36, delay: 0.06, ease: 'power2.out' });
    });
    return () => motion.revert();
  }, [current]);

  function touchStart(event: TouchEvent) {
    const target = event.target;
    if (event.touches.length !== 1 || !(target instanceof Element) || target.closest('[data-no-swipe], a, button, input')) {
      swipe.current = null;
      return;
    }
    swipe.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }

  function touchEnd(event: TouchEvent) {
    const start = swipe.current;
    swipe.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < 52 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    location.hash = exhibitionHref(atOffset(dx < 0 ? 1 : -1).slug);
  }

  return (
    <section className="shell collection" id="collection" tabIndex={-1} aria-labelledby="collection-heading">
      <div className="collection-heading">
        <h2 id="collection-heading">The <em>Collection</em></h2>
        <p>Commercial work and independent products.</p>
      </div>
      <div className="gallery">
        <aside className="gallery-index">
          <button ref={indexToggle} type="button" className="index-toggle" aria-expanded={indexOpen} aria-controls="project-index"
            onClick={() => setIndexOpen(open => !open)}>
            <span>Project index <span className="index-count">{exhibition.length}</span></span>
            <ChevronDown size={18} aria-hidden="true" />
          </button>
          <nav id="project-index" aria-label="Projects" className={indexOpen ? 'index-list is-open' : 'index-list'}>
            <ol>
              {exhibition.map((item, index) => (
                <li key={item.slug}>
                  <a href={exhibitionHref(item.slug)} aria-current={item.slug === entry.slug ? 'true' : undefined}
                    onClick={() => {
                      if (indexOpen && indexToggle.current?.getClientRects().length) {
                        setIndexOpen(false);
                        indexToggle.current.focus({ preventScroll: true });
                        requestAnimationFrame(() => indexToggle.current?.scrollIntoView({ block: 'nearest' }));
                      }
                    }}>
                    <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                    <span>{item.title}</span>
                    {item.experience && <span className="independent-dot" aria-label="Independent product" />}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <div className="gallery-display">
          <div className="gallery-controls">
            <a className="round-control" href={exhibitionHref(atOffset(-1).slug)} aria-label="Previous project"><ArrowLeft size={19} aria-hidden="true" /></a>
            <span className="gallery-counter" aria-live="polite" aria-atomic="true">
              <span className="sr-only">{entry.title}, project </span>{String(current + 1).padStart(2, '0')} / {exhibition.length}
            </span>
            <a className="round-control" href={exhibitionHref(atOffset(1).slug)} aria-label="Next project"><ArrowRight size={19} aria-hidden="true" /></a>
          </div>
          <article ref={display} className="exhibit" aria-labelledby="exhibit-title"
            onTouchStart={touchStart} onTouchEnd={touchEnd} onTouchCancel={() => { swipe.current = null; }}>
            <div className="exhibit-art" key={entry.slug}><ExhibitionArt entry={entry} /></div>
            <div className="exhibit-caption">
              <div>
                <p className={entry.artwork && !entry.media?.some(item => item.type === 'image') ? 'sr-only' : 'eyebrow'}>
                  {entry.category}
                </p>
                <h3 id="exhibit-title">{entry.title}</h3>
                <p>{entry.summary}</p>
              </div>
              <a className="quiet-link" href={projectHref(entry.slug)}>Project notes <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
