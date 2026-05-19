import { useEffect, useRef } from 'react';
import { Activity, BrainCircuit, Cpu, Radio, ShieldCheck } from 'lucide-react';

const signals = [
  { label: 'Realtime', value: 'stable', icon: Radio, accent: '#78c4ff' },
  { label: 'AI loop', value: 'active', icon: BrainCircuit, accent: '#f4c46c' },
  { label: 'Native', value: '60 fps', icon: Cpu, accent: '#8ce99a' },
];

const OperatorCameo = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (!root || reduceMotion || !finePointer) return;

    let frame = 0;

    const applyLook = (clientX: number, clientY: number) => {
      const rect = root.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = Math.max(-1, Math.min(1, (clientX - centerX) / (rect.width * 0.62)));
      const y = Math.max(-1, Math.min(1, (clientY - centerY) / (rect.height * 0.62)));

      root.style.setProperty('--look-x', x.toFixed(3));
      root.style.setProperty('--look-y', y.toFixed(3));
    };

    const onPointerMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        applyLook(event.clientX, event.clientY);
      });
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[data-cameo-signal]')) {
        root.setAttribute('data-attention', 'true');
      }
    };

    const onPointerOut = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[data-cameo-signal]')) {
        root.setAttribute('data-attention', 'false');
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="operator-cameo relative h-full min-h-[300px] sm:min-h-[420px]" data-attention="false" aria-hidden>
      <div className="absolute inset-0 rounded-[28px] border border-white/[0.08] bg-[#08101b]/70 sm:rounded-[36px]" />
      <div className="absolute inset-0 rounded-[28px] bg-[radial-gradient(circle_at_52%_34%,rgba(120,196,255,0.16),transparent_26%),radial-gradient(circle_at_70%_70%,rgba(244,196,108,0.08),transparent_24%)] sm:rounded-[36px]" />
      <div className="absolute inset-x-10 top-10 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />

      <div className="absolute left-1/2 top-[48%] h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 sm:top-[42%] sm:h-[330px] sm:w-[330px]">
        <div className="operator-orbit absolute inset-0 rounded-full border border-white/[0.07]" />
        <div className="operator-orbit absolute inset-10 rounded-full border border-dashed border-[#78c4ff]/18 [animation-duration:28s]" />
        <div className="operator-node absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#f4c46c]" />
        <div className="operator-node absolute bottom-8 right-8 h-2.5 w-2.5 rounded-full bg-[#78c4ff]" />

        <div className="operator-head absolute left-1/2 top-1/2 h-[158px] w-[128px] -translate-x-1/2 -translate-y-1/2 rounded-[32px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.025))] shadow-[0_18px_54px_rgba(0,0,0,0.28)] sm:h-[220px] sm:w-[178px] sm:rounded-[42px]">
          <div className="absolute inset-2.5 rounded-[26px] border border-white/[0.07] bg-[#070b12]/75 sm:inset-3 sm:rounded-[34px]" />
          <div className="operator-scan absolute left-4 right-4 top-7 h-12 rounded-full bg-[linear-gradient(180deg,transparent,rgba(120,196,255,0.22),transparent)] sm:left-5 sm:right-5 sm:top-9 sm:h-16" />
          <div className="absolute left-1/2 top-8 h-9 w-16 -translate-x-1/2 rounded-full border border-[#78c4ff]/20 bg-[#78c4ff]/[0.06] sm:top-10 sm:h-12 sm:w-24" />
          <div className="absolute left-1/2 top-[4rem] flex -translate-x-1/2 items-center gap-3 sm:top-[5.5rem] sm:gap-5">
            <span className="operator-eye h-2 w-7 rounded-full bg-[#a6dcff] shadow-[0_0_18px_rgba(120,196,255,0.48)] sm:h-2.5 sm:w-9" />
            <span className="operator-eye h-2 w-7 rounded-full bg-[#a6dcff] shadow-[0_0_18px_rgba(120,196,255,0.48)] sm:h-2.5 sm:w-9" />
          </div>
          <div className="absolute bottom-8 left-1/2 h-px w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#f4c46c]/70 to-transparent sm:bottom-10 sm:w-16" />
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 sm:bottom-5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            <span className="text-[10px] font-semibold uppercase text-white/48">observing</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-6 right-6 hidden gap-3 sm:grid sm:grid-cols-3">
        {signals.map(({ label, value, icon: Icon, accent }) => (
          <div
            key={label}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-3"
            data-cameo-signal
          >
            <div className="flex items-center justify-between gap-2">
              <Icon className="h-4 w-4" style={{ color: accent }} />
              <span className="text-[10px] uppercase text-white/35">{value}</span>
            </div>
            <div className="mt-3 text-sm font-semibold text-white/82">{label}</div>
          </div>
        ))}
      </div>

      <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.045] px-3 py-2 sm:right-6 sm:top-6">
        <ShieldCheck className="h-4 w-4 text-[#f4c46c]" />
        <span className="text-[10px] font-semibold uppercase text-white/48">operator</span>
      </div>

      <div className="absolute left-6 top-6 hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 sm:block">
        <div className="flex items-center gap-2 text-[10px] uppercase text-white/38">
          <Activity className="h-3.5 w-3.5 text-[#78c4ff]" />
          Signal
        </div>
        <div className="mt-2 text-sm font-semibold text-white/82">Calm systems, live state</div>
      </div>
    </div>
  );
};

export default OperatorCameo;
