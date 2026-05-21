import { ArrowUpRight, FileDown, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from '../Reveal';
import { profile } from '../../data/resumeData';
import resumePdf from '../../../AnasParekh.pdf';

const ContactSection = () => {
  return (
    <section className="scene content-section editorial-section contact-section relative overflow-hidden py-24 md:py-36">
      <div className="section-glow section-glow-warm" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Reveal className="contact-statement">
          <p className="editorial-kicker">Contact</p>
          <h2 className="editorial-title mt-6">You already know enough. Let’s talk.</h2>
          <p className="editorial-intro mt-7">
            I’m interested in product problems where native craft, system clarity, and calm execution
            matter. Send the context, the constraint, or the thing that needs to feel more resolved.
          </p>
        </Reveal>

        <Reveal className="contact-grid mt-16 md:mt-24" delay={100}>
          <a href={`mailto:${profile.email}`} className="contact-primary">
            <span>Email directly</span>
            <strong>{profile.email}</strong>
            <ArrowUpRight className="h-5 w-5" />
          </a>

          <div className="contact-links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a href={resumePdf} download="AnasParekh.pdf">
              <FileDown className="h-4 w-4" />
              Resume
            </a>
            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
              <Phone className="h-4 w-4" />
              {profile.phone}
            </a>
            <div>
              <MapPin className="h-4 w-4" />
              {profile.location}
            </div>
          </div>
        </Reveal>

        <Reveal className="contact-closing mt-16" delay={160}>
          <Mail className="h-4 w-4" />
          <span>Available for focused iOS product engineering, product-minded implementation, and premium mobile experience work.</span>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
