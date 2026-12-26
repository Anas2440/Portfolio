import type { DisciplineId } from './types';

interface WorkshopProject {
  id: string;
  kind: string;
  title: string;
  description: string;
  href: string;
  disciplines: readonly DisciplineId[];
}

export const workshopProjects: readonly WorkshopProject[] = [
  {
    id: 'realityfit',
    kind: 'Independent product in development',
    title: 'RealityFit',
    description: 'Exploring furniture decisions through spatial scanning and augmented reality.',
    href: '#realityfit',
    disciplines: ['product-management', 'experiments'],
  },
  {
    id: 'picklerpro',
    kind: 'Independent experiment',
    title: 'PicklerPro',
    description: 'An iOS prototype for recording pickleball matches and turning them into shareable highlights.',
    href: '#project/picklerpro',
    disciplines: ['ios', 'experiments'],
  },
];
