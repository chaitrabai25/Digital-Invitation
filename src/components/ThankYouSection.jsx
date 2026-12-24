import React, { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { handleImageError } from '../utils/imageHelpers';

export default function ThankYouSection({
  thankYou,
  groomFirstName,
  brideFirstName,
  heroPhoto,
  onDateCelebrate,
}) {
  const [ref, isVisible] = useReveal();
  const [blessed, setBlessed] = useState(false);

  const handleSendBlessings = (e) => {
    setBlessed(true);
    if (onDateCelebrate) {
      onDateCelebrate(e.clientX, e.clientY);
    }
  };

  const photoUrl = thankYou?.photo || heroPhoto;

  return (
    <section className="band band--alt" ref={ref}>
      <div className={`reveal ${isVisible ? 'reveal--visible' : ''}`}>
        <div className="thankyou-card">
          <p className="section-kicker">Heartfelt Gratitude</p>
          <h2 className="thankyou-card__title">
            {thankYou?.title || 'Thank You & Blessings'}
          </h2>

          <div className="diamond-divider" aria-hidden="true">
            <span className="diamond-divider__line" />
            <span className="diamond-divider__gem" />
            <span className="diamond-divider__line" />
          </div>

          {photoUrl && (
            <div className="thankyou-card__photo-frame">
              <div className="thankyou-card__photo-inner">
                <img
                  className="thankyou-card__photo hero__photo--animated"
                  src={photoUrl}
                  alt={`${groomFirstName} and ${brideFirstName}`}
                  loading="lazy"
                  onError={handleImageError}
                />
              </div>
            </div>
          )}

          <p className="thankyou-card__message">
            {thankYou?.message ||
              'Your gracious presence and heartfelt blessings make our celebration truly special.'}
          </p>

          <p className="thankyou-card__signoff">
            {thankYou?.signOff ||
              `With warmth & gratitude, ${groomFirstName}, ${brideFirstName} & Families`}
          </p>

          <button
            type="button"
            className={`btn ${blessed ? 'btn--gold' : 'btn--primary'}`}
            onClick={handleSendBlessings}
          >
            {blessed ? 'Blessings Received!' : 'Send Blessings & Flowers'}
          </button>
        </div>
      </div>
    </section>
  );
}
