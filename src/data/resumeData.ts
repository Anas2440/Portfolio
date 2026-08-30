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
    year: 'Aug 2025 - Apr 2026',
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
      'Swift and UIKit product development across complete release cycles',
      'REST, JSON, Firebase, authentication, profiles, and notification flows',
      'Reusable components and modular code for faster feature delivery',
      'Third-party SDKs, in-app purchases, analytics, and App Store maintenance',
    ],
  },
];

export const projects = [
  {
    id: '01',
    title: 'CalmTrade',
    nodeTitle: 'A trading wellness platform where body signals become decision context.',
    type: 'Biometric trading wellness',
    context:
      'A wellness-focused trading platform combining biometric insights with trading activity to support healthier decision-making.',
    description:
      'Live wearable data, HealthKit metrics, trading events, analytics, and subscriptions move through one native iOS experience.',
    challenge:
      'Turn continuous biometric and trading data into useful context without making the experience feel clinical or overwhelming.',
    decisions:
      'Kept device connectivity, wellness state, live synchronization, analytics, and premium access as legible product layers.',
    systemDesign:
      'CoreBluetooth and Polar SDK capture live signals, HealthKit contributes wellness context, Firebase and Socket.IO synchronize state, and StoreKit controls access.',
    outcome:
      'A connected product experience that helps traders view their decisions alongside changing wellness signals.',
    signal: 'Realtime biometric product',
    tags: ['Swift', 'UIKit', 'CoreBluetooth', 'Polar SDK', 'HealthKit', 'Firebase', 'StoreKit', 'Socket.IO'],
    systems: ['Wearable signals', 'Wellness context', 'Live synchronization', 'Premium access'],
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
    tags: ['Swift', 'UIKit', 'Firebase', 'REST APIs', 'Cloud Storage', 'Push Notifications'],
    systems: ['Casting and fittings', 'Production schedules', 'Cloud collaboration', 'Push alerts'],
    accent: 'rgba(244,114,182,0.08)',
    highlight: '#f472b6',
  },
  {
    id: '03',
    title: 'WINGR',
    nodeTitle: 'A dating experience built to make matching intent clearer.',
    type: 'Social discovery product',
    context:
      'A social dating app with a matchmaking approach focused on reducing miscommunication and awkward matches.',
    description:
      'A native iOS discovery experience backed by Firebase and designed around clearer matching signals.',
    challenge:
      'Make discovery feel fast while giving each match enough context to feel intentional.',
    decisions:
      'Organized profiles, match state, and Firebase-backed updates around a lightweight mobile interaction loop.',
    systemDesign:
      'Swift-based profile flows feed Firebase state so discovery and match changes remain current across the experience.',
    outcome:
      'A social discovery product shaped around clearer intent and less accidental interaction.',
    signal: 'Intentional matchmaking',
    tags: ['Swift', 'Xcode', 'iOS', 'Firebase'],
    systems: ['Profile state', 'Discovery flow', 'Match updates', 'Firebase sync'],
    accent: 'rgba(251,191,36,0.08)',
    highlight: '#fbbf24',
  },
  {
    id: '04',
    title: 'STUUDJE',
    nodeTitle: 'An all-in-one study system connecting learning, tutoring, and exchange.',
    type: 'Education platform',
    context:
      'A study app bringing notes, book summaries, tutoring, and a peer-to-peer marketplace into one mobile product.',
    description:
      'A multi-surface education experience built with native iOS flows, Firebase, and REST-backed content.',
    challenge:
      'Keep several different learning and marketplace workflows coherent inside one application.',
    decisions:
      'Separated learning content, tutoring actions, and marketplace state while keeping navigation familiar and direct.',
    systemDesign:
      'UIKit presents the native surface while Firebase and REST APIs coordinate content and shared product state.',
    outcome:
      'A consolidated learning product that reduces the distance between studying, support, and peer exchange.',
    signal: 'Connected learning',
    tags: ['Swift', 'UIKit', 'Firebase', 'REST APIs'],
    systems: ['Learning content', 'Tutoring flows', 'Marketplace state', 'Cloud sync'],
    accent: 'rgba(96,165,250,0.08)',
    highlight: '#60a5fa',
  },
  {
    id: '05',
    title: 'ChatAlif',
    nodeTitle: 'An Arabic-first AI assistant shaped around language and daily utility.',
    type: 'Localized AI assistant',
    context:
      'An Arabic-language AI assistant with a complete Arabic interface for task management and conversational chat.',
    description:
      'A localized native experience combining AI conversation, task flows, and in-app purchases.',
    challenge:
      'Make generated assistance feel native across Arabic reading direction, task state, and monetization.',
    decisions:
      'Treated localization, conversation state, and subscription access as core product behavior instead of surface-level translation.',
    systemDesign:
      'UIKit coordinates Arabic-first presentation while explicit chat, task, and purchase states keep AI output grounded in the application.',
    outcome:
      'An AI utility designed to feel culturally and functionally native for Arabic-speaking users.',
    signal: 'Arabic-first AI utility',
    tags: ['Swift', 'UIKit', 'Arabic Localization', 'AI Chat', 'In-App Purchases'],
    systems: ['RTL interface', 'Conversation state', 'Task flows', 'Premium access'],
    accent: 'rgba(168,85,247,0.08)',
    highlight: '#a855f7',
  },
  {
    id: '06',
    title: 'CLIQK',
    nodeTitle: 'An invite-only social platform where privacy defines the experience.',
    type: 'Private social network',
    context:
      'A privacy-focused social platform with a secure invite-only ecosystem for connecting and sharing content.',
    description:
      'A native social product built around controlled access, protected communication, and API-backed content.',
    challenge:
      'Keep private connection deliberate without adding friction to everyday social interaction.',
    decisions:
      'Placed invite boundaries, access feedback, and secure sharing at the center of the user journey.',
    systemDesign:
      'UIKit presents the social surface while REST services and encrypted communication preserve the trust boundary underneath it.',
    outcome:
      'A focused community experience where entry, connection, and sharing begin with privacy.',
    signal: 'Privacy-first social graph',
    tags: ['Swift', 'UIKit', 'End-to-End Encryption', 'REST API'],
    systems: ['Invite access', 'Private sharing', 'Encrypted communication', 'API state'],
    accent: 'rgba(41,151,255,0.08)',
    highlight: '#2997ff',
  },
  {
    id: '07',
    title: 'Bookbag',
    nodeTitle: 'A school communication layer that keeps families close to daily learning.',
    type: 'Parent-school platform',
    context:
      'A school application for parents combining events, homework, notices, and role-based publishing.',
    description:
      'A native iOS communication product that gives families one reliable view of school activity.',
    challenge:
      'Make frequent school updates easy to publish, discover, and understand across different user roles.',
    decisions:
      'Organized the experience around clear content types and role-aware posting rather than a single undifferentiated feed.',
    systemDesign:
      'Role permissions shape publishing while events, homework, and notices stay distinct in the parent-facing experience.',
    outcome:
      'A simpler communication channel between schools and families for recurring academic information.',
    signal: 'Role-aware communication',
    tags: ['iOS', 'Swift', 'Xcode'],
    systems: ['Role permissions', 'Events', 'Homework', 'School notices'],
    accent: 'rgba(56,189,248,0.08)',
    highlight: '#38bdf8',
  },
  {
    id: '08',
    title: 'Fettle',
    nodeTitle: 'A coaching platform that turns workout plans into visible progress.',
    type: 'Fitness coaching product',
    context:
      'A fitness coaching platform for building workout plans and tracking client progress.',
    description:
      'A native product connecting coaches, structured training plans, and Firebase-backed progress state.',
    challenge:
      'Keep planning detailed enough for coaches while making daily progress simple for clients.',
    decisions:
      'Separated plan construction from repeat-use tracking so both sides of the coaching relationship stay focused.',
    systemDesign:
      'UIKit supports coaching and workout surfaces while Firebase keeps plans and progress aligned across users.',
    outcome:
      'A clearer loop between program design, workout completion, and coaching visibility.',
    signal: 'Coaching progress loop',
    tags: ['iOS', 'Swift', 'UIKit', 'Firebase'],
    systems: ['Workout planning', 'Client progress', 'Coach visibility', 'Firebase state'],
    accent: 'rgba(52,211,153,0.08)',
    highlight: '#34d399',
  },
  {
    id: '09',
    title: 'MND Movers N Dolly',
    nodeTitle: 'Three logistics products connected through one delivery experience.',
    type: 'Moving and delivery suite',
    context:
      'A coordinated UI system for three moving and delivery applications with mapping and backend integration.',
    description:
      'A native logistics suite combining role-specific interfaces, REST services, Firebase, and Mapbox.',
    challenge:
      'Keep a multi-app moving workflow coherent while each participant sees only the actions relevant to their role.',
    decisions:
      'Used shared interaction patterns across the suite while keeping role-specific flows and map context explicit.',
    systemDesign:
      'MVC-based iOS interfaces coordinate REST data, Firebase state, and Mapbox location context across the three products.',
    outcome:
      'A connected delivery workflow spanning multiple applications without losing operational clarity.',
    signal: 'Multi-app logistics',
    tags: ['iOS', 'Swift', 'MVC', 'REST APIs', 'Firebase', 'Mapbox'],
    systems: ['Role-based apps', 'Delivery state', 'Map context', 'Backend sync'],
    accent: 'rgba(251,146,60,0.08)',
    highlight: '#fb923c',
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
    school: 'Silver Oak University',
    year: '',
  },
  {
    degree: 'HSC',
    school: "St. Xavier's High School, Mirzapur",
    year: '',
  },
  {
    degree: 'SSC',
    school: "St. Xavier's High School, Mirzapur",
    year: '',
  },
];
