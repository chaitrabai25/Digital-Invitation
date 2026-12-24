import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { handleImageError } from '../utils/imageHelpers';

function FloralAccent() {
  return (
    <svg
      className="event-card__floral"
      viewBox="0 0 64 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 12 Q18 2 32 12 Q46 22 60 12"
        stroke="var(--color-accent)"
        strokeWidth="1.2"
        fill="none"
      />
      <circle cx="32" cy="12" r="4" fill="var(--color-accent)" />
      <circle cx="20" cy="10" r="2.5" fill="var(--color-accent-light)" />
      <circle cx="44" cy="14" r="2.5" fill="var(--color-accent-light)" />
    </svg>
  );
}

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

        <div className="timeline">
          {events.map((ev, index) => (
            <article
              key={ev.id || index}
              className={`event-card ${
                ev.featured ? 'event-card--featured' : ''
              }`}
              style={{ transitionDelay: `${index * 0.08}s` }}
            >
              {ev.image && (
                <div className="event-card__media">
                  <img
                    className="event-card__img"
                    src={ev.image}
                    alt={ev.title}
                    loading="lazy"
                    onError={handleImageError}
                  />
                  <div className="event-card__media-scrim" aria-hidden="true" />
                  <div className="event-card__media-badges">
                    {ev.featured && (
                      <span className="event-card__badge">
                        &#10048; Muhurtham
                      </span>
                    )}
                    {ev.dressCode && (
                      <span className="event-card__dress">
                        {ev.dressCode}
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="event-card__body">
                {!ev.image && (
                  <div className="event-card__header">
                    {ev.featured && (
                      <span className="event-card__badge">Muhurtham</span>
                    )}
                    {ev.dressCode && (
                      <span className="event-card__dress">{ev.dressCode}</span>
                    )}
                  </div>
                )}

                <div className="event-card__title-row">
                  <h3 className="event-card__title">{ev.title}</h3>
                  <FloralAccent />
                </div>

                <div className="event-card__chips">
                  <span className="event-chip">&#10022; {ev.date}</span>
                  <span className="event-chip">&#9200; {ev.time}</span>
                  <span className="event-chip">&#10048; {ev.venue}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
