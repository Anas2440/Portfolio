import { useLayoutEffect, useRef } from 'react';
import { profile } from '../../content';
import { gsap, ScrollTrigger } from '../../motion/gsap';
import resumePdf from '../../../AnasParekh.pdf';
import './ContactSection.css';

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const motif = section.querySelector<HTMLElement>('.contact-monogram');
        const tracedPaths = section.querySelectorAll<SVGPathElement>('.contact-monogram-trace');

        if (motif) {
          gsap.fromTo(
            motif,
            { rotate: -7, scale: 0.94, opacity: 0.48 },
            {
              rotate: 7,
              scale: 1.035,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            },
          );
        }

        gsap.fromTo(
          tracedPaths,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.2,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section.querySelector('.contact-monogram'),
              start: 'top 76%',
              once: true,
            },
          },
        );

        gsap.fromTo(
          section.querySelectorAll<HTMLElement>('[data-contact-reveal]'),
          { opacity: 0.84, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section.querySelector('.contact-stage'),
              start: 'top 68%',
              once: true,
            },
          },
        );
      });
    }, section);

    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.cancelAnimationFrame(refreshFrame);
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scene content-section editorial-section contact-section signature-contact-section relative overflow-hidden"
    >
      <div className="contact-illumination" aria-hidden="true" />

      <div className="contact-stage mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="contact-message">
          <p className="editorial-kicker" data-contact-reveal>Start a conversation</p>
          <h2 data-contact-reveal>Let’s make the complex feel clear.</h2>
          <p data-contact-reveal>
            Share the context, the constraint, or the part of the product that needs to feel more resolved.
          </p>
          <a data-contact-reveal href={`mailto:${profile.email}`} className="contact-email">
            <span>Email Anas directly</span>
            <strong>{profile.email}</strong>
          </a>
        </div>

        <div className="contact-monogram" aria-hidden="true">
          <svg viewBox="0 0 600 600">
            <defs>
              <linearGradient id="contact-motif-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#DCD7FF" stopOpacity="0.9" />
                <stop offset="0.55" stopColor="#A99BFF" stopOpacity="0.7" />
                <stop offset="1" stopColor="#5145A9" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            <path className="contact-monogram-surface" d="M160 48 L427 66 L550 194 L524 426 L382 552 L132 522 L48 350 L70 148 Z" />
            <path className="contact-monogram-surface contact-monogram-surface-inner" d="M197 116 L396 130 L474 218 L456 392 L350 478 L174 454 L112 330 L128 184 Z" />
            <path className="contact-monogram-trace" pathLength="1" d="M160 48 L427 66 L550 194 L524 426 L382 552 L132 522 L48 350 L70 148 Z" />
            <path className="contact-monogram-trace contact-monogram-trace-inner" pathLength="1" d="M197 116 L396 130 L474 218 L456 392 L350 478 L174 454 L112 330 L128 184 Z" />
            <g className="contact-monogram-letters">
              <path d="M178 392 L252 196 L324 392 M205 320 H296" />
              <path d="M356 392 V196 H426 C478 196 488 286 428 286 H356" />
            </g>
          </svg>
          <span>AP / Closing signal</span>
        </div>

        <div className="contact-directory" data-contact-reveal>
          <a href={`mailto:${profile.email}`}>
            <span>Email</span>
            <strong>{profile.email}</strong>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <span>Professional profile</span>
            <strong>LinkedIn</strong>
          </a>
          <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
            <span>Phone</span>
            <strong>{profile.phone}</strong>
          </a>
          <a href={resumePdf} download="AnasParekh.pdf">
            <span>Background</span>
            <strong>Download résumé</strong>
          </a>
          <div>
            <span>Based in</span>
            <strong>{profile.location}</strong>
          </div>
        </div>

        <div className="contact-return" data-contact-reveal>
          <p>{profile.focus}</p>
          <a href="#">Return to the opening</a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
