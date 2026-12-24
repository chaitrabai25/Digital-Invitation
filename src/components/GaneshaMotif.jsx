import React from 'react';
import ganeshaGoldImg from '../assets/ganesha-gold.jpg';

/**
 * Intricate rotating gold lace mandala circle framing the user's gold-foil
 * Lord Ganesha emblem (inspired by the uploaded reference artwork).
 */
export default function GaneshaMotif({ size = 180, onDark = false }) {
  const outerPetals = Array.from({ length: 24 }, (_, i) => i * 15);
  const innerScallops = Array.from({ length: 16 }, (_, i) => i * 22.5);

  return (
    <div
      className={`ganesha-aura ${onDark ? 'ganesha-aura--dark' : ''}`}
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    >
      {/* Rotating outer lace mandala circle */}
      <svg
        className="ganesha-aura__mandala"
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="mandalaGoldFade" cx="50%" cy="50%" r="50%">
            <stop offset="52%" stopColor="#FDF9F0" stopOpacity="0" />
            <stop offset="76%" stopColor="#C49A3E" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#946F20" stopOpacity="0.92" />
          </radialGradient>
        </defs>

        <circle
          cx="120"
          cy="120"
          r="102"
          stroke="#C49A3E"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <circle
          cx="120"
          cy="120"
          r="84"
          stroke="#D6B15E"
          strokeWidth="1"
          strokeDasharray="3 4"
          strokeOpacity="0.7"
        />
        <circle
          cx="120"
          cy="120"
          r="66"
          stroke="#C49A3E"
          strokeWidth="0.9"
          strokeOpacity="0.5"
        />

        {/* 24 intricate lotus-lace outer tips */}
        {outerPetals.map((deg) => (
          <g key={`o-${deg}`} transform={`rotate(${deg} 120 120)`}>
            <path
              d="M120 6 C124 14 128 20 120 26 C112 20 116 14 120 6 Z"
              fill="none"
              stroke="#C49A3E"
              strokeWidth="1.35"
            />
            <path
              d="M113 24 Q120 16 127 24"
              fill="none"
              stroke="#D8B362"
              strokeWidth="1.1"
            />
            <circle cx="120" cy="18" r="1.7" fill="#C49A3E" />
          </g>
        ))}

        {/* 16 inner filigree loops */}
        {innerScallops.map((deg) => (
          <g key={`i-${deg}`} transform={`rotate(${deg} 120 120)`}>
            <path
              d="M112 38 Q120 28 128 38"
              fill="none"
              stroke="#C49A3E"
              strokeWidth="1.1"
              strokeOpacity="0.75"
            />
            <circle
              cx="120"
              cy="44"
              r="2"
              fill="none"
              stroke="#C49A3E"
              strokeWidth="1"
              strokeOpacity="0.7"
            />
          </g>
        ))}
      </svg>

      {/* Soft ivory halo + gold Ganesha illustration */}
      <div className="ganesha-aura__medallion">
        <img
          src={ganeshaGoldImg}
          alt="Lord Ganesha"
          className="ganesha-aura__img"
        />
      </div>
    </div>
  );
}
