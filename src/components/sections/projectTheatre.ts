import {
  Activity,
  Bell,
  BookOpen,
  Dumbbell,
  Heart,
  MapPin,
  MessageCircle,
  Shield,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { ProjectId } from '../../content';

interface ProjectTheatrePresentation {
  icon: LucideIcon;
  variant: number;
  highlight: string;
  accent: string;
  scene: {
    eyebrow: string;
    status: string;
    hero: string;
    unit: string;
    sequence: readonly [string, string, string, string];
    verbs: readonly [string, string, string, string];
    footer: readonly [string, string, string];
  };
}

export const projectTheatre = {
  calmtrade: {
    icon: Activity,
    variant: 0,
    highlight: '#A99BFF',
    accent: 'rgba(169,155,255,0.11)',
    scene: {
      eyebrow: 'Biometric signal',
      status: 'wearable connected',
      hero: '72',
      unit: 'BPM',
      sequence: ['CoreBluetooth', 'HealthKit', 'Socket.IO', 'StoreKit'],
      verbs: ['capture', 'context', 'synchronize', 'access'],
      footer: ['BODY SIGNAL', 'TRADING MOMENT', 'BETTER CONTEXT'],
    },
  },
  'first-face': {
    icon: Users,
    variant: 1,
    highlight: '#DCD7FF',
    accent: 'rgba(220,215,255,0.09)',
    scene: {
      eyebrow: 'Live show system',
      status: 'run of show active',
      hero: 'SHOW',
      unit: 'OPERATIONS',
      sequence: ['Casting', 'Fittings', 'Look order', 'Backstage'],
      verbs: ['organize', 'prepare', 'sequence', 'coordinate'],
      footer: ['PEOPLE', 'TIMING', 'SHOW READY'],
    },
  },
  wingr: {
    icon: Heart,
    variant: 2,
    highlight: '#8F83D8',
    accent: 'rgba(143,131,216,0.1)',
    scene: {
      eyebrow: 'Discovery loop',
      status: 'profile state current',
      hero: 'MATCH',
      unit: 'CLEAR INTENT',
      sequence: ['Profile', 'Discover', 'Match', 'Update'],
      verbs: ['express', 'explore', 'decide', 'synchronize'],
      footer: ['PROFILE SIGNAL', 'SHARED INTENT', 'CONNECTION'],
    },
  },
  stuudje: {
    icon: BookOpen,
    variant: 3,
    highlight: '#C1B8FF',
    accent: 'rgba(193,184,255,0.1)',
    scene: {
      eyebrow: 'Learning network',
      status: 'library synchronized',
      hero: 'STUDY',
      unit: 'ONE CONNECTED SPACE',
      sequence: ['Notes', 'Summaries', 'Tutors', 'Marketplace'],
      verbs: ['capture', 'understand', 'ask', 'exchange'],
      footer: ['KNOWLEDGE', 'SUPPORT', 'PROGRESS'],
    },
  },
  chatalif: {
    icon: MessageCircle,
    variant: 4,
    highlight: '#A99BFF',
    accent: 'rgba(169,155,255,0.12)',
    scene: {
      eyebrow: 'Arabic-first AI',
      status: 'task context ready',
      hero: 'مرحباً',
      unit: 'ASSISTANT',
      sequence: ['Arabic UI', 'Conversation', 'Tasks', 'Premium'],
      verbs: ['localize', 'respond', 'organize', 'unlock'],
      footer: ['LANGUAGE', 'INTENT', 'USEFUL ACTION'],
    },
  },
  cliqk: {
    icon: Shield,
    variant: 5,
    highlight: '#7365C9',
    accent: 'rgba(115,101,201,0.12)',
    scene: {
      eyebrow: 'Trust boundary',
      status: 'access protected',
      hero: 'TRUST',
      unit: 'INVITE ONLY',
      sequence: ['Invite', 'Verify', 'Connect', 'Share'],
      verbs: ['enter', 'protect', 'relate', 'control'],
      footer: ['PERMISSION', 'CONNECTION', 'PRIVATE SPACE'],
    },
  },
  bookbag: {
    icon: Bell,
    variant: 6,
    highlight: '#B7ADFF',
    accent: 'rgba(183,173,255,0.1)',
    scene: {
      eyebrow: 'School rhythm',
      status: 'family view current',
      hero: 'TODAY',
      unit: 'SCHOOL AT A GLANCE',
      sequence: ['Events', 'Homework', 'Notices', 'Roles'],
      verbs: ['schedule', 'complete', 'inform', 'publish'],
      footer: ['SCHOOL UPDATE', 'PARENT CONTEXT', 'READY'],
    },
  },
  fettle: {
    icon: Dumbbell,
    variant: 7,
    highlight: '#8F83D8',
    accent: 'rgba(143,131,216,0.11)',
    scene: {
      eyebrow: 'Coaching loop',
      status: 'training plan synced',
      hero: 'MOVE',
      unit: 'VISIBLE PROGRESS',
      sequence: ['Plan', 'Train', 'Track', 'Coach'],
      verbs: ['design', 'perform', 'measure', 'adjust'],
      footer: ['PROGRAM', 'EFFORT', 'COACHING SIGNAL'],
    },
  },
  'mnd-movers-n-dolly': {
    icon: MapPin,
    variant: 8,
    highlight: '#DCD7FF',
    accent: 'rgba(220,215,255,0.09)',
    scene: {
      eyebrow: 'Logistics network',
      status: 'route state live',
      hero: '3 APPS',
      unit: 'ONE DELIVERY FLOW',
      sequence: ['Request', 'Assign', 'Navigate', 'Deliver'],
      verbs: ['capture', 'coordinate', 'locate', 'complete'],
      footer: ['REQUEST', 'MOVEMENT', 'DELIVERED'],
    },
  },
} satisfies Record<ProjectId, ProjectTheatrePresentation>;

