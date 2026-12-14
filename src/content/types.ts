export const disciplineIds = [
  'engineering',
  'ios',
  'product-management',
  'strategy',
  'experiments',
] as const;

export type DisciplineId = (typeof disciplineIds)[number];

export const projectIds = [
  'calmtrade',
  'first-face',
  'wingr',
  'stuudje',
  'chatalif',
  'cliqk',
  'bookbag',
  'fettle',
  'mnd-movers-n-dolly',
] as const;

export type ProjectId = (typeof projectIds)[number];

export type ConfidentialityStatus = 'public' | 'partial' | 'confidential' | 'unspecified';

export interface Profile {
  name: string;
  positioning: string;
  specialty: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  summary: string;
  focus: string;
  disciplines: readonly DisciplineId[];
}

export interface ProjectMedia {
  type: 'image' | 'video' | 'prototype' | 'model';
  src: string;
  alt?: string;
  caption?: string;
  poster?: string;
}

export interface ProjectLinks {
  caseStudy?: string;
  live?: string;
  source?: string;
  appStore?: string;
}

export interface ProjectTheatreNarrative {
  story: string;
  system: string;
}

export interface Project {
  id: ProjectId;
  displayId: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  context?: string;
  disciplines: readonly DisciplineId[];
  category?: string;
  role?: readonly string[];
  problem?: string;
  constraints?: readonly string[];
  decisions?: readonly string[];
  solution?: string;
  outcomes?: readonly string[];
  technologies?: readonly string[];
  systemAreas?: readonly string[];
  signal?: string;
  theatre?: ProjectTheatreNarrative;
  media?: readonly ProjectMedia[];
  links?: ProjectLinks;
  featured: boolean;
  confidentiality: ConfidentialityStatus;
}

export interface CapabilityPrinciple {
  id: string;
  label: string;
  title: string;
  body: string;
  disciplines: readonly DisciplineId[];
}

export interface CapabilityGroup {
  id: string;
  label: string;
  items: readonly string[];
  disciplines: readonly DisciplineId[];
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  current: boolean;
  description: string;
  highlights: readonly string[];
  disciplines: readonly DisciplineId[];
}

export interface Note {
  id: string;
  label: string;
  title: string;
  body: string;
  signal: string;
  disciplines: readonly DisciplineId[];
}

