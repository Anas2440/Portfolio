import { profile } from '../content';
import resumePdf from '../../AnasParekh.pdf';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-identity">
          <strong>{profile.name}</strong>
          <span>{profile.location}</span>
        </div>

        <nav aria-label="Footer navigation">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={resumePdf} download="AnasParekh.pdf">Résumé</a>
        </nav>

        <p>© {year}</p>
      </div>
    </footer>
  );
};

export default Footer;
