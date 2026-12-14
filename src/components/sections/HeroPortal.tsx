import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react';
import type { HeroPortalControls } from '../../motion/heroPortalControls';

interface Portal3DProps {
  controls: HeroPortalControls;
  onFailure: () => void;
  onReady: () => void;
}

interface HeroPortalProps {
  controls: HeroPortalControls;
}

const getReducedMotionPreference = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const HeroPortal = ({ controls }: HeroPortalProps) => {
  const [Portal3D, setPortal3D] = useState<ComponentType<Portal3DProps> | null>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(getReducedMotionPreference);
  const [isThreeReady, setIsThreeReady] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => {
      setIsReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) setIsThreeReady(false);
    };

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || isReducedMotion || Portal3D || !('IntersectionObserver' in window)) return;

    let isCurrent = true;

    const loadScene = () => {
      import('./HeroPortal3D')
        .then(({ default: PortalScene }) => {
          if (isCurrent) setPortal3D(() => PortalScene);
        })
        .catch(() => {
          if (isCurrent) setIsThreeReady(false);
        });
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadScene();
    });
    observer.observe(stage);

    return () => {
      isCurrent = false;
      observer.disconnect();
    };
  }, [Portal3D, isReducedMotion]);

  const handleReady = useCallback(() => setIsThreeReady(true), []);
  const handleFailure = useCallback(() => setIsThreeReady(false), []);

  return (
    <div ref={stageRef} className="hero-portal-stage" aria-hidden="true">
      <div className="hero-portal-aura" />

      <div className={`hero-portal-fallback${isThreeReady ? ' is-hidden' : ''}`}>
        <div className="hero-portal-object">
          <div className="hero-portal-shadow" />
          <div className="hero-portal-plate hero-portal-plate-back" />
          <div className="hero-portal-plate hero-portal-plate-mid" />

          <div className="hero-portal-rim">
            <div className="hero-portal-void">
              <div className="hero-portal-depth" />
              <div className="hero-portal-horizon" />
            </div>
          </div>

          <div className="hero-portal-plate hero-portal-plate-front" />
          <span className="hero-portal-reflection hero-portal-reflection-one" />
          <span className="hero-portal-reflection hero-portal-reflection-two" />
          <span className="hero-portal-node hero-portal-node-one" />
          <span className="hero-portal-node hero-portal-node-two" />
        </div>
      </div>

      {!isReducedMotion && Portal3D ? (
        <div className={`hero-portal-canvas-layer${isThreeReady ? ' is-ready' : ''}`}>
          <Portal3D controls={controls} onReady={handleReady} onFailure={handleFailure} />
        </div>
      ) : null}

      <div className="hero-portal-caption">
        <span>AP / 01</span>
        <span>Product systems in motion</span>
      </div>
    </div>
  );
};

export default HeroPortal;

