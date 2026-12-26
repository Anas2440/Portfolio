import { projects } from './projects';
import type { DisciplineId, Project } from './types';

type ExhibitionStyle = 'line' | 'split' | 'center' | 'stack';

interface Artwork {
  style: ExhibitionStyle;
  ink: string;
  paper: string;
  lines?: readonly string[];
}

const artwork = {
  calmtrade: { style: 'line', ink: '#EEECE3', paper: '#303729' },
  'first-face': { style: 'split', ink: '#3B2A20', paper: '#E2BFA9', lines: ['First', 'Face'] },
  wingr: { style: 'center', ink: '#333B2B', paper: '#C8CEB8' },
  stuudje: { style: 'stack', ink: '#40362B', paper: '#DAC8B0' },
  chatalif: { style: 'center', ink: '#EEECE3', paper: '#564536' },
  cliqk: { style: 'line', ink: '#EEECE3', paper: '#424A39' },
  bookbag: { style: 'split', ink: '#372C22', paper: '#D9C5B0', lines: ['Book', 'bag'] },
  fettle: { style: 'stack', ink: '#283323', paper: '#BFC9AD' },
  'mnd-movers-n-dolly': {
    style: 'stack', ink: '#35281D', paper: '#DAB99F', lines: ['MND Movers', 'N Dolly'],
  },
} satisfies Record<Project['id'], Artwork>;

export interface ExhibitionEntry {
  slug: string;
  title: string;
  category: string;
  summary: string;
  disciplines: readonly DisciplineId[];
  sections: readonly { title: string; body: string }[];
  artwork?: Artwork;
  media?: Project['media'];
  experience?: 'realityfit';
}

const realityFit: ExhibitionEntry = {
  slug: 'realityfit',
  title: 'RealityFit',
  category: 'Independent product · In development',
  summary: 'A spatial shopping concept for judging how furniture fits in your own room before you buy.',
  disciplines: ['product-management', 'experiments'],
  experience: 'realityfit',
  sections: [
    { title: 'The idea', body: 'Explore how room scanning and augmented reality could help someone make a furniture decision in the context of their own space.' },
    { title: 'The prototype', body: 'A Blender diorama follows a chair from a translucent placement preview to the furnished room. The scene is an authored visualization of the proposed interaction.' },
  ],
};

const commercial: ExhibitionEntry[] = projects.map((record: Project) => ({
  slug: record.slug,
  title: record.title,
  category: record.category ?? 'Commercial project',
  summary: record.tagline,
  disciplines: record.disciplines,
  artwork: artwork[record.id],
  media: record.media,
  sections: [
    { title: 'Context', body: record.context ?? record.shortDescription },
    ...(record.problem ? [{ title: 'The challenge', body: record.problem }] : []),
    ...(record.solution ? [{ title: 'iOS engineering', body: record.solution }] : []),
    ...(record.decisions?.map(body => ({ title: 'Design decision', body })) ?? []),
    ...(record.outcomes?.map(body => ({ title: 'Outcome', body })) ?? []),
  ],
}));

export const exhibition: readonly ExhibitionEntry[] = [
  ...commercial.slice(0, 2), realityFit, ...commercial.slice(2),
];

export const exhibitionHref = (slug: string) => `#collection/${slug}`;
export const projectHref = (slug: string) => `#project/${slug}`;
