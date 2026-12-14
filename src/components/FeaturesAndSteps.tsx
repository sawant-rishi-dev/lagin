import React from 'react';
import { HeartHandshake, Sparkles, Timer, Share2, CheckCircle2, Play } from 'lucide-react';
import { MandalaDivider } from './HeritageMotifs';
import { WeddingBookBackdrop } from './WeddingBookBackdrop';

interface FeaturesAndStepsProps {
  onOpenTrial: () => void;
  onOpenBuy: () => void;
}

const FEATURES = [
  {
    icon: HeartHandshake,
    title: 'Heirloom Indian Craft',
    desc: 'Rooted in timeless Indian artistry — mandana geometry, bandhani dots, lotus arches, and jali filigree tailored to your celebration.',
  },
  {
    icon: Sparkles,
    title: 'Made for Every Couple',
    desc: 'Customizable ceremonies, family blessings, and colour palettes so every Indian couple sees their own story reflected warmly.',
  },
  {
    icon: Timer,
    title: 'Interactive & Live',
    desc: 'Live ticking countdowns, Sheesh Mahal lamp-reveal animations, ritual timelines, interactive RSVPs, and heartfelt guest wishes.',
  },
  {
    icon: Share2,
    title: 'Share in One Tap',
    desc: 'Send your custom invitation link via WhatsApp, scannable QR code on printed inserts, or a single tap copy-link.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Pick a Mood',
    desc: 'Choose your wedding colour palette and watch the motifs, arches, and celebration atmosphere transform instantly.',
  },
  {
    num: '02',
    title: 'Personalize Your Story',
    desc: 'Add couple names, elders’ blessings, ceremony timings, venue maps, and your chosen wedding music.',
  },
  {
    num: '03',
    title: 'Share & Cherish',
    desc: 'Publish your heirloom link and share effortlessly on WhatsApp, QR code, and family groups — valid till your wedding.',
  },
];

export const FeaturesAndSteps: React.FC<FeaturesAndStepsProps> = ({
  onOpenTrial,
  onOpenBuy,
}) => {
  return (
    <section
      id="features"
      className="section-pad"
      style={{ background: 'var(--bg-alt)', position: 'relative', overflow: 'hidden' }}
    >
      <WeddingBookBackdrop page="wedding" />
      <div className="container-lagin" style={{ position: 'relative', zIndex: 1 }}>
        {/* Why Lagin */}
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 660, margin: '0 auto 46px' }}>
          <span
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              fontWeight: 700,
            }}
          >
            Why Couples Choose Lagin
          </span>
          <h2
            className="font-display"
            style={{
              margin: '10px 0 12px',
              fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
              fontWeight: 700,
              color: 'var(--primary)',
            }}
          >
            Why Lagin
          </h2>
          <p className="font-serif-body" style={{ margin: 0, color: 'var(--text-muted)' }}>
            Handcrafted in Vasco da Gama for South Goa weddings, beachside lawns, and families joining from across the globe.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 20,
            marginBottom: 72,
          }}
        >
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="heirloom-card reveal" style={{ padding: 26 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: 'var(--gold-soft)',
                    border: '1px solid var(--border)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 16,
                  }}
                >
                  <Icon size={22} />
                </div>
                <h3
                  className="font-display"
                  style={{
                    margin: '0 0 8px',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--primary)',
                  }}
                >
                  {f.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* How It Works */}
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 42px' }}>
          <span
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              fontWeight: 700,
            }}
          >
            From First Blessing to First Share
          </span>
          <h2
            className="font-display"
            style={{
              margin: '10px 0 0',
              fontSize: 'clamp(2.1rem, 4.2vw, 3rem)',
              fontWeight: 700,
              color: 'var(--primary)',
            }}
          >
            How It Works
          </h2>
        </div>

        <div className="steps-grid reveal" style={{ position: 'relative', marginBottom: 68 }}>
          <div className="steps-gold-line" aria-hidden="true" />
          {STEPS.map((s) => (
            <div
              key={s.num}
              className="heirloom-card"
              style={{
                padding: '28px 24px',
                textAlign: 'center',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <div
                className="font-display"
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 999,
                  margin: '0 auto 16px',
                  background: 'var(--primary)',
                  color: 'var(--gold)',
                  border: '2px solid var(--gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.35rem',
                  fontWeight: 700,
                }}
              >
                {s.num}
              </div>
              <h3
                className="font-display"
                style={{
                  margin: '0 0 8px',
                  fontSize: '1.55rem',
                  fontWeight: 700,
                  color: 'var(--primary)',
                }}
              >
                {s.title}
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Dedicated Plans Section Lower Down: ₹1,499 Till Wedding */}
        <div
          id="plans"
          className="heirloom-card reveal"
          style={{
            padding: '38px 30px',
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-deep) 100%)',
            color: 'var(--on-primary)',
            border: '1.5px solid var(--gold)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 580 }}>
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#F5DA97',
                marginBottom: 8,
              }}
            >
              A Simple Celebration Plan · No Recurring Fees
            </span>
            <h3
              className="font-display"
              style={{ margin: '0 0 8px', fontSize: 'clamp(2rem, 3.8vw, 2.7rem)', fontWeight: 700 }}
            >
              ₹1,499 <span style={{ fontSize: '1.15rem', fontWeight: 500, opacity: 0.88 }}>— Valid Till Your Wedding</span>
            </h3>
            <p style={{ margin: '0 0 14px', fontSize: '0.94rem', opacity: 0.88, lineHeight: 1.65 }}>
              Begin in a free trial studio with your names and favourite palette. When it feels like yours, unlock your live Lagin keepsake for a single one-time ₹1,499 until your wedding day.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: '0.82rem', opacity: 0.92 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <CheckCircle2 size={14} color="#F5DA97" /> Unlimited Guests &amp; WhatsApp Shares
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <CheckCircle2 size={14} color="#F5DA97" /> All Wedding Palettes &amp; Music
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <CheckCircle2 size={14} color="#F5DA97" /> Live RSVP &amp; Memory Keepsake
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button
              type="button"
              onClick={onOpenTrial}
              style={{
                padding: '13px 22px',
                borderRadius: 999,
                border: '1px solid rgba(245, 218, 151, 0.7)',
                background: 'rgba(255,255,255,0.08)',
                color: '#FDF6EC',
                fontWeight: 600,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <Play size={14} />
              <span>Try Free Trial</span>
            </button>
            <button
              type="button"
              onClick={onOpenBuy}
              className="btn-gold-shimmer"
              style={{
                padding: '13px 26px',
                borderRadius: 999,
                fontSize: '0.94rem',
              }}
            >
              Buy Now — ₹1,499
            </button>
          </div>
        </div>

        <div style={{ marginTop: 64 }}>
          <MandalaDivider variant="mandala" />
        </div>
      </div>

      <style>{`
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 24px;
        }
        .steps-gold-line {
          display: none;
          position: absolute;
          pointer-events: none;
        }
        @media (min-width: 900px) {
          .steps-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .steps-gold-line {
            display: block;
            top: 54px;
            left: 16%;
            right: 16%;
            height: 2px;
            background: linear-gradient(90deg, transparent, var(--gold), var(--gold), transparent);
            z-index: 1;
          }
        }
      `}</style>
    </section>
  );
};
