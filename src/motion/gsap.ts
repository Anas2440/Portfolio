import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ limitCallbacks: true });

export const MOTION_LAYOUT_READY_EVENT = 'portfolio:motion-layout-ready';
export const PREPARE_ANCHOR_EVENT = 'portfolio:prepare-anchor';

export const motionConfig = {
  heroToWork: {
    desktopScrub: 0.38,
    mobileScrub: 0.2,
  },
} as const;

export const notifyMotionLayoutReady = (sectionId: string) => {
  window.dispatchEvent(
    new CustomEvent(MOTION_LAYOUT_READY_EVENT, {
      detail: { sectionId },
    }),
  );
};

export { gsap, ScrollTrigger };
