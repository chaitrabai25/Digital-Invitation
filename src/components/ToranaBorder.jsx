import React from 'react';

/**
 * Intricate antique-gold filigree lace torana with hanging temple jhumka drops (top)
 * and matching upright lotus & gold filigree frieze (bottom), harmonizing with
 * the gold-foil Ganesha mandala artwork.
 */
export default function ToranaBorder({ position = 'top' }) {
  if (position === 'bottom') {
    const motifs = [30, 90, 150, 210, 270, 330, 390, 450];
    return (
      <div className="torana-trim torana-trim--bottom" aria-hidden="true">
        <svg
          className="torana-svg"
          viewBox="0 0 480 46"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="goldFoilRail" x1="0" y1="0" x2="480" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#946F20" />
              <stop offset="25%" stopColor="#E6CA82" />
              <stop offset="50%" stopColor="#C49A3E" />
              <stop offset="75%" stopColor="#E6CA82" />
              <stop offset="100%" stopColor="#946F20" />
            </linearGradient>
          </defs>

          <line
            x1="0"
            y1="6"
            x2="480"
            y2="6"
            stroke="url(#goldFoilRail)"
            strokeWidth="1"
            strokeOpacity="0.6"
          />

          {motifs.map((cx, i) => (
            <g key={cx}>
              {/* Delicate fine-line blooming lotus */}
              <path
                d={`M${cx} 12 C${cx + 4} 18 ${cx + 4} 25 ${cx} 30 C${cx - 4} 25 ${cx - 4} 18 ${cx} 12 Z`}
                fill="var(--color-accent-soft)"
                stroke="#C49A3E"
                strokeWidth="1.15"
              />
              <path
                d={`M${cx - 1} 29 C${cx - 9} 26 ${cx - 11} 18 ${cx - 6} 15 C${cx - 3.5} 19 ${cx - 2} 24 ${cx - 1} 29 Z`}
                fill="none"
                stroke="#C49A3E"
                strokeWidth="1.1"
              />
              <path
                d={`M${cx + 1} 29 C${cx + 9} 26 ${cx + 11} 18 ${cx + 6} 15 C${cx + 3.5} 19 ${cx + 2} 24 ${cx + 1} 29 Z`}
                fill="none"
                stroke="#C49A3E"
                strokeWidth="1.1"
              />
              <path
                d={`M${cx - 13} 30 Q${cx} 33 ${cx + 13} 30`}
                stroke="#C49A3E"
                strokeWidth="1"
                strokeOpacity="0.7"
              />
              {i < motifs.length - 1 && (
                <path
                  d={`M${cx + 30} 20 L${cx + 33} 24 L${cx + 30} 28 L${cx + 27} 24 Z`}
                  fill="none"
                  stroke="#C49A3E"
                  strokeWidth="1"
                />
              )}
            </g>
          ))}

          <rect x="0" y="37" width="480" height="2" fill="url(#goldFoilRail)" />
          <rect x="0" y="39" width="480" height="7" fill="var(--color-primary)" />
        </svg>
      </div>
    );
  }

  // Top: Delicate fine-line gold filigree arches & temple jhumka drops
  const swags = [0, 60, 120, 180, 240, 300, 360, 420];

  return (
    <div className="torana-trim torana-trim--top" aria-hidden="true">
      <svg
        className="torana-svg"
        viewBox="0 0 480 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldFoilTop" x1="0" y1="0" x2="480" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#946F20" />
            <stop offset="25%" stopColor="#E6CA82" />
            <stop offset="50%" stopColor="#C49A3E" />
            <stop offset="75%" stopColor="#E6CA82" />
            <stop offset="100%" stopColor="#946F20" />
          </linearGradient>
        </defs>

        {/* Royal primary header band + gold foil edge */}
        <rect x="0" y="0" width="480" height="7" fill="var(--color-primary)" />
        <rect x="0" y="7" width="480" height="2" fill="url(#goldFoilTop)" />

        {swags.map((x) => {
          const mid = x + 30;
          return (
            <g key={x}>
              {/* Outer scalloped lace arch */}
              <path
                d={`M ${x} 9 Q ${mid} 32 ${x + 60} 9`}
                stroke="#C49A3E"
                strokeWidth="1.2"
                fill="var(--color-accent-soft)"
                fillOpacity="0.28"
              />
              {/* Inner dotted filigree swag */}
              <path
                d={`M ${x + 6} 9 Q ${mid} 25 ${x + 54} 9`}
                stroke="#B88E32"
                strokeWidth="0.9"
                strokeDasharray="2 2.5"
              />
              {/* Fine-line lotus crest inside arch */}
              <path
                d={`M ${mid} 14 C ${mid + 2.5} 18 ${mid + 2.5} 21 ${mid} 24 C ${mid - 2.5} 21 ${mid - 2.5} 18 ${mid} 14 Z`}
                fill="none"
                stroke="#B88E32"
                strokeWidth="0.95"
              />
              <path
                d={`M ${mid - 1} 23 C ${mid - 6} 21 ${mid - 7} 17 ${mid - 4} 16`}
                stroke="#C49A3E"
                strokeWidth="0.9"
              />
              <path
                d={`M ${mid + 1} 23 C ${mid + 6} 21 ${mid + 7} 17 ${mid + 4} 16`}
                stroke="#C49A3E"
                strokeWidth="0.9"
              />

              {/* Delicate hanging temple jhumka bell & pearl drop */}
              <line
                x1={mid}
                y1="25"
                x2={mid}
                y2="31"
                stroke="#C49A3E"
                strokeWidth="1"
              />
              <path
                d={`M ${mid - 4} 36 Q ${mid} 30 ${mid + 4} 36 Z`}
                fill="var(--color-primary)"
                stroke="#C49A3E"
                strokeWidth="1"
              />
              <circle cx={mid} cy="39.5" r="1.7" fill="#E6CA82" stroke="#946F20" strokeWidth="0.6" />

              {/* Seam filigree pearl */}
              {x > 0 && (
                <g>
                  <circle
                    cx={x}
                    cy="12"
                    r="2.4"
                    fill="#FDF9F0"
                    stroke="#C49A3E"
                    strokeWidth="1"
                  />
                  <line x1={x} y1="14.5" x2={x} y2="21" stroke="#C49A3E" strokeWidth="0.9" />
                  <circle cx={x} cy="22.5" r="1.5" fill="#C49A3E" />
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
