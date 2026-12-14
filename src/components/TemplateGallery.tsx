import React, { useState } from 'react';
import { ExternalLink, Smartphone, Monitor, Sparkles } from 'lucide-react';
import { LIVE_SHOWCASE_SITES } from '../data/themes';
import { MandalaDivider } from './HeritageMotifs';

interface TemplateGalleryProps {
  onOpenTrial: () => void;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({ onOpenTrial }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('mobile');

  const activeSite = LIVE_SHOWCASE_SITES[selectedIndex];

  return (
    <section
      id="templates"
      className="section-pad joyful-warm-bg"
      style={{ position: 'relative', zIndex: 1 }}
    >
      <div className="container-lagin">
        {/* Editorial Product Showcase Header */}
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 36px' }}>
          <span
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              fontWeight: 700,
            }}
          >
            Curated Live Editions
          </span>
          <h2
            className="font-display"
            style={{
              margin: '10px 0 12px',
              fontSize: 'clamp(2.2rem, 4.5vw, 3.3rem)',
              fontWeight: 700,
              color: 'var(--primary)',
              lineHeight: 1.08,
            }}
          >
            Invitations Crafted to Be Remembered
          </h2>
          <p className="font-serif-body" style={{ margin: 0, color: 'var(--text-muted)', fontSize: '1.02rem' }}>
            Explore our live wedding editions below and experience how each invitation unfolds for your guests.
          </p>
        </div>

        {/* Edition Switcher Tabs */}
        <div
          className="reveal"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 10,
            marginBottom: 24,
          }}
        >
          {LIVE_SHOWCASE_SITES.map((site, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={site.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                style={{
                  padding: '9px 18px',
                  borderRadius: 999,
                  border: active ? '1.5px solid var(--gold)' : '1px solid var(--border)',
                  background: active ? 'var(--primary)' : 'var(--surface)',
                  color: active ? 'var(--on-primary)' : 'var(--text)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                {site.tag}
              </button>
            );
          })}
        </div>

        {/* Centered Luxury Showcase Stage */}
        <div
          className="reveal"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          {/* View Controls Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: '6px 10px',
              borderRadius: 999,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
            }}
          >
            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: 'none',
                background: viewMode === 'mobile' ? 'var(--primary)' : 'transparent',
                color: viewMode === 'mobile' ? 'var(--on-primary)' : 'var(--text-muted)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Smartphone size={13} /> Mobile View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('desktop')}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: 'none',
                background: viewMode === 'desktop' ? 'var(--primary)' : 'transparent',
                color: viewMode === 'desktop' ? 'var(--on-primary)' : 'var(--text-muted)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Monitor size={13} /> Wide View
            </button>
            <a
              href={activeSite.url}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                background: 'var(--gold-soft)',
                color: 'var(--primary)',
                fontSize: '0.78rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              Open Fullscreen <ExternalLink size={12} />
            </a>
          </div>

          {/* Gold-Bezel Showcase Frame */}
          <div
            style={{
              width: '100%',
              maxWidth: viewMode === 'mobile' ? 390 : 880,
              borderRadius: viewMode === 'mobile' ? 40 : 24,
              padding: 10,
              background: 'linear-gradient(145deg, #e2bc6b, #8b6220)',
              boxShadow: '0 30px 70px -20px rgba(28, 10, 12, 0.45)',
              transition: 'max-width 0.45s ease',
            }}
          >
            <div
              style={{
                borderRadius: viewMode === 'mobile' ? 32 : 16,
                overflow: 'hidden',
                background: '#140b09',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '9px 16px',
                  background: '#1c100d',
                  color: '#F5DA97',
                  fontSize: '0.74rem',
                  borderBottom: '1px solid rgba(212, 168, 79, 0.25)',
                }}
              >
                <span style={{ fontWeight: 600 }}>{activeSite.tag}</span>
                <span style={{ opacity: 0.72 }}>{activeSite.subtitle}</span>
              </div>
              <iframe
                key={activeSite.url + selectedIndex}
                src={activeSite.url}
                title={activeSite.name}
                style={{
                  width: '100%',
                  height: 580,
                  border: 'none',
                  display: 'block',
                  background: '#fff',
                }}
              />
            </div>
          </div>

          {/* Gentle Poetic Action Below the Frame */}
          <button
            type="button"
            onClick={onOpenTrial}
            className="btn-outline-gold"
            style={{
              marginTop: 8,
              padding: '11px 24px',
              borderRadius: 999,
              fontSize: '0.9rem',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'var(--surface)',
            }}
          >
            <Sparkles size={15} />
            <span>Preview With Your Own Names</span>
          </button>
        </div>

        <div style={{ marginTop: 64 }}>
          <MandalaDivider variant="lace" />
        </div>
      </div>
    </section>
  );
};
