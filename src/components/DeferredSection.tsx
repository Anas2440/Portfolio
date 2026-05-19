import { Suspense, type ReactNode, useEffect, useRef, useState } from 'react';

interface DeferredSectionProps {
  anchorId: string;
  children: ReactNode;
  minHeightClass: string;
}

const DeferredSection = ({ anchorId, children, minHeightClass }: DeferredSectionProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [shouldRender, setShouldRender] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.location.hash === `#${anchorId}`;
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root || shouldRender) return;

    const mount = () => setShouldRender(true);

    if (!('IntersectionObserver' in window)) {
      mount();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        mount();
        observer.disconnect();
      },
      {
        rootMargin: '850px 0px',
        threshold: 0.01,
      },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, [anchorId, shouldRender]);

  return (
    <div id={anchorId} ref={rootRef} className="deferred-section scroll-mt-20">
      {shouldRender ? (
        <Suspense
          fallback={
            <div className={`mx-auto max-w-6xl px-6 ${minHeightClass}`} aria-hidden>
              <div className="surface-card h-36 rounded-[24px] opacity-25" />
            </div>
          }
        >
          {children}
        </Suspense>
      ) : (
        <div className={minHeightClass} aria-hidden />
      )}
    </div>
  );
};

export default DeferredSection;
