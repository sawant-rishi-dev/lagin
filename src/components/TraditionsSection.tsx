import React from 'react';
import { Check } from 'lucide-react';
import { WeddingMoodId, MOOD_LIST } from '../data/themes';
import { MoodEmblem, MandalaDivider } from './HeritageMotifs';
import { WeddingBookBackdrop } from './WeddingBookBackdrop';

interface TraditionsSectionProps {
  activeTheme: WeddingMoodId;
  onSelectTheme: (id: WeddingMoodId) => void;
}

export const TraditionsSection: React.FC<TraditionsSectionProps> = ({
  activeTheme,
  onSelectTheme,
}) => {
  return (
    <section
      id="palettes"
      className="section-pad"
      style={{ background: 'var(--bg-alt)', position: 'relative', overflow: 'hidden' }}
    >
      <WeddingBookBackdrop page="haldi" />
      <div className="container-lagin" style={{ position: 'relative', zIndex: 1 }}>
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 48px' }}>
          <span
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              fontWeight: 700,
            }}
          >
            Click Any Mood to Re-Theme the Showcase
          </span>
          <h2
            className="font-display"
            style={{
              margin: '10px 0 12px',
              fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
              fontWeight: 700,
              color: 'var(--primary)',
              lineHeight: 1.1,
            }}
          >
            Curated Wedding Palettes
          </h2>
          <p className="font-serif-body" style={{ margin: 0, color: 'var(--text-muted)', fontSize: '1.02rem' }}>
            Every Indian wedding carries its own colour story — pick the aesthetic that feels like your celebration.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 22,
          }}
        >
          {MOOD_LIST.map((item) => {
            const isSelected = item.id === activeTheme;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTheme(item.id)}
                className="heirloom-card reveal"
                style={{
                  textAlign: 'left',
                  padding: '26px 24px',
                  cursor: 'pointer',
                  position: 'relative',
                  borderColor: isSelected ? 'var(--gold)' : 'var(--border)',
                  boxShadow: isSelected
                    ? '0 20px 44px -14px rgba(178, 128, 38, 0.35)'
                    : undefined,
                  background: isSelected
                    ? 'linear-gradient(180deg, color-mix(in srgb, var(--surface-elev) 90%, transparent) 0%, color-mix(in srgb, var(--bg) 88%, transparent) 100%)'
                    : 'color-mix(in srgb, var(--surface) 86%, transparent)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        padding: 8,
                        borderRadius: 14,
                        background: item.colors.goldSoft,
                        color: item.colors.primary,
                      }}
                    >
                      <MoodEmblem moodId={item.id} className="w-8 h-8" />
                    </span>
                    <div>
                      <h3
                        className="font-display"
                        style={{
                          margin: 0,
                          fontSize: '1.6rem',
                          fontWeight: 700,
                          color: 'var(--primary)',
                        }}
                      >
                        {item.label}
                      </h3>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        {item.musicLabel}
                      </span>
                    </div>
                  </div>

                  {isSelected && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        background: 'var(--primary)',
                        color: 'var(--on-primary)',
                      }}
                    >
                      <Check size={12} /> Active
                    </span>
                  )}
                </div>

                <p
                  style={{
                    margin: '0 0 16px',
                    fontSize: '0.9rem',
                    lineHeight: 1.55,
                    color: 'var(--text-muted)',
                  }}
                >
                  {item.tagline}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {item.events.map((ev) => (
                    <span
                      key={ev}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: 'var(--bg-alt)',
                        border: '1px solid var(--border)',
                        color: 'var(--text)',
                      }}
                    >
                      {ev}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 64 }}>
          <MandalaDivider variant="arabesque" />
        </div>
      </div>
    </section>
  );
};
