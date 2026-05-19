import { ArrowRight, BrainCircuit, MapPin, Mail, Radio, Sparkles } from 'lucide-react';
import OperatorCameo from '../OperatorCameo';
import Reveal from '../Reveal';
import { profile, stats } from '../../data/resumeData';

const Hero = () => {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)',
            opacity: 0.52,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-20 md:pt-24">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="text-left">
            <Reveal className="mb-6" delay={40}>
              <span className="badge">
                <Sparkles className="h-3 w-3" />
                AI-native iOS product engineer
              </span>
            </Reveal>

            <Reveal as="p" className="section-label mb-5 hidden md:block" delay={80}>
              Realtime mobile systems · native interface thinking · calm product execution
            </Reveal>

            <Reveal
              as="h1"
              className="font-display mb-6 text-[clamp(2.75rem,6vw,5.05rem)] leading-[0.97] tracking-normal"
              delay={120}
              style={{ textShadow: '0 10px 50px rgba(0,0,0,0.35)' }}
            >
              <span className="block text-[#f6efe0]">Realtime iOS.</span>
              <span className="block text-gradient">Human polish.</span>
            </Reveal>

            <Reveal className="max-w-xl space-y-4" delay={160}>
              <p className="text-lg leading-relaxed text-subdued md:text-[1.15rem]">
                I build realtime iOS products where architecture, interface feel, and product judgment
                move together. Swift, UIKit, SwiftUI, BLE, sockets, Firebase, and AI-assisted workflows.
              </p>
              <p className="hidden text-[0.98rem] leading-relaxed text-muted md:block">
                The work sits between product ownership and systems engineering: fast native surfaces,
                reliable integrations, calm state handling, and App Store-ready execution.
              </p>
            </Reveal>

            <Reveal className="mt-9 flex flex-wrap items-center gap-3" delay={220}>
              <a href="#projects" className="btn-primary group" data-cameo-signal>
                Explore engineering work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a href="#contact" className="btn-secondary" data-cameo-signal>
                Talk about a product
              </a>
            </Reveal>

            <Reveal className="mt-10 hidden gap-3 md:grid md:grid-cols-3" delay={260}>
              <div className="glass-card noise rounded-2xl p-4">
                <div className="flex items-center gap-2 text-white/75">
                  <BrainCircuit className="h-4 w-4 text-[#f4c46c]" />
                  <span className="text-xs uppercase">Position</span>
                </div>
                <p className="mt-3 text-sm font-medium text-white/92">{profile.title}</p>
              </div>
              <div className="glass-card noise rounded-2xl p-4">
                <div className="flex items-center gap-2 text-white/75">
                  <Radio className="h-4 w-4 text-[#9ed1ff]" />
                  <span className="text-xs uppercase">Core</span>
                </div>
                <p className="mt-3 text-sm font-medium text-white/92">Realtime mobile systems</p>
              </div>
              <div className="glass-card noise rounded-2xl p-4">
                <div className="flex items-center gap-2 text-white/75">
                  <Mail className="h-4 w-4 text-[#f4c46c]" />
                  <span className="text-xs uppercase">Contact</span>
                </div>
                <p className="mt-3 break-all text-sm font-medium text-white/92">{profile.email}</p>
              </div>
            </Reveal>

            <Reveal className="mt-9 hidden grid-cols-2 gap-3 md:grid md:grid-cols-4" delay={320}>
              {stats.map((stat) => (
                <div key={stat.label} className="stat-card rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-5">
                  <div className="font-display text-3xl leading-none text-[#f6efe0]">{stat.value}</div>
                  <div className="mt-2 text-[11px] uppercase text-white/45">{stat.label}</div>
                  <div className="mt-3 text-[10px] uppercase text-[#9ed1ff]/65">{stat.signal}</div>
                </div>
              ))}
            </Reveal>

            <Reveal className="mt-7 hidden items-center gap-2 text-sm text-muted md:flex" delay={360}>
              <MapPin className="h-4 w-4 text-[#9ed1ff]" />
              <span>{profile.location} · available for remote product teams and contract builds</span>
            </Reveal>
          </div>

          <Reveal className="relative h-[320px] sm:h-[500px] lg:h-[560px]" direction="right" delay={180}>
            <OperatorCameo />
          </Reveal>
        </div>
      </div>

      <div className="hero-scroll-hint absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 md:flex">
        <span className="text-[10px] uppercase text-muted/40">Scroll</span>
        <div className="hero-scroll-line h-9 w-px bg-gradient-to-b from-white/20 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
