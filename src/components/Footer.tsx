import React from 'react';
import { Linkedin, Mail } from 'lucide-react';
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
        <div className="flex flex-col items-center justify-between gap-6 rounded-[24px] border border-white/[0.07] bg-white/[0.025] px-6 py-7 sm:flex-row">
        <span className="text-[13px] font-semibold text-white/60">
          Anas <span className="text-[#f4c46c]">Parekh</span>{' '}
          <span className="font-normal">· AI-native iOS product engineer</span>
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
              className="w-8 h-8 flex items-center justify-center rounded-lg text-muted hover:text-white hover:bg-white/[0.08] transition-all"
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
