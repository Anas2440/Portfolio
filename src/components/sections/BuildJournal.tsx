import { BookOpenText, Cpu, Radio } from 'lucide-react';
import Reveal from '../Reveal';
import { buildJournal, signalStates } from '../../data/resumeData';

const BuildJournal = () => {
  return (
    <section className="content-section relative py-20 md:py-28">
      <div className="orb right-[-14rem] top-12 hidden h-[420px] w-[420px] bg-[#78c4ff]/[0.035] md:block" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p className="section-label mb-4">Build Journal</p>
            <h2 className="font-display text-[clamp(2.15rem,5vw,4.1rem)] leading-[1.02] tracking-normal">
              Short notes from the edge of product execution.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-subdued lg:justify-self-end">
            Not a blog. Small field notes on realtime systems, release pressure, AI-assisted engineering,
            and the mobile details that make products feel human.
          </p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[0.78fr_1.22fr]">
          <Reveal>
            <aside className="h-full rounded-[24px] border border-white/[0.075] bg-[#0b1320]/68 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#f4c46c]">
                <Radio className="h-4 w-4" />
                Signal layer
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {signalStates.map((signal) => (
                  <div
                    key={signal}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.035] px-4 py-3 text-xs font-semibold uppercase text-white/58"
                  >
                    {signal}
                  </div>
                ))}
              </div>
            </aside>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2">
            {buildJournal.map((entry, index) => (
              <Reveal key={entry.title} delay={index * 55}>
                <article
                  className="project-card h-full rounded-[24px] border border-white/[0.075] bg-white/[0.032] p-6"
                  data-cameo-signal
                >
                  <div className="mb-7 flex items-center justify-between gap-4">
                    <span className="text-[11px] font-semibold uppercase text-white/38">{entry.date}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#78c4ff]/18 bg-[#78c4ff]/[0.06] px-3 py-1 text-[10px] font-semibold uppercase text-[#9ed1ff]">
                      <Cpu className="h-3 w-3" />
                      {entry.signal}
                    </span>
                  </div>
                  <BookOpenText className="mb-5 h-5 w-5 text-[#f4c46c]" />
                  <h3 className="text-lg font-semibold leading-snug text-white/90">{entry.title}</h3>
                  <p className="mt-4 text-sm leading-[1.75] text-muted">{entry.body}</p>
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
