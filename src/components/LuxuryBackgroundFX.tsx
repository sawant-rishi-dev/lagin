import React from 'react';

const BOKEH_ORBS = [
  { top: '8%', left: '4%', size: 280, color: 'rgba(245, 196, 66, 0.22)', delay: '0s', dur: '12s' },
  { top: '24%', right: '3%', size: 320, color: 'rgba(205, 86, 110, 0.16)', delay: '2s', dur: '15s' },
  { top: '48%', left: '8%', size: 290, color: 'rgba(218, 165, 65, 0.18)', delay: '4s', dur: '13s' },
  { top: '68%', right: '6%', size: 340, color: 'rgba(184, 41, 47, 0.14)', delay: '1.5s', dur: '16s' },
  { top: '84%', left: '22%', size: 260, color: 'rgba(245, 196, 66, 0.18)', delay: '3s', dur: '14s' },
];

const FAIRY_SPARKLES = [
  { top: '7%', left: '14%', size: 6, delay: '0s' },
  { top: '14%', left: '86%', size: 5, delay: '0.8s' },
  { top: '23%', left: '24%', size: 7, delay: '1.6s' },
  { top: '31%', left: '74%', size: 5, delay: '2.2s' },
  { top: '43%', left: '11%', size: 6, delay: '0.5s' },
  { top: '56%', left: '89%', size: 7, delay: '1.9s' },
  { top: '67%', left: '17%', size: 5, delay: '2.8s' },
  { top: '78%', left: '81%', size: 6, delay: '1.1s' },
  { top: '89%', left: '34%', size: 6, delay: '2.1s' },
  { top: '92%', left: '65%', size: 5, delay: '0.3s' },
];

const RISING_EMBERS = [
  { left: '12%', size: 4, dur: '16s', delay: '0s' },
  { left: '29%', size: 5, dur: '20s', delay: '3s' },
  { left: '52%', size: 4, dur: '18s', delay: '1.5s' },
  { left: '71%', size: 5, dur: '22s', delay: '4.5s' },
  { left: '88%', size: 4, dur: '17s', delay: '2.2s' },
];

export const LuxuryBackgroundFX: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {/* Silk Champagne & Rose Aurora Glow */}
      <div className="silk-aurora" />

      {/* Subtle Royal Jali Diamond Lattice Watermark */}
      <div className="jali-lattice-overlay" />

      {/* Soft Candlelit Bokeh Orbs */}
      {BOKEH_ORBS.map((orb, idx) => (
        <div
          key={idx}
          className="bokeh-drift"
          style={{
            position: 'absolute',
            top: orb.top,
            left: orb.left,
            right: orb.right,
            width: orb.size,
            height: orb.size,
            borderRadius: '999px',
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 72%)`,
            filter: 'blur(22px)',
            animationDuration: orb.dur,
            animationDelay: orb.delay,
          }}
        />
      ))}

      {/* Twinkling Gold Fairy-Light Stars */}
      {FAIRY_SPARKLES.map((sp, idx) => (
        <span
          key={idx}
          className="fairy-twinkle"
          style={{
            position: 'absolute',
            top: sp.top,
            left: sp.left,
            width: sp.size,
            height: sp.size,
            borderRadius: '999px',
            background: '#FFF2C6',
            boxShadow: '0 0 14px 4px rgba(235, 192, 92, 0.65)',
            animationDelay: sp.delay,
          }}
        />
      ))}

      {/* Rising Golden Stardust Embers */}
      {RISING_EMBERS.map((em, idx) => (
        <span
          key={idx}
          className="floating-petal"
          style={{
            left: em.left,
            width: em.size,
            height: em.size,
            borderRadius: '999px',
            background: 'radial-gradient(circle, #FFF6D6 0%, var(--gold) 80%)',
            boxShadow: '0 0 10px 2px rgba(212, 168, 79, 0.6)',
            animationDuration: em.dur,
            animationDelay: em.delay,
            opacity: 0.65,
          }}
        />
      ))}

      {/* Top-Left Paisley / Filigree Corner Ornament */}
      <svg
        viewBox="0 0 260 260"
        fill="none"
        style={{
          position: 'absolute',
          top: -16,
          left: -16,
          width: 240,
          height: 240,
          color: 'var(--accent)',
          opacity: 0.16,
        }}
      >
        <path
          d="M20 20C90 20 140 60 150 130C90 120 45 85 20 20Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M20 20C20 100 65 160 140 175C120 105 80 55 20 20Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="88" cy="88" r="36" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="88" cy="88" r="10" fill="currentColor" fillOpacity="0.28" />
      </svg>

      {/* Top-Right Mirror Filigree Corner Ornament */}
      <svg
        viewBox="0 0 260 260"
        fill="none"
        style={{
          position: 'absolute',
          top: -16,
          right: -16,
          width: 240,
          height: 240,
          color: 'var(--accent)',
          opacity: 0.16,
          transform: 'scaleX(-1)',
        }}
      >
        <path
          d="M20 20C90 20 140 60 150 130C90 120 45 85 20 20Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M20 20C20 100 65 160 140 175C120 105 80 55 20 20Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="88" cy="88" r="36" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="88" cy="88" r="10" fill="currentColor" fillOpacity="0.28" />
      </svg>

      {/* Bottom-Right Mandala Corner Filigree */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        className="spin-slow"
        style={{
          position: 'absolute',
          bottom: -110,
          right: -110,
          width: 340,
          height: 340,
          color: 'var(--accent)',
          opacity: 0.15,
        }}
      >
        <circle cx="160" cy="160" r="140" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="160" cy="160" r="104" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="160" cy="160" r="68" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 30} 160 160)`}
            d="M160 20C172 60 172 95 160 120C148 95 148 60 160 20Z"
            stroke="currentColor"
            strokeWidth="0.9"
          />
        ))}
      </svg>
    </div>
  );
};

export const FestiveToranGarland: React.FC = () => (
  <svg
    viewBox="0 0 1200 72"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: 64,
      pointerEvents: 'none',
      zIndex: 2,
      opacity: 0.85,
    }}
  >
    <path
      d="M0 4 Q150 60 300 6 Q450 60 600 6 Q750 60 900 6 Q1050 60 1200 4"
      stroke="var(--gold)"
      strokeWidth="1.4"
      strokeDasharray="4 4"
    />
    <path
      d="M0 10 Q150 48 300 12 Q450 48 600 12 Q750 48 900 12 Q1050 48 1200 10"
      stroke="var(--secondary)"
      strokeWidth="0.9"
      opacity="0.55"
    />
    {[75, 150, 225, 375, 450, 525, 675, 750, 825, 975, 1050, 1125].map((x, idx) => {
      const y = idx % 3 === 1 ? 46 : 32;
      return (
        <g key={x}>
          <line x1={x} y1={y - 10} x2={x} y2={y + 8} stroke="var(--gold)" strokeWidth="0.9" opacity="0.75" />
          <circle cx={x} cy={y + 11} r={idx % 2 === 0 ? 4 : 3} fill="var(--gold)" opacity="0.9" />
        </g>
      );
    })}
  </svg>
);

export const BloomingLotusArt: React.FC<{
  side: 'left' | 'right';
}> = ({ side }) => (
  <div
    aria-hidden="true"
    className={`hero-lotus hero-lotus-${side}`}
    style={{
      position: 'absolute',
      bottom: '3%',
      left: side === 'left' ? '2%' : undefined,
      right: side === 'right' ? '2%' : undefined,
      pointerEvents: 'none',
      zIndex: 2,
    }}
  >
    <svg viewBox="0 0 200 165" fill="none" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id={`lotusPetal-${side}`} x1="100" y1="24" x2="100" y2="135" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5CE" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#F8C87A" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#E67A89" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* Outer Left & Right Breathing Petals */}
      <path
        className="lotus-outer-l"
        d="M100 132 C62 128 24 108 18 76 C46 78 78 96 100 132 Z"
        fill={`url(#lotusPetal-${side})`}
        stroke="#FFF4CC"
        strokeWidth="2.1"
      />
      <path
        className="lotus-outer-r"
        d="M100 132 C138 128 176 108 182 76 C154 78 122 96 100 132 Z"
        fill={`url(#lotusPetal-${side})`}
        stroke="#FFF4CC"
        strokeWidth="2.1"
      />

      {/* Mid Left & Right Swaying Petals */}
      <path
        className="lotus-petal-l"
        d="M100 132 C66 118 42 86 44 50 C70 62 90 92 100 132 Z"
        fill={`url(#lotusPetal-${side})`}
        stroke="#FFF8DC"
        strokeWidth="2.2"
      />
      <path
        className="lotus-petal-r"
        d="M100 132 C134 118 158 86 156 50 C130 62 110 92 100 132 Z"
        fill={`url(#lotusPetal-${side})`}
        stroke="#FFF8DC"
        strokeWidth="2.2"
      />

      {/* Inner Left & Right Petals */}
      <path
        className="lotus-petal-l"
        d="M100 132 C76 108 68 74 74 40 C90 58 98 92 100 132 Z"
        fill={`url(#lotusPetal-${side})`}
        stroke="#FFFCEB"
        strokeWidth="2.2"
      />
      <path
        className="lotus-petal-r"
        d="M100 132 C124 108 132 74 126 40 C110 58 102 92 100 132 Z"
        fill={`url(#lotusPetal-${side})`}
        stroke="#FFFCEB"
        strokeWidth="2.2"
      />

      {/* Central Crown Lotus Petal */}
      <path
        className="lotus-center"
        d="M100 132 C82 96 84 56 100 24 C116 56 118 96 100 132 Z"
        fill={`url(#lotusPetal-${side})`}
        stroke="#FFFFFF"
        strokeWidth="2.4"
      />

      {/* Luminous Golden Stamen Crown & Water Ripples */}
      <circle cx="100" cy="128" r="6" fill="#FFF6CE" />
      <ellipse
        className="lotus-ripple"
        cx="100"
        cy="141"
        rx="58"
        ry="6"
        stroke="#FFE8A6"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <ellipse
        className="lotus-ripple"
        cx="100"
        cy="149"
        rx="82"
        ry="7"
        stroke="#FFE8A6"
        strokeWidth="0.9"
        opacity="0.7"
      />
    </svg>
  </div>
);

export const HangingJhoomar: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <div
    aria-hidden="true"
    className="jhoomar-sway hero-jhoomar"
    style={{
      position: 'absolute',
      top: 12,
      left: side === 'left' ? '5%' : undefined,
      right: side === 'right' ? '5%' : undefined,
      pointerEvents: 'none',
      zIndex: 2,
      animationDelay: side === 'right' ? '1.6s' : '0s',
    }}
  >
    <svg viewBox="0 0 80 185" fill="none" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id={`diyaGlow-${side}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#E6B24C" stopOpacity="0.45" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      {/* Golden Chain */}
      <line x1="40" y1="0" x2="40" y2="54" stroke="var(--gold)" strokeWidth="1.3" strokeDasharray="3 2" />
      <circle cx="40" cy="57" r="4" stroke="var(--gold)" strokeWidth="1.3" fill="#FBE5A4" />
      {/* Filigree Canopy Dome */}
      <path
        d="M16 92 C16 74 28 65 40 61 C52 65 64 74 64 92 Z"
        stroke="var(--gold)"
        strokeWidth="1.4"
        fill="rgba(212, 168, 79, 0.14)"
      />
      <path d="M22 92 L40 120 L58 92" stroke="var(--gold)" strokeWidth="1.2" fill="rgba(245, 212, 130, 0.12)" />
      {/* Warm Inner Candle Flame */}
      <circle cx="40" cy="96" r="18" fill={`url(#diyaGlow-${side})`} />
      <path d="M40 85 C44 91 44 97 40 101 C36 97 36 91 40 85 Z" fill="#FFF7D6" />
      {/* Hanging Pearl Tassels */}
      <line x1="22" y1="92" x2="22" y2="122" stroke="var(--gold)" strokeWidth="0.9" />
      <circle cx="22" cy="125" r="2.3" fill="#F8E1A0" />
      <line x1="58" y1="92" x2="58" y2="122" stroke="var(--gold)" strokeWidth="0.9" />
      <circle cx="58" cy="125" r="2.3" fill="#F8E1A0" />
      <line x1="40" y1="120" x2="40" y2="152" stroke="var(--gold)" strokeWidth="1" />
      <path d="M40 152 L44 160 L40 168 L36 160 Z" fill="var(--gold)" />
    </svg>
  </div>
);

export const HeroPalaceArchBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 900 620"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    className="hero-mandala-breath"
    style={{
      position: 'absolute',
      inset: '18px auto',
      left: '50%',
      transform: 'translateX(-50%)',
      width: 'min(94vw, 980px)',
      height: 'calc(100% - 36px)',
      pointerEvents: 'none',
      zIndex: 2,
    }}
  >
    {/* Cusped Royal Palace Arch */}
    <path
      d="M44 604 V196 C44 146 95 118 148 96 C205 72 260 44 335 28 C395 16 432 8 450 4 C468 8 505 16 565 28 C640 44 695 72 752 96 C805 118 856 146 856 196 V604"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M58 604 V202 C58 156 106 130 158 109 C212 87 266 60 338 44 C396 32 432 24 450 18 C468 24 504 32 562 44 C634 60 688 87 742 109 C794 130 842 156 842 202 V604"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeDasharray="4 4"
    />
  </svg>
);
