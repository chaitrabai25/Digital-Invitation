import React from 'react';

/**
 * Ornate South Indian scalloped marigold & mango-leaf torana border rendered as inline SVG.
 */
export default function ToranaBorder({ position = 'top' }) {
  const scallops = [0, 60, 120, 180, 240, 300, 360, 420];

  return (
    <div
      className={`torana-wrap ${
        position === 'bottom' ? 'torana-wrap--bottom' : ''
      }`}
      aria-hidden="true"
    >
      <svg
        className="torana-svg"
        viewBox="0 0 480 62"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top royal accent band */}
        <rect x="0" y="0" width="480" height="8" fill="var(--color-primary)" />
        <line
          x1="0"
          y1="8"
          x2="480"
          y2="8"
          stroke="var(--color-accent-light)"
          strokeWidth="1.5"
        />

        {/* Repeating scalloped torana garlands, mango leaves & marigold buds */}
        {scallops.map((x) => {
          const mid = x + 30;
          return (
            <g key={x}>
              {/* Outer primary scallop arch */}
              <path
                d={`M ${x} 8 Q ${mid} 44 ${x + 60} 8`}
                fill="var(--color-primary-soft)"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
              />
              {/* Inner filigree arch */}
              <path
                d={`M ${x + 8} 8 Q ${mid} 32 ${x + 52} 8`}
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
              {/* Mango leaf drop */}
              <path
                d={`M ${mid} 25 C ${mid + 5} 31 ${mid + 5} 39 ${mid} 45 C ${mid - 5} 39 ${mid - 5} 31 ${mid} 25 Z`}
                fill="var(--color-primary)"
                stroke="var(--color-accent-light)"
                strokeWidth="0.9"
              />
              {/* Marigold rosette */}
              <circle
                cx={mid}
                cy="49"
                r="5.2"
                fill="var(--color-accent)"
                stroke="var(--color-primary-dark)"
                strokeWidth="0.9"
              />
              <circle cx={mid} cy="49" r="2" fill="var(--color-accent-light)" />
              {/* Connector bead at scallop seam */}
              {x > 0 && (
                <circle
                  cx={x}
                  cy="12"
                  r="3"
                  fill="var(--color-accent-light)"
                  stroke="var(--color-primary)"
                  strokeWidth="0.8"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
