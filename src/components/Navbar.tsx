import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WeddingMoodId, MOOD_LIST } from '../data/themes';
import { BrandLogoMark } from './HeritageMotifs';

interface NavbarProps {
  activeTheme: WeddingMoodId;
  onSelectTheme: (id: WeddingMoodId) => void;
  onOpenTrial: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Creations', href: '#templates' },
  { label: 'Journey', href: '#journey' },
  { label: 'Experience', href: '#demo' },
  { label: 'Palettes', href: '#palettes' },
  { label: 'Plans', href: '#plans' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTheme,
  onSelectTheme,
  onOpenTrial,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`lagin-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container-lagin" style={{ paddingTop: 14, paddingBottom: 14 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              textDecoration: 'none',
              color: 'var(--primary)',
            }}
          >
            <span style={{ display: 'flex' }}>
              <BrandLogoMark size={34} />
            </span>
            <span
              className={`font-display ${scrolled ? '' : 'hero-breath-title'}`}
              style={{
                fontSize: '1.8rem',
                fontWeight: 700,
                letterSpacing: '0.03em',
                lineHeight: 1,
              }}
            >
              Lagin
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary Navigation"
            style={{
              display: 'none',
              alignItems: 'center',
              gap: 22,
            }}
            className="desktop-nav"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={scrolled ? '' : 'hero-breath-subtext'}
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 500,
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Calm Palette Switcher + Single CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              className="theme-pills-desktop"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: 4,
                padding: '4px',
                borderRadius: 999,
                background: 'var(--bg-alt)',
                border: '1px solid var(--border)',
              }}
              role="tablist"
              aria-label="Wedding Mood Switcher"
            >
              {MOOD_LIST.map((t) => {
                const isActive = t.id === activeTheme;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectTheme(t.id)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: 999,
                      border: 'none',
                      fontSize: '0.75rem',
                      fontWeight: isActive ? 600 : 500,
                      cursor: 'pointer',
                      background: isActive ? 'var(--primary)' : 'transparent',
                      color: isActive ? 'var(--on-primary)' : 'var(--text-muted)',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    {t.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenTrial}
              className="btn-gold-shimmer"
              style={{
                padding: '9px 18px',
                borderRadius: 999,
                fontSize: '0.84rem',
              }}
            >
              Create Yours
            </button>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="mobile-menu-btn"
              style={{
                background: 'color-mix(in srgb, var(--surface) 75%, transparent)',
                border: '1px solid var(--border)',
                color: 'var(--primary)',
                borderRadius: 10,
                padding: 7,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            style={{
              marginTop: 14,
              padding: 16,
              borderRadius: 16,
              background: 'color-mix(in srgb, var(--surface) 92%, transparent)',
              backdropFilter: 'blur(12px)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: 'var(--text)',
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {MOOD_LIST.map((t) => {
                const isActive = t.id === activeTheme;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTheme(t.id)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 999,
                      border: '1px solid var(--border)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: isActive ? 'var(--primary)' : 'var(--surface)',
                      color: isActive ? 'var(--on-primary)' : 'var(--text)',
                    }}
                  >
                    {t.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav { display: flex !important; }
          .theme-pills-desktop { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </header>
  );
};
