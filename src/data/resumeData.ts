export const profile = {
  name: 'Anas Parekh',
  title: 'AI-native iOS Product Engineer',
  email: 'anasparekh5@gmail.com',
  phone: '+91 75738 12404',
  location: 'Ahmedabad, Gujarat, India',
  linkedin: 'https://linkedin.com/in/anasparekh',
  website: 'https://anasparekh.netlify.app',
  summary:
    'AI-native iOS product engineer building realtime mobile systems, native interfaces, and emotionally polished digital experiences.',
  focus:
    'Focused on product-grade mobile architecture, realtime state, device integrations, and calm execution from prototype to App Store release.',
};

export const stats = [
  { value: '10+', label: 'Apps Shipped', signal: 'Release-aware' },
  { value: '100K+', label: 'Downloads Influenced', signal: 'Product use' },
  { value: '3+', label: 'Years in iOS', signal: 'Native-first' },
  { value: '24/7', label: 'Realtime Systems', signal: 'Stable state' },
];

export const signalStates = [
  'OBSERVING',
  'STABLE',
  'SIGNAL FOUND',
  'ANALYZING',
  'MONITORING',
  'EXECUTING',
  'CALIBRATED',
  'ONLINE',
];

export const scenes = [
  { id: 'boot', label: 'BOOT', state: 'ONLINE' },
  { id: 'architecture', label: 'DOCTRINE', state: 'CALIBRATED' },
  { id: 'nodes', label: 'NODES', state: 'SIGNAL FOUND' },
  { id: 'telemetry', label: 'TELEMETRY', state: 'MONITORING' },
  { id: 'journal', label: 'LOGS', state: 'ANALYZING' },
  { id: 'timeline', label: 'TRACE', state: 'STABLE' },
  { id: 'contact', label: 'CHANNEL', state: 'EXECUTING' },
];

export const bootSignals = [
  'Realtime interface layer',
  'Native iOS execution',
  'AI-assisted system design',
  'Human product judgment',
];

export const principles = [
  {
    label: 'Systems before screens',
    title: 'Architecture that keeps product velocity calm.',
    body:
      'I start by clarifying state, data boundaries, offline behavior, access rules, and integration risk before polishing the interface.',
  },
  {
    label: 'Native-first interaction',
    title: 'Interfaces that feel right in the hand.',
    body:
      'UIKit, SwiftUI, haptics, accessibility, and motion are treated as product infrastructure, not decoration added at the end.',
  },
  {
    label: 'Realtime reliability',
    title: 'Live data without fragile user experience.',
    body:
      'BLE streams, sockets, Firebase, and REST flows need predictable connection state, retry paths, threading discipline, and clear UI feedback.',
  },
  {
    label: 'AI as leverage',
    title: 'Faster iteration with stronger engineering judgment.',
    body:
      'I use AI to accelerate code review, exploration, test scaffolding, refactors, and product iteration while keeping architecture decisions human-owned.',
  },
];

export const systemLayers = [
  {
    code: 'LAYER_01',
    title: 'State Before Surface',
    body:
      'Map connection state, permissions, failure paths, and recovery before the interface becomes beautiful.',
    telemetry: 'Architecture locked',
  },
  {
    code: 'LAYER_02',
    title: 'Realtime Without Panic',
    body:
      'BLE streams, sockets, Firebase, and REST flows need calm feedback loops instead of noisy loading states.',
    telemetry: 'Live signal stable',
  },
  {
    code: 'LAYER_03',
    title: 'AI With Human Ownership',
    body:
      'Use AI to accelerate exploration, review, and testing while keeping product judgment and boundaries deliberate.',
    telemetry: 'Decision loop active',
  },
  {
    code: 'LAYER_04',
    title: 'Release As A System',
    body:
      'Subscriptions, edge cases, QA paths, App Store behavior, and support posture shape the feature from day one.',
    telemetry: 'Ship path visible',
  },
];

export const buildSystems = [
  'State models mapped before UI polish',
  'Concurrency and background work isolated early',
  'API, socket, and BLE edge cases made visible',
  'Reusable components shaped by real product flows',
  'Instrumentation and release readiness treated as part of the feature',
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
    id: 'NODE_01',
    title: 'CalmTrade',
    nodeTitle: 'Realtime Biometric System',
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
    signal: 'REALTIME-SAFE',
    tags: ['CoreData', 'Polar SDK', 'BLE', 'Socket.IO', 'REST APIs', 'SwiftUI'],
    systems: ['Realtime biometrics', 'HealthKit sync', 'Socket state', 'Local persistence'],
    accent: 'rgba(122,196,255,0.08)',
    highlight: '#7ac4ff',
  },
  {
    id: 'NODE_02',
    title: 'First Face',
    nodeTitle: 'Production Command Layer',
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
    signal: 'OPERATOR-READY',
    tags: ['UIKit', 'REST APIs', 'Push Notifications'],
    systems: ['Role-based flows', 'Show timing', 'Operational lists', 'Push alerts'],
    accent: 'rgba(244,114,182,0.08)',
    highlight: '#f472b6',
  },
  {
    id: 'NODE_03',
    title: 'CLIQ',
    nodeTitle: 'Private Social Graph',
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
    signal: 'TRUST-FIRST',
    tags: ['Swift', 'REST APIs', 'Secure Flows'],
    systems: ['Invite graph', 'Secure access', 'Content feeds', 'API state'],
    accent: 'rgba(41,151,255,0.08)',
    highlight: '#2997ff',
  },
  {
    id: 'NODE_04',
    title: 'ChatAI',
    nodeTitle: 'Localized AI Interface',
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
    signal: 'AI WORKFLOW',
    tags: ['Localization', 'AI Chat', 'In-App Purchases'],
    systems: ['RTL interface', 'AI chat flows', 'Subscriptions', 'Task state'],
    accent: 'rgba(168,85,247,0.08)',
    highlight: '#a855f7',
  },
  {
    id: 'NODE_05',
    title: 'WINGR',
    nodeTitle: 'Realtime Social Discovery',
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
    signal: 'LIVE STATE',
    tags: ['Swift', 'Realtime Features', 'Mobile UX'],
    systems: ['Match state', 'Realtime events', 'Notifications', 'Profile flows'],
    accent: 'rgba(251,191,36,0.08)',
    highlight: '#fbbf24',
  },
  {
    id: 'NODE_06',
    title: 'MND Moves N Daily',
    nodeTitle: 'Daily Wellness Engine',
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
    signal: 'SYSTEM HEALTHY',
    tags: ['Firebase', 'REST APIs', 'Swift'],
    systems: ['Firebase state', 'REST sync', 'Daily workflows', 'Progress loops'],
    accent: 'rgba(16,185,129,0.08)',
    highlight: '#10b981',
  },
];

export const telemetrySystems = [
  {
    label: 'Native Surface',
    value: 'UIKit / SwiftUI',
    signal: 'Interface rhythm, haptics, accessibility, native feel',
  },
  {
    label: 'Realtime Layer',
    value: 'BLE / Socket / Firebase',
    signal: 'Connection state, recovery paths, visible sync',
  },
  {
    label: 'Product Loop',
    value: 'Release / QA / App Store',
    signal: 'Subscriptions, edge cases, product readiness',
  },
  {
    label: 'AI Workflow',
    value: 'Review / Tests / Specs',
    signal: 'Faster exploration with human-owned judgment',
  },
];

export const coreSkills = [
  { name: 'Swift + UIKit', level: 95, desc: 'Native architecture, custom surfaces, debugging, and shipping' },
  { name: 'SwiftUI + Combine', level: 86, desc: 'Modern interface state, reactive flows, and mixed-stack delivery' },
  { name: 'Realtime Integrations', level: 84, desc: 'BLE, sockets, Firebase, connection state, and recovery paths' },
  { name: 'Release Systems', level: 82, desc: 'App Store delivery, subscriptions, QA loops, and operational readiness' },
  { name: 'AI-assisted Workflow', level: 80, desc: 'Spec shaping, code review, test matrices, and implementation leverage' },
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
    date: 'Operator Log 01',
    title: 'Realtime UI is a trust problem before it is a data problem.',
    body:
      'Live systems need visible connection state, graceful recovery, and interfaces that tell users what is happening without making them manage the machine.',
    signal: 'Realtime-safe',
  },
  {
    date: 'Operator Log 02',
    title: 'AI speeds up execution only when the architecture is already legible.',
    body:
      'I use AI to pressure-test flows, generate edge-case matrices, and inspect implementation paths, but the system boundaries stay human-owned.',
    signal: 'AI-native',
  },
  {
    date: 'Operator Log 03',
    title: 'Release quality starts before the feature is visually complete.',
    body:
      'Subscriptions, permissions, networking, empty states, and App Store behavior are part of the feature shape, not cleanup after polish.',
    signal: 'Release-aware',
  },
  {
    date: 'Operator Log 04',
    title: 'Native polish is mostly rhythm.',
    body:
      'A mobile product feels premium when loading, motion, haptics, feedback, and state transitions land with the same quiet timing.',
    signal: 'Native-first',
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
