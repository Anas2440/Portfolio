import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { exhibits } from './content';

gsap.registerPlugin(ScrollTrigger);

export default function WorldBuilder() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia(root);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.world-scene', root.current).forEach((scene, index) => {
        gsap.fromTo(scene.querySelector('.world-art'), { scale: 1.02, xPercent: index % 2 ? 2 : -2 }, {
          scale: 1.19, xPercent: index % 2 ? -3 : 3, ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: true },
        });
        gsap.fromTo(scene.querySelector('.world-light'), { opacity: .1 }, {
          opacity: .67, ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top 90%', end: 'center center', scrub: true },
        });
      });
    });
    const initialExhibit = exhibits.find(({ slug }) => location.hash === `#${slug}`);
    if (initialExhibit) document.getElementById(initialExhibit.slug)?.scrollIntoView({ behavior: 'instant' });
    return () => media.revert();
  }, []);
  return <main id="main" ref={root} className="world">
    <div className="world-intro wrap">
      <div><p className="eyebrow">The World Builder</p><h1>Inside the work<span>.</span></h1></div>
      <nav aria-label="Exhibition stops">{exhibits.map((exhibit) => <a href={`#${exhibit.slug}`} key={exhibit.slug}>{exhibit.title}</a>)}</nav>
    </div>
    {exhibits.map((exhibit, index) => <section className="world-scene" id={exhibit.slug} key={exhibit.slug} aria-labelledby={`${exhibit.slug}-title`} style={{ '--scene-light': exhibit.color, '--art-position': exhibit.position } as CSSProperties}>
      <div className="world-frame"><img className="world-art" src={exhibit.image} alt={`Miniature ${exhibit.title} environment`} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} /><div className="world-light" aria-hidden="true" /></div>
      <div className="world-caption wrap"><div><p className="eyebrow">{exhibit.caption}</p><h2 id={`${exhibit.slug}-title`}>{exhibit.title}</h2><p>{exhibit.summary}</p></div>
        <a className="action" href={index === exhibits.length - 1 ? '#main' : `#${exhibits[index + 1].slug}`}>{index === exhibits.length - 1 ? 'Back to entrance' : `Next · ${exhibits[index + 1].title}`} <span aria-hidden="true">{index === exhibits.length - 1 ? '↑' : '↓'}</span></a>
      </div>
    </section>)}
  </main>;
}
