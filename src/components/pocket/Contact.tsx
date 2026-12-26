import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../content';

export default function Contact() {
  return (
    <footer className="contact" id="contact" tabIndex={-1}>
      <div className="shell">
        <h2>Let’s <em>talk.</em></h2>
        <div className="contact-links">
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight aria-hidden="true" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href={`tel:${profile.phone.replace(/ /g, '')}`}>{profile.phone}</a>
        </div>
        <div className="colophon"><span>{profile.name} / Pocket Universe</span><a href="#">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
