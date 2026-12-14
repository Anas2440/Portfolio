import Reveal from '../Reveal';
import { notes } from '../../content';
import './BuildJournal.css';

const BuildJournal = () => {
  return (
    <section className="scene content-section editorial-section notes-section journal-section relative overflow-hidden py-24 md:py-36">
      <div className="section-glow section-glow-soft" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <Reveal as="header" className="journal-heading">
          <p className="editorial-kicker">Build notes</p>
          <h2>Observations from inside the system.</h2>
          <p>
            Short working notes on realtime behavior, architecture, release quality, and the details
            that make native products feel coherent.
          </p>
        </Reveal>

        <div className="journal-ledger">
          {notes.map((entry, index) => (
            <Reveal as="article" className="journal-entry" key={entry.id} delay={index * 70}>
              <div className="journal-entry-meta">
                <span>{entry.label}</span>
                <em>{entry.signal}</em>
              </div>
              <h3>{entry.title}</h3>
              <p>{entry.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildJournal;
