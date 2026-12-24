import React, { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { handleImageError } from '../utils/imageHelpers';

const VENUE_AMENITIES = [
  { label: 'Sacred Mandapa', detail: 'Traditional Kalyana Mantapa hall with floral stage' },
  { label: 'Valet Parking', detail: 'Complimentary guest parking at main entrance' },
  { label: 'Festive Dining', detail: 'Authentic South Indian plantain-leaf feast' },
];

export default function VenueSection({ venue, onDateCelebrate }) {
  const [ref, isVisible] = useReveal();
  const [copied, setCopied] = useState(false);
  const [activeAmenity, setActiveAmenity] = useState(0);

  const queryString = encodeURIComponent(
    `${venue.name ? `${venue.name}, ` : ''}${venue.address || venue.city || ''}`
  );

  const mapsHref =
    venue.googleMapsUrl && venue.googleMapsUrl.trim()
      ? venue.googleMapsUrl.trim()
      : `https://www.google.com/maps/search/?api=1&query=${queryString}`;

  const handleCopyAddress = async (e) => {
    const fullAddress = `${venue.name}\n${venue.address}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(fullAddress);
      } else {
        const temp = document.createElement('textarea');
        temp.value = fullAddress;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      if (onDateCelebrate) onDateCelebrate(e.clientX, e.clientY);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="venue" className="band" ref={ref}>
      <div className={`reveal ${isVisible ? 'reveal--visible' : ''}`}>
        <p className="section-kicker">Sacred Gathering</p>
        <h2 className="section-title">The Wedding Venue</h2>
        <div className="diamond-divider" aria-hidden="true">
          <span className="diamond-divider__line" />
          <span className="diamond-divider__gem" />
          <span className="diamond-divider__line" />
        </div>

        <div className="venue-showcase">
          <div className="venue-arch">
            <div className="venue-arch__inner">
              <img
                className="venue-arch__img hero__photo--animated"
                src={venue.photo}
                alt={venue.name}
                onError={handleImageError}
              />
              <span className="venue-arch__city-tag">{venue.city}</span>
            </div>
          </div>

          <div className="venue-details">
            <h3 className="venue-details__name">{venue.name}</h3>
            <p className="venue-details__address">{venue.address}</p>
          </div>

          {/* Interactive Venue Highlights */}
          <div className="venue-amenities">
            <div className="venue-amenities__tabs" role="tablist">
              {VENUE_AMENITIES.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  role="tab"
                  aria-selected={activeAmenity === idx}
                  className={`venue-amenity-pill ${
                    activeAmenity === idx ? 'venue-amenity-pill--active' : ''
                  }`}
                  onClick={() => setActiveAmenity(idx)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="venue-amenities__detail">
              {VENUE_AMENITIES[activeAmenity].detail}
            </p>
          </div>

          <div className="venue-actions">
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Open in Google Maps</span>
            </a>

            <button
              type="button"
              className="btn btn--outline"
              onClick={handleCopyAddress}
            >
              {copied ? 'Address Copied!' : 'Copy Address'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
