import type { CapabilityGroup, CapabilityPrinciple, DisciplineId } from './types';

export const principles = [
  {
    id: 'product-execution',
    label: 'Product execution',
    title: 'Shape the problem before shaping the screen.',
    body:
      'I clarify user states, constraints, release risk, and product intent before the interface becomes visually resolved.',
    disciplines: ['engineering', 'product-management', 'strategy'],
  },
  {
    id: 'native-detail',
    label: 'Native detail',
    title: 'Make the product feel right in the hand.',
    body:
      'UIKit, SwiftUI, haptics, accessibility, and motion are treated as product infrastructure, not decoration added at the end.',
    disciplines: ['engineering', 'ios'],
  },
  {
    id: 'realtime-systems',
    label: 'Realtime systems',
    title: 'Keep live behavior legible and calm.',
    body:
      'BLE streams, sockets, Firebase, and REST flows need predictable connection state, retry paths, threading discipline, and clear UI feedback.',
    disciplines: ['engineering', 'ios'],
  },
  {
    id: 'release-discipline',
    label: 'Release discipline',
    title: 'Treat shipping as part of the feature.',
    body:
      'Subscriptions, QA paths, App Store behavior, support posture, and edge cases shape the work from the beginning.',
    disciplines: ['engineering', 'ios'],
  },
] as const satisfies readonly CapabilityPrinciple[];

export const systemLayers = [
  {
    id: 'architecture-clarity',
    code: '01',
    title: 'Architecture clarity',
    body:
      'State, permissions, persistence, and failure paths are made visible early so the product can stay simple on the surface.',
    note: 'Fewer surprises, clearer tradeoffs.',
    disciplines: ['engineering', 'strategy'] as readonly DisciplineId[],
  },
  {
    id: 'interface-sensitivity',
    code: '02',
    title: 'Interface sensitivity',
    body:
      'Motion, loading, haptics, copy, accessibility, and empty states carry trust as much as the feature itself.',
    note: 'The product feels held together.',
    disciplines: ['engineering', 'ios'] as readonly DisciplineId[],
  },
  {
    id: 'realtime-composure',
    code: '03',
    title: 'Realtime composure',
    body:
      'Live data, sockets, BLE devices, and background work are designed around recovery instead of perfect conditions.',
    note: 'Users understand what changed and why.',
    disciplines: ['engineering', 'ios'] as readonly DisciplineId[],
  },
  {
    id: 'collaboration-maturity',
    code: '04',
    title: 'Collaboration maturity',
    body:
      'Product ambiguity becomes scoped decisions, readable implementation, testable flows, and communication that reduces drag.',
    note: 'Teams can move with confidence.',
    disciplines: ['engineering', 'product-management', 'strategy'] as readonly DisciplineId[],
  },
] as const;

export const buildSystems = [
  'Clarify the product promise before the implementation expands.',
  'Design native behavior around the moments users actually feel.',
  'Expose integration risk early enough to make it manageable.',
  'Keep reusable components grounded in real flows, not abstraction appetite.',
  'Make release quality a daily habit instead of a final sprint.',
] as const;

export const aiWorkflow = [
  {
    id: 'product-acceleration',
    title: 'Product acceleration',
    body:
      'Turn vague requirements into scoped flows, acceptance criteria, user-state maps, and fast clickable build plans.',
    disciplines: ['engineering', 'product-management', 'experiments'] as readonly DisciplineId[],
  },
  {
    id: 'engineering-leverage',
    title: 'Engineering leverage',
    body:
      'Use AI-assisted review to inspect edge cases, generate test matrices, compare implementation options, and reduce repetitive code search.',
    disciplines: ['engineering', 'experiments'] as readonly DisciplineId[],
  },
  {
    id: 'system-orchestration',
    title: 'System orchestration',
    body:
      'Connect prompts, scripts, automation, and documentation into a repeatable delivery loop instead of one-off chat usage.',
    disciplines: ['engineering', 'experiments'] as readonly DisciplineId[],
  },
] as const;

export const craftModes = [
  {
    id: 'native-product-craft',
    label: 'Native product craft',
    value: 'UIKit, SwiftUI, haptics, accessibility, motion',
    signal: 'Interfaces that feel deliberate before they feel decorative.',
    disciplines: ['engineering', 'ios'] as readonly DisciplineId[],
  },
  {
    id: 'live-system-behavior',
    label: 'Live system behavior',
    value: 'BLE, Socket.IO, Firebase, REST, background work',
    signal: 'Connection state and recovery paths that users can trust.',
    disciplines: ['engineering', 'ios'] as readonly DisciplineId[],
  },
  {
    id: 'product-delivery',
    label: 'Product delivery',
    value: 'Release planning, QA, App Store, subscriptions',
    signal: 'Shipping pressure handled as part of product design.',
    disciplines: ['engineering', 'ios', 'product-management'] as readonly DisciplineId[],
  },
  {
    id: 'engineering-leverage',
    label: 'Engineering leverage',
    value: 'Specs, review, test matrices, refactor support',
    signal: 'AI-assisted speed with human-owned decisions.',
    disciplines: ['engineering', 'experiments'] as readonly DisciplineId[],
  },
] as const;

export const skillCategories = [
  {
    id: 'native-surface',
    label: 'Native Surface',
    items: ['Swift', 'UIKit', 'SwiftUI', 'Xcode', 'Combine', 'async/await'],
    disciplines: ['engineering', 'ios'],
  },
  {
    id: 'system-interfaces',
    label: 'System Interfaces',
    items: ['REST APIs', 'Firebase', 'Socket Communication', 'BLE', 'HealthKit', 'Push Notifications'],
    disciplines: ['engineering', 'ios'],
  },
  {
    id: 'product-delivery',
    label: 'Product Delivery',
    items: ['In-App Purchases', 'App Store Deployment', 'TDD', 'Agile Delivery', 'Product Thinking', 'AI Review'],
    disciplines: ['engineering', 'ios', 'product-management'],
  },
] as const satisfies readonly CapabilityGroup[];

