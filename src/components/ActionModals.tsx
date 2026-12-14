import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, MessageCircle } from 'lucide-react';
import { WEDDING_MOODS, WeddingMoodId, MOOD_LIST } from '../data/themes';
import { HeritageArchFrame } from './HeritageMotifs';

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCouple: string;
  initialTheme: WeddingMoodId;
  onUpgradeToBuy: () => void;
}

export const TrialModal: React.FC<TrialModalProps> = ({
  isOpen,
  onClose,
  initialCouple,
  initialTheme,
  onUpgradeToBuy,
}) => {
  const [coupleNames, setCoupleNames] = useState(initialCouple || 'Aarav & Meera');
  const [weddingDate, setWeddingDate] = useState('14 Dec 2026');
  const [city, setCity] = useState('Vasco da Gama, South Goa');
  const [themeId, setThemeId] = useState<WeddingMoodId>(initialTheme);

  if (!isOpen) return null;

  const selectedTheme = WEDDING_MOODS[themeId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Try Free Trial"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(15, 6, 8, 0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 780,
          maxHeight: '92vh',
          overflowY: 'auto',
          borderRadius: 24,
          background: 'var(--surface)',
          border: '1.5px solid var(--gold)',
          padding: '28px 24px',
          color: 'var(--text)',
          position: 'relative',
          boxShadow: '0 30px 70px rgba(0,0,0,0.45)',
        }}
      >
        <button
          type="button"
          aria-label="Close trial modal"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            width: 34,
            height: 34,
            borderRadius: 999,
            border: '1px solid var(--border)',
            background: 'var(--bg-alt)',
            color: 'var(--primary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={17} />
        </button>

        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          Free Live Trial Studio
        </span>
        <h3 className="font-display" style={{ margin: '6px 0 18px', fontSize: '2rem', color: 'var(--primary)' }}>
          Preview Your Own Lagin Card
        </h3>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* Form Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.82rem', fontWeight: 600 }}>
              Couple Names
              <input
                type="text"
                value={coupleNames}
                onChange={(e) => setCoupleNames(e.target.value)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                  fontSize: '0.92rem',
                }}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.82rem', fontWeight: 600 }}>
              Wedding Date
              <input
                type="text"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                  fontSize: '0.92rem',
                }}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.82rem', fontWeight: 600 }}>
              City / Venue
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                  fontSize: '0.92rem',
                }}
              />
            </label>

            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 8 }}>Wedding Palette</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {MOOD_LIST.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    style={{
                      padding: '6px 11px',
                      borderRadius: 999,
                      border: '1px solid var(--border)',
                      background: t.id === themeId ? t.colors.primary : 'var(--bg-alt)',
                      color: t.id === themeId ? t.colors.onPrimary : 'var(--text)',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {t.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onUpgradeToBuy();
              }}
              className="btn-gold-shimmer"
              style={{ padding: '12px 18px', borderRadius: 999, fontSize: '0.9rem', marginTop: 6 }}
            >
              Love It! Publish for ₹1,499 (Till Wedding)
            </button>
          </div>

          {/* Live Mini Heirloom Card */}
          <div
            style={{
              aspectRatio: '3 / 4',
              borderRadius: 22,
              background: `linear-gradient(155deg, ${selectedTheme.colors.primary} 0%, ${selectedTheme.colors.primaryDeep} 100%)`,
              border: '1.5px solid #D4A84F',
              padding: 24,
              color: '#FDF6EC',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ position: 'absolute', inset: 10, color: '#E7C170' }}>
              <HeritageArchFrame className="w-full h-full" />
            </div>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.14em', color: '#E7C170' }}>
                {selectedTheme.label.toUpperCase()} TRIAL PREVIEW
              </span>
              <p className="font-serif-body" style={{ fontSize: '0.82rem', fontStyle: 'italic', margin: '12px 0 8px' }}>
                {selectedTheme.blessingLine}
              </p>
              <div className="couple-gold-rule" style={{ margin: '8px 0' }}>
                ✦
              </div>
              <h4 className="font-display" style={{ margin: '6px 0', fontSize: '2.1rem', lineHeight: 1.08 }}>
                {coupleNames || 'Your Names'}
              </h4>
              <p style={{ fontSize: '0.82rem', opacity: 0.85, margin: '8px 0 0' }}>
                {weddingDate} · {city}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface BuyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BuyModal: React.FC<BuyModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Buy Lagin Celebration Pass"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(15, 6, 8, 0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 480,
          borderRadius: 24,
          background: 'var(--surface)',
          border: '1.5px solid var(--gold)',
          padding: '28px 24px',
          color: 'var(--text)',
          position: 'relative',
          boxShadow: '0 30px 70px rgba(0,0,0,0.45)',
        }}
      >
        <button
          type="button"
          aria-label="Close purchase modal"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            width: 34,
            height: 34,
            borderRadius: 999,
            border: '1px solid var(--border)',
            background: 'var(--bg-alt)',
            color: 'var(--primary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={17} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '16px 4px' }}>
            <CheckCircle2 size={46} style={{ color: '#1E7A4C', marginBottom: 12 }} />
            <h3 className="font-display" style={{ margin: '0 0 8px', fontSize: '2rem', color: 'var(--primary)' }}>
              Shubh Aarambh!
            </h3>
            <p style={{ margin: '0 0 18px', fontSize: '0.94rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Thank you{name ? `, ${name}` : ''}! Your <strong>₹1,499 Till-Wedding</strong> Lagin pass request is reserved. Our concierge will message you on WhatsApp to activate your custom link &amp; UPI payment.
            </p>
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent(
                `Namaste Lagin! I'd like to activate the ₹1,499 Till-Wedding plan for ${name || 'our wedding'} on ${weddingDate || 'upcoming date'}.`,
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn-gold-shimmer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 22px',
                borderRadius: 999,
                textDecoration: 'none',
                fontSize: '0.9rem',
              }}
            >
              <MessageCircle size={16} />
              <span>Continue on WhatsApp</span>
            </a>
          </div>
        ) : (
          <>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
              All-Inclusive Wedding Pass
            </span>
            <h3 className="font-display" style={{ margin: '6px 0 6px', fontSize: '2.1rem', color: 'var(--primary)' }}>
              ₹1,499 · Valid Till Your Wedding
            </h3>
            <p style={{ margin: '0 0 18px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              One-time payment. Includes custom couple URL, all rituals, live countdown, RSVP, sacred music &amp; WhatsApp/QR sharing.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input
                type="text"
                required
                placeholder="Couple Names (e.g., Rahul & Priya)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  padding: '11px 14px',
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                }}
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp Number (+91 ...)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{
                  padding: '11px 14px',
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                }}
              />
              <input
                type="text"
                required
                placeholder="Wedding Date (e.g., 14 Dec 2026)"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
                style={{
                  padding: '11px 14px',
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  color: 'var(--text)',
                }}
              />
              <button
                type="submit"
                className="btn-gold-shimmer"
                style={{
                  padding: '13px 20px',
                  borderRadius: 999,
                  fontSize: '0.95rem',
                  marginTop: 6,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                <Sparkles size={16} />
                <span>Proceed to Buy — ₹1,499</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
