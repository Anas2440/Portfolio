import { useEffect, useMemo, useState } from 'react';
import { FileDown, Mail } from 'lucide-react';
import resumePdf from '../../AnasParekh.pdf';
import { profile, scenes } from '../content';

const FloatingWidget = () => {
  const [activeScene, setActiveScene] = useState<(typeof scenes)[number]>(scenes[0]);
  const [visible, setVisible] = useState(false);

  const sceneLookup = useMemo(() => scenes, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = window.innerHeight * 0.38;
      const current =
        sceneLookup
          .map((scene) => {
            const element = document.getElementById(scene.id);
            return { scene, top: element ? element.getBoundingClientRect().top : Number.POSITIVE_INFINITY };
          })
          .filter((item) => item.top <= offset)
          .sort((a, b) => b.top - a.top)[0]?.scene ?? sceneLookup[0];

      setActiveScene((previous) => (previous.id === current.id ? previous : current));
      setVisible((previous) => {
        const next = window.scrollY > window.innerHeight * 1.05;
        return previous === next ? previous : next;
      });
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

  return (
    <aside
      className={`floating-compass fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-[32rem] items-center justify-between gap-3 px-4 py-3 text-[#f7efe2] transition-all duration-300 md:bottom-5 md:left-auto md:right-5 md:mx-0 md:w-[22rem] ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <div className="min-w-0">
        <div className="text-[11px] font-medium text-[#f7efe2]/46">{activeScene.label}</div>
        <div className="truncate text-sm font-semibold text-[#f7efe2]/82">{activeScene.state}</div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <a href={`mailto:${profile.email}`} className="compass-action" aria-label="Email Anas Parekh">
          <Mail className="h-4 w-4" />
        </a>
        <a href={resumePdf} download="AnasParekh.pdf" className="compass-action" aria-label="Download resume">
          <FileDown className="h-4 w-4" />
        </a>
      </div>
    </aside>
  );
};

export default FloatingWidget;
