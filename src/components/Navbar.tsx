import React, { useEffect, useState } from 'react';
import { FileDown, Menu, Radio, X } from 'lucide-react';
import resumePdf from '../../AnasParekh.pdf';
import { scrollToAnchor } from '../utils/scrollToAnchor';
import { scenes } from '../data/resumeData';

const navItems = scenes.filter((scene) => scene.id !== 'boot');

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let frame = 0;

    const updateScroll = () => {
      frame = 0;
      const nextScrolled = window.scrollY > 32;
      setScrolled((current) => (current === nextScrolled ? current : nextScrolled));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollTo = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileOpen(false);
    scrollToAnchor(href);
  };

  return (
    <>
      <header
        className="fixed left-0 right-0 top-0 z-50 transition-all duration-200"
        style={{
          background: scrolled ? 'rgba(7,12,20,0.82)' : 'transparent',
          backdropFilter: scrolled ? 'blur(10px) saturate(1.12)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(10px) saturate(1.12)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
        }}
      >
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <a
            href="#"
            onClick={(event) => scrollTo(event, '#')}
            className="flex min-h-[44px] items-center gap-3 text-[12px] font-semibold uppercase tracking-normal text-white/86 transition-colors duration-200 hover:text-white"
          >
            <span className="relative flex h-7 w-7 items-center justify-center border border-white/[0.12] bg-white/[0.04]">
              <span className="absolute h-1.5 w-1.5 rounded-full bg-[#cfe8ff] shadow-[0_0_16px_rgba(120,196,255,0.75)]" />
              <Radio className="h-3.5 w-3.5 text-[#d7b56d]" />
            </span>
            <span>AP / RT.OS</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => scrollTo(event, `#${item.id}`)}
                className="flex min-h-[44px] items-center px-3 py-2 text-[11px] font-semibold uppercase tracking-normal text-white/46 transition-colors duration-200 hover:bg-white/[0.045] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={resumePdf}
              download="AnasParekh.pdf"
              className="hidden min-h-[44px] items-center gap-1.5 border border-[#d7b56d]/25 bg-[#d7b56d]/10 px-4 py-2 text-[12px] font-semibold uppercase tracking-normal text-[#f4dfaa] transition-all duration-200 hover:bg-[#d7b56d]/15 md:inline-flex"
              style={{
                borderRadius: 8,
              }}
            >
              <FileDown className="h-3.5 w-3.5" />
              Dossier
            </a>

            <button
              onClick={() => setMobileOpen((current) => !current)}
              className="flex h-11 w-11 items-center justify-center border border-white/[0.08] text-white/70 transition-all duration-200 hover:bg-white/[0.07] hover:text-white md:hidden"
              style={{ borderRadius: 8 }}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed left-0 right-0 top-14 z-40 px-4 transition-all duration-200 md:hidden ${
          mobileOpen ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
        style={{
          background: mobileOpen ? 'linear-gradient(180deg, rgba(5,8,14,0.985), rgba(5,8,14,0.955))' : 'transparent',
          backdropFilter: mobileOpen ? 'blur(14px) saturate(1.12)' : 'none',
          WebkitBackdropFilter: mobileOpen ? 'blur(14px) saturate(1.12)' : 'none',
          borderBottom: mobileOpen ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
        }}
      >
        <div className="py-3">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => scrollTo(event, `#${item.id}`)}
              className="flex min-h-[44px] items-center justify-between border-b border-white/[0.055] px-2 py-3 text-xs font-semibold uppercase tracking-normal text-white/64 transition-all duration-200 hover:bg-white/[0.04] hover:text-white"
            >
              <span>{item.label}</span>
              <span className="text-white/30">{item.state}</span>
            </a>
          ))}
          <div className="mt-3 border-t border-white/[0.06] pt-3">
            <a
              href={resumePdf}
              download="AnasParekh.pdf"
              className="flex min-h-[44px] items-center justify-center gap-2 border border-white/[0.09] bg-white/[0.07] py-2.5 text-sm font-semibold text-white/80"
              style={{ borderRadius: 8 }}
            >
              Download dossier
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
