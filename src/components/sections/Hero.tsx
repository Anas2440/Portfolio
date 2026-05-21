import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Reveal from '../Reveal';
import portrait from '../../../Snapchat-380952888.jpg';

const Hero = () => {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    let frame = 0;

    const updateScroll = () => {
      const depth = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
      root.style.setProperty('--opening-scroll', depth.toFixed(3));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateScroll();
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotion || !finePointer) return;

      const x = event.clientX / Math.max(1, window.innerWidth) - 0.5;
      const y = event.clientY / Math.max(1, window.innerHeight) - 0.5;

      root.style.setProperty('--opening-x', x.toFixed(3));
      root.style.setProperty('--opening-y', y.toFixed(3));
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="boot"
      ref={rootRef}
      className="opening-hero scene relative isolate flex min-h-[100svh] overflow-hidden"
    >
      <div className="opening-atmosphere pointer-events-none absolute inset-0" aria-hidden>
        <div className="opening-light opening-light-warm" />
        <div className="opening-light opening-light-cool" />
        <div className="opening-film-grain" />
      </div>

      <div className="opening-portrait-wrap" aria-hidden="true">
        <img
          src={portrait}
          alt=""
          width="1080"
          height="1920"
          className="opening-portrait"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="opening-shell relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1540px] flex-col justify-end px-5 pb-8 pt-24 sm:px-8 md:px-10 md:pb-10 lg:px-12 xl:px-14">
        <div className="opening-layout w-full">
          <div className="opening-title-area">
            <Reveal delay={40}>
              <p className="opening-kicker">Products with feeling. Engineering with restraint.</p>
            </Reveal>

            <Reveal as="h1" className="opening-title" delay={100}>
              <span>Anas</span>
              <span>Parekh</span>
            </Reveal>
          </div>

          <div className="opening-copy">
            <Reveal delay={180}>
              <p className="opening-statement">
                I build calm, intelligent iOS products with the kind of detail people feel before they notice.
              </p>
            </Reveal>

            <Reveal className="opening-actions" delay={260}>
              <a href="#nodes" className="opening-action opening-action-primary">
                Selected work
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="opening-action">
                Start a conversation
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal className="opening-scroll" delay={360}>
          <a href="#nodes" className="opening-scroll-link" aria-label="Continue to the next section">
            <span>Continue</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
