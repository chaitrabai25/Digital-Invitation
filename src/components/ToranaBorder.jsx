import React from 'react';

/**
 * Delicate miniature South Indian floral arch torana (top)
 * and upright royal lotus base frieze (bottom).
 */
export default function ToranaBorder({ position = 'top' }) {
  if (position === 'bottom') {
    const lotuses = [24, 72, 120, 168, 216, 264, 312, 360, 408, 456];
    return (
      <div className="torana-trim torana-trim--bottom" aria-hidden="true">
        <svg
          className="torana-svg"
          viewBox="0 0 480 42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="0"
            y1="8"
            x2="480"
            y2="8"
            stroke="var(--color-accent)"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          {lotuses.map((cx, i) => (
            <g key={cx}>
              {/* Upright miniature lotus motif */}
              <path
                d={`M${cx} 13 C${cx + 3.5} 18 ${cx + 3.5} 24 ${cx} 28 C${cx - 3.5} 24 ${cx - 3.5} 18 ${cx} 13 Z`}
                fill="var(--color-primary)"
                fillOpacity="0.88"
              />
              <path
                d={`M${cx - 1} 27 C${cx - 8} 24 ${cx - 9} 17 ${cx - 5} 15 C${cx - 3} 19 ${cx - 2} 23 ${cx - 1} 27 Z`}
                fill="var(--color-accent)"
                fillOpacity="0.82"
              />
              <path
                d={`M${cx + 1} 27 C${cx + 8} 24 ${cx + 9} 17 ${cx + 5} 15 C${cx + 3} 19 ${cx + 2} 23 ${cx + 1} 27 Z`}
                fill="var(--color-accent)"
                fillOpacity="0.82"
              />
              <circle cx={cx} cy="29" r="1.8" fill="var(--color-accent-dark)" />
              {i < lotuses.length - 1 && (
                <circle
                  cx={cx + 24}
                  cy="22"
                  r="2.2"
                  fill="var(--color-accent-light)"
                  stroke="var(--color-primary)"
                  strokeWidth="0.7"
                />
              )}
            </g>
          ))}
          <rect
            x="0"
            y="34"
            width="480"
            height="8"
            fill="var(--color-primary)"
          />
        </svg>
      </div>
    );
  }

  // Top: Delicate small-scale scalloped floral arcs (8 petite arcs across 480px)
  const arcs = [0, 60, 120, 180, 240, 300, 360, 420];

  return (
    <div className="torana-trim torana-trim--top" aria-hidden="true">
      <svg
        className="torana-svg"
        viewBox="0 0 480 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="miniMarigold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE28A" />
            <stop offset="55%" stopColor="#F2A922" />
            <stop offset="100%" stopColor="#C86D14" />
          </radialGradient>
          <radialGradient id="miniRose" cx="45%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#E65C7B" />
            <stop offset="65%" stopColor="#9E193E" />
            <stop offset="100%" stopColor="#5C0B22" />
          </radialGradient>
        </defs>

        {/* Top royal header rail */}
        <rect x="0" y="0" width="480" height="7" fill="var(--color-primary)" />
        <line
          x1="0"
          y1="7.5"
          x2="480"
          y2="7.5"
          stroke="var(--color-accent-light)"
          strokeWidth="1.2"
        />

        {arcs.map((x) => {
          const mid = x + 30;
          return (
            <g key={x}>
              {/* Outer delicate beaded arch */}
              <path
                d={`M ${x} 8 Q ${mid} 36 ${x + 60} 8`}
                stroke="var(--color-accent)"
                strokeWidth="1.2"
                fill="var(--color-primary-soft)"
                fillOpacity="0.45"
              />
              {/* Inner fine gold arc */}
              <path
                d={`M ${x + 7} 8 Q ${mid} 28 ${x + 53} 8`}
                stroke="var(--color-accent-light)"
                strokeWidth="0.9"
                strokeDasharray="2.2 2.2"
              />

              {/* Twin tiny green mango leaves */}
              <path
                d={`M ${mid - 1} 19 C ${mid - 7} 21 ${mid - 9} 26 ${mid - 5} 28 C ${mid - 2} 26 ${mid - 1} 23 ${mid - 1} 19 Z`}
                fill="#2E6B40"
              />
              <path
                d={`M ${mid + 1} 19 C ${mid + 7} 21 ${mid + 9} 26 ${mid + 5} 28 C ${mid + 2} 26 ${mid + 1} 23 ${mid + 1} 19 Z`}
                fill="#397D4C"
              />

              {/* Miniature jasmine side buds */}
              <circle cx={x + 15} cy="16" r="2.2" fill="#FFFDF7" stroke="#D9CFAF" strokeWidth="0.6" />
              <circle cx={x + 45} cy="16" r="2.2" fill="#FFFDF7" stroke="#D9CFAF" strokeWidth="0.6" />

              {/* Petite marigold blossom */}
              <circle cx={mid} cy="29" r="5" fill="url(#miniMarigold)" />
              <circle cx={mid} cy="29" r="2.1" fill="#FCE59B" fillOpacity="0.85" />

              {/* Tiny crimson rosebud drop */}
              <circle cx={mid} cy="38" r="3.2" fill="url(#miniRose)" />
              <circle cx={mid - 0.8} cy="37" r="1" fill="#F8A1B4" fillOpacity="0.7" />

              {/* Seam pearl & gold bead */}
              {x > 0 && (
                <g>
                  <circle cx={x} cy="11" r="2.6" fill="var(--color-accent-light)" stroke="var(--color-primary)" strokeWidth="0.7" />
                  <circle cx={x} cy="17" r="1.5" fill="#FFFDF7" />
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
