import { ArrowUpRight, CircuitBoard, Layers3, Radio, Target } from 'lucide-react';
import Reveal from '../Reveal';
import { projects } from '../../data/resumeData';

const Projects = () => {
  return (
    <section className="content-section relative py-20 md:py-28">
      <div className="orb right-[-14rem] top-24 hidden h-[520px] w-[520px] bg-[#f4c46c]/[0.035] md:block" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 md:mb-16">
          <p className="section-label mb-4">Selected Engineering Work</p>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div>
              <h2 className="font-display max-w-3xl text-[clamp(2.15rem,5vw,4.4rem)] leading-[1.02] tracking-normal">
                Shipped mobile systems with product pressure behind them.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-subdued">
                Each project is framed as a production case study: context, constraints,
                engineering decisions, system design, and the product outcome.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/[0.08] bg-[#0b1320]/68 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#f4c46c]">
                <CircuitBoard className="h-4 w-4" />
                Engineering signal
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Realtime data, native UI architecture, backend sync, device connectivity,
                subscriptions, and operational workflows built for daily product use.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {projects.map((project, index) => (
            <Reveal key={project.title} className="min-w-[86vw] snap-start md:min-w-0" delay={(index % 4) * 60}>
              <article
                className="project-card group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.075] bg-white/[0.032] p-6 md:p-7"
                data-cameo-signal
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-80"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.highlight}, transparent)`,
                  }}
                />
                <div
                  className="pointer-events-none absolute -right-16 -top-16 hidden h-52 w-52 rounded-full opacity-40 blur-2xl md:block"
                  style={{ background: project.accent.replace('0.08', '0.24') }}
                />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap gap-2">
                        <span
                          className="inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase"
                          style={{
                            color: project.highlight,
                            background: `${project.highlight}18`,
                            border: `1px solid ${project.highlight}2f`,
                          }}
                        >
                          {project.type}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase text-white/48">
                          <Radio className="h-3 w-3" style={{ color: project.highlight }} />
                          {project.signal}
                        </span>
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold leading-tight text-white/92">
                        {project.title}
                      </h3>
                    </div>
                    <a
                      href="#contact"
                      className="hidden min-h-[44px] shrink-0 items-center gap-1 text-sm font-semibold text-white/58 transition-colors duration-200 hover:text-white sm:flex"
                    >
                      Discuss <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="rounded-2xl border border-white/[0.07] bg-[#07101b]/62 p-4">
                    <div className="text-xs font-semibold uppercase text-white/42">Product context</div>
                    <p className="mt-2 text-sm leading-[1.75] text-subdued">{project.context}</p>
                  </div>

                  <div className="mt-5 space-y-3 md:hidden">
                    {[
                      ['Challenge', project.challenge],
                      ['Engineering decisions', project.decisions],
                      ['System design', project.systemDesign],
                      ['Product outcome', project.outcome],
                    ].map(([label, body]) => (
                      <details key={label} className="rounded-2xl border border-white/[0.07] bg-white/[0.032] p-4">
                        <summary className="cursor-pointer list-none text-xs font-semibold uppercase text-white/52">
                          {label}
                        </summary>
                        <p className="mt-3 text-sm leading-relaxed text-white/70">{body}</p>
                      </details>
                    ))}
                  </div>

                  <div className="mt-6 hidden gap-4 md:grid">
                    <div className="flex gap-3">
                      <Target className="mt-0.5 h-4 w-4 shrink-0" style={{ color: project.highlight }} />
                      <div>
                        <div className="text-xs font-semibold uppercase text-white/45">Challenge</div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{project.challenge}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Layers3 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: project.highlight }} />
                      <div>
                        <div className="text-xs font-semibold uppercase text-white/45">Engineering decisions</div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{project.decisions}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 hidden rounded-2xl border border-white/[0.07] bg-white/[0.032] p-4 md:block">
                    <div className="text-xs font-semibold uppercase text-white/45">System design</div>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{project.systemDesign}</p>
                  </div>

                  <div className="mt-4 hidden rounded-2xl border border-white/[0.07] bg-[#07101b]/72 p-4 md:block">
                    <div className="text-xs font-semibold uppercase text-white/45">Product outcome</div>
                    <p className="mt-2 text-sm leading-relaxed text-white/72">{project.outcome}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.systems.map((system) => (
                      <span
                        key={system}
                        className="rounded-full border border-white/[0.08] bg-white/[0.045] px-3 py-1.5 text-[11px] font-medium text-white/58"
                      >
                        {system}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
