import { BrainCircuit, CheckCircle2, GitBranch, Layers3, Radio, Sparkles } from 'lucide-react';
import Reveal from '../Reveal';
import { aiWorkflow, buildSystems, principles } from '../../data/resumeData';

const icons = [Layers3, Radio, GitBranch, BrainCircuit];

const EngineeringOS = () => {
  return (
    <section className="content-section relative py-20 md:py-28">
      <div className="orb left-[-12rem] top-20 hidden h-[420px] w-[420px] bg-[#78c4ff]/[0.04] md:block" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 max-w-3xl md:mb-14">
          <p className="section-label mb-4">How I Build</p>
          <h2 className="font-display text-[clamp(2.15rem,5vw,4.4rem)] leading-[1.02] tracking-normal">
            Product instincts wired into engineering systems.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-subdued">
            I build like the product will need to survive real users, real data, and real release pressure.
            The interface matters, but the system underneath decides whether the experience stays calm.
          </p>
        </Reveal>

        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {principles.map((principle, index) => {
            const Icon = icons[index] ?? Sparkles;

            return (
              <Reveal key={principle.label} className="min-w-[82vw] snap-start md:min-w-0" delay={index * 70}>
                <article className="project-card h-full rounded-[24px] border border-white/[0.08] bg-white/[0.035] p-6 md:p-7" data-cameo-signal>
                  <div className="mb-7 flex items-center justify-between gap-4 md:mb-8">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.045]">
                      <Icon className="h-5 w-5 text-[#78c4ff]" />
                    </div>
                    <span className="rounded-full border border-[#f4c46c]/20 bg-[#f4c46c]/[0.08] px-3 py-1 text-[11px] font-semibold uppercase text-[#f7dca3]">
                      {principle.label}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold leading-snug text-white/90">{principle.title}</h3>
                  <p className="mt-4 text-sm leading-[1.8] text-muted">{principle.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 md:mt-16 md:gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="rounded-[28px] border border-white/[0.08] bg-[#0b1320]/72 p-7">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#f4c46c]">
                <CheckCircle2 className="h-4 w-4" />
                Product Engineering Principles
              </div>
              <div className="mt-6 space-y-4 md:mt-7">
                {buildSystems.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/72">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#78c4ff]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={90}>
            <div className="rounded-[28px] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.016))] p-7">
              <p className="section-label mb-4">AI-Native Workflow</p>
              <h3 className="text-2xl font-semibold leading-tight text-white/90">
                AI as engineering leverage, not casual prompting.
              </h3>
              <div className="-mx-7 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-7 pb-1 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
                {aiWorkflow.map((item) => (
                  <div key={item.title} className="min-w-[72vw] snap-start rounded-2xl border border-white/[0.075] bg-white/[0.035] p-5 md:min-w-0">
                    <h4 className="text-sm font-semibold text-white/90">{item.title}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default EngineeringOS;
