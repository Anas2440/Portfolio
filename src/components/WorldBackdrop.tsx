import { useEffect, useRef } from 'react';

const WorldBackdrop = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const height = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const depth = Math.min(1, Math.max(0, window.scrollY / height));
      root.style.setProperty('--scroll-depth', depth.toFixed(3));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotion) return;
      const x = event.clientX / Math.max(1, window.innerWidth);
      const y = event.clientY / Math.max(1, window.innerHeight);
      root.style.setProperty('--pointer-x', x.toFixed(3));
      root.style.setProperty('--pointer-y', y.toFixed(3));
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="world-backdrop pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      <div className="world-atmosphere absolute inset-0" />
      <div className="world-depth-grid absolute inset-x-[-10%] top-[-8%] h-[72vh]" />
      <div className="world-horizon absolute left-1/2 top-[38%] h-px w-[86vw] -translate-x-1/2" />
      <div className="world-sweep absolute left-[-20%] top-[18%] h-[1px] w-[140vw]" />
      <div className="world-scan absolute inset-x-0 top-[64%] h-px" />
      <div className="world-vignette absolute inset-0" />
      <div className="noise absolute inset-0 opacity-10" />
    </div>
  );
};

export default WorldBackdrop;
