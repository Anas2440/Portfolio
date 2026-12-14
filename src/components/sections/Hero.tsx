import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '../../content';
import Reveal from '../Reveal';
import { createHeroPortalControls } from '../../motion/heroPortalControls';
import { useHeroToWorkTransition } from '../../motion/useHeroToWorkTransition';
import HeroPortal from './HeroPortal';
import './Hero.css';

const Hero = () => {
  const rootRef = useRef<HTMLElement | null>(null);
  const portalControlsRef = useRef(createHeroPortalControls());

  useHeroToWorkTransition({
    heroRef: rootRef,
    portalControls: portalControlsRef.current,
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduceMotion || !finePointer) return;

    let frame = 0;

    const updatePointer = (event: PointerEvent) => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const bounds = root.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / Math.max(1, bounds.width) - 0.5;
        const y = (event.clientY - bounds.top) / Math.max(1, bounds.height) - 0.5;

        root.style.setProperty('--hero-pointer-x', x.toFixed(3));
        root.style.setProperty('--hero-pointer-y', y.toFixed(3));
        frame = 0;
      });
    };

    const resetPointer = () => {
      root.style.setProperty('--hero-pointer-x', '0');
      root.style.setProperty('--hero-pointer-y', '0');
    };

    root.addEventListener('pointermove', updatePointer, { passive: true });
    root.addEventListener('pointerleave', resetPointer);

    return () => {
      root.removeEventListener('pointermove', updatePointer);
      root.removeEventListener('pointerleave', resetPointer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const [firstName, ...lastNameParts] = profile.name.split(' ');
  const lastName = lastNameParts.join(' ');

  return (
    <section id="boot" ref={rootRef} className="hero-opening scene">
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-atmosphere-grid" />
        <div className="hero-atmosphere-light" />
      </div>

      <div className="hero-shell">
        <div className="hero-composition">
          <div className="hero-identity">
            <Reveal delay={40}>
              <p className="hero-eyebrow">
                <span>Independent technology professional</span>
                <span>{profile.location}</span>
              </p>
            </Reveal>

            <Reveal as="h1" className="hero-title" delay={90}>
              <span>{firstName}</span>
              <span>{lastName}</span>
            </Reveal>
          </div>

          <HeroPortal controls={portalControlsRef.current} />

          <div className="hero-narrative">
            <Reveal delay={170}>
              <p className="hero-positioning">{profile.positioning}</p>
            </Reveal>

            <Reveal delay={220}>
              <p className="hero-specialty">{profile.specialty}</p>
            </Reveal>

            <Reveal className="hero-actions" delay={280}>
              <a href="#nodes" className="hero-action hero-action-primary">
                <span>Explore selected work</span>
                <ArrowUpRight />
              </a>
              <a href="#contact" className="hero-action hero-action-secondary">
                <span>Start a conversation</span>
              </a>
            </Reveal>
          </div>
        </div>

        <div className="hero-lower-rail">
          <Reveal className="hero-disciplines" delay={320}>
            <span>Engineering</span>
            <span>Native iOS</span>
            <span>Product systems</span>
          </Reveal>

          <Reveal delay={350}>
            <a href="#nodes" className="hero-scroll-cue" aria-label="Continue to selected work">
              <span>Scroll to explore</span>
              <i aria-hidden="true" />
              <ArrowDown />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;
