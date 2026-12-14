import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { WeddingMoodTheme } from '../data/themes';
import { BrandLogoMark, MandalaBackdropSVG } from './HeritageMotifs';
import {
  BloomingLotusArt,
  FestiveToranGarland,
  HangingJhoomar,
  HeroPalaceArchBackdrop,
} from './LuxuryBackgroundFX';

interface HeroProps {
  theme: WeddingMoodTheme;
}

const PETALS = [
  { left: '5%', size: 22, duration: '14s', delay: '0s' },
  { left: '12%', size: 18, duration: '18s', delay: '2.5s' },
  { left: '19%', size: 24, duration: '16s', delay: '1s' },
  { left: '27%', size: 17, duration: '19s', delay: '4.2s' },
  { left: '34%', size: 25, duration: '15s', delay: '3.4s' },
  { left: '42%', size: 18, duration: '20s', delay: '0.8s' },
  { left: '49%', size: 21, duration: '17s', delay: '2.1s' },
  { left: '57%', size: 24, duration: '15.5s', delay: '4.8s' },
  { left: '64%', size: 19, duration: '18.5s', delay: '1.5s' },
  { left: '72%', size: 25, duration: '14.5s', delay: '3.1s' },
  { left: '79%', size: 18, duration: '19.5s', delay: '0.4s' },
  { left: '86%', size: 23, duration: '16.5s', delay: '2.8s' },
  { left: '93%', size: 20, duration: '17.5s', delay: '1.9s' },
];

const PATCH_SHAPES = [
  {
    seed: 11,
    rotate: 12,
    blobs: [
      'M400,210 C490,150 610,185 625,295 C640,405 565,540 460,595 C355,650 220,585 185,465 C150,345 270,255 400,210 Z',
      'M395,250 C520,215 655,285 605,390 C555,495 450,625 320,575 C190,525 185,375 265,300 C310,258 345,263 395,250 Z',
    ],
  },
  {
    seed: 37,
    rotate: 86,
    blobs: [
      'M375,180 C505,165 595,255 645,355 C695,455 580,580 445,620 C310,660 205,530 175,415 C145,300 245,195 375,180 Z',
      'M420,220 C540,260 630,360 575,480 C520,600 350,610 250,530 C150,450 215,310 300,245 C345,212 375,205 420,220 Z',
    ],
  },
  {
    seed: 73,
    rotate: 164,
    blobs: [
      'M415,190 C535,205 640,265 615,380 C590,495 510,615 390,615 C270,615 160,515 185,390 C210,265 295,175 415,190 Z',
      'M360,235 C465,175 615,245 620,360 C625,475 495,590 365,575 C235,560 170,435 230,330 C265,270 300,270 360,235 Z',
    ],
  },
  {
    seed: 109,
    rotate: 238,
    blobs: [
      'M390,170 C495,210 620,230 635,345 C650,460 535,595 415,610 C295,625 180,535 170,415 C160,295 285,130 390,170 Z',
      'M430,240 C550,230 615,335 585,450 C555,565 405,620 285,560 C165,500 190,340 275,275 C330,234 375,245 430,240 Z',
    ],
  },
];

export const Hero: React.FC<HeroProps> = ({ theme }) => {
  const [cursorGlow, setCursorGlow] = useState({ x: 50, y: 45 });
  const [patchIndex, setPatchIndex] = useState(0);

  const currentPatch = PATCH_SHAPES[patchIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorGlow({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="bandhani-bg"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '108px 20px 96px',
        backgroundImage: `radial-gradient(circle at ${cursorGlow.x}% ${cursorGlow.y}%, rgba(247, 206, 104, 0.28), transparent 36%), ${theme.colors.heroGlow}, radial-gradient(circle at 18% 24%, rgba(245, 196, 66, 0.25), transparent 40%), radial-gradient(circle at 82% 28%, rgba(218, 132, 142, 0.22), transparent 42%), radial-gradient(var(--gold-soft) 1.3px, transparent 1.3px)`,
        backgroundSize: '100% 100%, 100% 100%, 100% 100%, 100% 100%, 26px 26px',
      }}
    >
      {/* Center-to-4-Corners Uneven Organic Colour Patch (Different Shape Every Breath) */}
      <div
        className="hero-breath-patch-layer"
        aria-hidden="true"
        onAnimationIteration={() =>
          setPatchIndex((prev) => (prev + 1) % PATCH_SHAPES.length)
        }
      >
        <svg
          viewBox="0 0 800 800"
          fill="none"
          style={{
            width: '100%',
            height: '100%',
            transform: `rotate(${currentPatch.rotate}deg)`,
          }}
        >
          <defs>
            <filter
              id={`watercolorPatchBlur-${patchIndex}`}
              x="-35%"
              y="-35%"
              width="170%"
              height="170%"
            >
              <feTurbulence
                key={currentPatch.seed}
                type="fractalNoise"
                baseFrequency="0.015"
                numOctaves={3}
                seed={currentPatch.seed}
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={145}
                xChannelSelector="R"
                yChannelSelector="G"
                result="warped"
              />
              <feGaussianBlur in="warped" stdDeviation="24" />
            </filter>
            <radialGradient id="patchDarkWash" cx="46%" cy="48%" r="58%">
              <stop offset="0%" stopColor="var(--primary-deep)" stopOpacity="0.98" />
              <stop offset="52%" stopColor="var(--primary)" stopOpacity="0.92" />
              <stop offset="80%" stopColor="var(--secondary)" stopOpacity="0.58" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="patchHighlightWash" cx="56%" cy="54%" r="54%">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.95" />
              <stop offset="65%" stopColor="var(--primary-deep)" stopOpacity="0.72" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g filter={`url(#watercolorPatchBlur-${patchIndex})`}>
            <path d={currentPatch.blobs[0]} fill="url(#patchDarkWash)" />
            <path d={currentPatch.blobs[1]} fill="url(#patchHighlightWash)" opacity="0.88" />
          </g>
        </svg>
      </div>

      {/* Festive Marigold & Fairy-Light Toran */}
      <FestiveToranGarland />

      {/* Royal Palace Jharokha Arch Framing */}
      <HeroPalaceArchBackdrop />

      {/* Hanging Swaying Jhoomars / Brass Diya Chandeliers */}
      <HangingJhoomar side="left" />
      <HangingJhoomar side="right" />

      {/* Blooming Animated Lotuses With Moving Petals */}
      <BloomingLotusArt side="left" />
      <BloomingLotusArt side="right" />

      {/* Slowly Turning Konark Chariot Wheel Behind Headline — Dark on Light Phase, Gold on Dark Phase */}
      <div
        className="hero-mandala-breath"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        <div style={{ width: 'min(88vw, 680px)', height: 'min(88vw, 680px)', position: 'relative' }}>
          <MandalaBackdropSVG className="spin-slow" />
        </div>
      </div>

      {/* Curved Floating Lotus Petals — Surge & Grow Larger When Dark Patch Covers */}
      <div className="hero-petal-swarm" aria-hidden="true">
        {PETALS.map((p, idx) => (
          <div
            key={idx}
            className="floating-petal"
            style={{
              left: p.left,
              width: p.size,
              height: p.size * 1.35,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          >
            <svg
              viewBox="0 0 24 32"
              className="hero-petal-scaler"
              style={{
                filter: 'drop-shadow(0 0 10px rgba(255, 224, 140, 0.8))',
              }}
            >
              <path
                d="M12 1 C19 9 21 20 12 31 C3 20 5 9 12 1 Z"
                fill={idx % 2 === 0 ? '#FFE59C' : '#F49AA7'}
                fillOpacity="0.92"
                stroke="#FFF8E2"
                strokeWidth="1.1"
              />
            </svg>
          </div>
        ))}
      </div>

      <div
        className="container-lagin"
        style={{
          position: 'relative',
          zIndex: 3,
          textAlign: 'center',
          maxWidth: 780,
        }}
      >
        {/* Medallion Emblem */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <BrandLogoMark size={64} />
        </div>

        {/* Calm Editorial Eyebrow */}
        <p
          className="hero-breath-eyebrow"
          style={{
            margin: '0 0 14px',
            fontSize: '0.78rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
          }}
        >
          ✦ Vasco da Gama · South Goa ✦
        </p>

        {/* Big Emotional Headline */}
        <h1
          className="font-display hero-breath-title"
          style={{
            margin: '0 auto 18px',
            fontSize: 'clamp(2.7rem, 6.4vw, 4.9rem)',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '0.01em',
            color: 'var(--primary)',
          }}
        >
          An Invitation as Sacred as the Day Itself
        </h1>

        {/* One-Line Poetic Subtext */}
        <p
          className="font-serif-body hero-breath-subtext"
          style={{
            margin: '0 auto 36px',
            fontSize: 'clamp(1.02rem, 2vw, 1.2rem)',
            lineHeight: 1.7,
            color: 'var(--text-muted)',
            maxWidth: 600,
          }}
        >
          Heirloom e-invitations and marriage memory keepsakes, woven with timeless Indian grace.
        </p>

        {/* Strictly One Primary + One Secondary CTA */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            marginBottom: 28,
          }}
        >
          <a
            href="#templates"
            className="btn-gold-shimmer"
            style={{
              padding: '14px 30px',
              borderRadius: 999,
              textDecoration: 'none',
              fontSize: '0.96rem',
            }}
          >
            Explore Templates
          </a>

          <a
            href="#demo"
            className="btn-outline-gold hero-breath-outline-btn"
            style={{
              padding: '14px 28px',
              borderRadius: 999,
              textDecoration: 'none',
              fontSize: '0.96rem',
              fontWeight: 600,
            }}
          >
            See Live Demo
          </a>
        </div>

        {/* Quiet Inclusivity Line */}
        <p
          className="hero-breath-subtext"
          style={{
            margin: 0,
            fontSize: '0.84rem',
            letterSpacing: '0.04em',
            color: 'var(--text-muted)',
            opacity: 0.9,
          }}
        >
          Crafted for Vasco da Gama &amp; South Goa celebrations · Bogmalo, Chicalim, Velsao &amp; beyond.
        </p>
      </div>

      {/* Minimal Scroll Indicator */}
      <a
        href="#templates"
        aria-label="Scroll down"
        className="hero-breath-subtext"
        style={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          textDecoration: 'none',
          color: 'var(--text-muted)',
          fontSize: '0.72rem',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          zIndex: 3,
        }}
      >
        <span>Scroll</span>
        <ArrowDown size={15} style={{ color: 'var(--gold)' }} />
      </a>

      {/* Responsive Sizing for Hero Lotus & Jhoomar Ornaments */}
      <style>{`
        .hero-lotus {
          width: 145px;
          height: 120px;
          opacity: 0.72;
        }
        .hero-jhoomar {
          width: 48px;
          height: 112px;
          opacity: 0.78;
        }
        @media (min-width: 768px) {
          .hero-lotus {
            width: 240px;
            height: 198px;
            opacity: 0.88;
          }
          .hero-jhoomar {
            width: 76px;
            height: 175px;
            opacity: 0.9;
          }
        }
        @media (max-width: 639px) {
          .hero-lotus-right {
            opacity: 0.45 !important;
          }
        }
      `}</style>
    </section>
  );
};
