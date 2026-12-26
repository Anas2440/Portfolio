import { useLayoutEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '../../content';
import { gsap } from '../../motion/gsap';
import portrait from '../../../Snapchat-380952888.jpg';
import resume from '../../../AnasParekh.pdf';

export default function PortraitHero() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const motion = gsap.matchMedia(root);
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-intro]', { y: 15, opacity: 0, stagger: 0.08, duration: 0.55, ease: 'power2.out' });
    });
    return () => motion.revert();
  }, []);

  return (
    <section className="shell portrait-hero" aria-labelledby="identity" ref={root}>
      <div className="portrait-copy">
        <p className="eyebrow location" data-intro>Ahmedabad, India</p>
        <h1 id="identity" data-intro>Anas <em>Parekh</em></h1>
        <p className="portrait-intro" data-intro>I build digital products, with a focus on native iOS today and a growing interest in how ideas become products.</p>
        <div className="hero-links" data-intro>
          <a href="#collection" className="arrow-link"><ArrowDown size={17} aria-hidden="true" /> Explore the work</a>
          <a className="quiet-link" href={resume} download="AnasParekh.pdf">Résumé <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="hero-portrait" data-intro>
        <img src={portrait} width="576" height="1024" alt={profile.name} fetchPriority="high" />
      </figure>
    </section>
  );
}
