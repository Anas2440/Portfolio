import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portrait from '../Snapchat-380952888.jpg';
import { exhibits } from './content';

gsap.registerPlugin(ScrollTrigger);

export default function Engineer() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia(root);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline()
        .from('.engineer-photo img', { scale: 1.14, duration: 1.2, ease: 'power3.out' }, 0)
        .from('.name-line span', { yPercent: 105, stagger: .09, duration: .82, ease: 'power4.out' }, .07);
    });
    media.add('(min-width: 760px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to('.engineer-photo img', { yPercent: 7, scale: 1.09, scrollTrigger: { trigger: '.engineer-hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.from('.work-heading', { y: 48, scrollTrigger: { trigger: '.work', start: 'top bottom', end: 'top 50%', scrub: true } });
    });
    return () => media.revert();
  }, []);
  return <main id="main" ref={root}>
    <section className="engineer-hero wrap" aria-labelledby="engineer-title">
      <figure className="engineer-photo"><img src={portrait} width="576" height="1024" alt="Anas Parekh" fetchPriority="high" /><figcaption>Anas Parekh / Portrait</figcaption></figure>
      <div className="engineer-copy">
        <p className="eyebrow">iOS engineering & independent products</p>
        <h1 id="engineer-title" aria-label="Anas Parekh"><span className="name-line" aria-hidden="true"><span>Anas</span></span><span className="name-line" aria-hidden="true"><span>Parekh<span className="period">.</span></span></span></h1>
        <p className="intro">I build native iOS experiences and prototype my own product ideas, from wearable signals to room-scale interactions.</p>
        <a className="action" href="#selected-work">Explore selected work <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <section className="work" id="selected-work" aria-labelledby="work-title"><div className="wrap">
      <h2 className="work-heading" id="work-title">Selected work<span>.</span></h2>
      <div className="work-strip">{exhibits.map((exhibit) => <article key={exhibit.slug}>
        <img src={exhibit.image} alt="" loading="lazy" width="400" height="270" />
        <h3>{exhibit.title}</h3><p>{exhibit.caption}</p>
        <a href={`/experiments/world-builder#${exhibit.slug}`} aria-label={`Explore ${exhibit.title}`}>View exhibit ↗</a>
      </article>)}</div>
    </div></section>
  </main>;
}
