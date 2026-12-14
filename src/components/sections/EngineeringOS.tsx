import { useLayoutEffect, useRef } from 'react';
import { buildSystems, principles, systemLayers } from '../../content';
import { gsap, ScrollTrigger } from '../../motion/gsap';
import './EngineeringOS.css';

const approachStages = [
  {
    id: 'understand',
    label: 'Understand the problem',
    principle: principles[0],
    layer: systemLayers[0],
    practice: buildSystems[0],
    signal: ['Intent', 'States', 'Constraints'],
  },
  {
    id: 'design',
    label: 'Design the system',
    principle: principles[2],
    layer: systemLayers[2],
    practice: buildSystems[2],
    signal: ['Boundaries', 'Recovery', 'State'],
  },
  {
    id: 'engineer',
    label: 'Engineer the experience',
    principle: principles[1],
    layer: systemLayers[1],
    practice: buildSystems[1],
    signal: ['Interaction', 'Feedback', 'Access'],
  },
  {
    id: 'refine',
    label: 'Refine and deliver',
    principle: principles[3],
    layer: systemLayers[3],
    practice: buildSystems[4],
    signal: ['Quality', 'Release', 'Support'],
  },
] as const;

const EngineeringOS = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add(
        {
          desktop: '(min-width: 56.25rem)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        ({ conditions }) => {
          const { desktop, reduceMotion } = conditions as {
            desktop: boolean;
            reduceMotion: boolean;
          };

          if (!desktop || reduceMotion) return;

          const mapNodes = Array.from(section.querySelectorAll<HTMLElement>('.approach-map-node'));
          const steps = Array.from(section.querySelectorAll<HTMLElement>('.approach-step'));
          const route = section.querySelector<SVGPathElement>('.approach-map-route-progress');

          gsap.set(mapNodes, { autoAlpha: 0.24, scale: 0.94, transformOrigin: '50% 50%' });
          gsap.set(mapNodes[0], { autoAlpha: 1, scale: 1 });

          if (route) {
            gsap.fromTo(
              route,
              { strokeDashoffset: 1 },
              {
                strokeDashoffset: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: section.querySelector('.approach-story'),
                  start: 'top 62%',
                  end: 'bottom 42%',
                  scrub: 0.45,
                },
              },
            );
          }

          steps.forEach((step, index) => {
            const copy = step.querySelectorAll<HTMLElement>('[data-approach-copy]');

            gsap.fromTo(
              copy,
              { autoAlpha: 0.28, y: 28 },
              {
                autoAlpha: 1,
                y: 0,
                ease: 'power2.out',
                stagger: 0.05,
                scrollTrigger: {
                  trigger: step,
                  start: 'top 78%',
                  end: 'top 48%',
                  scrub: 0.35,
                },
              },
            );

            ScrollTrigger.create({
              trigger: step,
              start: 'top 60%',
              end: 'bottom 42%',
              onToggle: ({ isActive }) => {
                if (!isActive) return;
                gsap.to(mapNodes, {
                  autoAlpha: (nodeIndex) => (nodeIndex === index ? 1 : 0.24),
                  scale: (nodeIndex) => (nodeIndex === index ? 1 : 0.94),
                  duration: 0.42,
                  ease: 'power2.out',
                  overwrite: true,
                });
              },
            });
          });
        },
      );
    }, section);

    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scene content-section editorial-section capability-section approach-section relative overflow-hidden py-24 md:py-36"
    >
      <div className="section-glow section-glow-cool" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <header className="approach-heading">
          <p className="editorial-kicker">Engineering approach</p>
          <h2 className="editorial-title">Complexity becomes useful when its shape is visible.</h2>
          <p className="editorial-intro">
            The work moves from product intent to system behavior, then into the small interaction and
            delivery decisions that make an experience feel coherent.
          </p>
        </header>

        <div className="approach-story">
          <aside className="approach-map" aria-label="A connected view of the engineering approach">
            <div className="approach-map-frame">
              <div className="approach-map-meta">
                <span>Product intent</span>
                <span>Delivered experience</span>
              </div>

              <svg viewBox="0 0 520 680" aria-hidden="true">
                <path
                  className="approach-map-route"
                  d="M116 94 C330 94 386 176 386 268 C386 366 142 336 142 454 C142 548 298 580 414 598"
                  pathLength="1"
                />
                <path
                  className="approach-map-route-progress"
                  d="M116 94 C330 94 386 176 386 268 C386 366 142 336 142 454 C142 548 298 580 414 598"
                  pathLength="1"
                />
              </svg>

              {approachStages.map((stage, index) => (
                <div
                  className={`approach-map-node approach-map-node-${index + 1}`}
                  data-stage={stage.id}
                  key={stage.id}
                >
                  <span>{stage.label}</span>
                  <strong>{stage.layer.title}</strong>
                  <small>{stage.layer.note}</small>
                </div>
              ))}

              <div className="approach-map-core" aria-hidden="true">
                <span>System</span>
                <strong>Product</strong>
                <span>Experience</span>
              </div>
            </div>
          </aside>

          <div className="approach-steps">
            {approachStages.map((stage) => (
              <article className="approach-step" id={`approach-${stage.id}`} key={stage.id}>
                <div className="approach-step-heading" data-approach-copy>
                  <p>{stage.label}</p>
                  <span>{stage.principle.label}</span>
                </div>
                <h3 data-approach-copy>{stage.principle.title}</h3>
                <p data-approach-copy>{stage.principle.body}</p>

                <div className="approach-step-layer" data-approach-copy>
                  <strong>{stage.layer.title}</strong>
                  <p>{stage.layer.body}</p>
                  <em>{stage.layer.note}</em>
                </div>

                <ul data-approach-copy aria-label={`${stage.label} signals`}>
                  {stage.signal.map((signal) => <li key={signal}>{signal}</li>)}
                </ul>
                <blockquote data-approach-copy>{stage.practice}</blockquote>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngineeringOS;
