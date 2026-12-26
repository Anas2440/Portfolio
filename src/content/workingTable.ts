import type { ProjectId } from './types';

interface Illustration {
  file: string;
  alt: string;
  summary: string;
  appStore?: string;
  source?: string;
}

export const illustrations: Record<ProjectId | 'picklerpro', Illustration> = {
  "calmtrade": {
    "file": "calmtrade.webp",
    "alt": "A quiet trader's desk with abstract market and pulse traces, journal and biometric strap.",
    "summary": "Trading wellness and journaling platform connecting awareness of body signals with trading decisions.",
    "source": "https://www.getcalmtrade.com/"
  },
  "first-face": {
    "file": "first-face.webp",
    "alt": "A miniature backstage studio and runway with clothing rack, mirror and spotlights.",
    "summary": "Fashion production workflows including casting, fittings and runway coordination.",
    "appStore": "https://apps.apple.com/ca/app/first-face/id6479733484",
    "source": "https://www.firstface.app/"
  },
  "wingr": {
    "file": "wingr.webp",
    "alt": "Three cafe seats and coffee cups around an intimate table.",
    "summary": "Social dating with friends involved in making introductions.",
    "appStore": "https://apps.apple.com/us/app/wingr-the-social-dating-app/id1595652878"
  },
  "stuudje": {
    "file": "stuudje.webp",
    "alt": "A small communal library with study desk, notebooks and chairs.",
    "summary": "Student study community, notes and tutoring marketplace.",
    "source": "https://stuudje-all-one-study-app.appstor.io/"
  },
  "chatalif": {
    "file": "chat-alif.webp",
    "alt": "A microphone, mobile waveform, and English and Arabic greeting notes.",
    "summary": "Arabic-first conversational AI app with Arabic voice notes and English–Arabic translation."
  },
  "cliqk": {
    "file": "cliqk.webp",
    "alt": "Three connected architectural alcoves for personal social circles.",
    "summary": "Social circles and group conversations organized around different parts of life.",
    "appStore": "https://apps.apple.com/gb/app/cliqk/id6452275761"
  },
  "bookbag": {
    "file": "bookbag.webp",
    "alt": "A classroom desk and a home entrance connected by a path.",
    "summary": "School-family communication covering notices, events and homework.",
    "appStore": "https://apps.apple.com/us/app/bookbag-schools/id1418549304"
  },
  "fettle": {
    "file": "fettle.webp",
    "alt": "A miniature gym with a workout bench, weights and coaching clipboard.",
    "summary": "Fitness coaching, training plans and progress.",
    "appStore": "https://apps.apple.com/us/app/fettle/id6461348787"
  },
  "mnd-movers-n-dolly": {
    "file": "mnd-movers-n-dolly.webp",
    "alt": "Moving van, boxes, hand truck and a route linking home entrances.",
    "summary": "Moving service suite for customers, drivers and helpers."
  },
  "picklerpro": {
    "file": "picklerpro.webp",
    "alt": "A tiny pickleball court, paddles, ball, camera on tripod and scoring clipboard.",
    "summary": "iOS MVP for match recording/import, manual scoring and suggested highlights from audio/motion; export is supported in the prototype."
  }
};

export const tableArt = (file: string) => `${import.meta.env.BASE_URL}media/working-table/${file}`;

export const projectHref = (slug: string) => `#project/${slug}`;
