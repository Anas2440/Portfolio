import React from 'react';
import { Linkedin, Mail, Radio } from 'lucide-react';
import { profile } from '../data/resumeData';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative py-10"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center justify-between gap-6 border border-white/[0.07] bg-white/[0.025] px-6 py-7 sm:flex-row">
        <span className="flex items-center gap-3 text-[12px] font-semibold uppercase text-white/58">
          <Radio className="h-4 w-4 text-[#d7b56d]" />
          AP / Realtime OS
          <span className="hidden font-normal normal-case text-white/38 md:inline">human behind the machine</span>
        </span>

        <span className="text-xs text-muted order-3 sm:order-none">
          © {year} {profile.location}
        </span>

        <div className="flex items-center gap-2">
          {[
            { href: profile.linkedin, icon: Linkedin, label: 'LinkedIn' },
            { href: `mailto:${profile.email}`, icon: Mail, label: 'Email' },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="w-8 h-8 flex items-center justify-center border border-white/[0.06] text-muted hover:text-white hover:bg-white/[0.08] transition-all"
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
