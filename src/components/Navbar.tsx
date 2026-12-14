import { useEffect, useRef, useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import resumePdf from '../../AnasParekh.pdf';
import { profile } from '../content';
import './Navbar.css';

const navItems = [
  { id: 'nodes', label: 'Work' },
  { id: 'architecture', label: 'Approach' },
  { id: 'capability', label: 'Capabilities' },
  { id: 'journal', label: 'Notes' },
  { id: 'timeline', label: 'Story' },
  { id: 'contact', label: 'Contact' },
] as const;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;

    const updateScroll = () => {
      frame = 0;
      const nextScrolled = window.scrollY > 24;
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

  useEffect(() => {
    if (!mobileOpen) return;

    const desktop = window.matchMedia('(min-width: 48rem)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [mobileOpen]);

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${mobileOpen ? 'is-open' : ''}`}
      onKeyDown={(event) => {
        if (!mobileOpen || event.key !== 'Escape') return;
        setMobileOpen(false);
        menuButton.current?.focus();
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setMobileOpen(false);
        }
      }}
    >
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#" onClick={() => setMobileOpen(false)} className="site-brand" aria-label={`${profile.name}, home`}>
          <span className="site-brand-mark" aria-hidden="true">AP</span>
          <span>{profile.name}</span>
        </a>

        <div className="site-nav-links">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="site-nav-actions">
          <a href={resumePdf} download="AnasParekh.pdf" className="site-resume-link">
            <FileDown aria-hidden="true" />
            <span>Résumé</span>
          </a>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setMobileOpen((current) => !current)}
            className="site-menu-button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <nav id="mobile-navigation" className="site-mobile-nav" aria-label="Mobile navigation" hidden={!mobileOpen}>
        <div className="site-mobile-nav-links">
          {navItems.map((item, index) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setMobileOpen(false)}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <strong>{item.label}</strong>
            </a>
          ))}
        </div>

        <a href={resumePdf} download="AnasParekh.pdf" className="site-mobile-resume">
          <FileDown aria-hidden="true" />
          Download résumé
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
