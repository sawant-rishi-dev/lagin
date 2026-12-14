import React, { useEffect, useRef, useState } from 'react';

export const ChariotCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const wheelLeftRef = useRef<SVGGElement | null>(null);
  const wheelRightRef = useRef<SVGGElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [facingRight, setFacingRight] = useState(false);

  const stateRef = useRef({
    lastX: -100,
    wheelDeg: 0,
    visible: false,
    hovering: false,
    facingRight: false,
  });

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!media.matches) return;

    const handleMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const s = stateRef.current;
      const dx = s.lastX === -100 ? 0 : clientX - s.lastX;
      s.lastX = clientX;

      if (Math.abs(dx) > 1.5) {
        const nextFacingRight = dx > 0;
        if (nextFacingRight !== s.facingRight) {
          s.facingRight = nextFacingRight;
          setFacingRight(nextFacingRight);
        }
        s.wheelDeg += dx * 3.2;
      }

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }
      if (wheelLeftRef.current) {
        wheelLeftRef.current.setAttribute('transform', `rotate(${s.wheelDeg} 46 76)`);
      }
      if (wheelRightRef.current) {
        wheelRightRef.current.setAttribute('transform', `rotate(${s.wheelDeg} 99 76)`);
      }

      const target = e.target as HTMLElement | null;
      const isClickable = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"], [role="tab"]'),
      );
      if (isClickable !== s.hovering) {
        s.hovering = isClickable;
        setHoveringInteractive(isClickable);
      }

      if (!s.visible) {
        s.visible = true;
        setVisible(true);
        document.body.classList.add('has-chariot-cursor');
      }
    };

    const handleLeave = () => {
      stateRef.current.visible = false;
      setVisible(false);
      document.body.classList.remove('has-chariot-cursor');
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.body.classList.remove('has-chariot-cursor');
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: -18,
        left: -26,
        width: 58,
        height: 44,
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: visible ? 1 : 0,
        willChange: 'transform',
        filter: hoveringInteractive
          ? 'drop-shadow(0 0 10px rgba(248, 200, 74, 0.85))'
          : 'drop-shadow(0 3px 6px rgba(40, 14, 10, 0.35))',
        transition: 'opacity 0.2s ease, filter 0.2s ease',
      }}
    >
      <svg
        viewBox="0 0 140 106"
        fill="none"
        style={{
          width: '100%',
          height: '100%',
          transform: `${facingRight ? 'scaleX(-1)' : 'scaleX(1)'} scale(${hoveringInteractive ? 1.14 : 1})`,
          transition: 'transform 0.18s ease',
        }}
      >
        {/* Front Golden Reins & Ring */}
        <path d="M2 23 L27 19" stroke="#F6A21E" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="29" cy="19" r="3.5" stroke="#FCE253" strokeWidth="2.2" fill="none" />

        {/* Arched Handrail Loop */}
        <path
          d="M52 38 C52 24 72 24 72 39"
          stroke="#FCE253"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Chariot Saffron Body Shell */}
        <path
          d="M27 21 L43 26 C49 28 53 38 61 40 C72 43 82 47 86 64 L21 64 C21 50 24 33 27 21 Z"
          fill="#E8801A"
          stroke="#FCE253"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Golden Sun Emblem on Front Prow */}
        <ellipse cx="22" cy="43" rx="4.8" ry="11" fill="#FDE653" stroke="#E59217" strokeWidth="1.2" />
        <path
          d="M24 32 C29 29 31 25 29 23 M26 36 C32 34 36 31 35 28 M27 42 C34 42 38 40 38 38 M26 48 C32 50 35 52 34 55 M24 53 C28 56 29 59 27 61"
          stroke="#FDE653"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* 4 Golden Paisley/Comma Drops on Body */}
        <path d="M40 31 C44 31 44 37 40 38 C39 36 40 34 38 33 Z" fill="#FDE653" />
        <path d="M51 39 C55 39 55 45 51 46 C50 44 51 42 49 41 Z" fill="#FDE653" />
        <path d="M62 45 C66 45 66 51 62 52 C61 50 62 48 60 47 Z" fill="#FDE653" />
        <path d="M72 51 C76 51 76 57 72 58 C71 56 72 54 70 53 Z" fill="#FDE653" />

        {/* Horizontal Chassis Beam & Front Tongue */}
        <rect x="4" y="64" width="122" height="6.5" rx="2" fill="#FCE253" />
        <rect x="14" y="70" width="106" height="3.5" fill="#B56516" />

        {/* Rear Wooden Step Ladder */}
        <path
          d="M122 68 L122 88 M130 68 L130 88 M118 76 L138 76 M118 83 L138 83"
          stroke="#8C4814"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Left Chariot Wheel (Spins Around Exact Axle 46,76) */}
        <g ref={wheelLeftRef}>
          <circle cx="46" cy="76" r="22" fill="#9E5114" />
          <circle cx="46" cy="76" r="19" fill="#E89020" stroke="#7A3C0C" strokeWidth="1.5" />
          <circle cx="46" cy="76" r="13.5" fill="#FFFDF6" fillOpacity="0.92" stroke="#9E5114" strokeWidth="1.6" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`wl-${i}`}
              x1="46"
              y1="62.5"
              x2="46"
              y2="89.5"
              stroke="#C97416"
              strokeWidth="1.6"
              transform={`rotate(${i * 15} 46 76)`}
            />
          ))}
          <circle cx="46" cy="76" r="4.5" fill="#F9CE40" stroke="#9E5114" strokeWidth="1.6" />
        </g>

        {/* Right Chariot Wheel (Spins Around Exact Axle 99,76) */}
        <g ref={wheelRightRef}>
          <circle cx="99" cy="76" r="22" fill="#9E5114" />
          <circle cx="99" cy="76" r="19" fill="#E89020" stroke="#7A3C0C" strokeWidth="1.5" />
          <circle cx="99" cy="76" r="13.5" fill="#FFFDF6" fillOpacity="0.92" stroke="#9E5114" strokeWidth="1.6" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`wr-${i}`}
              x1="99"
              y1="62.5"
              x2="99"
              y2="89.5"
              stroke="#C97416"
              strokeWidth="1.6"
              transform={`rotate(${i * 15} 99 76)`}
            />
          ))}
          <circle cx="99" cy="76" r="4.5" fill="#F9CE40" stroke="#9E5114" strokeWidth="1.6" />
        </g>
      </svg>
    </div>
  );
};
