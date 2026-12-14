import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Copy,
  Check,
  QrCode,
  MessageCircle,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { WeddingMoodTheme } from '../data/themes';
import { MandalaDivider } from './HeritageMotifs';
import { WeddingBookBackdrop } from './WeddingBookBackdrop';

interface ComponentsShowcaseProps {
  theme: WeddingMoodTheme;
}

export const ComponentsShowcase: React.FC<ComponentsShowcaseProps> = ({ theme }) => {
  const [storyTone, setStoryTone] = useState<'romantic' | 'royal' | 'coastal'>('coastal');
  const [musicOn, setMusicOn] = useState(true);
  const [reviewState, setReviewState] = useState<'approve' | 'tweak'>('approve');
  const [reviewConfirmed, setReviewConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText('https://lagin.in/vasco-wedding').catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      className="section-pad joyful-warm-bg"
      style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg-alt)' }}
    >
      <WeddingBookBackdrop page="studio" />
      <div className="container-lagin" style={{ position: 'relative', zIndex: 1 }}>
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 46px' }}>
          <span
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              fontWeight: 700,
            }}
          >
            Bespoke Software · Built Around You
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
            How We Listen &amp; Craft Your Software
          </h2>
          <p className="font-serif-body" style={{ margin: 0, color: 'var(--text-muted)', fontSize: '1.02rem' }}>
            We never force your wedding into a rigid template. From our first conversation in Vasco to your final wedding day, we build every interactive piece around your feedback.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))',
            gap: 20,
          }}
        >
          {/* 01 · We Listen First */}
          <div
            className="heirloom-card reveal"
            style={{ padding: 24, background: 'color-mix(in srgb, var(--surface) 86%, transparent)' }}
          >
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>
              01 · We Listen First
            </span>
            <h3 className="font-display" style={{ margin: '6px 0 10px', fontSize: '1.5rem', color: 'var(--primary)' }}>
              Your Story, In Your Own Words
            </h3>
            <p style={{ margin: '0 0 14px', fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              Sit with us over chai in Vasco or on a quick call. Tell us your vibe, memories, and what feels like home:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {(
                [
                  { id: 'coastal', label: 'Coastal Sunset' },
                  { id: 'royal', label: 'Grand & Royal' },
                  { id: 'romantic', label: 'Quiet & Intimate' },
                ] as const
              ).map((opt) => {
                const active = storyTone === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStoryTone(opt.id)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 999,
                      border: '1px solid var(--border)',
                      background: active ? 'var(--primary)' : 'var(--bg-alt)',
                      color: active ? 'var(--on-primary)' : 'var(--text)',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 02 · Handcrafted Motifs & Colours */}
          <div
            className="heirloom-card reveal"
            style={{ padding: 24, background: 'color-mix(in srgb, var(--surface) 86%, transparent)' }}
          >
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>
              02 · Handcrafted Design
            </span>
            <h3 className="font-display" style={{ margin: '6px 0 12px', fontSize: '1.5rem', color: 'var(--primary)' }}>
              Custom Colours, Arches &amp; Artwork
            </h3>
            <div style={{ padding: '14px 0' }}>
              <MandalaDivider variant="mandala" />
            </div>
            <p style={{ margin: '8px 0 0', fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              We sketch bespoke arches, motifs, and colour washes tailored to <strong>{theme.label}</strong> — never a cookie-cutter layout.
            </p>
          </div>

          {/* 03 · Sound & Emotion */}
          <div
            className="heirloom-card reveal"
            style={{ padding: 24, background: 'color-mix(in srgb, var(--surface) 86%, transparent)' }}
          >
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>
              03 · Sound &amp; Atmosphere
            </span>
            <h3 className="font-display" style={{ margin: '6px 0 14px', fontSize: '1.5rem', color: 'var(--primary)' }}>
              Your Song Plays on Arrival
            </h3>
            <button
              type="button"
              onClick={() => setMusicOn((v) => !v)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                padding: '12px 16px',
                borderRadius: 14,
                border: '1px solid var(--border)',
                background: 'var(--bg-alt)',
                color: 'var(--primary)',
                cursor: 'pointer',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontWeight: 600, fontSize: '0.86rem' }}>
                {musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
                <span>{musicOn ? `Playing ${theme.musicLabel}` : 'Sound Paused'}</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 3, height: 18 }}>
                <span className={`eq-bar ${musicOn ? 'is-playing' : ''}`} />
                <span className={`eq-bar ${musicOn ? 'is-playing' : ''}`} />
                <span className={`eq-bar ${musicOn ? 'is-playing' : ''}`} />
                <span className={`eq-bar ${musicOn ? 'is-playing' : ''}`} />
              </span>
            </button>
            <p style={{ margin: '12px 0 0', fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              Send us your favourite track or choose from our classical melodies — guests hear it the second they open your card.
            </p>
          </div>

          {/* 04 · Live Interactive Engineering */}
          <div
            className="heirloom-card reveal"
            style={{ padding: 24, background: 'color-mix(in srgb, var(--surface) 86%, transparent)' }}
          >
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>
              04 · Tailored Software Build
            </span>
            <h3 className="font-display" style={{ margin: '6px 0 12px', fontSize: '1.5rem', color: 'var(--primary)' }}>
              Live Countdown &amp; Vasco Map Flow
            </h3>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 16px',
                borderRadius: 999,
                background: 'var(--primary)',
                color: 'var(--on-primary)',
                border: '1px solid var(--gold)',
                marginBottom: 12,
              }}
            >
              <span style={{ fontSize: '0.78rem', color: '#F5DA97', fontWeight: 600 }}>42d</span>
              <span>•</span>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>11h : 28m : 19s</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {['Court Marriage · Vasco', 'Haldi · Bogmalo Bay', 'Vows · Velsao Coast'].map((row) => (
                <div
                  key={row}
                  style={{
                    fontSize: '0.82rem',
                    paddingLeft: 10,
                    borderLeft: '2px solid var(--gold)',
                    color: 'var(--text)',
                  }}
                >
                  {row}
                </div>
              ))}
            </div>
          </div>

          {/* 05 · Your Feedback, Our Polish */}
          <div
            className="heirloom-card reveal"
            style={{ padding: 24, background: 'color-mix(in srgb, var(--surface) 86%, transparent)' }}
          >
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>
              05 · Review Together
            </span>
            <h3 className="font-display" style={{ margin: '6px 0 12px', fontSize: '1.5rem', color: 'var(--primary)' }}>
              Unlimited Tweaks Till Both Families Smile
            </h3>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <button
                type="button"
                onClick={() => {
                  setReviewState('approve');
                  setReviewConfirmed(false);
                }}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: 10,
                  border: '1px solid var(--border)',
                  background: reviewState === 'approve' ? 'var(--primary)' : 'var(--bg-alt)',
                  color: reviewState === 'approve' ? 'var(--on-primary)' : 'var(--text)',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Looks Perfect
              </button>
              <button
                type="button"
                onClick={() => {
                  setReviewState('tweak');
                  setReviewConfirmed(false);
                }}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: 10,
                  border: '1px solid var(--border)',
                  background: reviewState === 'tweak' ? 'var(--primary)' : 'var(--bg-alt)',
                  color: reviewState === 'tweak' ? 'var(--on-primary)' : 'var(--text)',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Request a Change
              </button>
            </div>
            <button
              type="button"
              onClick={() => setReviewConfirmed(true)}
              className="btn-gold-shimmer"
              style={{
                width: '100%',
                padding: '9px 14px',
                borderRadius: 999,
                fontSize: '0.82rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              {reviewConfirmed ? <CheckCircle2 size={14} /> : <Sparkles size={14} />}
              <span>
                {reviewConfirmed
                  ? reviewState === 'approve'
                    ? 'Ready to Publish!'
                    : 'Noted — Updating Now!'
                  : 'Send Live Feedback'}
              </span>
            </button>
          </div>

          {/* 06 · Launch, Share & Keep Forever */}
          <div
            className="heirloom-card reveal"
            style={{ padding: 24, background: 'color-mix(in srgb, var(--surface) 86%, transparent)' }}
          >
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>
              06 · Launch &amp; Keep Forever
            </span>
            <h3 className="font-display" style={{ margin: '6px 0 12px', fontSize: '1.5rem', color: 'var(--primary)' }}>
              Share in One Tap &amp; Relive Anytime
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <a
                href="https://wa.me/?text=With%20the%20blessings%20of%20our%20elders%2C%20you%20are%20invited%20to%20our%20Vasco%20wedding%20via%20Lagin!"
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: '9px 12px',
                  borderRadius: 10,
                  background: '#1E7A4C',
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  padding: '9px 12px',
                  borderRadius: 10,
                  border: '1px solid var(--border)',
                  background: 'var(--bg-alt)',
                  color: 'var(--text)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
              <span
                style={{
                  padding: '9px 12px',
                  borderRadius: 10,
                  border: '1px solid var(--border)',
                  background: 'var(--surface)',
                  color: 'var(--primary)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <QrCode size={14} /> QR Ready
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              Hosted until your wedding for ₹1,499 — and preserved so your memories stay with you forever.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
