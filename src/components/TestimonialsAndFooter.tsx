import React from 'react';
import { Quote, Sparkles, Play } from 'lucide-react';
import { TESTIMONIALS } from '../data/themes';
import { BrandLogoMark } from './HeritageMotifs';

interface TestimonialsAndFooterProps {
  onOpenTrial: () => void;
  onOpenBuy: () => void;
}

export const TestimonialsAndFooter: React.FC<TestimonialsAndFooterProps> = ({
  onOpenTrial,
  onOpenBuy,
}) => {
  return (
    <>
      {/* Testimonials */}
      <section id="reviews" className="section-pad" style={{ background: 'var(--bg)' }}>
        <div className="container-lagin">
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
              Real Blessings &amp; Stories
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
              Loved by Couples in Vasco &amp; South Goa
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 22,
            }}
          >
            {TESTIMONIALS.map((item) => (
              <div key={item.couple} className="heirloom-card reveal" style={{ padding: 26 }}>
                <Quote size={24} style={{ color: 'var(--gold)', marginBottom: 12 }} />
                <p
                  className="font-serif-body"
                  style={{
                    margin: '0 0 20px',
                    fontSize: '0.96rem',
                    lineHeight: 1.7,
                    color: 'var(--text)',
                  }}
                >
                  “{item.quote}”
                </p>
                <div
                  style={{
                    paddingTop: 14,
                    borderTop: '1px solid var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--primary)' }}>
                      {item.couple}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{item.theme}</div>
                  </div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--accent)', fontWeight: 600 }}>
                    {item.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Band */}
      <section
        style={{
          padding: '84px 20px',
          background:
            'linear-gradient(135deg, var(--primary-deep) 0%, var(--primary) 52%, #9b6c26 100%)',
          color: '#FDF6EC',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container-lagin reveal" style={{ maxWidth: 740, position: 'relative', zIndex: 2 }}>
          <div className="couple-gold-rule" style={{ fontSize: '1rem', marginBottom: 14 }}>
            ✦
          </div>
          <h2
            className="font-display"
            style={{
              margin: '0 0 12px',
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              fontWeight: 700,
              lineHeight: 1.08,
            }}
          >
            Begin Your Beautiful Story
          </h2>
          <p className="font-serif-body" style={{ margin: '0 auto 30px', fontSize: '1.08rem', opacity: 0.9, maxWidth: 540 }}>
            Create your Lagin invitation today — crafted to be shared with grace and remembered for a lifetime.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14 }}>
            <button
              type="button"
              onClick={onOpenTrial}
              className="btn-gold-shimmer"
              style={{
                padding: '15px 32px',
                borderRadius: 999,
                fontSize: '1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Sparkles size={17} />
              <span>Create Your Invitation</span>
            </button>
            <button
              type="button"
              onClick={onOpenBuy}
              style={{
                padding: '15px 28px',
                borderRadius: 999,
                border: '1px solid rgba(255, 240, 195, 0.7)',
                background: 'rgba(255,255,255,0.1)',
                color: '#FDF6EC',
                fontSize: '0.96rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Play size={15} />
              <span>Reserve Celebration Pass</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: 'var(--bg-alt)',
          borderTop: '1px solid var(--border)',
          padding: '60px 20px 30px',
          color: 'var(--text)',
        }}
      >
        <div className="container-lagin">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 32,
              marginBottom: 42,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--primary)', marginBottom: 10 }}>
                <span style={{ display: 'flex' }}>
                  <BrandLogoMark size={32} />
                </span>
                <span className="font-display" style={{ fontSize: '1.7rem', fontWeight: 700 }}>
                  Lagin
                </span>
              </div>
              <p style={{ margin: '0 0 12px', fontSize: '0.86rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                Heirloom Indian wedding e-invitations &amp; marriage memory keepsakes crafted for every couple.
              </p>
              <a
                href="https://www.karmaveontechnologies.in/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 11px',
                  borderRadius: 999,
                  background: 'var(--gold-soft)',
                  border: '1px solid var(--border)',
                  color: 'var(--primary)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                ✦ A Karmaveon Technologies Product
              </a>
            </div>

            <div>
              <h4 style={{ margin: '0 0 12px', fontSize: '0.84rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--primary)' }}>
                Wedding Palettes
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                <li><a href="#palettes" style={{ color: 'inherit', textDecoration: 'none' }}>Royal Darbar</a></li>
                <li><a href="#palettes" style={{ color: 'inherit', textDecoration: 'none' }}>Sheesh Mahal</a></li>
                <li><a href="#palettes" style={{ color: 'inherit', textDecoration: 'none' }}>Rosewood Lace</a></li>
                <li><a href="#palettes" style={{ color: 'inherit', textDecoration: 'none' }}>Midnight Kesari</a></li>
                <li><a href="#palettes" style={{ color: 'inherit', textDecoration: 'none' }}>Terracotta &amp; Jade</a></li>
              </ul>
            </div>

            <div>
              <h4 style={{ margin: '0 0 12px', fontSize: '0.84rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--primary)' }}>
                Features
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                <li><a href="#demo" style={{ color: 'inherit', textDecoration: 'none' }}>Sheesh Mahal Reveal</a></li>
                <li><a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>Live RSVP &amp; Countdown</a></li>
                <li><a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>WhatsApp &amp; QR Share</a></li>
                <li><a href="#templates" style={{ color: 'inherit', textDecoration: 'none' }}>₹1,499 Till Wedding</a></li>
              </ul>
            </div>

            <div>
              <h4 style={{ margin: '0 0 12px', fontSize: '0.84rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--primary)' }}>
                Contact
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                <li>namaste@lagin.in</li>
                <li>+91 98765 43210</li>
                <li>Vasco da Gama · Bogmalo · Chicalim, Goa 403802</li>
              </ul>
            </div>
          </div>

          <div
            style={{
              paddingTop: 20,
              borderTop: '1px solid var(--border)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
            }}
          >
            <span>© 2026 Lagin. Crafted with love in Vasco da Gama, South Goa.</span>
            <span>
              A{' '}
              <a
                href="https://www.karmaveontechnologies.in/"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--primary)',
                  fontWeight: 700,
                  textDecoration: 'none',
                  borderBottom: '1px solid var(--accent)',
                }}
              >
                Karmaveon Technologies
              </a>{' '}
              Product
            </span>
            <span>Instagram · Pinterest · WhatsApp Concierge</span>
          </div>
        </div>
      </footer>
    </>
  );
};
