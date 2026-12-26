import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../content';
import ResumeLink from './ResumeLink';

export default function Contact() {
  return (
    <section className="shell identity-page identity-contact" id="contact" aria-labelledby="contact-title">
      <header className="contact-opening">
        <p className="identity-place">A note from {profile.location.split(',')[0]}</p>
        <h1 id="contact-title">Thanks for stopping by<span className="accent">.</span></h1>
      </header>
      <div className="contact-letter">
        <div className="contact-message">
          <p>If something on the table caught your eye, I’d like to hear what you’re working on. You can reach me directly by email.</p>
          <p className="contact-signature">{profile.name}</p>
        </div>
        <address className="identity-address">
          <a className="identity-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={19} aria-hidden="true" /></a>
          <div className="identity-actions">
            <a href={`tel:${profile.phone.replace(/ /g, '')}`}>{profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
            <ResumeLink />
          </div>
        </address>
      </div>
      <a className="identity-text-link" href="#">← Back to the table</a>
    </section>
  );
}
