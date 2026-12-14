import { Suspense, type ReactNode, useEffect, useRef, useState } from 'react';
import { scenes } from '../content/site';
import { PREPARE_ANCHOR_EVENT } from '../motion/gsap';

interface DeferredSectionProps {
  anchorId: string;
  children: ReactNode;
  minHeightClass: string;
}

const DeferredSection = ({ anchorId, children, minHeightClass }: DeferredSectionProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [shouldRender, setShouldRender] = useState(() => {
    if (typeof window === 'undefined') return false;
    const targetIndex = scenes.findIndex(({ id }) => `#${id}` === window.location.hash);
    const sectionIndex = scenes.findIndex(({ id }) => id === anchorId);
    return sectionIndex >= 0 && sectionIndex <= targetIndex;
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
    const prepareAnchor = (event: Event) => {
      const target = (event as CustomEvent<HTMLElement>).detail;
      if (target === root || (root.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)) {
        mount();
      }
    };
    document.addEventListener(PREPARE_ANCHOR_EVENT, prepareAnchor);
    return () => {
      observer.disconnect();
      document.removeEventListener(PREPARE_ANCHOR_EVENT, prepareAnchor);
    };
  }, [anchorId, shouldRender]);

  return (
    <div id={anchorId} ref={rootRef} tabIndex={-1} className="deferred-section scroll-mt-20">
      {shouldRender ? (
        <Suspense
          fallback={
            <div data-section-pending className={`mx-auto max-w-6xl px-6 ${minHeightClass}`} aria-hidden>
              <div className="surface-card h-36 rounded-[24px] opacity-25" />
            </div>
          }
        >
          {children}
        </Suspense>
      ) : (
        <div data-section-pending className={minHeightClass} aria-hidden />
      )}
    </div>
  );
};

export default DeferredSection;
