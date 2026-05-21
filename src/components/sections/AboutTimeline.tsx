import Reveal from '../Reveal';
import { experiences, profile } from '../../data/resumeData';

const AboutTimeline = () => {
  return (
    <section className="scene content-section editorial-section story-section relative overflow-hidden py-24 md:py-36">
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="editorial-kicker">Story</p>
            <h2 className="editorial-title mt-6">A quiet progression from interfaces into product responsibility.</h2>
            <p className="editorial-intro mt-7">{profile.summary}</p>
          </Reveal>

          <div className="story-prose">
            <Reveal>
              <p>
                I began close to the surface: screens, components, UIKit details, and the discipline
                of making mobile products feel finished. Over time, the responsibility moved deeper
                into state, realtime behavior, subscriptions, integrations, delivery rhythm, and the
                kind of product judgment that makes a team feel less exposed.
              </p>
            </Reveal>

            <div className="story-chapters">
              {experiences.map((experience, index) => (
                <Reveal key={`${experience.company}-${experience.year}`} delay={index * 90}>
                  <article>
                    <span>{experience.year}</span>
                    <h3>{experience.role}</h3>
                    <p className="story-company">{experience.company}</p>
                    <p>{experience.description}</p>
                    <div>
                      {experience.highlights.slice(0, 3).map((highlight) => (
                        <em key={highlight}>{highlight}</em>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTimeline;
