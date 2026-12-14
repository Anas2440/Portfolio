import type { Experience } from './types';

export const experiences = [
  {
    id: 'smartdata-associate-level-3',
    period: 'Aug 2025 - Apr 2026',
    role: 'iOS Developer - Associate Level 3',
    company: 'smartData Enterprises Inc',
    current: false,
    description:
      'Built enterprise iOS systems where realtime data, device connectivity, subscriptions, and production constraints had to move as one reliable product.',
    highlights: [
      'CoreBluetooth discovery, pairing, connection recovery, and realtime synchronization',
      'Polar SDK biometric monitoring for heart rate, HRV, steps, and recovery data',
      'WebSocket and REST communication for dependable live product state',
      'StoreKit entitlement management and premium feature gating',
      'Reusable UI components, performance optimization, and App Store delivery',
    ],
    disciplines: ['engineering', 'ios'],
  },
  {
    id: 'amin-softtech-ios-developer',
    period: 'Jun 2022 - Jun 2025',
    role: 'iOS Developer',
    company: 'Amin Softtech LLP',
    current: false,
    description:
      'Shipped a wide product range across social, fitness, education, and utility apps, building the release muscle behind repeated App Store delivery.',
    highlights: [
      '10+ launched iOS products across multiple categories',
      'Swift and UIKit product development across complete release cycles',
      'REST, JSON, Firebase, authentication, profiles, and notification flows',
      'Reusable components and modular code for faster feature delivery',
      'Third-party SDKs, in-app purchases, analytics, and App Store maintenance',
    ],
    disciplines: ['engineering', 'ios'],
  },
] as const satisfies readonly Experience[];

export const education = [
  {
    id: 'btech-information-technology',
    degree: 'B.Tech in Information Technology',
    school: 'Silver Oak University',
    year: '',
  },
  {
    id: 'hsc-st-xaviers',
    degree: 'HSC',
    school: "St. Xavier's High School, Mirzapur",
    year: '',
  },
  {
    id: 'ssc-st-xaviers',
    degree: 'SSC',
    school: "St. Xavier's High School, Mirzapur",
    year: '',
  },
] as const;

