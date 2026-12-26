import { useLayoutEffect, useRef } from 'react';
import About from '../components/pocket/About';
import Identity from '../components/pocket/Identity';
import RealityFit from '../components/pocket/RealityFit';
import SelectedWork from '../components/pocket/SelectedWork';
import Workshop from '../components/pocket/Workshop';
import { gsap } from '../motion/gsap';

export default function Home() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia(root);
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const entrance = gsap.utils.toArray<HTMLElement>('[data-hero]', root.current);
      gsap.from(entrance, {
        opacity: 0,
        y: 16,
        duration: 0.65,
        stagger: 0.075,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]', root.current).forEach(heading => {
        gsap.from(heading, {
          y: 20,
          opacity: 0.5,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: heading, start: 'top 94%', once: true },
        });
      });
    });
    return () => motion.revert();
  }, []);

  return (
    <div ref={root}>
      <Identity />
      <SelectedWork />
      <RealityFit />
      <Workshop />
      <About />
    </div>
  );
}
