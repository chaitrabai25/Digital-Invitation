import React, { useState, useEffect, useCallback } from 'react';
import { useReveal } from '../hooks/useReveal';
import { handleImageError } from '../utils/imageHelpers';

export default function GallerySection({
  gallery,
  isGuestMode,
  onOpenAddPhotos,
}) {
  const [ref, isVisible] = useReveal();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const items = Array.isArray(gallery) ? gallery : [];
  const count = items.length;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || count === 0 ? null : (prev - 1 + count) % count
    );
  }, [count]);

  const showNextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || count === 0 ? null : (prev + 1) % count
    );
  }, [count]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrevLightbox();
      if (e.key === 'ArrowRight') showNextLightbox();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrevLightbox, showNextLightbox]);

  const currentLightboxPhoto =
    lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section id="photos" className="band band--alt" ref={ref}>
      <div className={`reveal ${isVisible ? 'reveal--visible' : ''}`}>
        <p className="section-kicker">Cherished Memories</p>
        <h2 className="section-title">Our Story</h2>
        <div className="diamond-divider" aria-hidden="true">
          <span className="diamond-divider__line" />
          <span className="diamond-divider__gem" />
          <span className="diamond-divider__line" />
        </div>

        {/* Non-cropping Royal Polaroid / Museum Mat Gallery showing all photos */}
        <div className="story-polaroid-grid">
          {items.map((photo, idx) => {
            const isFullWidth = idx === 0;
            const tiltClass =
              idx % 2 === 0
                ? 'story-polaroid--tilt-left'
                : 'story-polaroid--tilt-right';

            return (
              <button
                key={photo.id || idx}
                type="button"
                className={`story-polaroid ${
                  isFullWidth ? 'story-polaroid--lead' : tiltClass
                } reveal ${isVisible ? 'reveal--visible' : ''}`}
                style={{ transitionDelay: `${Math.min(idx * 0.08, 0.4)}s` }}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View photo ${idx + 1}: ${photo.caption || 'Our Story'}`}
              >
                <div className="story-polaroid__mat">
                  <img
                    src={photo.url}
                    alt={photo.caption || `Story moment ${idx + 1}`}
                    className="story-polaroid__img"
                    loading="lazy"
                    onError={handleImageError}
                  />
                  <span className="story-polaroid__expand" aria-hidden="true">
                    &#x26F6;
                  </span>
                </div>
                {photo.caption && (
                  <p className="story-polaroid__caption">{photo.caption}</p>
                )}
              </button>
            );
          })}
        </div>

        {!isGuestMode && onOpenAddPhotos && (
          <div className="story-add-bar">
            <button
              type="button"
              className="btn btn--gold btn--sm"
              onClick={onOpenAddPhotos}
            >
              + Add Multiple Photos to Our Story
            </button>
          </div>
        )}
      </div>

      {currentLightboxPhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Our Story Photo Lightbox"
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            &times;
          </button>

          <div
            className="lightbox__stage"
            onClick={(e) => e.stopPropagation()}
          >
            {count > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={showPrevLightbox}
                aria-label="Previous photo"
              >
                &#8249;
              </button>
            )}

            <img
              className="lightbox__img"
              src={currentLightboxPhoto.url}
              alt={currentLightboxPhoto.caption || 'Story preview'}
              onError={handleImageError}
            />

            {count > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={showNextLightbox}
                aria-label="Next photo"
              >
                &#8250;
              </button>
            )}
          </div>

          {currentLightboxPhoto.caption && (
            <p className="lightbox__caption">{currentLightboxPhoto.caption}</p>
          )}
          <p className="lightbox__counter">
            {lightboxIndex + 1} / {count}
          </p>
        </div>
      )}
    </section>
  );
}
