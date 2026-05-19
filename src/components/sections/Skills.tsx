import { CheckCircle2, Cpu, Gauge, Network } from 'lucide-react';
import Reveal from '../Reveal';
import { useInViewOnce } from '../../hooks/useReveal';
import { coreSkills as skills, skillCategories as categories } from '../../data/resumeData';

const Skills = () => {
  const { ref, isVisible } = useInViewOnce<HTMLElement>();

  return (
    <section ref={ref} className="content-section relative py-20 md:py-28">
      <div className="orb left-[-10rem] top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 bg-[#7ac4ff]/[0.035] md:block" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-12 grid gap-8 md:mb-14 lg:grid-cols-[1fr_0.78fr] lg:items-end">
          <Reveal>
            <p className="section-label mb-4">Native Systems Stack</p>
            <h2 className="font-display text-[clamp(2.15rem,5vw,4.2rem)] leading-[1.02] tracking-normal">
              The stack is only useful when it improves product clarity.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-subdued">
              I work closest to the iOS surface, but the responsibility usually stretches into
              realtime data, backend contracts, release quality, and the small interaction details
              that make an app feel expensive.
            </p>
          </Reveal>

          <Reveal direction="right" delay={80}>
            <div className="rounded-[24px] border border-white/[0.08] bg-white/[0.035] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#78c4ff]">
                <Gauge className="h-4 w-4" />
                Delivery posture
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {['Native-first', 'Realtime-safe', 'Release-aware', 'AI-accelerated'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/[0.075] bg-[#09111f]/72 px-4 py-4 text-sm text-white/76">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className="grid gap-4 md:space-y-7">
            {skills.map((skill, index) => (
              <Reveal key={skill.name} delay={index * 45} direction="left">
                <div className="rounded-[22px] border border-white/[0.075] bg-white/[0.032] p-5" data-cameo-signal>
                  <div className="mb-3 flex items-end justify-between gap-4">
                    <div>
                      <span className="text-[0.98rem] font-semibold text-white/90">{skill.name}</span>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{skill.desc}</p>
                    </div>
                    <span className="font-mono text-[0.8rem] tabular-nums text-muted">{skill.level}%</span>
                  </div>

                  <div className="relative hidden h-[5px] overflow-hidden rounded-full border border-white/[0.06] bg-white/[0.06] md:block">
                    <div
                      className={`skill-fill absolute inset-y-0 left-0 rounded-full ${isVisible ? 'is-filled' : ''}`}
                      style={{
                        width: `${skill.level}%`,
                        transitionDelay: `${index * 55 + 80}ms`,
                        background: 'linear-gradient(90deg, #2997ff, rgba(41,151,255,0.58))',
                      }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="space-y-3 md:hidden">
            {categories.map((category, categoryIndex) => (
              <details
                key={category.label}
                className="rounded-[20px] border border-white/[0.075] bg-[#0b1320]/72 p-4"
                open={categoryIndex === 0}
              >
                <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-white/82">
                  {categoryIndex % 2 === 0 ? (
                    <Cpu className="h-4 w-4 text-[#f4c46c]" />
                  ) : (
                    <Network className="h-4 w-4 text-[#78c4ff]" />
                  )}
                  {category.label}
                </summary>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-[0.8rem] font-medium text-white/64"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </details>
            ))}
          </div>

          <div className="hidden gap-5 md:grid sm:grid-cols-2">
            {categories.map((category, categoryIndex) => (
              <Reveal key={category.label} delay={categoryIndex * 60}>
                <div className="h-full rounded-[24px] border border-white/[0.075] bg-[#0b1320]/72 p-6">
                  <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white/82">
                    {categoryIndex % 2 === 0 ? (
                      <Cpu className="h-4 w-4 text-[#f4c46c]" />
                    ) : (
                      <Network className="h-4 w-4 text-[#78c4ff]" />
                    )}
                    {category.label}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-[0.8rem] font-medium text-white/64"
                      >
                        <CheckCircle2 className="h-3 w-3 shrink-0 text-apple-blue/80" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
