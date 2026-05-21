import { Building2, Calendar, Radar, Sparkles } from 'lucide-react';
import Reveal from '../Reveal';
import { experiences, profile } from '../../data/resumeData';

const AboutTimeline = () => {
  return (
    <section className="scene content-section trace-scene relative overflow-hidden py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div className="scene-kicker">SCENE_06 / OPERATIONAL TRACE</div>
            <h2 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] text-[#f7f1e4] md:text-6xl">
              Shipping history, compressed into signal.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/62">
              A movement from app surfaces into the systems behind them: realtime data,
              device connectivity, API boundaries, subscriptions, and release readiness.
            </p>

            <div className="mt-10 border border-white/[0.08] bg-[#05080e]/80 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase text-[#d7b56d]">
                <Radar className="h-4 w-4" />
                Human signal
              </div>
              <p className="mt-5 text-base leading-relaxed text-white/78">{profile.summary}</p>
              <div className="mt-6 grid gap-3">
                {[
                  'Enterprise-grade iOS delivery',
                  'Realtime communication and device integration',
                  'Product-minded execution with design sensitivity',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-white/62">
                    <Sparkles className="mt-0.5 h-4 w-4 text-[#8fd3ff]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="relative">
            <div className="absolute bottom-8 left-[18px] top-6 w-px bg-gradient-to-b from-[#8fd3ff]/45 via-white/12 to-transparent" />

            <div className="space-y-6">
              {experiences.map((experience, index) => (
                <Reveal
                  key={`${experience.company}-${experience.year}`}
                  className="relative pl-14"
                  delay={index * 90}
                  direction="right"
                >
                  <div className="absolute left-0 top-4">
                    {experience.current && <div className="timeline-pulse absolute inset-0 h-[38px] w-[38px] rounded-full bg-[#8fd3ff]/25" />}
                    <div
                      className={`relative flex h-[38px] w-[38px] items-center justify-center rounded-full ${
                        experience.current
                          ? 'border border-[#8fd3ff]/42 bg-[#8fd3ff]/18'
                          : 'border border-white/10 bg-white/[0.05]'
                      }`}
                    >
                      <div className={`h-2.5 w-2.5 rounded-full ${experience.current ? 'bg-[#8fd3ff]' : 'bg-white/30'}`} />
                    </div>
                  </div>

                  <article className="trace-event border border-white/[0.08] bg-[#05080e]/82 p-5 md:p-6" data-cameo-signal>
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                      <div>
                        {experience.current && (
                          <span className="mb-3 inline-flex border border-[#d7b56d]/25 bg-[#d7b56d]/10 px-3 py-1 text-[10px] font-semibold uppercase text-[#f4dfaa]">
                            Active transmission
                          </span>
                        )}
                        <h3 className="text-xl font-semibold leading-snug text-white/90">{experience.role}</h3>
                        <div className="mt-1.5 flex items-center gap-2 text-sm text-white/52">
                          <Building2 className="h-3.5 w-3.5 shrink-0" />
                          <span>{experience.company}</span>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5 pt-1 text-xs text-white/44">
                        <Calendar className="h-3.5 w-3.5" />
                        <span className="font-medium">{experience.year}</span>
                      </div>
                    </div>
                    <p className="text-sm leading-[1.75] text-white/56">{experience.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {experience.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-[11px] font-medium text-white/54"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTimeline;
