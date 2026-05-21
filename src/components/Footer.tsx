import { Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/resumeData';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#f7efe2]/[0.06] py-10 text-[#f7efe2]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12 xl:px-14">
        <div>
          <p className="text-sm font-semibold text-[#f7efe2]/78">Anas Parekh</p>
          <p className="mt-1 text-sm text-[#f7efe2]/42">iOS product engineering, native craft, and calm delivery.</p>
        </div>

        <span className="text-sm text-[#f7efe2]/42">
          © {year} · {profile.location}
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
              className="flex h-10 w-10 items-center justify-center text-[#f7efe2]/50 transition-colors duration-200 hover:text-[#fffaf1]"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
