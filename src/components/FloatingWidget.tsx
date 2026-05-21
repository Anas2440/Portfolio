import { useEffect, useMemo, useState } from 'react';
import { FileDown, Mail, Radio, Volume2, VolumeX } from 'lucide-react';
import resumePdf from '../../AnasParekh.pdf';
import { profile, scenes } from '../data/resumeData';

const FloatingWidget = () => {
  const [activeScene, setActiveScene] = useState(scenes[0]);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const sceneLookup = useMemo(() => scenes, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = window.innerHeight * 0.36;
      const current =
        sceneLookup
          .map((scene) => {
            const element = document.getElementById(scene.id);
            return { scene, top: element ? element.getBoundingClientRect().top : Number.POSITIVE_INFINITY };
          })
          .filter((item) => item.top <= offset)
          .sort((a, b) => b.top - a.top)[0]?.scene ?? sceneLookup[0];

      setActiveScene((previous) => (previous.id === current.id ? previous : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sceneLookup]);

  useEffect(() => {
    if (!audioEnabled) return;

    let context: AudioContext | null = null;
    let interval = 0;

    const pulse = () => {
      context ??= new AudioContext();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = 132;
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.012, context.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.28);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.3);
    };

    pulse();
    interval = window.setInterval(pulse, 9000);

    return () => {
      window.clearInterval(interval);
      void context?.close();
    };
  }, [audioEnabled]);

  return (
    <aside className="operator-dock fixed bottom-4 left-auto right-4 z-50 mx-0 flex w-[min(17rem,calc(100vw-2rem))] items-center justify-between gap-3 border border-white/[0.1] bg-[#05080e]/82 px-3 py-3 text-white shadow-[0_18px_70px_rgba(0,0,0,0.35)] backdrop-blur-md md:bottom-auto md:left-auto md:right-5 md:top-[4.75rem] md:w-[24rem]">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center border border-white/[0.11] bg-white/[0.045]">
          <span className="absolute h-2 w-2 rounded-full bg-[#8fd3ff] shadow-[0_0_18px_rgba(143,211,255,0.75)]" />
          <span className="operator-dock-ring absolute inset-1 border border-[#d7b56d]/18" />
          <Radio className="h-4 w-4 text-[#d7b56d]" />
        </div>
        <div className="min-w-0">
          <div className="text-[10px] font-semibold uppercase text-white/38">{activeScene.label}</div>
          <div className="truncate text-sm font-semibold text-white/82">{activeScene.state}</div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => setAudioEnabled((current) => !current)}
          className="flex h-10 w-10 items-center justify-center border border-white/[0.08] bg-white/[0.035] text-white/58 transition-colors duration-200 hover:text-white"
          aria-label={audioEnabled ? 'Mute ambient pulse' : 'Enable ambient pulse'}
        >
          {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
        <a
          href={`mailto:${profile.email}`}
          className="flex h-10 w-10 items-center justify-center border border-white/[0.08] bg-white/[0.035] text-white/58 transition-colors duration-200 hover:text-white"
          aria-label="Email Anas Parekh"
        >
          <Mail className="h-4 w-4" />
        </a>
        <a
          href={resumePdf}
          download="AnasParekh.pdf"
          className="flex h-10 w-10 items-center justify-center border border-white/[0.08] bg-white/[0.035] text-white/58 transition-colors duration-200 hover:text-white"
          aria-label="Download dossier"
        >
          <FileDown className="h-4 w-4" />
        </a>
      </div>
    </aside>
  );
};

export default FloatingWidget;
