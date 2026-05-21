import { ArrowDown, ArrowRight, Fingerprint, Radio } from 'lucide-react';
import OperatorCameo from '../OperatorCameo';
import Reveal from '../Reveal';
import { bootSignals, profile, stats } from '../../data/resumeData';
import humanSignal from '../../../assets/img/logo/Snapchat-1742800486-EDIT.webp';

const Hero = () => {
  return (
    <section id="boot" className="scene boot-scene relative flex min-h-[92svh] flex-col justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="boot-grid absolute inset-x-[-10%] top-[14%] h-[58vh]" />
        <div className="boot-vertical absolute bottom-0 left-[12%] top-24 hidden w-px bg-gradient-to-b from-transparent via-white/16 to-transparent md:block" />
        <div className="boot-vertical absolute bottom-10 right-[18%] top-10 hidden w-px bg-gradient-to-b from-transparent via-[#d7b56d]/18 to-transparent md:block" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 px-5 pb-10 md:px-8 lg:grid-cols-[1.06fr_0.94fr] lg:items-center">
        <div className="max-w-4xl">
          <Reveal className="mb-7" delay={40}>
            <div className="inline-flex items-center gap-3 border border-white/[0.1] bg-white/[0.035] px-3 py-2 text-[11px] font-semibold uppercase text-white/58">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8fd3ff] opacity-35" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#8fd3ff]" />
              </span>
              Realtime iOS system online
            </div>
          </Reveal>

          <Reveal
            as="h1"
            className="font-display max-w-5xl text-5xl font-semibold leading-[0.96] text-[#f7f1e4] md:text-6xl xl:text-7xl 2xl:text-8xl"
            delay={120}
            style={{ textShadow: '0 20px 70px rgba(0,0,0,0.46)' }}
          >
            Engineering
            <span className="block text-[#8fd3ff]">systems with</span>
            <span className="block text-gradient">a human pulse.</span>
          </Reveal>

          <Reveal className="mt-8 max-w-2xl" delay={180}>
            <p className="text-lg leading-relaxed text-white/68 md:text-xl">
              {profile.title}. Realtime state, native interface rhythm, AI-assisted execution,
              and product judgment built into one calm operating loop.
            </p>
          </Reveal>

          <Reveal className="mt-9 flex flex-wrap items-center gap-3" delay={240}>
            <a href="#nodes" className="btn-primary group" data-cameo-signal>
              Enter the system
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" className="btn-secondary" data-cameo-signal>
              Open channel
            </a>
          </Reveal>

          <Reveal className="mt-8 hidden max-w-3xl grid-cols-2 gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid md:grid-cols-4" delay={300}>
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[#05080e]/86 px-3 py-3 md:px-4">
                <div className="font-display text-2xl leading-none text-[#f7f1e4]">{stat.value}</div>
                <div className="mt-2 text-[10px] uppercase text-white/42">{stat.label}</div>
                <div className="mt-2 text-[10px] uppercase text-[#8fd3ff]/70">{stat.signal}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal className="relative min-h-[430px] lg:min-h-[560px]" direction="right" delay={180}>
          <OperatorCameo />
          <div className="human-signal absolute bottom-24 left-4 w-[132px] overflow-hidden border border-white/[0.1] bg-[#05080e]/82 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.34)] sm:bottom-28 sm:left-7 sm:w-[168px] lg:bottom-60">
            <div className="relative aspect-square overflow-hidden">
              <img
                src={humanSignal}
                alt="Anas Parekh"
                width="720"
                height="720"
                className="h-full w-full object-cover grayscale-[35%] saturate-[0.84]"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_54%,rgba(5,8,14,0.78))]" />
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 text-[10px] uppercase text-white/48">
              <span>Human signal</span>
              <Fingerprint className="h-3.5 w-3.5 text-[#d7b56d]" />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative z-10 mx-auto mb-4 grid w-[calc(100%-2.5rem)] max-w-7xl grid-cols-1 gap-px overflow-hidden border border-white/[0.07] bg-white/[0.07] md:grid-cols-4">
        {bootSignals.map((signal) => (
          <div key={signal} className="flex items-center justify-between gap-4 bg-[#05080e]/74 px-4 py-3 text-[11px] font-semibold uppercase text-white/45">
            <span>{signal}</span>
            <Radio className="h-3.5 w-3.5 text-[#8fd3ff]/80" />
          </div>
        ))}
      </div>

      <a
        href="#architecture"
        className="absolute bottom-5 right-5 z-20 hidden min-h-[44px] items-center gap-2 text-[11px] font-semibold uppercase text-white/42 transition-colors duration-200 hover:text-white md:flex"
      >
        Next layer
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
};

export default Hero;
