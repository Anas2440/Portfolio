import { Cpu, Gauge, Network, RadioTower } from 'lucide-react';
import Reveal from '../Reveal';
import { useInViewOnce } from '../../hooks/useReveal';
import { coreSkills as skills, skillCategories as categories, telemetrySystems } from '../../data/resumeData';

const Skills = () => {
  const { ref, isVisible } = useInViewOnce<HTMLElement>();

  return (
    <section ref={ref} className="scene content-section telemetry-scene relative overflow-hidden py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
          <Reveal>
            <div className="scene-kicker">SCENE_04 / TELEMETRY LAYER</div>
            <h2 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] text-[#f7f1e4] md:text-6xl">
              The stack is signal, not decoration.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/62">
              Every tool earns its place by making the product clearer, faster, safer, or easier
              to ship under live conditions.
            </p>

            <div className="mt-10 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {telemetrySystems.map((item) => (
                <div key={item.label} className="bg-[#05080e]/84 p-5" data-cameo-signal>
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="text-[11px] font-semibold uppercase text-white/38">{item.label}</span>
                    <RadioTower className="h-4 w-4 text-[#8fd3ff]" />
                  </div>
                  <div className="text-lg font-semibold text-white/90">{item.value}</div>
                  <p className="mt-3 text-sm leading-relaxed text-white/52">{item.signal}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" delay={120}>
            <div className="telemetry-console border border-white/[0.1] bg-[#05080e]/88 p-4 md:p-6" data-cameo-signal>
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#d7b56d]">
                  <Gauge className="h-4 w-4" />
                  Capability telemetry
                </div>
                <span className="text-[10px] font-semibold uppercase text-white/36">live / calibrated</span>
              </div>

              <div className="space-y-5">
                {skills.map((skill, index) => (
                  <div key={skill.name} className="telemetry-row">
                    <div className="mb-2 flex items-end justify-between gap-4">
                      <div>
                        <span className="text-base font-semibold text-white/88">{skill.name}</span>
                        <p className="mt-1 text-xs leading-relaxed text-white/45">{skill.desc}</p>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#8fd3ff]/78">{skill.level}%</span>
                    </div>

                    <div className="relative h-2 overflow-hidden border border-white/[0.07] bg-white/[0.045]">
                      <div
                        className={`skill-fill absolute inset-y-0 left-0 ${isVisible ? 'is-filled' : ''}`}
                        style={{
                          width: `${skill.level}%`,
                          transitionDelay: `${index * 60 + 100}ms`,
                          background: 'linear-gradient(90deg, #8fd3ff, rgba(215,181,109,0.72))',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {categories.map((category, categoryIndex) => (
            <Reveal key={category.label} delay={categoryIndex * 70}>
              <div className="h-full bg-[#05080e]/80 p-5">
                <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white/82">
                  {categoryIndex % 2 === 0 ? (
                    <Cpu className="h-4 w-4 text-[#d7b56d]" />
                  ) : (
                    <Network className="h-4 w-4 text-[#8fd3ff]" />
                  )}
                  {category.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-[0.8rem] font-medium text-white/58"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
