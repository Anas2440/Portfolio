import { ArrowUpRight } from 'lucide-react';
import { education, experiences, profile } from '../../content';
import portrait from '../../../Snapchat-380952888.jpg';
import resume from '../../../AnasParekh.pdf';

export default function About() {
  return (
    <section className="about" id="timeline" tabIndex={-1} aria-labelledby="about-title">
      <div className="shell editorial-section">
        <div className="about-profile">
          <figure className="portrait">
            <img src={portrait} alt={profile.name} width="576" height="1024" loading="lazy" decoding="async" />
            <figcaption>{profile.location}</figcaption>
          </figure>
          <div>
            <h2 id="about-title" data-reveal>About <em>me</em></h2>
            <p className="about-lead">I’m {profile.name.split(' ')[0]}, a product-minded engineer based in Ahmedabad.</p>
            <p>I’ve spent my career building for iOS, from shipping apps across several industries to working on products where a wearable connection or a subscription can shape the whole experience. I’m drawn to making those complicated parts feel clear to the person using the app.</p>
            <a href={resume} download="AnasParekh.pdf" className="text-link">Download résumé <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="history">
          <h3 className="eyebrow">Experience</h3>
          <div>
            {experiences.map(experience => (
              <article key={experience.id}>
                <p className="history-date">{experience.period}</p>
                <h4>{experience.company}</h4>
                <p className="history-role">{experience.role}</p>
                <p>{experience.description}</p>
              </article>
            ))}
          </div>
          <h3 className="eyebrow">Education</h3>
          <ul>
            {education.map(item => <li key={item.id}><strong>{item.degree}</strong> <span>{item.school}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
