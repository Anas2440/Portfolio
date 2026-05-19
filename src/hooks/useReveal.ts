import { useEffect, useRef, useState } from 'react';

let motionQuery: MediaQueryList | null = null;
let reducedMotion = false;
const motionSubscribers = new Set<(value: boolean) => void>();

const ensureMotionQuery = () => {
  if (motionQuery || typeof window === 'undefined') return;

  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  reducedMotion = motionQuery.matches;

  const update = () => {
    reducedMotion = Boolean(motionQuery?.matches);
    motionSubscribers.forEach((subscriber) => subscriber(reducedMotion));
  };

  motionQuery.addEventListener('change', update);
};

export const usePrefersReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    ensureMotionQuery();
    setPrefersReducedMotion(reducedMotion);
    motionSubscribers.add(setPrefersReducedMotion);
    return () => {
      motionSubscribers.delete(setPrefersReducedMotion);
    };
  }, []);

  return prefersReducedMotion;
};

export const useInViewOnce = <T extends HTMLElement>() => {
  const ref = useRef<T | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.12,
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return { ref, isVisible, prefersReducedMotion };
};
