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
    kind: 'Product in development',
    title: 'RealityFit',
    description: 'Exploring furniture decisions through spatial scanning and augmented reality.',
    href: '#realityfit',
    disciplines: ['product-management', 'experiments'],
  },
];
