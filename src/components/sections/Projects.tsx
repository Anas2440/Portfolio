import { ArrowUpRight, CircuitBoard, Radio, Target } from 'lucide-react';
import Reveal from '../Reveal';
import { projects } from '../../data/resumeData';

const Projects = () => {
  return (
    <section className="scene content-section node-scene relative overflow-hidden py-20 md:py-28">
      <div className="scene-band scene-band-cool absolute inset-x-0 top-0 h-full" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <div className="scene-kicker">SCENE_03 / DEPLOYMENT NODES</div>
            <h2 className="font-display mt-5 max-w-4xl text-4xl font-semibold leading-[1.02] text-[#f7f1e4] md:text-6xl">
              Six systems. One operating philosophy.
            </h2>
          </div>
          <div className="max-w-xl border-l border-white/[0.1] pl-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#d7b56d]">
              <CircuitBoard className="h-4 w-4" />
              Deployment signal
            </div>
            <p className="mt-4 text-base leading-relaxed text-white/62">
              Realtime data, device streams, private graphs, AI localization, social state,
              and daily-use workflows built under product pressure.
            </p>
          </div>
        </Reveal>

        <div className="node-map relative mt-14">
          <div className="node-spine absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/16 to-transparent lg:block" />

          <div className="grid gap-4 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-8">
            {projects.map((project, index) => (
              <Reveal
                key={project.title}
                className={`node-wrap ${index % 2 === 0 ? 'lg:translate-y-0' : 'lg:translate-y-20'}`}
                delay={(index % 3) * 70}
                direction={index % 2 === 0 ? 'left' : 'right'}
              >
                <article
                  className="node-plane relative overflow-hidden border border-white/[0.085] bg-[#05080e]/84 p-5 md:p-6"
                  data-cameo-signal
                >
                  <div
                    className="absolute inset-x-0 top-0 h-px"
                    style={{ background: `linear-gradient(90deg, transparent, ${project.highlight}, transparent)` }}
                  />
                  <div className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/[0.08] bg-white/[0.04]">
                    <Radio className="h-4 w-4" style={{ color: project.highlight }} />
                  </div>

                  <div className="max-w-[82%]">
                    <div className="text-[11px] font-semibold uppercase text-white/38">{project.id}</div>
                    <h3 className="mt-4 text-2xl font-semibold leading-tight text-white/92">
                      {project.nodeTitle}
                    </h3>
                    <p className="mt-2 text-sm uppercase text-[#d7b56d]/70">{project.title}</p>
                  </div>

                  <div className="mt-7 grid gap-5 md:grid-cols-[0.9fr_1.1fr]">
                    <div>
                      <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase text-white/42">
                        <Target className="h-3.5 w-3.5" style={{ color: project.highlight }} />
                        Pressure
                      </div>
                      <p className="text-sm leading-relaxed text-white/60">{project.challenge}</p>
                    </div>
                    <div>
                      <div className="mb-3 text-[11px] font-semibold uppercase text-white/42">System decision</div>
                      <p className="text-sm leading-relaxed text-white/60">{project.decisions}</p>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/[0.07] pt-5">
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span
                        className="border px-2.5 py-1 text-[10px] font-semibold uppercase"
                        style={{
                          color: project.highlight,
                          background: `${project.highlight}14`,
                          borderColor: `${project.highlight}33`,
                        }}
                      >
                        {project.signal}
                      </span>
                      <span className="text-[10px] font-semibold uppercase text-white/34">{project.type}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-white/58">{project.systemDesign}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.systems.map((system) => (
                      <span key={system} className="border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-[11px] font-medium text-white/54">
                        {system}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white/58 transition-colors duration-200 hover:text-white"
                  >
                    Transmit context
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
