import React, { useEffect, useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import resumePdf from '../../AnasParekh.pdf';
import { scrollToAnchor } from '../utils/scrollToAnchor';

const navItems = [
  { id: 'architecture', label: 'Craft' },
  { id: 'nodes', label: 'Work' },
  { id: 'capability', label: 'Capability' },
  { id: 'journal', label: 'Notes' },
  { id: 'timeline', label: 'Story' },
  { id: 'contact', label: 'Contact' },
];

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
        className="fixed left-0 right-0 top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(7,8,9,0.74)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px) saturate(1.08)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(14px) saturate(1.08)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(247,239,226,0.08)' : '1px solid transparent',
        }}
      >
        <nav className="mx-auto flex h-16 max-w-[1540px] items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-14">
          <a
            href="#"
            onClick={(event) => scrollTo(event, '#')}
            className={`flex min-h-[44px] items-center text-[13px] font-semibold tracking-normal text-[#f7efe2]/82 transition-all duration-500 hover:text-[#fffaf1] ${
              scrolled ? 'opacity-100' : 'opacity-[0.78]'
            }`}
          >
            <span>Anas Parekh</span>
          </a>

          <div
            className={`hidden items-center gap-1 transition-opacity duration-500 md:flex ${
              scrolled ? 'opacity-100' : 'opacity-[0.32]'
            }`}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => scrollTo(event, `#${item.id}`)}
                className="flex min-h-[44px] items-center px-3 py-2 text-[12px] font-semibold tracking-normal text-[#f7efe2]/46 transition-colors duration-200 hover:text-[#fffaf1]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={resumePdf}
              download="AnasParekh.pdf"
              className={`hidden min-h-[44px] items-center gap-1.5 border-b border-[#f7efe2]/30 px-1 py-2 text-[12px] font-semibold tracking-normal text-[#f7efe2]/72 transition-all duration-500 hover:border-[#f7efe2]/70 hover:text-[#fffaf1] md:inline-flex ${
                scrolled ? 'opacity-100' : 'opacity-50'
              }`}
              style={{
                borderRadius: 0,
              }}
            >
              <FileDown className="h-3.5 w-3.5" />
              Resume
            </a>

            <button
              onClick={() => setMobileOpen((current) => !current)}
              className="flex h-11 w-11 items-center justify-center text-[#f7efe2]/70 transition-all duration-200 hover:text-[#fffaf1] md:hidden"
              style={{ borderRadius: 0 }}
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
          background: mobileOpen ? 'rgba(7,8,9,0.94)' : 'transparent',
          backdropFilter: mobileOpen ? 'blur(14px)' : 'none',
          WebkitBackdropFilter: mobileOpen ? 'blur(14px)' : 'none',
          borderBottom: mobileOpen ? '1px solid rgba(247,239,226,0.08)' : '1px solid transparent',
        }}
      >
        <div className="py-3">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => scrollTo(event, `#${item.id}`)}
              className="flex min-h-[44px] items-center border-b border-[#f7efe2]/[0.06] px-2 py-3 text-sm font-semibold tracking-normal text-[#f7efe2]/70 transition-all duration-200 hover:text-[#fffaf1]"
            >
              <span>{item.label}</span>
            </a>
          ))}
          <div className="mt-3 border-t border-[#f7efe2]/[0.06] pt-3">
            <a
              href={resumePdf}
              download="AnasParekh.pdf"
              className="flex min-h-[44px] items-center justify-center gap-2 py-2.5 text-sm font-semibold text-[#f7efe2]/80"
              style={{ borderRadius: 0 }}
            >
              Download resume
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
