'use client';

import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import type { ThemePreference } from '@/hooks/useTheme';
import { personalInfo } from '@/data/personal';
import { useScrollHeader } from '@/hooks/useScrollHeader';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useTheme } from '@/hooks/useTheme';
import { scrollToSection, scrollToTop } from '@/lib/scroll';

const THEME_ICONS: Record<ThemePreference, React.ComponentType> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Stack' },
  { id: 'blogs', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { showBackToTop } = useScrollHeader();
  const activeSection = useActiveSection();
  const { preference, resolved, next, cycle } = useTheme();
  const ThemeIcon = THEME_ICONS[preference];

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
      // Keep Tab on the menu links and the toggle; everything else is covered.
      if (event.key === 'Tab') {
        event.preventDefault();
        const stops = [
          ...document.querySelectorAll<HTMLElement>('#main-nav a, #menu-toggle'),
        ];
        const step = event.shiftKey ? stops.length - 1 : 1;
        const current = stops.indexOf(document.activeElement as HTMLElement);
        stops[(current + step) % stops.length].focus();
      }
    };
    // The menu only exists below this width (see globals.css).
    const desktop = window.matchMedia('(min-width: 901px)');
    const closeOnDesktop = () => setMenuOpen(false);
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [menuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      setMenuOpen(false);
      scrollToSection(id);
    },
    []
  );

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a
            href="#home"
            className="wordmark"
            aria-label={`${personalInfo.name} ${personalInfo.nickname} — home`}
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              scrollToTop();
            }}
          >
            <span className="wordmark-name">{personalInfo.name}</span>{' '}
            <span className="wordmark-alias">{personalInfo.nickname}</span>
          </a>

          <div className="header-right">
            <nav
              id="main-nav"
              className={`site-nav ${menuOpen ? 'open' : ''}`}
              aria-label="Section navigation"
            >
              {NAV_LINKS.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={activeSection === id ? 'active' : ''}
                  aria-current={activeSection === id ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, id)}
                >
                  {label}
                </a>
              ))}
            </nav>

            <button
              className="icon-btn"
              aria-label={
                preference === 'system'
                  ? `Theme: system (currently ${resolved}). Switch to ${next}.`
                  : `Theme: ${preference}. Switch to ${next}.`
              }
              title={`Theme: ${preference}`}
              onClick={cycle}
            >
              <ThemeIcon />
            </button>

            <button
              id="menu-toggle"
              className="icon-btn menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="nav-backdrop" onClick={() => setMenuOpen(false)} />
      )}

      <button
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <ArrowUp />
      </button>
    </>
  );
}
