import { BookOpenText, Cpu, Radio } from 'lucide-react';
import Reveal from '../Reveal';
import { buildJournal, signalStates } from '../../data/resumeData';

const BuildJournal = () => {
  return (
    <section className="scene content-section journal-scene relative overflow-hidden py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <div className="scene-kicker">SCENE_05 / BUILD JOURNAL</div>
            <h2 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] text-[#f7f1e4] md:text-6xl">
              Transmissions from product execution.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-white/62 lg:justify-self-end">
            Short field notes. Not a blog, not a content machine. Architecture discoveries,
            realtime lessons, AI workflow observations, and release thinking.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <aside className="signal-column border border-white/[0.08] bg-[#05080e]/78 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#d7b56d]">
                <Radio className="h-4 w-4" />
                Operator state map
              </div>
              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08]">
                {signalStates.map((signal) => (
                  <div
                    key={signal}
                    className="bg-[#05080e]/88 px-3 py-3 text-[10px] font-semibold uppercase text-white/48"
                  >
                    {signal}
                  </div>
                ))}
              </div>
              <div className="signal-wave mt-8 h-28 border border-white/[0.08]" aria-hidden />
            </aside>
          </Reveal>

          <div className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
            {buildJournal.map((entry, index) => (
              <Reveal key={entry.title} delay={index * 55}>
                <article
                  className="journal-transmission h-full bg-[#05080e]/86 p-6"
                  data-cameo-signal
                >
                  <div className="mb-7 flex items-center justify-between gap-4">
                    <span className="text-[11px] font-semibold uppercase text-white/38">{entry.date}</span>
                    <span className="inline-flex items-center gap-1.5 border border-[#8fd3ff]/18 bg-[#8fd3ff]/[0.06] px-3 py-1 text-[10px] font-semibold uppercase text-[#9ed1ff]">
                      <Cpu className="h-3 w-3" />
                      {entry.signal}
                    </span>
                  </div>
                  <BookOpenText className="mb-5 h-5 w-5 text-[#d7b56d]" />
                  <h3 className="text-lg font-semibold leading-snug text-white/90">{entry.title}</h3>
                  <p className="mt-4 text-sm leading-[1.75] text-white/54">{entry.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuildJournal;
