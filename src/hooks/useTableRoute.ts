import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const objectRoutes = new Map([
  ['work', 'phone'],
  ['workshop', 'notebook'],
  ['realityfit', 'room'],
  ['project/picklerpro', 'paddle'],
]);

function readHash() {
  return window.location.hash.slice(1);
}

function isFolioLeaf(hash: string) {
  return hash === 'work/all' || (hash.startsWith('project/') && !objectRoutes.has(hash));
}

export function getTableObject(hash: string) {
  return objectRoutes.get(hash);
}

export function useTableRoute() {
  const [hash, setHash] = useState(readHash);

  useEffect(() => {
    const root = document.documentElement;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let current = readHash();
    let active: ViewTransition | undefined;

    function clear() {
      delete root.dataset.tableTransition;
      delete root.dataset.tableDirection;
      root.style.removeProperty('--table-camera');
    }

    function interrupt() {
      active?.skipTransition();
    }

    function setCamera(object: string) {
      const link = document.querySelector<HTMLElement>(`[data-table-object="${object}"]`);
      if (!link) return;
      const bounds = link.getBoundingClientRect();
      const x = Math.min(innerWidth, bounds.left + bounds.width / 2);
      const y = Math.min(innerHeight, bounds.top + bounds.height / 2);
      root.style.setProperty('--table-camera', `${Math.max(0, x)}px ${Math.max(0, y)}px`);
    }

    function navigate() {
      const next = readHash();
      if (next === current) return;
      const previous = current;
      current = next;
      interrupt();
      active = undefined;
      clear();

      const entering = previous === '';
      const returning = next === '';
      const object = entering ? getTableObject(next) : returning ? getTableObject(previous) : undefined;
      const leavingFolio = previous === 'work' && isFolioLeaf(next);
      const enteringFolio = next === 'work' && isFolioLeaf(previous);

      if (motion.matches || !document.startViewTransition || (!object && !leavingFolio && !enteringFolio)) {
        setHash(next);
        return;
      }

      root.dataset.tableTransition = object ?? 'folio';
      root.dataset.tableDirection = returning || enteringFolio ? 'back' : 'forward';
      if (object && entering) setCamera(object);

      const transition = document.startViewTransition(() => {
        if (readHash() !== next) return;
        flushSync(() => setHash(next));
        if (object && returning) setCamera(object);
      });
      active = transition;
      const finish = () => {
        if (active !== transition) return;
        active = undefined;
        clear();
      };
      // A skipped snapshot can reject ready even when the route update succeeds.
      void transition.ready.catch(() => {});
      void transition.finished.then(finish, finish);
    }

    window.addEventListener('hashchange', navigate);
    window.addEventListener('resize', interrupt);
    window.addEventListener('pointerdown', interrupt, { capture: true, passive: true });
    window.addEventListener('keydown', interrupt, true);
    motion.addEventListener('change', interrupt);
    return () => {
      window.removeEventListener('hashchange', navigate);
      window.removeEventListener('resize', interrupt);
      window.removeEventListener('pointerdown', interrupt, true);
      window.removeEventListener('keydown', interrupt, true);
      motion.removeEventListener('change', interrupt);
      interrupt();
      active = undefined;
      clear();
    };
  }, []);

  return hash;
}
