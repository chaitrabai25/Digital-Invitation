import React, { useState, useEffect, useCallback } from 'react';
import { useReveal } from '../hooks/useReveal';
import { handleImageError } from '../utils/imageHelpers';

export default function GallerySection({
  gallery,
  isGuestMode,
  onOpenAddPhotos,
}) {
  const [ref, isVisible] = useReveal();
  const [storyIndex, setStoryIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const items = Array.isArray(gallery) ? gallery : [];
  const count = items.length;
  const activeIdx = count > 0 ? storyIndex % count : 0;
  const prevIdx = count > 1 ? (activeIdx - 1 + count) % count : null;
  const nextIdx = count > 1 ? (activeIdx + 1) % count : null;

  // Calm, gentle auto-advance every 4.5s (no dizzying fast scroll)
  useEffect(() => {
    if (!autoPlay || count <= 1 || lightboxIndex !== null) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setStoryIndex((prev) => (prev + 1) % count);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay, count, lightboxIndex]);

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
        <p className="section-kicker">Moments Together</p>
        <h2 className="section-title">Our Story</h2>
        <div className="diamond-divider" aria-hidden="true">
          <span className="diamond-divider__line" />
          <span className="diamond-divider__gem" />
          <span className="diamond-divider__line" />
        </div>

        {/* Layered 3D Royal Arch Card Deck */}
        {count > 0 && (
          <div className="story-deck">
            <div className="story-deck__stage">
              {/* Left peek card */}
              {prevIdx !== null && count > 2 && (
                <button
                  type="button"
                  className="story-deck__card story-deck__card--prev"
                  onClick={() => setStoryIndex(prevIdx)}
                  aria-label="Show previous story memory"
                >
                  <img
                    src={items[prevIdx].url}
                    alt={items[prevIdx].caption || 'Previous memory'}
                    className="story-deck__img"
                    onError={handleImageError}
                  />
                </button>
              )}

              {/* Right peek card */}
              {nextIdx !== null && (
                <button
                  type="button"
                  className="story-deck__card story-deck__card--next"
                  onClick={() => setStoryIndex(nextIdx)}
                  aria-label="Show next story memory"
                >
                  <img
                    src={items[nextIdx].url}
                    alt={items[nextIdx].caption || 'Next memory'}
                    className="story-deck__img"
                    onError={handleImageError}
                  />
                </button>
              )}

              {/* Active Center Arch Card */}
              <button
                type="button"
                key={items[activeIdx].id || activeIdx}
                className="story-deck__card story-deck__card--active"
                onClick={() => setLightboxIndex(activeIdx)}
                aria-label={`View full screen: ${items[activeIdx].caption || 'Our Story'}`}
              >
                <div className="story-deck__frame">
                  <img
                    src={items[activeIdx].url}
                    alt={items[activeIdx].caption || 'Our Story'}
                    className="story-deck__img story-deck__img--active"
                    onError={handleImageError}
                  />
                  <div className="story-deck__caption-bar">
                    <span className="story-deck__counter">
                      {String(activeIdx + 1).padStart(2, '0')} /{' '}
                      {String(count).padStart(2, '0')}
                    </span>
                    {items[activeIdx].caption && (
                      <p className="story-deck__caption">
                        {items[activeIdx].caption}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            </div>

            {/* Clean Dots + Controls */}
            {count > 1 && (
              <div className="story-deck__dots" role="tablist">
                {items.map((item, idx) => (
                  <button
                    key={item.id || idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    className={`story-deck__dot ${
                      idx === activeIdx ? 'story-deck__dot--active' : ''
                    }`}
                    onClick={() => setStoryIndex(idx)}
                    aria-label={`Go to photo ${idx + 1}`}
                  />
                ))}
              </div>
            )}

            <div className="story-controls">
              {count > 1 && (
                <>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() =>
                      setStoryIndex((prev) => (prev - 1 + count) % count)
                    }
                    aria-label="Previous photo"
                  >
                    &larr; Prev
                  </button>

                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => setAutoPlay((prev) => !prev)}
                  >
                    {autoPlay ? 'Pause' : 'Auto Play'}
                  </button>

                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => setStoryIndex((prev) => (prev + 1) % count)}
                    aria-label="Next photo"
                  >
                    Next &rarr;
                  </button>
                </>
              )}

              {!isGuestMode && onOpenAddPhotos && (
                <button
                  type="button"
                  className="btn btn--gold btn--sm"
                  onClick={onOpenAddPhotos}
                >
                  + Add Photos
                </button>
              )}
            </div>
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
