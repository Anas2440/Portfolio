import type { Project } from './types';

export const projects = [
  {
    id: 'calmtrade',
    displayId: '01',
    slug: 'calmtrade',
    title: 'CalmTrade',
    tagline: 'A trading wellness platform where body signals become decision context.',
    shortDescription:
      'Live wearable data, HealthKit metrics, trading events, analytics, and subscriptions move through one native iOS experience.',
    context:
      'A wellness-focused trading platform combining biometric insights with trading activity to support healthier decision-making.',
    theatre: {
      story:
        'Start with a heartbeat. CalmTrade places biometric shifts beside trading moments, so a hidden body signal becomes useful decision context.',
      system:
        'CoreBluetooth and Polar SDK capture the live signal. HealthKit adds context, sockets keep state current, and StoreKit defines the access boundary.',
    },
    disciplines: ['engineering', 'ios'],
    category: 'Biometric trading wellness',
    problem:
      'Turn continuous biometric and trading data into useful context without making the experience feel clinical or overwhelming.',
    decisions: [
      'Kept device connectivity, wellness state, live synchronization, analytics, and premium access as legible product layers.',
    ],
    solution:
      'CoreBluetooth and Polar SDK capture live signals, HealthKit contributes wellness context, Firebase and Socket.IO synchronize state, and StoreKit controls access.',
    outcomes: [
      'A connected product experience that helps traders view their decisions alongside changing wellness signals.',
    ],
    signal: 'Realtime biometric product',
    technologies: ['Swift', 'UIKit', 'CoreBluetooth', 'Polar SDK', 'HealthKit', 'Firebase', 'StoreKit', 'Socket.IO'],
    systemAreas: ['Wearable signals', 'Wellness context', 'Live synchronization', 'Premium access'],
    featured: true,
    confidentiality: 'unspecified',
  },
  {
    id: 'first-face',
    displayId: '02',
    slug: 'first-face',
    title: 'First Face',
    tagline: 'A show-day operations app built for pressure, movement, and clarity.',
    shortDescription:
      'A mobile command layer for fashion show teams handling casting, fittings, look orders, timing, and production movement.',
    context:
      'A mobile command layer for fashion show teams handling casting, fittings, look orders, timing, and production movement.',
    theatre: {
      story:
        'Backstage is controlled chaos. First Face turns casting, fittings, look order, and live changes into one calm run-of-show surface.',
      system:
        'Role-aware Swift workflows organize operational lists, Firebase keeps the team aligned, and push paths move urgent changes without adding noise.',
    },
    disciplines: ['engineering', 'ios'],
    category: 'Fashion operations platform',
    problem:
      'Replace scattered show-day coordination with an interface that stays fast under production pressure.',
    decisions: [
      'Prioritized role-aware workflows, structured operational lists, push paths, and low-friction screens for staff under time pressure.',
    ],
    solution:
      'The app treats show data as ordered operational state: roles define access, lists define action, and alerts move changes through the team.',
    outcomes: [
      'A mobile command layer for teams coordinating people, timing, assets, and show progress.',
    ],
    signal: 'Fashion operations',
    technologies: ['Swift', 'UIKit', 'Firebase', 'REST APIs', 'Cloud Storage', 'Push Notifications'],
    systemAreas: ['Casting and fittings', 'Production schedules', 'Cloud collaboration', 'Push alerts'],
    featured: true,
    confidentiality: 'unspecified',
  },
  {
    id: 'wingr',
    displayId: '03',
    slug: 'wingr',
    title: 'WINGR',
    tagline: 'A dating experience built to make matching intent clearer.',
    shortDescription:
      'A native iOS discovery experience backed by Firebase and designed around clearer matching signals.',
    context:
      'A social dating app with a matchmaking approach focused on reducing miscommunication and awkward matches.',
    theatre: {
      story:
        'Most matching products optimize for more swipes. WINGR focuses the experience on clearer intent, current profile state, and fewer accidental interactions.',
      system:
        'A lightweight native discovery loop feeds Firebase-backed profile and match state, keeping every decision synchronized across the experience.',
    },
    disciplines: ['engineering', 'ios'],
    category: 'Social discovery product',
    problem:
      'Make discovery feel fast while giving each match enough context to feel intentional.',
    decisions: [
      'Organized profiles, match state, and Firebase-backed updates around a lightweight mobile interaction loop.',
    ],
    solution:
      'Swift-based profile flows feed Firebase state so discovery and match changes remain current across the experience.',
    outcomes: [
      'A social discovery product shaped around clearer intent and less accidental interaction.',
    ],
    signal: 'Intentional matchmaking',
    technologies: ['Swift', 'Xcode', 'iOS', 'Firebase'],
    systemAreas: ['Profile state', 'Discovery flow', 'Match updates', 'Firebase sync'],
    featured: true,
    confidentiality: 'unspecified',
  },
  {
    id: 'stuudje',
    displayId: '04',
    slug: 'stuudje',
    title: 'STUUDJE',
    tagline: 'An all-in-one study system connecting learning, tutoring, and exchange.',
    shortDescription:
      'A multi-surface education experience built with native iOS flows, Firebase, and REST-backed content.',
    context:
      'A study app bringing notes, book summaries, tutoring, and a peer-to-peer marketplace into one mobile product.',
    theatre: {
      story:
        'A study journey usually breaks across too many tools. STUUDJE brings notes, summaries, tutors, and peer exchange into one connected learning space.',
      system:
        'Native iOS flows coordinate Firebase state with REST-backed learning content, giving four different surfaces one understandable product model.',
    },
    disciplines: ['engineering', 'ios'],
    category: 'Education platform',
    problem:
      'Keep several different learning and marketplace workflows coherent inside one application.',
    decisions: [
      'Separated learning content, tutoring actions, and marketplace state while keeping navigation familiar and direct.',
    ],
    solution:
      'UIKit presents the native surface while Firebase and REST APIs coordinate content and shared product state.',
    outcomes: [
      'A consolidated learning product that reduces the distance between studying, support, and peer exchange.',
    ],
    signal: 'Connected learning',
    technologies: ['Swift', 'UIKit', 'Firebase', 'REST APIs'],
    systemAreas: ['Learning content', 'Tutoring flows', 'Marketplace state', 'Cloud sync'],
    featured: true,
    confidentiality: 'unspecified',
  },
  {
    id: 'chatalif',
    displayId: '05',
    slug: 'chatalif',
    title: 'ChatAlif',
    tagline: 'An Arabic-first AI assistant shaped around language and daily utility.',
    shortDescription:
      'A localized native experience combining AI conversation, task flows, and in-app purchases.',
    context:
      'An Arabic-language AI assistant with a complete Arabic interface for task management and conversational chat.',
    theatre: {
      story:
        'Arabic-first is more than translated copy. ChatAlif is shaped around the language, reading direction, conversation rhythm, tasks, and premium moments.',
      system:
        'Localized UIKit surfaces connect conversational AI, task state, remote data, and purchase access while preserving an Arabic-native interaction model.',
    },
    disciplines: ['engineering', 'ios'],
    category: 'Localized AI assistant',
    problem:
      'Make generated assistance feel native across Arabic reading direction, task state, and monetization.',
    decisions: [
      'Treated localization, conversation state, and subscription access as core product behavior instead of surface-level translation.',
    ],
    solution:
      'UIKit coordinates Arabic-first presentation while explicit chat, task, and purchase states keep AI output grounded in the application.',
    outcomes: [
      'An AI utility designed to feel culturally and functionally native for Arabic-speaking users.',
    ],
    signal: 'Arabic-first AI utility',
    technologies: ['Swift', 'UIKit', 'Arabic Localization', 'AI Chat', 'In-App Purchases'],
    systemAreas: ['RTL interface', 'Conversation state', 'Task flows', 'Premium access'],
    featured: true,
    confidentiality: 'unspecified',
  },
  {
    id: 'cliqk',
    displayId: '06',
    slug: 'cliqk',
    title: 'CLIQK',
    tagline: 'An invite-only social platform where privacy defines the experience.',
    shortDescription:
      'A native social product built around controlled access, protected communication, and API-backed content.',
    context:
      'A privacy-focused social platform with a secure invite-only ecosystem for connecting and sharing content.',
    theatre: {
      story:
        'Trust is the interface in CLIQK. Every invitation, access boundary, connection, and shared moment is designed to make privacy feel visible.',
      system:
        'Invite-only access establishes the boundary; UIKit keeps that state legible while REST services and encrypted communication protect what moves underneath.',
    },
    disciplines: ['engineering', 'ios'],
    category: 'Private social network',
    problem:
      'Keep private connection deliberate without adding friction to everyday social interaction.',
    decisions: [
      'Placed invite boundaries, access feedback, and secure sharing at the center of the user journey.',
    ],
    solution:
      'UIKit presents the social surface while REST services and encrypted communication preserve the trust boundary underneath it.',
    outcomes: [
      'A focused community experience where entry, connection, and sharing begin with privacy.',
    ],
    signal: 'Privacy-first social graph',
    technologies: ['Swift', 'UIKit', 'End-to-End Encryption', 'REST API'],
    systemAreas: ['Invite access', 'Private sharing', 'Encrypted communication', 'API state'],
    featured: true,
    confidentiality: 'unspecified',
  },
  {
    id: 'bookbag',
    displayId: '07',
    slug: 'bookbag',
    title: 'Bookbag',
    tagline: 'A school communication layer that keeps families close to daily learning.',
    shortDescription:
      'A native iOS communication product that gives families one reliable view of school activity.',
    context:
      'A school application for parents combining events, homework, notices, and role-based publishing.',
    theatre: {
      story:
        'Bookbag compresses an entire school day into a view a family can understand quickly: what changed, what is due, and what needs attention.',
      system:
        'Role permissions shape publishing while events, homework, and notices remain distinct, giving parents clear context instead of one undifferentiated feed.',
    },
    disciplines: ['engineering', 'ios'],
    category: 'Parent-school platform',
    problem:
      'Make frequent school updates easy to publish, discover, and understand across different user roles.',
    decisions: [
      'Organized the experience around clear content types and role-aware posting rather than a single undifferentiated feed.',
    ],
    solution:
      'Role permissions shape publishing while events, homework, and notices stay distinct in the parent-facing experience.',
    outcomes: [
      'A simpler communication channel between schools and families for recurring academic information.',
    ],
    signal: 'Role-aware communication',
    technologies: ['iOS', 'Swift', 'Xcode'],
    systemAreas: ['Role permissions', 'Events', 'Homework', 'School notices'],
    featured: true,
    confidentiality: 'unspecified',
  },
  {
    id: 'fettle',
    displayId: '08',
    slug: 'fettle',
    title: 'Fettle',
    tagline: 'A coaching platform that turns workout plans into visible progress.',
    shortDescription:
      'A native product connecting coaches, structured training plans, and Firebase-backed progress state.',
    context:
      'A fitness coaching platform for building workout plans and tracking client progress.',
    theatre: {
      story:
        'A fitness plan only works when effort stays visible. Fettle connects programming, training, progress, and coaching into one continuous feedback loop.',
      system:
        'Structured workout state moves from plan to performance and measurement, then returns to the coach as a clear signal for the next adjustment.',
    },
    disciplines: ['engineering', 'ios'],
    category: 'Fitness coaching product',
    problem:
      'Keep planning detailed enough for coaches while making daily progress simple for clients.',
    decisions: [
      'Separated plan construction from repeat-use tracking so both sides of the coaching relationship stay focused.',
    ],
    solution:
      'UIKit supports coaching and workout surfaces while Firebase keeps plans and progress aligned across users.',
    outcomes: [
      'A clearer loop between program design, workout completion, and coaching visibility.',
    ],
    signal: 'Coaching progress loop',
    technologies: ['iOS', 'Swift', 'UIKit', 'Firebase'],
    systemAreas: ['Workout planning', 'Client progress', 'Coach visibility', 'Firebase state'],
    featured: true,
    confidentiality: 'unspecified',
  },
  {
    id: 'mnd-movers-n-dolly',
    displayId: '09',
    slug: 'mnd-movers-n-dolly',
    title: 'MND Movers N Dolly',
    tagline: 'Three logistics products connected through one delivery experience.',
    shortDescription:
      'A native logistics suite combining role-specific interfaces, REST services, Firebase, and Mapbox.',
    context:
      'A coordinated UI system for three moving and delivery applications with mapping and backend integration.',
    theatre: {
      story:
        'MND Movers N Dolly makes three separate apps feel like one delivery. Requests, assignment, map context, and completion remain part of a single journey.',
      system:
        'MVC-based iOS surfaces coordinate REST data, Firebase state, and Mapbox location context across role-specific products without losing the handoff.',
    },
    disciplines: ['engineering', 'ios'],
    category: 'Moving and delivery suite',
    problem:
      'Keep a multi-app moving workflow coherent while each participant sees only the actions relevant to their role.',
    decisions: [
      'Used shared interaction patterns across the suite while keeping role-specific flows and map context explicit.',
    ],
    solution:
      'MVC-based iOS interfaces coordinate REST data, Firebase state, and Mapbox location context across the three products.',
    outcomes: [
      'A connected delivery workflow spanning multiple applications without losing operational clarity.',
    ],
    signal: 'Multi-app logistics',
    technologies: ['iOS', 'Swift', 'MVC', 'REST APIs', 'Firebase', 'Mapbox'],
    systemAreas: ['Role-based apps', 'Delivery state', 'Map context', 'Backend sync'],
    featured: true,
    confidentiality: 'unspecified',
  },
] as const satisfies readonly Project[];

