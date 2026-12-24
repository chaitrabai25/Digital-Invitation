import React, { useState, useEffect } from 'react';
import GaneshaMotif from './GaneshaMotif';

const PETAL_COLORS = ['#E6CA82', '#C49A3E', '#D96B27', '#F2B56B', '#8A1E45'];

function createPetals() {
  return Array.from({ length: 24 }, (_, idx) => ({
    id: idx,
    left: `${(idx * 4.2 + (idx % 3) * 2) % 98}%`,
    delay: `${(idx % 6) * 0.14}s`,
    duration: `${2.3 + (idx % 5) * 0.35}s`,
    driftX: `${(idx % 2 === 0 ? 1 : -1) * (25 + (idx % 4) * 18)}px`,
    spin: `${(idx % 2 === 0 ? 1 : -1) * (220 + idx * 14)}deg`,
    color: PETAL_COLORS[idx % PETAL_COLORS.length],
  }));
}

function CornerFiligree({ className }) {
  return (
    <svg
      className={`gate-corner ${className}`}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 74 V14 C4 8.5 8.5 4 14 4 H74"
        stroke="var(--color-accent-light)"
        strokeWidth="2"
      />
      <path
        d="M12 64 V18 C12 14.5 14.5 12 18 12 H64"
        stroke="var(--color-accent)"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <circle cx="14" cy="14" r="4" fill="var(--color-accent-light)" />
      <path
        d="M20 20 C26 14 34 14 38 20 C32 24 24 26 20 20 Z"
        fill="var(--color-accent)"
        fillOpacity="0.6"
      />
    </svg>
  );
}

/**
 * Royal double-door curtain overlay with monogram crest, Kannada blessing,
 * shimmering Open Invitation button, and drifting CSS flower petals on open.
 */
export default function OpeningGates({
  isOpen,
  onOpen,
  groomFirstName,
  brideFirstName,
  blessing,
}) {
  const [doorsHidden, setDoorsHidden] = useState(isOpen);
  const [showPetals, setShowPetals] = useState(false);
  const [petals] = useState(createPetals);

  useEffect(() => {
    if (!isOpen) {
      setDoorsHidden(false);
      setShowPetals(false);
      return undefined;
    }

    setShowPetals(true);
    const hideTimer = window.setTimeout(() => {
      setDoorsHidden(true);
    }, 1150);
    const petalTimer = window.setTimeout(() => {
      setShowPetals(false);
    }, 3800);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(petalTimer);
    };
  }, [isOpen]);

  const gInitial = (groomFirstName || 'A').trim().charAt(0).toUpperCase();
  const bInitial = (brideFirstName || 'M').trim().charAt(0).toUpperCase();

  return (
    <>
      {!doorsHidden && (
        <div
          className={`gates-overlay ${isOpen ? 'gates-overlay--open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Entrance"
        >
          <div className="gate-door gate-door--left">
            <CornerFiligree className="gate-corner--tl" />
            <CornerFiligree className="gate-corner--bl" />
          </div>

          <div className="gate-door gate-door--right">
            <CornerFiligree className="gate-corner--tr" />
            <CornerFiligree className="gate-corner--br" />
          </div>

          <div className="gates-center">
            <div className="gates-ganesha-wrap">
              <GaneshaMotif size={96} variant="gold" />
            </div>

            <p className="gates-blessing">{blessing || 'ಶುಭ ವಿವಾಹ'}</p>

            <div className="gates-monogram">
              <span className="gates-monogram__letters">
                {gInitial} &amp; {bInitial}
              </span>
            </div>

            <p className="gates-subtitle">
              {groomFirstName} &amp; {brideFirstName}
            </p>

            <button
              type="button"
              className="gates-open-btn"
              onClick={onOpen}
            >
              Open Invitation
            </button>
          </div>
        </div>
      )}

      {showPetals && (
        <div className="petals-layer" aria-hidden="true">
          {petals.map((petal) => (
            <span
              key={petal.id}
              className="petal"
              style={{
                left: petal.left,
                backgroundColor: petal.color,
                animationDelay: petal.delay,
                animationDuration: petal.duration,
                '--drift-x': petal.driftX,
                '--spin': petal.spin,
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}
