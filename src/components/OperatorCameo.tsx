import { useEffect, useRef, useState } from 'react';
import { Activity, BrainCircuit, Cpu, Radio, ShieldCheck } from 'lucide-react';

const signals = [
  { label: 'Realtime', value: 'stable', icon: Radio, accent: '#8fd3ff' },
  { label: 'AI loop', value: 'owned', icon: BrainCircuit, accent: '#d7b56d' },
  { label: 'Native', value: '60 fps', icon: Cpu, accent: '#9de7b0' },
];

const states = ['OBSERVING', 'SIGNAL FOUND', 'ANALYZING', 'CALIBRATED', 'EXECUTING'];

const OperatorCameo = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState(states[0]);

  useEffect(() => {
    const root = rootRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (!root) return;

    let frame = 0;

    const applyLook = (clientX: number, clientY: number) => {
      const rect = root.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = Math.max(-1, Math.min(1, (clientX - centerX) / (rect.width * 0.64)));
      const y = Math.max(-1, Math.min(1, (clientY - centerY) / (rect.height * 0.64)));

      root.style.setProperty('--look-x', x.toFixed(3));
      root.style.setProperty('--look-y', y.toFixed(3));
    };

    const updateState = () => {
      const index = Math.min(states.length - 1, Math.floor((window.scrollY / Math.max(1, window.innerHeight)) * 1.35));
      setState((current) => (current === states[index] ? current : states[index]));
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotion || !finePointer || frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        applyLook(event.clientX, event.clientY);
      });
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[data-cameo-signal]')) {
        root.setAttribute('data-attention', 'true');
        setState('SIGNAL FOUND');
      }
    };

    const onPointerOut = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[data-cameo-signal]')) {
        root.setAttribute('data-attention', 'false');
        updateState();
      }
    };

    updateState();
    window.addEventListener('scroll', updateState, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateState);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="operator-cameo relative h-full min-h-[320px] sm:min-h-[440px]" data-attention="false" aria-hidden>
      <div className="operator-stage absolute inset-0" />
      <div className="absolute inset-x-10 top-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="absolute left-1/2 top-[44%] h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 sm:h-[350px] sm:w-[350px]">
        <div className="operator-orbit absolute inset-0 rounded-full border border-white/[0.075]" />
        <div className="operator-orbit absolute inset-9 rounded-full border border-dashed border-[#8fd3ff]/20 [animation-duration:30s]" />
        <div className="operator-orbit absolute inset-20 rounded-full border border-[#d7b56d]/12 [animation-duration:22s]" />
        <div className="operator-node absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#d7b56d]" />
        <div className="operator-node absolute bottom-8 right-8 h-2.5 w-2.5 rounded-full bg-[#8fd3ff]" />

        <div className="operator-head absolute left-1/2 top-1/2 h-[168px] w-[132px] -translate-x-1/2 -translate-y-1/2 sm:h-[226px] sm:w-[178px]">
          <div className="absolute inset-0 border border-white/[0.14] bg-[linear-gradient(180deg,rgba(255,255,255,0.11),rgba(255,255,255,0.025))] shadow-[0_22px_70px_rgba(0,0,0,0.34)]" />
          <div className="absolute inset-3 border border-white/[0.07] bg-[#05070b]/78" />
          <div className="operator-scan absolute left-4 right-4 top-7 h-14 bg-[linear-gradient(180deg,transparent,rgba(143,211,255,0.24),transparent)] sm:left-5 sm:right-5 sm:top-9 sm:h-16" />
          <div className="absolute left-1/2 top-8 h-9 w-16 -translate-x-1/2 rounded-full border border-[#8fd3ff]/22 bg-[#8fd3ff]/[0.06] sm:top-10 sm:h-12 sm:w-24" />
          <div className="absolute left-1/2 top-[4.1rem] flex -translate-x-1/2 items-center gap-3 sm:top-[5.6rem] sm:gap-5">
            <span className="operator-eye h-2 w-8 rounded-full bg-[#cfe8ff] shadow-[0_0_20px_rgba(143,211,255,0.58)] sm:h-2.5 sm:w-10" />
            <span className="operator-eye h-2 w-8 rounded-full bg-[#cfe8ff] shadow-[0_0_20px_rgba(143,211,255,0.58)] sm:h-2.5 sm:w-10" />
          </div>
          <div className="absolute bottom-10 left-1/2 h-px w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#d7b56d]/75 to-transparent sm:bottom-12 sm:w-16" />
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 border border-white/[0.09] bg-white/[0.045] px-3 py-1.5 sm:bottom-5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            <span className="text-[10px] font-semibold uppercase text-white/50">{state}</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-5 right-5 hidden gap-3 sm:grid sm:grid-cols-3">
        {signals.map(({ label, value, icon: Icon, accent }) => (
          <div
            key={label}
            className="operator-metric border border-white/[0.08] bg-white/[0.04] p-3"
            data-cameo-signal
          >
            <div className="flex items-center justify-between gap-2">
              <Icon className="h-4 w-4" style={{ color: accent }} />
              <span className="text-[10px] uppercase text-white/36">{value}</span>
            </div>
            <div className="mt-3 text-sm font-semibold text-white/82">{label}</div>
          </div>
        ))}
      </div>

      <div className="absolute right-4 top-4 flex items-center gap-2 border border-white/[0.08] bg-white/[0.045] px-3 py-2 sm:right-6 sm:top-6">
        <ShieldCheck className="h-4 w-4 text-[#d7b56d]" />
        <span className="text-[10px] font-semibold uppercase text-white/48">operator</span>
      </div>

      <div className="absolute left-6 top-6 hidden border border-white/[0.08] bg-white/[0.04] px-4 py-3 sm:block">
        <div className="flex items-center gap-2 text-[10px] uppercase text-white/38">
          <Activity className="h-3.5 w-3.5 text-[#8fd3ff]" />
          Presence
        </div>
        <div className="mt-2 text-sm font-semibold text-white/82">Calm machine, human mind</div>
      </div>
    </div>
  );
};

export default OperatorCameo;
