import { useLayoutEffect, useRef } from 'react';
import Reveal from '../Reveal';
import { education, experiences, profile } from '../../content';
import { gsap, ScrollTrigger } from '../../motion/gsap';
import portrait from '../../../Snapchat-380952888.jpg';
import './AboutTimeline.css';

const AboutTimeline = () => {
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

          const entries = Array.from(section.querySelectorAll<HTMLElement>('[data-career-entry]'));
          const progress = section.querySelector<HTMLElement>('.career-timeline-progress');
          const portraitImage = section.querySelector<HTMLElement>('.story-portrait-image');

          if (progress) {
            gsap.fromTo(
              progress,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: section.querySelector('.career-timeline'),
                  start: 'top 68%',
                  end: 'bottom 52%',
                  scrub: 0.45,
                },
              },
            );
          }

          entries.forEach((entry) => {
            gsap.fromTo(
              entry,
              { autoAlpha: 0.34, x: 32 },
              {
                autoAlpha: 1,
                x: 0,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: entry,
                  start: 'top 80%',
                  end: 'top 52%',
                  scrub: 0.35,
                },
              },
            );
          });

          if (portraitImage) {
            gsap.fromTo(
              portraitImage,
              { scale: 1.04, yPercent: -1 },
              {
                scale: 1,
                yPercent: 2,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.6,
                },
              },
            );
          }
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
      className="scene content-section editorial-section story-section personal-story-section relative overflow-hidden py-24 md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <Reveal as="header" className="personal-story-heading">
          <p className="editorial-kicker">Experience &amp; story</p>
          <h2>A practice built close to the product.</h2>
          <div>
            <p>{profile.positioning}</p>
            <span>{profile.specialty}</span>
          </div>
        </Reveal>

        <div className="personal-story-layout">
          <aside className="story-portrait-column">
            <figure className="story-portrait-frame">
              <div className="story-portrait-media">
                <img
                  className="story-portrait-image"
                  src={portrait}
                  alt="Portrait of Anas Parekh"
                  width="576"
                  height="1024"
                  loading="lazy"
                  decoding="async"
                />
                <div className="story-portrait-light" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>{profile.name}</strong>
                <span>{profile.location}</span>
              </figcaption>
            </figure>

            <div className="story-practice-note">
              <span>Independent technology professional</span>
              <p>{profile.focus}</p>
            </div>
          </aside>

          <div className="career-narrative">
            <p className="career-introduction">
              The through-line is native product engineering: building interfaces, system behavior,
              integrations, and release paths as one connected experience.
            </p>

            <div className="career-timeline">
              <div className="career-timeline-track" aria-hidden="true">
                <span className="career-timeline-progress" />
              </div>

              {experiences.map((experience) => (
                <article data-career-entry key={experience.id}>
                  <div className="career-entry-meta">
                    <span>{experience.period}</span>
                    <em>{experience.company}</em>
                  </div>
                  <h3>{experience.role}</h3>
                  <p>{experience.description}</p>
                  <ul>
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <section className="education-ledger" aria-labelledby="education-heading">
              <div>
                <p className="editorial-kicker">Foundation</p>
                <h3 id="education-heading">Education</h3>
              </div>
              <div>
                {education.map((item) => (
                  <article key={item.id}>
                    <strong>{item.degree}</strong>
                    <span>{item.school}</span>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTimeline;
