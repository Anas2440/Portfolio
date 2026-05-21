import Reveal from '../Reveal';
import { buildSystems, principles, systemLayers } from '../../data/resumeData';

const EngineeringOS = () => {
  return (
    <section className="scene content-section editorial-section capability-section relative overflow-hidden py-24 md:py-36">
      <div className="section-glow section-glow-cool" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid gap-14 lg:grid-cols-[0.86fr_1.14fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="editorial-kicker">Capability</p>
            <h2 className="editorial-title mt-6">The depth is in how the work is held.</h2>
            <p className="editorial-intro mt-7">
              I care about the invisible parts of product engineering: the edges, the moments of
              uncertainty, the release path, and the small native details that make software feel
              mature instead of merely complete.
            </p>
          </Reveal>

          <div className="capability-stack">
            {principles.map((principle, index) => (
              <Reveal key={principle.label} delay={index * 80}>
                <article className="capability-thought">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <p>{principle.label}</p>
                    <h3>{principle.title}</h3>
                    <div>{principle.body}</div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="capability-method mt-20 md:mt-28" delay={120}>
          <div>
            <p className="editorial-kicker">How I operate</p>
            <h3>Calm execution comes from making complexity visible early.</h3>
          </div>

          <div className="method-grid">
            {systemLayers.map((layer) => (
              <article key={layer.code}>
                <span>{layer.code}</span>
                <h4>{layer.title}</h4>
                <p>{layer.body}</p>
                <em>{layer.note}</em>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal className="practice-line mt-16 md:mt-24" delay={140}>
          {buildSystems.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default EngineeringOS;
