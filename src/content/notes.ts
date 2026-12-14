import type { Note } from './types';

export const notes = [
  {
    id: 'realtime-ui-trust',
    label: 'Note 01',
    title: 'Realtime UI is a trust problem before it is a data problem.',
    body:
      'Live systems need visible connection state, graceful recovery, and interfaces that tell users what is happening without making them manage the machine.',
    signal: 'Realtime',
    disciplines: ['engineering', 'ios'],
  },
  {
    id: 'ai-and-legible-architecture',
    label: 'Note 02',
    title: 'AI speeds up execution only when the architecture is already legible.',
    body:
      'I use AI to pressure-test flows, generate edge-case matrices, and inspect implementation paths, but the system boundaries stay human-owned.',
    signal: 'Judgment',
    disciplines: ['engineering', 'experiments'],
  },
  {
    id: 'release-quality-starts-early',
    label: 'Note 03',
    title: 'Release quality starts before the feature is visually complete.',
    body:
      'Subscriptions, permissions, networking, empty states, and App Store behavior are part of the feature shape, not cleanup after polish.',
    signal: 'Release',
    disciplines: ['engineering', 'ios', 'product-management'],
  },
  {
    id: 'native-polish-is-rhythm',
    label: 'Note 04',
    title: 'Native polish is mostly rhythm.',
    body:
      'A mobile product feels premium when loading, motion, haptics, feedback, and state transitions land with the same quiet timing.',
    signal: 'Native feel',
    disciplines: ['engineering', 'ios'],
  },
] as const satisfies readonly Note[];

// Compatibility name for the current section while content consumers migrate.
export const buildJournal = notes.map(({ label, ...note }) => ({
  ...note,
  date: label,
}));

