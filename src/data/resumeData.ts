export const profile = {
  name: 'Anas Parekh',
  title: 'iOS Product Engineer',
  email: 'anasparekh5@gmail.com',
  phone: '+91 75738 12404',
  location: 'Ahmedabad, Gujarat, India',
  linkedin: 'https://linkedin.com/in/anasparekh',
  website: 'https://anasparekh.netlify.app',
  summary:
    'iOS product engineer building native systems, calm interfaces, and digital products that feel considered at every edge.',
  focus:
    'Focused on product-grade mobile architecture, realtime state, device integrations, and careful execution from prototype to App Store release.',
};

export const scenes = [
  { id: 'boot', label: 'Opening', state: 'Intrigue' },
  { id: 'nodes', label: 'Work', state: 'Admiration' },
  { id: 'architecture', label: 'Capability', state: 'Trust' },
  { id: 'capability', label: 'Craft range', state: 'Depth' },
  { id: 'journal', label: 'Notes', state: 'Intelligence' },
  { id: 'timeline', label: 'Story', state: 'Credibility' },
  { id: 'contact', label: 'Contact', state: 'Clarity' },
];

export const principles = [
  {
    label: 'Product execution',
    title: 'Shape the problem before shaping the screen.',
    body:
      'I clarify user states, constraints, release risk, and product intent before the interface becomes visually resolved.',
  },
  {
    label: 'Native detail',
    title: 'Make the product feel right in the hand.',
    body:
      'UIKit, SwiftUI, haptics, accessibility, and motion are treated as product infrastructure, not decoration added at the end.',
  },
  {
    label: 'Realtime systems',
    title: 'Keep live behavior legible and calm.',
    body:
      'BLE streams, sockets, Firebase, and REST flows need predictable connection state, retry paths, threading discipline, and clear UI feedback.',
  },
  {
    label: 'Release discipline',
    title: 'Treat shipping as part of the feature.',
    body:
      'Subscriptions, QA paths, App Store behavior, support posture, and edge cases shape the work from the beginning.',
  },
];

export const systemLayers = [
  {
    code: '01',
    title: 'Architecture clarity',
    body:
      'State, permissions, persistence, and failure paths are made visible early so the product can stay simple on the surface.',
    note: 'Fewer surprises, clearer tradeoffs.',
  },
  {
    code: '02',
    title: 'Interface sensitivity',
    body:
      'Motion, loading, haptics, copy, accessibility, and empty states carry trust as much as the feature itself.',
    note: 'The product feels held together.',
  },
  {
    code: '03',
    title: 'Realtime composure',
    body:
      'Live data, sockets, BLE devices, and background work are designed around recovery instead of perfect conditions.',
    note: 'Users understand what changed and why.',
  },
  {
    code: '04',
    title: 'Collaboration maturity',
    body:
      'Product ambiguity becomes scoped decisions, readable implementation, testable flows, and communication that reduces drag.',
    note: 'Teams can move with confidence.',
  },
];

export const buildSystems = [
  'Clarify the product promise before the implementation expands.',
  'Design native behavior around the moments users actually feel.',
  'Expose integration risk early enough to make it manageable.',
  'Keep reusable components grounded in real flows, not abstraction appetite.',
  'Make release quality a daily habit instead of a final sprint.',
];

export const aiWorkflow = [
  {
    title: 'Product acceleration',
    body:
      'Turn vague requirements into scoped flows, acceptance criteria, user-state maps, and fast clickable build plans.',
  },
  {
    title: 'Engineering leverage',
    body:
      'Use AI-assisted review to inspect edge cases, generate test matrices, compare implementation options, and reduce repetitive code search.',
  },
  {
    title: 'System orchestration',
    body:
      'Connect prompts, scripts, automation, and documentation into a repeatable delivery loop instead of one-off chat usage.',
  },
];

export const experiences = [
  {
    year: 'Aug 2025 - Present',
    role: 'iOS Developer - Associate Level 3',
    company: 'smartData Enterprises Inc',
    current: true,
    description:
      'Owning enterprise iOS surfaces where realtime data, device connectivity, subscriptions, and product constraints need to move as one system.',
    highlights: [
      'Polar SDK and BLE sensor connectivity',
      'Scanning, pairing, connection recovery, and live stream state',
      'Socket communication and subscription access control',
      'REST synchronization with background thread discipline',
      'Weekly delivery loops with visible product risk',
    ],
  },
  {
    year: 'Jun 2022 - Jun 2025',
    role: 'iOS Developer',
    company: 'Amin Softtech LLP',
    current: false,
    description:
      'Shipped a wide product range across social, fitness, education, and utility apps, building the release muscle behind repeated App Store delivery.',
    highlights: [
      '10+ launched iOS products across multiple categories',
      '100,000+ total downloads influenced',
      'UIKit and Combine UI performance improvements',
      'REST integration and faster data retrieval paths',
      'Reusable components, UI tests, and release support',
    ],
  },
];

export const projects = [
  {
    id: '01',
    title: 'CalmTrade',
    nodeTitle: 'A trading wellness product that turns body signals into product judgment.',
    type: 'Fintech wellness system',
    context:
      'A trading wellness platform for day traders combining biometric data, HealthKit, broker sync, and reflective journaling.',
    description:
      'A trading wellness platform for day traders combining biometric data, HealthKit, broker sync, and reflective journaling.',
    challenge:
      'Help traders understand emotional and biometric patterns without making the product feel clinical or noisy.',
    decisions:
      'Separated sensor state, broker events, and journal persistence so each flow could fail gracefully without collapsing the session.',
    systemDesign:
      'Polar SDK and HealthKit feed local state, socket events synchronize trading context, and persistence keeps the recovery path visible.',
    outcome:
      'A product system that connects body signals, trading behavior, and reflective workflows in one native experience.',
    signal: 'Realtime biometric product',
    tags: ['CoreData', 'Polar SDK', 'BLE', 'Socket.IO', 'REST APIs', 'SwiftUI'],
    systems: ['Realtime biometrics', 'HealthKit sync', 'Socket state', 'Local persistence'],
    accent: 'rgba(122,196,255,0.08)',
    highlight: '#7ac4ff',
  },
  {
    id: '02',
    title: 'First Face',
    nodeTitle: 'A show-day operations app built for pressure, movement, and clarity.',
    type: 'Fashion operations platform',
    context:
      'A mobile command layer for fashion show teams handling casting, fittings, look orders, timing, and production movement.',
    description:
      'A mobile command layer for fashion show teams handling casting, fittings, look orders, timing, and production movement.',
    challenge:
      'Replace scattered show-day coordination with an interface that stays fast under production pressure.',
    decisions:
      'Prioritized role-aware workflows, structured operational lists, push paths, and low-friction screens for staff under time pressure.',
    systemDesign:
      'The app treats show data as ordered operational state: roles define access, lists define action, and alerts move changes through the team.',
    outcome:
      'A mobile command layer for teams coordinating people, timing, assets, and show progress.',
    signal: 'Fashion operations',
    tags: ['UIKit', 'REST APIs', 'Push Notifications'],
    systems: ['Role-based flows', 'Show timing', 'Operational lists', 'Push alerts'],
    accent: 'rgba(244,114,182,0.08)',
    highlight: '#f472b6',
  },
  {
    id: '03',
    title: 'CLIQ',
    nodeTitle: 'An invite-only social surface where trust is the product architecture.',
    type: 'Private social graph',
    context:
      'A secure invite-only social platform designed for private connection and content sharing with a trust-first experience.',
    description:
      'A secure invite-only social platform designed for private connection and content sharing with a trust-first experience.',
    challenge:
      'Make private connection feel intentional while keeping onboarding and content flows lightweight.',
    decisions:
      'Used invite gates, API-driven social state, clear access feedback, and a reduced-noise interaction model.',
    systemDesign:
      'The graph starts with trust boundaries, then layers content, profile state, and invite recovery on top of those permissions.',
    outcome:
      'A private community surface built around trust, clear access, and low-friction sharing.',
    signal: 'Private social graph',
    tags: ['Swift', 'REST APIs', 'Secure Flows'],
    systems: ['Invite graph', 'Secure access', 'Content feeds', 'API state'],
    accent: 'rgba(41,151,255,0.08)',
    highlight: '#2997ff',
  },
  {
    id: '04',
    title: 'ChatAI',
    nodeTitle: 'A localized assistant shaped around language, rhythm, and daily utility.',
    type: 'Localized AI assistant',
    context:
      'An Arabic language AI assistant with full Arabic UI support for task management and conversational chat.',
    description:
      'An Arabic language AI assistant with full Arabic UI support for task management and conversational chat.',
    challenge:
      'Deliver an AI product that feels native to Arabic users across layout, task flows, and monetization.',
    decisions:
      'Handled RTL interface rhythm, generated-output states, subscription entry points, and task flows without hiding AI uncertainty.',
    systemDesign:
      'Conversation state, task state, localization, and purchase state stay explicit so generated work never feels detached from the app.',
    outcome:
      'A focused assistant experience where AI is packaged as a daily-use utility instead of a generic chat screen.',
    signal: 'Localized AI utility',
    tags: ['Localization', 'AI Chat', 'In-App Purchases'],
    systems: ['RTL interface', 'AI chat flows', 'Subscriptions', 'Task state'],
    accent: 'rgba(168,85,247,0.08)',
    highlight: '#a855f7',
  },
  {
    id: '05',
    title: 'WINGR',
    nodeTitle: 'A discovery loop designed to make intent feel clearer.',
    type: 'Realtime social discovery',
    context:
      'A dating app focused on better matchmaking and reducing awkward matches through more intentional social discovery.',
    description:
      'A dating app focused on better matchmaking and reducing awkward matches through more intentional social discovery.',
    challenge:
      'Make social discovery feel more deliberate without slowing down the core matching loop.',
    decisions:
      'Balanced realtime interaction, profile state, notification timing, and lightweight decision surfaces.',
    systemDesign:
      'Profile updates, match state, and notifications are treated as a single loop so users understand what changed and why.',
    outcome:
      'A mobile dating flow shaped around clearer intent, better rhythm, and less accidental interaction.',
    signal: 'Social discovery',
    tags: ['Swift', 'Realtime Features', 'Mobile UX'],
    systems: ['Match state', 'Realtime events', 'Notifications', 'Profile flows'],
    accent: 'rgba(251,191,36,0.08)',
    highlight: '#fbbf24',
  },
  {
    id: '06',
    title: 'MND Moves N Daily',
    nodeTitle: 'A daily wellness workflow with fast sync and low cognitive load.',
    type: 'Wellness habit platform',
    context:
      'A mobile product built with REST API and Firebase integration to support active daily-use workflows.',
    description:
      'A mobile product built with REST API and Firebase integration to support active daily-use workflows.',
    challenge:
      'Support repeated daily wellness actions without turning the product into another cluttered tracker.',
    decisions:
      'Used Firebase-backed state, REST integrations, and straightforward progress flows optimized for repeat use.',
    systemDesign:
      'Daily actions map into a compact sync model with clear progress feedback and resilient Firebase-backed state.',
    outcome:
      'A durable wellness workflow with fast state sync and low cognitive load.',
    signal: 'Daily wellness',
    tags: ['Firebase', 'REST APIs', 'Swift'],
    systems: ['Firebase state', 'REST sync', 'Daily workflows', 'Progress loops'],
    accent: 'rgba(16,185,129,0.08)',
    highlight: '#10b981',
  },
];

export const craftModes = [
  {
    label: 'Native product craft',
    value: 'UIKit, SwiftUI, haptics, accessibility, motion',
    signal: 'Interfaces that feel deliberate before they feel decorative.',
  },
  {
    label: 'Live system behavior',
    value: 'BLE, Socket.IO, Firebase, REST, background work',
    signal: 'Connection state and recovery paths that users can trust.',
  },
  {
    label: 'Product delivery',
    value: 'Release planning, QA, App Store, subscriptions',
    signal: 'Shipping pressure handled as part of product design.',
  },
  {
    label: 'Engineering leverage',
    value: 'Specs, review, test matrices, refactor support',
    signal: 'AI-assisted speed with human-owned decisions.',
  },
];

export const skillCategories = [
  {
    label: 'Native Surface',
    items: ['Swift', 'UIKit', 'SwiftUI', 'Xcode', 'Combine', 'async/await'],
  },
  {
    label: 'System Interfaces',
    items: ['REST APIs', 'Firebase', 'Socket Communication', 'BLE', 'HealthKit', 'Push Notifications'],
  },
  {
    label: 'Product Delivery',
    items: ['In-App Purchases', 'App Store Deployment', 'TDD', 'Agile Delivery', 'Product Thinking', 'AI Review'],
  },
];

export const buildJournal = [
  {
    date: 'Note 01',
    title: 'Realtime UI is a trust problem before it is a data problem.',
    body:
      'Live systems need visible connection state, graceful recovery, and interfaces that tell users what is happening without making them manage the machine.',
    signal: 'Realtime',
  },
  {
    date: 'Note 02',
    title: 'AI speeds up execution only when the architecture is already legible.',
    body:
      'I use AI to pressure-test flows, generate edge-case matrices, and inspect implementation paths, but the system boundaries stay human-owned.',
    signal: 'Judgment',
  },
  {
    date: 'Note 03',
    title: 'Release quality starts before the feature is visually complete.',
    body:
      'Subscriptions, permissions, networking, empty states, and App Store behavior are part of the feature shape, not cleanup after polish.',
    signal: 'Release',
  },
  {
    date: 'Note 04',
    title: 'Native polish is mostly rhythm.',
    body:
      'A mobile product feels premium when loading, motion, haptics, feedback, and state transitions land with the same quiet timing.',
    signal: 'Native feel',
  },
];

export const education = [
  {
    degree: 'B.Tech in Information Technology',
    school: 'LJ Institute of Engineering and Technology',
    year: 'Aug 2022 - Jun 2026',
  },
  {
    degree: 'HSC',
    school: "St. Xavier's High School, Mirzapur",
    year: 'Jun 2020 - Apr 2022',
  },
  {
    degree: 'SSC',
    school: "St. Xavier's High School, Mirzapur",
    year: 'Jul 2019 - Jun 2020',
  },
];
