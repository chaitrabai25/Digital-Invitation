import React, { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

export default function ThankYouSection({
  thankYou,
  groomFirstName,
  brideFirstName,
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

  return (
    <section className="band band--alt" ref={ref}>
      <div className={`reveal ${isVisible ? 'reveal--visible' : ''}`}>
        <div className="thankyou-card">
          <div className="thankyou-card__garland" aria-hidden="true">
            &#10048; &bull; &#10022; &bull; &#10048;
          </div>

          <p className="section-kicker">Heartfelt Gratitude</p>
          <h2 className="thankyou-card__title">
            {thankYou?.title || 'Thank You & Blessings'}
          </h2>

          <div className="diamond-divider" aria-hidden="true">
            <span className="diamond-divider__line" />
            <span className="diamond-divider__gem" />
            <span className="diamond-divider__line" />
          </div>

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
            className={`btn ${blessed ? 'btn--gold' : 'btn--primary'} btn--sm`}
            onClick={handleSendBlessings}
          >
            {blessed
              ? 'Blessings Received! ❀'
              : 'Shower Blessings & Flowers ❀'}
          </button>
        </div>
      </div>
    </section>
  );
}
