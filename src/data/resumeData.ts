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
  { value: '10+', label: 'Apps Shipped' },
  { value: '100K+', label: 'Downloads Influenced' },
  { value: '3+', label: 'Years in iOS' },
  { value: '24/7', label: 'Realtime Systems' },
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
      'Building enterprise-grade iOS applications with Swift and UIKit, with a strong focus on scalable, high-performance mobile solutions.',
    highlights: [
      'Integrated Polar SDK for real-time heart rate monitoring and BLE-based sensor connectivity.',
      'Implemented BLE controller scanning, pairing, connection state handling, and live data streaming.',
      'Developed socket communication, subscription flows, and feature-based access control modules.',
      'Integrated REST APIs and backend services for reliable synchronization and app performance.',
      'Worked with real-time data pipelines and API-driven flows requiring background thread management and reliable state sync.',
      'Worked in Agile cycles with daily progress updates and weekly deliverable planning.',
    ],
  },
  {
    year: 'Jun 2022 - Jun 2025',
    role: 'iOS Developer',
    company: 'Amin Softtech LLP',
    current: false,
    description:
      'Developed and launched 10+ iOS applications across social, fitness, education, and utility categories on the App Store.',
    highlights: [
      'Helped drive 100,000+ total downloads across shipped applications.',
      'Used UIKit and Combine to improve UI performance and increase user engagement.',
      'Integrated RESTful APIs and improved data retrieval speed across key workflows.',
      'Optimized app performance and reduced application load times.',
      'Contributed to unit and UI testing, reusable component libraries, and team delivery efficiency.',
    ],
  },
];

export const projects = [
  {
    title: 'CalmTrade',
    type: 'Fintech wellness system',
    description:
      'A trading wellness platform for day traders combining biometric data, HealthKit, realtime broker sync, and performance journaling.',
    challenge:
      'Help traders understand emotional and biometric patterns without making the product feel clinical or noisy.',
    decisions:
      'Built around realtime sensor state, broker sync, local persistence, clear recovery paths, and calm journal surfaces.',
    outcome:
      'A product system that connects body signals, trading behavior, and reflective workflows in one native experience.',
    tags: ['CoreData', 'Polar SDK', 'BLE', 'Socket.IO', 'REST APIs', 'SwiftUI'],
    systems: ['Realtime biometrics', 'HealthKit sync', 'Socket state', 'Local persistence'],
    accent: 'rgba(122,196,255,0.08)',
    highlight: '#7ac4ff',
  },
  {
    title: 'First Face',
    type: 'Fashion operations platform',
    description:
      'A full-featured mobile solution for fashion show teams, streamlining casting, fittings, look orders, and show timing.',
    challenge:
      'Replace scattered show-day coordination with an interface that stays fast under production pressure.',
    decisions:
      'Prioritized role-aware workflows, structured lists, push notification paths, and simple operator-friendly screens.',
    outcome:
      'A mobile command layer for teams coordinating people, timing, assets, and show progress.',
    tags: ['UIKit', 'REST APIs', 'Push Notifications'],
    systems: ['Role-based flows', 'Show timing', 'Operational lists', 'Push alerts'],
    accent: 'rgba(244,114,182,0.08)',
    highlight: '#f472b6',
  },
  {
    title: 'CLIQ',
    type: 'Private social graph',
    description:
      'A secure invite-only social platform designed for private connection and content sharing with a trust-first experience.',
    challenge:
      'Make private connection feel intentional while keeping onboarding and content flows lightweight.',
    decisions:
      'Designed for secure flows, invite gates, API-driven social state, and a reduced-noise interaction model.',
    outcome:
      'A private community surface built around trust, clear access, and low-friction sharing.',
    tags: ['Swift', 'REST APIs', 'Secure Flows'],
    systems: ['Invite graph', 'Secure access', 'Content feeds', 'API state'],
    accent: 'rgba(41,151,255,0.08)',
    highlight: '#2997ff',
  },
  {
    title: 'ChatAI',
    type: 'Localized AI assistant',
    description:
      'An Arabic language AI assistant with full Arabic UI support for task management and conversational chat.',
    challenge:
      'Deliver an AI product that feels native to Arabic users across layout, task flows, and monetization.',
    decisions:
      'Handled localization, conversation surfaces, subscription entry points, and app-state clarity around generated output.',
    outcome:
      'A focused assistant experience where AI is packaged as a daily-use utility instead of a generic chat screen.',
    tags: ['Localization', 'AI Chat', 'In-App Purchases'],
    systems: ['RTL interface', 'AI chat flows', 'Subscriptions', 'Task state'],
    accent: 'rgba(168,85,247,0.08)',
    highlight: '#a855f7',
  },
  {
    title: 'WINGR',
    type: 'Realtime social discovery',
    description:
      'A dating app focused on better matchmaking and reducing awkward matches through more intentional social discovery.',
    challenge:
      'Make social discovery feel more deliberate without slowing down the core matching loop.',
    decisions:
      'Balanced realtime interaction, profile state, notification timing, and lightweight decision surfaces.',
    outcome:
      'A mobile dating flow shaped around clearer intent, better rhythm, and less accidental interaction.',
    tags: ['Swift', 'Realtime Features', 'Mobile UX'],
    systems: ['Match state', 'Realtime events', 'Notifications', 'Profile flows'],
    accent: 'rgba(251,191,36,0.08)',
    highlight: '#fbbf24',
  },
  {
    title: 'MND Moves N Daily',
    type: 'Wellness habit platform',
    description:
      'A mobile product built with REST API and Firebase integration to support active daily-use workflows.',
    challenge:
      'Support repeated daily wellness actions without turning the product into another cluttered tracker.',
    decisions:
      'Used Firebase-backed state, REST integrations, and straightforward progress flows optimized for repeat use.',
    outcome:
      'A durable wellness workflow with fast state sync and low cognitive load.',
    tags: ['Firebase', 'REST APIs', 'Swift'],
    systems: ['Firebase state', 'REST sync', 'Daily workflows', 'Progress loops'],
    accent: 'rgba(16,185,129,0.08)',
    highlight: '#10b981',
  },
  {
    title: 'Fettle',
    type: 'Fitness coaching system',
    description:
      'A coaching platform for building workout plans and tracking client progress in a structured mobile experience.',
    challenge:
      'Give coaches and clients a shared system for plans, progress, and accountability.',
    decisions:
      'Structured workout data, client progress surfaces, and repeated-use flows around plan visibility.',
    outcome:
      'A more organized coaching experience that keeps training context accessible on mobile.',
    tags: ['Fitness', 'Client Progress', 'iOS'],
    systems: ['Workout plans', 'Client state', 'Progress views', 'Coach workflows'],
    accent: 'rgba(239,68,68,0.08)',
    highlight: '#ef4444',
  },
  {
    title: 'STUDUE',
    type: 'Education marketplace',
    description:
      'An all-in-one study app with notes, book summaries, tutoring, and a peer-to-peer student marketplace.',
    challenge:
      'Combine study content, tutoring, and marketplace behavior without losing navigational clarity.',
    decisions:
      'Separated learning surfaces, marketplace state, Firebase-backed flows, and API-driven content areas.',
    outcome:
      'A broader student platform with multiple product loops kept inside one coherent mobile structure.',
    tags: ['Firebase', 'REST APIs', 'Marketplace'],
    systems: ['Marketplace flows', 'Tutor state', 'Content modules', 'Firebase'],
    accent: 'rgba(59,130,246,0.08)',
    highlight: '#3b82f6',
  },
  {
    title: 'Bookbag',
    type: 'School communication layer',
    description:
      'A school app for parents with events, homework, and notices, including role-based posting workflows.',
    challenge:
      'Make school communication reliable for parents while supporting staff publishing permissions.',
    decisions:
      'Built around role-based posting, notices, homework state, and predictable event visibility.',
    outcome:
      'A practical school-to-parent communication surface designed for repeated daily checking.',
    tags: ['Swift', 'Xcode', 'Role-Based Access'],
    systems: ['Role access', 'Events', 'Homework', 'Notices'],
    accent: 'rgba(14,165,233,0.08)',
    highlight: '#0ea5e9',
  },
];

export const coreSkills = [
  { name: 'Swift', level: 95, desc: 'Primary language for native iOS development' },
  { name: 'UIKit', level: 92, desc: 'Production UI architecture and custom interfaces' },
  { name: 'Xcode', level: 92, desc: 'Day-to-day development, debugging, and shipping' },
  { name: 'Combine', level: 84, desc: 'Reactive state and event handling in iOS apps' },
  { name: 'Swift Concurrency', level: 78, desc: 'async/await, actors, and structured concurrency' },
  { name: 'Firebase', level: 86, desc: 'Realtime features, auth, and backend-connected workflows' },
  { name: 'BLE Integration', level: 82, desc: 'Sensor connectivity, pairing, and live data handling' },
];

export const skillCategories = [
  {
    label: 'iOS Stack',
    items: ['Swift', 'UIKit', 'SwiftUI', 'Xcode', 'CocoaPods', 'MVC', 'Combine', 'async/await', 'GCD'],
  },
  {
    label: 'Backend & Device',
    items: [
      'RESTful APIs',
      'JSON Parsing',
      'Firebase',
      'Realtime Database',
      'BLE',
      'Socket Communication',
    ],
  },
  {
    label: 'Shipping & Product',
    items: [
      'Push Notifications',
      'In-App Purchases',
      'App Store Deployment',
      'Test-Driven Development',
      'Agile Development',
      'Product Thinking',
    ],
  },
  {
    label: 'Professional Skills',
    items: [
      'Problem-Solving & Debugging',
      'Communication & Collaboration',
      'Adaptability',
      'Continuous Learning',
    ],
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
