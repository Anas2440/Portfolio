import { useLayoutEffect, type RefObject } from 'react';
import type { HeroPortalControls } from './heroPortalControls';
import { resetHeroPortalControls } from './heroPortalControls';
import {
  gsap,
  motionConfig,
  MOTION_LAYOUT_READY_EVENT,
  ScrollTrigger,
} from './gsap';

interface HeroToWorkTransitionOptions {
  heroRef: RefObject<HTMLElement | null>;
  portalControls: HeroPortalControls;
}

export const useHeroToWorkTransition = ({
  heroRef,
  portalControls,
}: HeroToWorkTransitionOptions) => {
  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let motionCleanup: (() => void) | undefined;
    let refreshFrame = 0;

    const createTransition = () => {
      const workSection = document.querySelector<HTMLElement>('#nodes .work-section');
      const workHeading = workSection?.querySelector<HTMLElement>('.work-transition-heading');
      if (!workSection || !workHeading) return false;

      motionCleanup?.();
      resetHeroPortalControls(portalControls);

      const title = hero.querySelector<HTMLElement>('.hero-title');
      const titleLines = title ? Array.from(title.querySelectorAll<HTMLElement>('span')) : [];
      const eyebrow = hero.querySelector<HTMLElement>('.hero-eyebrow');
      const narrative = hero.querySelector<HTMLElement>('.hero-narrative');
      const lowerRail = hero.querySelector<HTMLElement>('.hero-lower-rail');
      const portalStage = hero.querySelector<HTMLElement>('.hero-portal-stage');
      const portalCaption = hero.querySelector<HTMLElement>('.hero-portal-caption');
      const portalAura = hero.querySelector<HTMLElement>('.hero-portal-aura');
      const atmosphereGrid = hero.querySelector<HTMLElement>('.hero-atmosphere-grid');
      const atmosphereLight = hero.querySelector<HTMLElement>('.hero-atmosphere-light');
      const workMeta = workHeading.querySelector<HTMLElement>('.work-heading-meta');
      const workTitle = workHeading.querySelector<HTMLElement>('.editorial-title');
      const workTitleLines = workTitle
        ? Array.from(workTitle.querySelectorAll<HTMLElement>('.work-title-line > span'))
        : [];
      const workIntro = workHeading.querySelector<HTMLElement>('.editorial-intro');
      const workGlow = workSection.querySelector<HTMLElement>('.section-glow');

      const media = gsap.matchMedia();
      const context = gsap.context(() => {
        media.add(
          {
            desktop: '(min-width: 56.25rem)',
            mobile: '(max-width: 56.24rem)',
            reduceMotion: '(prefers-reduced-motion: reduce)',
          },
          ({ conditions }) => {
            const { desktop, reduceMotion } = conditions as {
              desktop: boolean;
              mobile: boolean;
              reduceMotion: boolean;
            };

            if (reduceMotion) {
              resetHeroPortalControls(portalControls);
              return;
            }

            const timeline = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: hero,
                start: 'top top',
                end: desktop ? 'bottom top+=6%' : 'bottom top+=42%',
                scrub: desktop
                  ? motionConfig.heroToWork.desktopScrub
                  : motionConfig.heroToWork.mobileScrub,
                pin: desktop && portalStage ? portalStage : false,
                pinSpacing: false,
                pinReparent: desktop && Boolean(portalStage),
                anticipatePin: desktop ? 1 : 0,
                invalidateOnRefresh: true,
              },
            });

            if (desktop) {
              timeline
                .to(
                  portalControls.position,
                  { x: -0.12, y: 0.08, z: 0.2, duration: 0.58 },
                  0,
                )
                .to(
                  portalControls.rotation,
                  { x: -0.08, y: -0.52, z: 0.045, duration: 0.58 },
                  0,
                )
                .to(
                  portalControls,
                  { scale: 1.08, opacity: 0.96, scrollProgress: 0.62, duration: 0.58 },
                  0,
                )
                .to(
                  portalControls.position,
                  { x: -0.34, y: 0.2, z: 0.42, duration: 0.42 },
                  0.58,
                )
                .to(
                  portalControls.rotation,
                  { x: -0.14, y: -0.82, z: 0.085, duration: 0.42 },
                  0.58,
                )
                .to(
                  portalControls,
                  { scale: 1.26, opacity: 0.14, scrollProgress: 1, duration: 0.42 },
                  0.58,
                );
            } else {
              timeline
                .to(
                  portalControls.position,
                  { x: -0.04, y: 0.08, z: 0.08, duration: 1 },
                  0,
                )
                .to(
                  portalControls.rotation,
                  { x: -0.05, y: -0.24, z: 0.025, duration: 1 },
                  0,
                )
                .to(
                  portalControls,
                  { scale: 1.02, opacity: 0.72, scrollProgress: 1, duration: 1 },
                  0,
                );
            }

            if (titleLines[0]) {
              timeline.to(
                titleLines[0],
                {
                  xPercent: desktop ? -4 : -1,
                  yPercent: desktop ? -9 : -4,
                  opacity: desktop ? 0.32 : 0.62,
                  duration: 0.82,
                  force3D: true,
                },
                0.04,
              );
            }

            if (titleLines[1]) {
              timeline.to(
                titleLines[1],
                {
                  xPercent: desktop ? 5 : 1.5,
                  yPercent: desktop ? -4 : -2,
                  opacity: desktop ? 0.18 : 0.52,
                  duration: 0.88,
                  force3D: true,
                },
                0.08,
              );
            }

            if (eyebrow) {
              timeline.to(
                eyebrow,
                { y: desktop ? -18 : -8, opacity: 0.28, duration: 0.62, force3D: true },
                0.04,
              );
            }

            if (narrative) {
              timeline.to(
                narrative,
                {
                  y: desktop ? -42 : -18,
                  opacity: desktop ? 0.16 : 0.46,
                  duration: 0.72,
                  force3D: true,
                },
                0.18,
              );
            }

            if (lowerRail) {
              timeline.to(
                lowerRail,
                { y: -18, opacity: 0, duration: 0.5, force3D: true },
                0.28,
              );
            }

            if (portalCaption) {
              timeline.to(
                portalCaption,
                { y: -10, opacity: 0.3, duration: 0.55, force3D: true },
                0.3,
              );
            }

            if (portalAura) {
              timeline.to(
                portalAura,
                { opacity: desktop ? 0.08 : 0.24, duration: 0.72 },
                0.28,
              );
            }

            if (atmosphereGrid) {
              timeline.to(
                atmosphereGrid,
                { yPercent: 7, opacity: 0.06, duration: 1, force3D: true },
                0,
              );
            }

            if (atmosphereLight) {
              timeline.to(
                atmosphereLight,
                { opacity: 0.18, duration: 1 },
                0,
              );
            }

            if (workGlow) {
              timeline.fromTo(
                workGlow,
                { opacity: 0.18, scale: 0.92 },
                { opacity: 0.7, scale: 1.04, duration: 0.48, force3D: true },
                0.34,
              );
            }

            if (workMeta) {
              timeline.fromTo(
                workMeta,
                { y: desktop ? 28 : 18, opacity: 0.16 },
                { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out', force3D: true },
                0.38,
              );
            }

            workTitleLines.forEach((line, index) => {
              timeline.fromTo(
                line,
                { yPercent: desktop ? 48 : 24, opacity: 0.14 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: desktop ? 0.34 : 0.3,
                  ease: 'power3.out',
                  force3D: true,
                },
                0.42 + index * (desktop ? 0.075 : 0.055),
              );
            });

            if (workIntro) {
              timeline.fromTo(
                workIntro,
                { y: desktop ? 34 : 20, opacity: 0.12 },
                { y: 0, opacity: 1, duration: 0.34, ease: 'power2.out', force3D: true },
                0.64,
              );
            }

            return () => {
              timeline.scrollTrigger?.kill();
              timeline.kill();
              resetHeroPortalControls(portalControls);
            };
          },
        );
      }, hero);

      refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      motionCleanup = () => {
        if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
        media.revert();
        context.revert();
        resetHeroPortalControls(portalControls);
      };
      return true;
    };

    const handleLayoutReady = (event: Event) => {
      const sectionId = (event as CustomEvent<{ sectionId?: string }>).detail?.sectionId;
      if (sectionId !== 'nodes') return;
      if (createTransition()) {
        window.removeEventListener(MOTION_LAYOUT_READY_EVENT, handleLayoutReady);
      }
    };

    if (!createTransition()) {
      window.addEventListener(MOTION_LAYOUT_READY_EVENT, handleLayoutReady);
    }

    return () => {
      window.removeEventListener(MOTION_LAYOUT_READY_EVENT, handleLayoutReady);
      motionCleanup?.();
    };
  }, [heroRef, portalControls]);
};
