import Reveal from '../Reveal';
import { buildJournal } from '../../data/resumeData';

const BuildJournal = () => {
  return (
    <section className="scene content-section editorial-section notes-section relative overflow-hidden py-24 md:py-36">
      <div className="section-glow section-glow-soft" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-4xl">
          <p className="editorial-kicker">Notes</p>
          <h2 className="editorial-title mt-6">Short observations from building products close to the edge.</h2>
        </Reveal>

        <div className="notes-list mt-16 md:mt-24">
          {buildJournal.map((entry, index) => (
            <Reveal key={entry.title} delay={index * 70}>
              <article>
                <div>
                  <span>{entry.date}</span>
                  <em>{entry.signal}</em>
                </div>
                <h3>{entry.title}</h3>
                <p>{entry.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildJournal;
