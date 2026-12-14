import React from 'react';
import { WeddingMoodId } from '../data/themes';

export const BrandLogoMark: React.FC<{ size?: number }> = ({ size = 34 }) => (
  <img
    src="/lagin-logo.svg"
    alt="Lagin logo"
    width={size}
    height={size}
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.28),
      display: 'block',
      objectFit: 'contain',
      flexShrink: 0,
      boxShadow: '0 4px 12px rgba(107, 20, 38, 0.25)',
    }}
  />
);

export const MoodEmblem: React.FC<{ moodId: WeddingMoodId; className?: string }> = ({
  moodId,
  className = 'w-8 h-8',
}) => {
  switch (moodId) {
    case 'darbar':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
          <path
            d="M20 9L23.5 16.5L31 20L23.5 23.5L20 31L16.5 23.5L9 20L16.5 16.5L20 9Z"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="currentColor"
            fillOpacity="0.16"
          />
        </svg>
      );
    case 'mahal':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
          <path
            d="M12 28V18C12 14.5 16 12 20 9.5C24 12 28 14.5 28 18V28H12Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="20" cy="20" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'rosewood':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
          <path
            d="M20 28C20 28 11 22.5 11 16.5C11 13.8 13.2 11.8 15.8 11.8C17.6 11.8 19.2 12.8 20 14.2C20.8 12.8 22.4 11.8 24.2 11.8C26.8 11.8 29 13.8 29 16.5C29 22.5 20 28 20 28Z"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="currentColor"
            fillOpacity="0.14"
          />
        </svg>
      );
    case 'kesari':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
          <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M20 9V12M20 28V31M9 20H12M28 20H31"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'terracotta':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
          <circle cx="16.5" cy="20" r="5.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="23.5" cy="20" r="5.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
  }
};

export const MandalaDivider: React.FC<{ variant?: 'mandala' | 'arabesque' | 'lace' }> = ({
  variant = 'mandala',
}) => (
  <div className="mandala-divider" aria-hidden="true">
    <span className="mandala-line" />
    <svg viewBox="0 0 120 36" className="mandala-center-svg" fill="none">
      {variant === 'mandala' && (
        <>
          <circle cx="60" cy="18" r="12" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <path
            d="M60 4L64 14L74 18L64 22L60 32L56 22L46 18L56 14L60 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <circle cx="60" cy="18" r="3" fill="currentColor" />
          <circle cx="32" cy="18" r="2" fill="currentColor" opacity="0.65" />
          <circle cx="88" cy="18" r="2" fill="currentColor" opacity="0.65" />
        </>
      )}
      {variant === 'arabesque' && (
        <>
          <path
            d="M18 18C28 8 42 8 60 18C78 28 92 28 102 18C92 8 78 8 60 18C42 28 28 28 18 18Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="60" cy="18" r="3.5" fill="currentColor" />
        </>
      )}
      {variant === 'lace' && (
        <>
          <path
            d="M24 18Q36 6 48 18T72 18T96 18"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M24 18Q36 30 48 18T72 18T96 18"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.55"
          />
          <circle cx="60" cy="18" r="2.6" fill="currentColor" />
        </>
      )}
    </svg>
    <span className="mandala-line" />
  </div>
);

export const HeritageArchFrame: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 300 420"
    fill="none"
    preserveAspectRatio="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    {/* Cusped Mughal / Rajasthani Jharokha Arch */}
    <path
      d="M20 408V145C20 112 45 96 64 82C84 68 95 45 118 32C132 24 142 16 150 10C158 16 168 24 182 32C205 45 216 68 236 82C255 96 280 112 280 145V408H20Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeOpacity="0.65"
    />
    <path
      d="M28 400V148C28 119 51 104 69 91C88 77 99 55 120 43C133 35 143 27 150 21C157 27 167 35 180 43C201 55 212 77 231 91C249 104 272 119 272 148V400H28Z"
      stroke="currentColor"
      strokeWidth="0.7"
      strokeDasharray="3 3"
      strokeOpacity="0.5"
    />
  </svg>
);

export const MandalaBackdropSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 600 600" fill="none" className={className} aria-hidden="true">
    <g stroke="currentColor" strokeOpacity="0.44">
      {/* Outer Carved Tyre & Beaded Rim Rings */}
      <circle cx="300" cy="300" r="276" strokeWidth="2.2" />
      <circle cx="300" cy="300" r="269" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="300" cy="300" r="244" strokeWidth="2" />
      <circle cx="300" cy="300" r="236" strokeWidth="0.9" />

      {/* 32 Carved Rim Medallions / Rosettes Along Outer Tyre */}
      {Array.from({ length: 32 }).map((_, idx) => {
        const angle = (idx * 360) / 32;
        return (
          <g key={`rim-${idx}`} transform={`rotate(${angle} 300 300)`}>
            <circle cx="300" cy="43.5" r="7.5" strokeWidth="1" />
            <circle cx="300" cy="43.5" r="2.6" fill="currentColor" fillOpacity="0.35" stroke="none" />
          </g>
        );
      })}

      {/* 8 Major Carved Broad Spokes With Diamond Medallion Nodes */}
      {Array.from({ length: 8 }).map((_, idx) => {
        const angle = idx * 45;
        return (
          <g key={`major-${idx}`} transform={`rotate(${angle} 300 300)`}>
            {/* Spoke Outer Silhouette (hub -> diamond node -> flared rim base) */}
            <path
              d="M291 242 L287 205 L278 175 L290 142 L292 84 L283 64 L317 64 L308 84 L310 142 L322 175 L313 205 L309 242 Z"
              strokeWidth="1.4"
              fill="currentColor"
              fillOpacity="0.06"
            />
            {/* Inner Spoke Ribbing */}
            <path
              d="M296 240 L295 192 M304 240 L305 192 M296 156 L297 72 M304 156 L303 72"
              strokeWidth="0.85"
              strokeOpacity="0.7"
            />
            {/* Central Carved Diamond & Circular Medallion Inside Each Major Spoke */}
            <path
              d="M300 151 L317 174 L300 197 L283 174 Z"
              strokeWidth="1.2"
              fill="currentColor"
              fillOpacity="0.08"
            />
            <circle cx="300" cy="174" r="10.5" strokeWidth="1.2" />
            <circle cx="300" cy="174" r="4" fill="currentColor" fillOpacity="0.38" stroke="none" />
            {/* Small Outer Protruding Axle Finial */}
            <path d="M292 24 L300 15 L308 24" strokeWidth="1.3" />
          </g>
        );
      })}

      {/* 8 Alternating Minor Beaded Spindle Spokes */}
      {Array.from({ length: 8 }).map((_, idx) => {
        const angle = idx * 45 + 22.5;
        return (
          <g key={`minor-${idx}`} transform={`rotate(${angle} 300 300)`}>
            <line x1="298" y1="242" x2="298.5" y2="64" strokeWidth="1.15" />
            <line x1="302" y1="242" x2="301.5" y2="64" strokeWidth="1.15" />
            {/* Turned Bead Rings Along Thin Spoke */}
            <circle cx="300" cy="212" r="4.2" strokeWidth="1.1" fill="currentColor" fillOpacity="0.14" />
            <circle cx="300" cy="164" r="3.6" strokeWidth="1.1" fill="currentColor" fillOpacity="0.14" />
            <circle cx="300" cy="118" r="4.2" strokeWidth="1.1" fill="currentColor" fillOpacity="0.14" />
            <circle cx="300" cy="76" r="5" strokeWidth="1.1" />
          </g>
        );
      })}

      {/* Sculpted Central Axle Hub & Lotus Petals */}
      <circle cx="300" cy="300" r="58" strokeWidth="2" fill="currentColor" fillOpacity="0.06" />
      <circle cx="300" cy="300" r="46" strokeWidth="1.2" strokeDasharray="3 3" />
      {Array.from({ length: 16 }).map((_, idx) => {
        const angle = idx * 22.5;
        return (
          <path
            key={`hub-${idx}`}
            transform={`rotate(${angle} 300 300)`}
            d="M295 256 C297 248 303 248 305 256 L302 266 L298 266 Z"
            strokeWidth="1"
            fill="currentColor"
            fillOpacity="0.15"
          />
        );
      })}
      <circle cx="300" cy="300" r="32" strokeWidth="1.8" />
      <circle cx="300" cy="300" r="20" strokeWidth="1.3" strokeDasharray="2 3" />
      <circle cx="300" cy="300" r="9" strokeWidth="1.5" fill="currentColor" fillOpacity="0.3" />
    </g>
  </svg>
);
