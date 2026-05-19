const getScrollBehavior = (): ScrollBehavior => {
  if (typeof window === 'undefined') return 'auto';
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
};

const resolveTarget = (href: string) => {
  if (href === '#') return null;
  return document.querySelector(href);
};

export const scrollToAnchor = (href: string) => {
  const firstBehavior = getScrollBehavior();

  const run = (behavior: ScrollBehavior) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    resolveTarget(href)?.scrollIntoView({ block: 'start', behavior });
  };

  run(firstBehavior);

  if (firstBehavior === 'auto') return;

  window.setTimeout(() => run('auto'), 420);
  window.setTimeout(() => run('auto'), 980);
};
