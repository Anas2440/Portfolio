import type { DisciplineId } from './types';

export const disciplines: Readonly<Record<DisciplineId, { label: string }>> = {
  engineering: { label: 'Engineering' },
  ios: { label: 'iOS' },
  'product-management': { label: 'Product management' },
  strategy: { label: 'Strategy' },
  experiments: { label: 'Experiments' },
};

