import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, PREPARE_ANCHOR_EVENT, ScrollTrigger } from './gsap';

type HistoryMode = 'none' | 'push' | 'replace';

interface ScrollToAnchorOptions {
  history?: HistoryMode;
  immediate?: boolean;
}

let activeLenis: Lenis | null = null;

const resolveAnchor = (href: string) => {
  if (href === '#') return null;
  if (!href.startsWith('#')) return undefined;
  try {
    return document.getElementById(decodeURIComponent(href.slice(1))) ?? undefined;
  } catch {
    return undefined;
  }
};

const updateHistory = (href: string, mode: HistoryMode) => {
  if (mode === 'none') return;

  const nextUrl = href === '#' ? `${window.location.pathname}${window.location.search}` : href;
  if (href !== '#' && window.location.hash === href) return;
  window.history[mode === 'replace' ? 'replaceState' : 'pushState'](null, '', nextUrl);
};

export const scrollToAnchor = (
  href: string,
  { history = 'none', immediate = false }: ScrollToAnchorOptions = {},
) => {
  const target = resolveAnchor(href);
  if (target === undefined) return false;

  updateHistory(href, history);

  if (activeLenis) {
    activeLenis.resize();
    activeLenis.scrollTo(target ?? 0, {
      duration: immediate ? 0 : 0.82,
      immediate,
      programmatic: true,
    });
  } else if (target) {
    target.scrollIntoView({ block: 'start', behavior: 'auto' });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  return true;
};

export const useScrollOrchestrator = () => {
  useEffect(() => {
    const desktopQuery = window.matchMedia(
      '(min-width: 56.25rem) and (hover: hover) and (pointer: fine)',
    );
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    let removeLenisScrollListener: (() => void) | undefined;
    let refreshFrame = 0;
    let historyFrame = 0;
    let pendingAnchorObserver: MutationObserver | null = null;
    let initialAnchorTimer = 0;

    const tick = (time: number) => lenis?.raf(time * 1000);
    const updateScrollTrigger = () => ScrollTrigger.update();

    const destroyLenis = () => {
      if (!lenis) return;

      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
      removeLenisScrollListener?.();
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      if (activeLenis === lenis) activeLenis = null;
      lenis.destroy();
      lenis = null;
      delete document.documentElement.dataset.smoothScroll;
      refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const createLenis = () => {
      if (lenis) return;

      lenis = new Lenis({
        autoRaf: false,
        anchors: false,
        autoResize: true,
        duration: 0.82,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
        overscroll: true,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      });
      activeLenis = lenis;
      document.documentElement.dataset.smoothScroll = 'lenis';
      removeLenisScrollListener = lenis.on('scroll', updateScrollTrigger);
      gsap.ticker.lagSmoothing(0);
      gsap.ticker.add(tick);
      refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const syncScrollMode = () => {
      const shouldSmooth = desktopQuery.matches && !reducedMotionQuery.matches;
      if (shouldSmooth) createLenis();
      else destroyLenis();
    };

    const navigateToAnchor = (href: string, options: ScrollToAnchorOptions, moveFocus = false) => {
      pendingAnchorObserver?.disconnect();
      pendingAnchorObserver = null;
      const target = resolveAnchor(href);
      if (target === undefined) return;

      const tryNavigate = () => {
        if (
          target?.matches('.deferred-section') &&
          Array.from(document.querySelectorAll('.deferred-section')).some(
            (section) =>
              (section === target || (section.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)) &&
              section.querySelector('[data-section-pending]'),
          )
        ) return false;

        if (!scrollToAnchor(href, options)) return false;
        if (moveFocus) {
          const focusTarget = href === '#' ? document.querySelector<HTMLElement>('.site-brand') : target;
          focusTarget?.focus({ preventScroll: true });
        }
        return true;
      };

      if (tryNavigate()) return;

      pendingAnchorObserver = new MutationObserver(() => {
        if (!tryNavigate()) return;
        pendingAnchorObserver?.disconnect();
        pendingAnchorObserver = null;
      });
      pendingAnchorObserver.observe(document.body, { childList: true, subtree: true });

      if (target) document.dispatchEvent(new CustomEvent(PREPARE_ANCHOR_EVENT, { detail: target }));
    };

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const eventTarget = event.target;
      if (!(eventTarget instanceof Element)) return;
      const anchor = eventTarget.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.hasAttribute('download') || anchor.target === '_blank') return;

      const href = anchor.getAttribute('href');
      if (!href || resolveAnchor(href) === undefined) return;
      const moveFocus = event.detail === 0 || anchor.closest('#mobile-navigation') !== null;
      event.preventDefault();
      navigateToAnchor(href, { history: 'push', immediate: event.detail === 0 }, moveFocus);
    };

    const scrollToCurrentLocation = () => {
      navigateToAnchor(window.location.hash || '#', { history: 'none', immediate: true });
    };

    const handleHistoryNavigation = () => {
      if (historyFrame) window.cancelAnimationFrame(historyFrame);
      historyFrame = window.requestAnimationFrame(() => {
        scrollToCurrentLocation();
      });
    };

    syncScrollMode();
    desktopQuery.addEventListener('change', syncScrollMode);
    reducedMotionQuery.addEventListener('change', syncScrollMode);
    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('popstate', handleHistoryNavigation);
    window.addEventListener('hashchange', handleHistoryNavigation);

    if (window.location.hash) {
      initialAnchorTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        scrollToCurrentLocation();
      }, 120);
    }

    return () => {
      desktopQuery.removeEventListener('change', syncScrollMode);
      reducedMotionQuery.removeEventListener('change', syncScrollMode);
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('popstate', handleHistoryNavigation);
      window.removeEventListener('hashchange', handleHistoryNavigation);
      pendingAnchorObserver?.disconnect();
      if (initialAnchorTimer) window.clearTimeout(initialAnchorTimer);
      if (historyFrame) window.cancelAnimationFrame(historyFrame);
      destroyLenis();
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
    };
  }, []);
};
