import type { ProjectId } from './types';

interface EngineeringRecord {
  contribution?: string;
  implementation: string;
  documentation: string;
}

export const engineering: Record<ProjectId, EngineeringRecord> = {
  calmtrade: {
    contribution: 'I implemented BLE discovery, pairing, connection handling and live Polar sensor streaming, and integrated HealthKit for wellness data. My role also covered live synchronization and subscription access.',
    implementation: 'The iOS system kept the live Polar stream separate from HealthKit context, synchronized trading state through Firebase and Socket.IO, and used StoreKit for access.',
    documentation: 'The earlier case study describes separating sensor state, broker events and journal persistence so an interruption in one stream would not end the session.',
  },
  'first-face': {
    contribution: 'I developed the First Face iOS application, including the workflows that take a show from casting and fittings through look order and live show control.',
    implementation: 'The iOS project used role-aware UIKit workflows, structured show lists and push updates. The project record describes Swift, REST APIs and Firebase as part of the implementation.',
    documentation: 'The product tutorials show how a selection moves into fittings and how the same show data drives the running order.',
  },
  chatalif: {
    contribution: 'I built an Arabic-language iOS assistant modeled on the conversational experience of ChatGPT mobile, with a right-to-left interface for Arabic users.',
    implementation: 'The iOS project records Arabic localization in UIKit and separate conversation, task and in-app purchase states. Right-to-left presentation was part of the interaction model.',
    documentation: 'Arabic chat, voice notes and English–Arabic translation are confirmed portfolio scope. The documented iOS work covers localization and app state.',
  },
  wingr: {
    implementation: 'The documented iOS work connects Swift profile and discovery flows to Firebase-backed profile and match state.',
    documentation: 'The App Store describes friend-assisted discovery. The portfolio record covers the profile, discovery and synchronization work.',
  },
  stuudje: {
    implementation: 'The documented UIKit work brings learning content, tutoring and marketplace flows into one app, using Firebase and REST-backed content.',
    documentation: 'The archived listing describes the study community and marketplace. The current iOS listing could not be verified.',
  },
  cliqk: {
    implementation: 'The documented UIKit and REST-backed work covers invite access and sharing flows. Access and feedback were modeled as visible interface states.',
    documentation: 'The portfolio covers earlier invite-based work. The current App Store listing also describes public discovery and viewer chat.',
  },
  bookbag: {
    implementation: 'The documented Swift work keeps homework, events and notices distinct and uses role-aware posting for school updates.',
    documentation: 'The App Store describes a shared school communication surface for teachers, families and administrators.',
  },
  fettle: {
    implementation: 'The documented UIKit work separates plan creation from everyday workout tracking. Firebase synchronizes plan and progress state.',
    documentation: 'The App Store describes workout planning and client progress from the coach’s perspective.',
  },
  'mnd-movers-n-dolly': {
    implementation: 'The portfolio documents coordinated MVC-based iOS interfaces for three roles, with REST services, Firebase state and Mapbox location context.',
    documentation: 'The role-based moving suite is described in the repository. A matching current iOS listing could not be verified.',
  },
};
