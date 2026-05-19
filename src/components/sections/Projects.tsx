import { ArrowUpRight, CircuitBoard, Layers3, Target } from 'lucide-react';
import Reveal from '../Reveal';
import { projects } from '../../data/resumeData';

const Projects = () => {
  return (
    <section id="projects" className="content-section relative py-28">
      <div className="orb right-[-14rem] top-24 h-[520px] w-[520px] bg-[#f4c46c]/[0.04]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal className="mb-16">
          <p className="section-label mb-4">Selected Engineering Work</p>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div>
              <h2 className="font-display max-w-3xl text-[clamp(2.35rem,5vw,4.4rem)] leading-[1.02] tracking-normal">
                Shipped mobile systems with product pressure behind them.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-subdued">
                These are not decorative portfolio tiles. Each project represents a system of decisions:
                product constraints, state design, integrations, release readiness, and interface feel.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/[0.08] bg-[#0b1320]/70 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#f4c46c]">
                <CircuitBoard className="h-4 w-4" />
                Engineering signal
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Realtime data, native UI architecture, backend sync, device connectivity, subscriptions,
                and operational workflows built for daily product use.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 4) * 60}>
              <article
                className="project-card group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.075] bg-white/[0.032] p-7"
                data-cameo-signal
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-80"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.highlight}, transparent)`,
                  }}
                />
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-60 blur-2xl"
                  style={{ background: project.accent.replace('0.08', '0.28') }}
                />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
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
                      <h3 className="mt-4 text-2xl font-semibold leading-tight text-white/92">
                        {project.title}
                      </h3>
                    </div>
                    <a
                      href="#contact"
                      className="flex min-h-[44px] shrink-0 items-center gap-1 text-sm font-semibold text-white/58 transition-colors duration-200 hover:text-white"
                    >
                      Discuss <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="text-sm leading-[1.8] text-subdued">{project.description}</p>

                  <div className="mt-7 grid gap-4">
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

                  <div className="mt-7 rounded-2xl border border-white/[0.07] bg-[#07101b]/72 p-4">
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
