import { ArrowUpRight } from 'lucide-react';
import portrait from '../../../assets/img/logo/anas-miniature-transparent.webp';
import { education, experiences, profile } from '../../content';
import { workshopProjects } from '../../content/workshop';
import ResumeLink from './ResumeLink';

const career = [...experiences].reverse();
const [degree, ...schooling] = education;

export default function About() {
  return (
    <article className="shell identity-page identity-about" id="timeline" aria-labelledby="about-title">
      <header className="identity-opening">
        <div className="identity-intro">
          <p className="identity-place">{profile.location}</p>
          <h1 id="about-title">I’m Anas<span className="accent">.</span></h1>
          <p className="identity-role">Native iOS engineer. Independent product builder.</p>
        </div>
        <figure className="identity-portrait">
          <img src={portrait} alt="Miniature illustration of Anas Parekh waving hello." width="768" height="768" decoding="async" />
        </figure>
        <div className="identity-story">
          <p>I started my career shipping native iOS apps at Amin Softtech. At smartData, my work moved into connected products, where Bluetooth devices, live data, and subscriptions all had to work together reliably.</p>
          <p>I now bring that experience to my own product work, exploring what’s worth building and using prototypes to test how it might work.</p>
          <div className="identity-actions">
            <ResumeLink />
            <a href="#contact">Contact me <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </header>

      <div className="identity-spread">
        <section aria-labelledby="career-title">
          <h2 id="career-title">My iOS journey</h2>
          <ol className="career-entries">
            {career.map(experience => (
              <li key={experience.id}>
                <p className="identity-meta">{experience.period}</p>
                <h3>{experience.company}</h3>
                <p>{experience.role}</p>
                <details className="identity-details">
                  <summary>Engineering work</summary>
                  <ul>{experience.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
                </details>
              </li>
            ))}
          </ol>
          <section className="identity-education" aria-labelledby="education-title">
            <h2 id="education-title">Education</h2>
            <p><strong>{degree.degree}</strong><br />{degree.school}</p>
            <p>{schooling.map(item => item.degree).join(' and ')} · {schooling[0].school}</p>
          </section>
        </section>

        <section className="identity-workshop" aria-labelledby="independent-title">
          <h2 id="independent-title">Building independently</h2>
          {workshopProjects.map(project => (
            <article key={project.id}>
              <p className="identity-meta">{project.kind}</p>
              <h3><a href={project.href}>{project.title} <ArrowUpRight size={16} aria-hidden="true" /></a></h3>
              <p>{project.description}</p>
            </article>
          ))}
          <a className="identity-text-link" href="#workshop">Working notes <ArrowUpRight size={15} aria-hidden="true" /></a>
        </section>
      </div>
    </article>
  );
}
