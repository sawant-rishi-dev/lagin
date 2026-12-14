import React from 'react';

interface WeddingBookBackdropProps {
  page: 'court' | 'haldi' | 'wedding' | 'studio';
}

const PAGE_CONFIG = {
  court: {
    src: '/images/book-court-marriage.jpg',
    wash: 'radial-gradient(ellipse at 18% 22%, rgba(235, 178, 186, 0.34), transparent 56%), radial-gradient(ellipse at 82% 28%, rgba(246, 206, 120, 0.28), transparent 54%), radial-gradient(ellipse at 50% 78%, rgba(226, 172, 168, 0.26), transparent 60%)',
    curve:
      'M80 120 C280 230, 220 460, 520 560 C780 650, 960 400, 1120 620',
  },
  haldi: {
    src: '/images/book-haldi.jpg',
    wash: 'radial-gradient(ellipse at 20% 30%, rgba(246, 204, 114, 0.3), transparent 56%), radial-gradient(ellipse at 82% 72%, rgba(235, 185, 190, 0.22), transparent 56%)',
    curve:
      'M1080 90 C840 240, 980 450, 620 540 C320 610, 180 420, 110 740',
  },
  wedding: {
    src: '/images/book-wedding.jpg',
    wash: 'radial-gradient(ellipse at 20% 28%, rgba(190, 212, 198, 0.26), transparent 55%), radial-gradient(ellipse at 82% 45%, rgba(238, 192, 184, 0.28), transparent 55%), radial-gradient(ellipse at 50% 82%, rgba(245, 200, 118, 0.3), transparent 58%)',
    curve:
      'M740 30 C610 180, 920 320, 1080 470 C1150 560, 440 520, 170 710 C100 770, 260 850, 540 890',
  },
  studio: {
    src: '',
    wash: 'radial-gradient(ellipse at 22% 28%, rgba(238, 192, 184, 0.32), transparent 56%), radial-gradient(ellipse at 78% 36%, rgba(245, 200, 118, 0.3), transparent 56%), radial-gradient(ellipse at 48% 82%, rgba(190, 212, 198, 0.28), transparent 58%)',
    curve:
      'M120 110 C320 260, 240 460, 580 520 C860 570, 940 330, 1100 660',
  },
};

export const WeddingBookBackdrop: React.FC<WeddingBookBackdropProps> = ({ page }) => {
  const cfg = PAGE_CONFIG[page];

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {/* Full-Page Soft Pastel Watercolour Wash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: cfg.wash,
        }}
      />

      {page === 'court' ? (
        /* Court Marriage: Proportioned, Feathered Full-Page Composition + Morning Sunbeams & Floral Sprays */
        <>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px 20px',
            }}
          >
            <img
              src={cfg.src}
              alt=""
              style={{
                width: 'min(96%, 820px)',
                height: 'min(90%, 760px)',
                objectFit: 'contain',
                opacity: 0.46,
                mixBlendMode: 'multiply',
                filter: 'saturate(0.95) contrast(0.97)',
                maskImage:
                  'radial-gradient(ellipse 76% 74% at 50% 50%, black 38%, rgba(0,0,0,0.55) 70%, transparent 96%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 74% at 50% 50%, black 38%, rgba(0,0,0,0.55) 70%, transparent 96%)',
              }}
            />
          </div>

          <svg
            viewBox="0 0 1200 900"
            fill="none"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: 0.45,
            }}
          >
            <defs>
              <linearGradient id="courtSunbeam" x1="0" y1="0" x2="720" y2="620" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFE8A8" stopOpacity="0.48" />
                <stop offset="65%" stopColor="#F8D290" stopOpacity="0.14" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <polygon points="0,0 320,0 820,760 440,860" fill="url(#courtSunbeam)" />
            <polygon points="0,80 180,0 560,640 240,780" fill="url(#courtSunbeam)" opacity="0.65" />

            <g opacity="0.55">
              <circle cx="1095" cy="95" r="24" fill="#E99CA6" fillOpacity="0.32" />
              <circle cx="1135" cy="130" r="18" fill="#F2C879" fillOpacity="0.34" />
              <circle cx="1055" cy="135" r="16" fill="#E99CA6" fillOpacity="0.28" />
              <path d="M1010 70 Q1080 110 1160 190" stroke="#7A947B" strokeWidth="1.5" opacity="0.55" />

              <circle cx="95" cy="795" r="26" fill="#E99CA6" fillOpacity="0.3" />
              <circle cx="145" cy="825" r="19" fill="#F2C879" fillOpacity="0.32" />
              <circle cx="70" cy="745" r="15" fill="#9BB39D" fillOpacity="0.32" />
              <path d="M40 860 Q110 800 185 755" stroke="#7A947B" strokeWidth="1.5" opacity="0.55" />
            </g>
          </svg>
        </>
      ) : page === 'studio' ? (
        /* Real Wedding Watercolour Imagery Spread (Marigold Garlands + Glowing Goa Mandap & Diyas) */
        <>
          <img
            src="/images/book-wedding.jpg"
            alt=""
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '64% 58%',
              opacity: 0.36,
              mixBlendMode: 'multiply',
              filter: 'saturate(0.95) hue-rotate(-8deg)',
              maskImage:
                'linear-gradient(180deg, transparent 0%, black 14%, black 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, black 14%, black 88%, transparent 100%)',
            }}
          />
          <img
            src="/images/book-haldi.jpg"
            alt=""
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '58%',
              objectFit: 'cover',
              objectPosition: 'center top',
              opacity: 0.28,
              mixBlendMode: 'multiply',
              maskImage:
                'linear-gradient(180deg, transparent 0%, black 22%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, black 22%, transparent 100%)',
            }}
          />
        </>
      ) : (
        /* Haldi & Coastal Wedding Full-Bleed Scenes */
        <img
          src={cfg.src}
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: page === 'wedding' ? 'center 62%' : 'center center',
            opacity: 0.42,
            mixBlendMode: 'multiply',
            filter: 'saturate(0.95) contrast(0.96)',
            maskImage:
              'linear-gradient(180deg, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(180deg, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        />
      )}

      {/* Subtle Outer Storybook Border & Winding Golden Thread */}
      <svg
        viewBox="0 0 1200 900"
        fill="none"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.24,
        }}
      >
        <rect
          x="24"
          y="18"
          width="1152"
          height="864"
          rx="16"
          stroke="var(--accent)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <path
          d={cfg.curve}
          stroke="var(--accent)"
          strokeWidth="1.6"
          strokeDasharray="5 7"
        />
      </svg>
    </div>
  );
};
