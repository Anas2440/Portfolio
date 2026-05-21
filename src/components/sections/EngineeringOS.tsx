import { BrainCircuit, GitBranch, Layers3, Radio } from 'lucide-react';
import Reveal from '../Reveal';
import { buildSystems, principles, systemLayers } from '../../data/resumeData';

const icons = [Layers3, Radio, BrainCircuit, GitBranch];

const EngineeringOS = () => {
  return (
    <section className="scene content-section relative overflow-hidden py-20 md:py-28">
      <div className="scene-band scene-band-warm absolute inset-x-0 top-0 h-full" aria-hidden />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <Reveal>
          <div className="scene-kicker">SCENE_02 / SYSTEM DOCTRINE</div>
          <h2 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] text-[#f7f1e4] md:text-6xl">
            Systems before screens.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/64">
            The interface stays calm because the architecture knows what can fail, what must recover,
            and what the user should never have to manage.
          </p>

          <div className="mt-10 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
            {principles.map((principle, index) => {
              const Icon = icons[index] ?? Layers3;

              return (
                <div key={principle.label} className="bg-[#05080e]/82 p-5" data-cameo-signal>
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <Icon className="h-5 w-5 text-[#8fd3ff]" />
                    <span className="text-[10px] font-semibold uppercase text-[#d7b56d]/76">{principle.label}</span>
                  </div>
                  <h3 className="text-base font-semibold leading-snug text-white/88">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/52">{principle.body}</p>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="relative grid min-h-[620px] content-center gap-4 py-10 lg:min-h-[760px]">
          <div className="architecture-axis absolute left-1/2 top-1/2 h-[82%] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-white/18 to-transparent" />
          <div className="architecture-ring architecture-ring-one" />
          <div className="architecture-ring architecture-ring-two" />

          {systemLayers.map((layer, index) => (
            <Reveal
              key={layer.code}
              className={`architecture-plane relative z-10 w-full max-w-[25rem] border border-white/[0.09] bg-[#060a11]/82 p-5 shadow-[0_26px_80px_rgba(0,0,0,0.28)] ${
                index % 2 === 0 ? 'justify-self-start lg:ml-8' : 'justify-self-end lg:mr-4'
              }`}
              delay={index * 90}
              direction={index % 2 === 0 ? 'left' : 'right'}
            >
              <div data-cameo-signal>
                <div className="mb-6 flex items-center justify-between gap-4">
                  <span className="text-[11px] font-semibold uppercase text-white/38">{layer.code}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9de7b0] shadow-[0_0_16px_rgba(157,231,176,0.55)]" />
                </div>
                <h3 className="text-xl font-semibold leading-tight text-white/92">{layer.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/56">{layer.body}</p>
                <div className="mt-6 border-t border-white/[0.07] pt-4 text-[10px] font-semibold uppercase text-[#8fd3ff]/70">
                  {layer.telemetry}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="relative z-10 mx-auto mt-0 max-w-7xl px-5 md:px-8">
        <div className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] md:grid-cols-5">
          {buildSystems.map((item) => (
            <div key={item} className="bg-[#05080e]/78 px-4 py-4 text-xs font-medium leading-relaxed text-white/56">
              {item}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
};

export default EngineeringOS;
