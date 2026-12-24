import React, { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { handleImageError } from '../utils/imageHelpers';

export default function VenueSection({ venue }) {
  const [ref, isVisible] = useReveal();
  const [copied, setCopied] = useState(false);
  const [showMapPreview, setShowMapPreview] = useState(false);

  const queryString = encodeURIComponent(
    `${venue.name ? `${venue.name}, ` : ''}${venue.address || venue.city || ''}`
  );

  const mapsHref =
    venue.googleMapsUrl && venue.googleMapsUrl.trim()
      ? venue.googleMapsUrl.trim()
      : `https://www.google.com/maps/search/?api=1&query=${queryString}`;

  const embedUrl = `https://maps.google.com/maps?q=${queryString}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const handleCopyAddress = async () => {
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
      window.setTimeout(() => setCopied(false), 2200);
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

        <div className="venue-arch">
          <div className="venue-arch__inner">
            <img
              className="venue-arch__img hero__photo--animated"
              src={venue.photo}
              alt={venue.name}
              onError={handleImageError}
            />
          </div>
        </div>

        <div className="venue-details">
          <h3 className="venue-details__name">{venue.name}</h3>
          <p className="venue-details__address">{venue.address}</p>
        </div>

        <div className="venue-actions">
          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            Open in Google Maps
          </a>

          <button
            type="button"
            className="btn btn--outline"
            onClick={handleCopyAddress}
          >
            {copied ? 'Copied!' : 'Copy Address'}
          </button>

          <button
            type="button"
            className="btn btn--outline"
            onClick={() => setShowMapPreview((prev) => !prev)}
          >
            {showMapPreview ? 'Hide Map' : 'Preview Map'}
          </button>
        </div>

        {showMapPreview && (
          <div className="venue-map-embed">
            <iframe
              title={`Map preview for ${venue.name}`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        )}
      </div>
    </section>
  );
}
