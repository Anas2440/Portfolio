import { exhibition } from '../src/content/collection';

export const exhibits = [
  { slug: 'calmtrade', image: '/media/working-table/calmtrade.webp', caption: 'Wearable signals meet trading activity', color: '#c4d194', position: '52% 51%' },
  { slug: 'realityfit', image: '/media/realityfit/beauty.webp', caption: 'A furniture placement concept in development', color: '#e8a18b', position: '50% 50%' },
  { slug: 'first-face', image: '/media/working-table/first-face.webp', caption: 'Casting, fittings and show-day coordination', color: '#e5c190', position: '52% 45%' },
].map((art) => {
  const entry = exhibition.find(({ slug }) => slug === art.slug)!;
  return { ...art, title: entry.title, summary: entry.summary };
});

export const directions = [
  { slug: 'engineer', title: 'The Engineer', prompt: 'Meet the person behind the work.' },
  { slug: 'world-builder', title: 'The World Builder', prompt: 'Walk through three miniature project worlds.' },
  { slug: 'product-lab', title: 'The Product Lab', prompt: 'Connect a simulated wearable and change its signal.' },
];
