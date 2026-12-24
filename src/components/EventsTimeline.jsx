import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { handleImageError } from '../utils/imageHelpers';

export default function EventsTimeline({ events }) {
  const [ref, isVisible] = useReveal();

  return (
    <section id="events" className="band band--alt" ref={ref}>
      <div className={`reveal ${isVisible ? 'reveal--visible' : ''}`}>
        <p className="section-kicker">Sacred Rituals &amp; Festivities</p>
        <h2 className="section-title">Schedule of Celebrations</h2>
        <div className="diamond-divider" aria-hidden="true">
          <span className="diamond-divider__line" />
          <span className="diamond-divider__gem" />
          <span className="diamond-divider__line" />
        </div>

        <div className="editorial-events">
          {events.map((ev, index) => (
            <article
              key={ev.id || index}
              className={`lux-event ${
                ev.featured ? 'lux-event--featured' : ''
              }`}
            >
              {ev.image && (
                <div className="lux-event__media">
                  <img
                    className="lux-event__img"
                    src={ev.image}
                    alt={ev.title}
                    loading="lazy"
                    onError={handleImageError}
                  />
                  <div className="lux-event__scrim" aria-hidden="true" />
                  {ev.featured && (
                    <span className="lux-event__ribbon">
                      Muhurtham Highlight
                    </span>
                  )}
                </div>
              )}

              <div className="lux-event__body">
                {ev.dressCode && (
                  <p className="lux-event__attire">
                    Attire &middot; {ev.dressCode}
                  </p>
                )}

                <h3 className="lux-event__title">{ev.title}</h3>

                <div className="lux-event__rule" aria-hidden="true" />

                <div className="lux-event__grid">
                  <div className="lux-event__cell">
                    <span className="lux-event__label">Date &amp; Time</span>
                    <span className="lux-event__value">{ev.date}</span>
                    <span className="lux-event__sub">{ev.time}</span>
                  </div>

                  <div className="lux-event__cell">
                    <span className="lux-event__label">Venue</span>
                    <span className="lux-event__value">{ev.venue}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
