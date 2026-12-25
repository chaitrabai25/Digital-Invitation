import React, { useState } from 'react';
import ToranaBorder from './ToranaBorder';
import GaneshaMotif from './GaneshaMotif';
import { useReveal } from '../hooks/useReveal';
import { handleImageError } from '../utils/imageHelpers';

function toFirstCap(value = '') {
  return String(value)
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export default function HeroSection({ config, onDateCelebrate }) {
  const [heroRef, heroVisible] = useReveal({ threshold: 0.05 });
  const [namesRef, namesVisible] = useReveal({ threshold: 0.15 });
  const [dateRef, dateVisible] = useReveal({ threshold: 0.18 });
  const [dateRevealed, setDateRevealed] = useState(false);

  const groomName = toFirstCap(config.groomFirstName);
  const brideName = toFirstCap(config.brideFirstName);

  const handleDateClick = (e) => {
    setDateRevealed(true);
    if (onDateCelebrate) {
      onDateCelebrate(e.clientX, e.clientY);
    }
    const calendarEl = document.getElementById('wedding-date-reveal');
    if (calendarEl) {
      window.setTimeout(() => {
        calendarEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 320);
    }
  };

  return (
    <section id="home" className="hero" ref={heroRef}>
      <ToranaBorder position="top" />

      {/* Compact Ganesha Invocation + Highlighted Hero Couple Photo in First Frame */}
      <div className={`reveal ${heroVisible ? 'reveal--visible' : ''}`}>
        <div className="hero__ganesha-banner hero__ganesha-banner--compact">
          <GaneshaMotif size={112} />
          <p className="hero__ganesha-mantra">
            {config.ganeshaMantra || '|| ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ ||'}
          </p>
        </div>

        <p className="hero__blessing">{config.blessing}</p>

        <div className="hero__arch-frame hero__arch-frame--highlight">
          <div className="hero__halo" aria-hidden="true" />
          <div className="hero__arch-inner">
            <img
              className="hero__photo hero__photo--animated"
              src={config.heroPhoto}
              alt={`${groomName} and ${brideName}`}
              onError={handleImageError}
            />
          </div>
        </div>
      </div>

      {/* Scroll-triggered clear Title-Case Royal Serif Names */}
      <div
        ref={namesRef}
        className={`hero__names-stage ${
          namesVisible ? 'hero__names-stage--visible' : ''
        }`}
      >
        <p className="hero__intro">{config.familyIntro}</p>

        <h1 className="hero__names-editorial">
          <span className="hero__name-groom">{groomName}</span>
          <span className="hero__amp-badge" aria-hidden="true">
            &amp;
          </span>
          <span className="hero__name-bride">{brideName}</span>
        </h1>

        <p className="hero__invite-line">{config.inviteLine}</p>
      </div>

      {/* Interactive Scroll-Revealed Save-the-Date Pill */}
      <div
        ref={dateRef}
        className={`hero__date-stage reveal ${
          dateVisible ? 'reveal--visible' : ''
        }`}
      >
        <button
          type="button"
          className={`hero__meta-pill hero__meta-pill--interactive ${
            dateRevealed ? 'hero__meta-pill--celebrated' : ''
          }`}
          onClick={handleDateClick}
          title="Tap to celebrate & reveal the sacred date"
        >
          <span className="hero__sparkle-icon" aria-hidden="true">
            &#10022;
          </span>
          <span>{config.displayDate}</span>
          <span className="hero__meta-dot" aria-hidden="true" />
          <span>{config.displayCity}</span>
          <span className="hero__sparkle-icon" aria-hidden="true">
            &#10022;
          </span>
        </button>
        <p className="hero__tap-hint">Tap the date for sparkles &amp; floral reveal</p>
      </div>
    </section>
  );
}
