import React from 'react';

/**
 * Sacred Lord Ganesha golden motif set over a rotating mandala aura.
 * Used on the Opening Gates and at the auspicious start of the invitation.
 */
export default function GaneshaMotif({ size = 112, variant = 'light' }) {
  const strokeColor =
    variant === 'gold' ? 'var(--color-accent-light)' : 'var(--color-primary)';
  const accentFill =
    variant === 'gold' ? 'var(--color-accent)' : 'var(--color-accent-dark)';

  const petals = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <div
      className="ganesha-aura"
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    >
      {/* Rotating sacred mandala halo in the background */}
      <svg
        className="ganesha-aura__mandala"
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="80"
          cy="80"
          r="72"
          stroke="var(--color-accent)"
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.7"
        />
        <circle
          cx="80"
          cy="80"
          r="60"
          stroke="var(--color-accent-light)"
          strokeWidth="1.2"
          opacity="0.85"
        />
        {petals.map((deg) => (
          <path
            key={deg}
            d="M80 8 C84 18 84 26 80 34 C76 26 76 18 80 8 Z"
            fill="var(--color-accent)"
            fillOpacity="0.48"
            transform={`rotate(${deg} 80 80)`}
          />
        ))}
      </svg>

      {/* Stylized Royal Lord Ganesha Emblem */}
      <svg
        className="ganesha-aura__deity"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Mukut (Crown) */}
        <path
          d="M46 33 L60 13 L74 33 Z"
          fill={accentFill}
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M52 25 H68"
          stroke="var(--color-accent-light)"
          strokeWidth="1.5"
        />
        <circle cx="60" cy="11" r="2.8" fill="var(--color-accent-light)" />

        {/* Ears */}
        <path
          d="M42 40 C26 36 22 52 28 65 C33 74 42 70 44 62"
          fill="var(--color-accent-soft)"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M78 40 C94 36 98 52 92 65 C87 74 78 70 76 62"
          fill="var(--color-accent-soft)"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Forehead & Tilak */}
        <path
          d="M42 44 C42 32 78 32 78 44 C78 55 72 64 60 66 C48 64 42 55 42 44 Z"
          fill="var(--color-accent-soft)"
          stroke={strokeColor}
          strokeWidth="2.2"
        />
        <path
          d="M60 36 V44"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="60" cy="47" r="2" fill={accentFill} />

        {/* Eyes */}
        <path
          d="M49 50 Q52.5 47.5 56 50"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M64 50 Q67.5 47.5 71 50"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Curved Trunk */}
        <path
          d="M60 55 C60 67 61 76 53 82 C47 86 40 82 42 75"
          stroke={strokeColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M48 64 L44 69"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M72 64 L76 69"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Sacred Lotus Seat */}
        <path
          d="M36 92 Q60 104 84 92"
          stroke={accentFill}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M44 97 Q60 107 76 97"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
