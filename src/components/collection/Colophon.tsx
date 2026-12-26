import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../content';
import resume from '../../../AnasParekh.pdf';

export default function Colophon() {
  return (
    <footer className="collection-footer" id="contact" tabIndex={-1}>
      <div className="shell contact-layout">
        <div>
          <h2>Let’s <em>talk.</em></h2>
          <a className="footer-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <div className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={`tel:${profile.phone.replace(/ /g, '')}`}>{profile.phone}</a>
          <a href={resume} download="AnasParekh.pdf">Download résumé <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
