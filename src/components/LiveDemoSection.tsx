import React, { useEffect, useState } from 'react';
import { Flame, MapPin, Calendar, Sparkles } from 'lucide-react';
import { WeddingMoodTheme } from '../data/themes';
import { HeritageArchFrame } from './HeritageMotifs';

interface LiveDemoSectionProps {
  theme: WeddingMoodTheme;
  onOpenTrial: () => void;
}

export const LiveDemoSection: React.FC<LiveDemoSectionProps> = ({ theme, onOpenTrial }) => {
  const [lampLit, setLampLit] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: 42, hours: 11, mins: 28, secs: 19 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        return { days: Math.max(0, prev.days - 1), hours: 23, mins: 59, secs: 59 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="demo"
      className={`sheesh-mahal-shell section-pad ${lampLit ? 'is-lit' : ''}`}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1.5px solid var(--gold)',
        borderBottom: '1.5px solid var(--gold)',
      }}
    >
      {/* Full-Bleed Mirror Facets Inspired by Sheesh Mahal */}
      <div
        className="mirror-facets"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: lampLit ? 0.55 : 0.14,
          pointerEvents: 'none',
          transition: 'opacity 0.9s ease',
        }}
      />

      {/* Subtle Palace Arch Framing */}
      <div
        style={{
          position: 'absolute',
          inset: '20px auto',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(92vw, 760px)',
          height: 'calc(100% - 40px)',
          color: '#E7C170',
          opacity: lampLit ? 0.55 : 0.22,
          pointerEvents: 'none',
          transition: 'opacity 0.8s ease',
        }}
      >
        <HeritageArchFrame className="w-full h-full" />
      </div>

      <div
        className="container-lagin reveal"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 820,
          textAlign: 'center',
        }}
      >
        {/* Interactive Diya / Lamp Toggle */}
        <button
          type="button"
          onClick={() => setLampLit((v) => !v)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 18px',
            borderRadius: 999,
            border: '1px solid rgba(231, 193, 112, 0.58)',
            background: 'rgba(0, 0, 0, 0.34)',
            color: '#F5DA97',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            marginBottom: 22,
          }}
        >
          <Flame size={15} />
          <span>{lampLit ? 'Sheesh Mahal Illuminated · Tap to Dim' : 'Tap to Light the Diya & Reveal'}</span>
        </button>

        <p
          className="font-serif-body"
          style={{
            fontSize: '1.05rem',
            fontStyle: 'italic',
            color: '#F3D999',
            margin: '0 0 12px',
            opacity: lampLit ? 1 : 0.45,
          }}
        >
          “{theme.blessingLine}”
        </p>

        <div className="couple-gold-rule" style={{ fontSize: '1rem', marginBottom: 10 }}>
          ✦
        </div>

        <h2
          className="font-display"
          style={{
            margin: 0,
            fontSize: 'clamp(2.8rem, 7vw, 4.8rem)',
            fontWeight: 700,
            lineHeight: 1.04,
            color: '#FFFDF8',
            textShadow: lampLit ? '0 0 32px rgba(245, 218, 151, 0.5)' : 'none',
            transition: 'text-shadow 0.8s ease',
          }}
        >
          Ananya &amp; Devansh
        </h2>

        <p style={{ fontSize: '0.96rem', opacity: 0.88, margin: '12px 0 30px' }}>
          Feel how your own Lagin e-invitation unfolds as guests scroll — no extra clicks needed.
        </p>

        {/* Full-Width Live Ticking Countdown */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(64px, 110px))',
            justifyContent: 'center',
            gap: 12,
            marginBottom: 38,
          }}
        >
          {[
            { label: 'Days', val: timeLeft.days },
            { label: 'Hours', val: timeLeft.hours },
            { label: 'Minutes', val: timeLeft.mins },
            { label: 'Seconds', val: timeLeft.secs },
          ].map((unit) => (
            <div
              key={unit.label}
              style={{
                padding: '14px 8px',
                borderRadius: 16,
                background: 'rgba(255, 248, 230, 0.1)',
                border: '1px solid rgba(231, 193, 112, 0.4)',
                backdropFilter: 'blur(4px)',
              }}
            >
              <div className="font-display" style={{ fontSize: '2rem', fontWeight: 700 }}>
                {String(unit.val).padStart(2, '0')}
              </div>
              <div style={{ fontSize: '0.7rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Celebrations Grid (No Inner Scrollbar Needed) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 14,
            textAlign: 'left',
            marginBottom: 34,
          }}
        >
          {theme.events.map((ev, idx) => (
            <div
              key={ev}
              style={{
                padding: '16px 18px',
                borderRadius: 16,
                background: 'rgba(255, 250, 238, 0.09)',
                border: '1px solid rgba(231, 193, 112, 0.34)',
              }}
            >
              <div
                style={{
                  fontSize: '0.72rem',
                  color: '#F5DA97',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  marginBottom: 4,
                }}
              >
                <Calendar size={12} /> Day {Math.floor(idx / 2) + 1} · {idx % 2 === 0 ? '4:30 PM' : '7:30 PM'}
              </div>
              <div className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: 4 }}>
                {ev}
              </div>
              <div
                style={{
                  fontSize: '0.78rem',
                  opacity: 0.82,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <MapPin size={12} />{' '}
                {
                  [
                    'Bogmalo Beach Lawn, Vasco',
                    'Zuari Bay Courtyard, Chicalim',
                    'Sada Sunset Pavilion, Vasco',
                    'Velsao Heritage Estate, Goa',
                    'Baina Seafront Terrace, Vasco',
                    'Dabolim Palm Lawn, South Goa',
                  ][idx % 6]
                }
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenTrial}
          className="btn-gold-shimmer"
          style={{
            padding: '14px 28px',
            borderRadius: 999,
            fontSize: '0.96rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Sparkles size={16} />
          <span>Put Your Own Names Here (Free Trial)</span>
        </button>
      </div>
    </section>
  );
};
