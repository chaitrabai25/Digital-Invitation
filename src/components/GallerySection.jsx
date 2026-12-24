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
  const safeStoryIndex = items.length > 0 ? storyIndex % items.length : 0;
  const activeStoryPhoto = items[safeStoryIndex] || null;

  // Auto-advance spotlight slides one by one
  useEffect(() => {
    if (!autoPlay || items.length <= 1 || lightboxIndex !== null) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setStoryIndex((prev) => (prev + 1) % items.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoPlay, items.length, lightboxIndex]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || items.length === 0
        ? null
        : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || items.length === 0 ? null : (prev + 1) % items.length
    );
  }, [items.length]);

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

  // Duplicate items for seamless continuous left-scrolling marquee
  const marqueeItems =
    items.length > 0 ? [...items, ...items] : [];

  return (
    <section id="photos" className="band band--alt" ref={ref}>
      <div className={`reveal ${isVisible ? 'reveal--visible' : ''}`}>
        <p className="section-kicker">Chapter By Chapter</p>
        <h2 className="section-title">Our Story</h2>
        <div className="diamond-divider" aria-hidden="true">
          <span className="diamond-divider__line" />
          <span className="diamond-divider__gem" />
          <span className="diamond-divider__line" />
        </div>

        {/* Animated One-by-One Spotlight Stage */}
        {activeStoryPhoto && (
          <div className="story-stage">
            <div className="story-stage__arch">
              <button
                type="button"
                className="story-stage__image-btn"
                onClick={() => setLightboxIndex(safeStoryIndex)}
                aria-label="Open current story photo full screen"
              >
                <img
                  key={activeStoryPhoto.id || safeStoryIndex}
                  className="story-stage__img"
                  src={activeStoryPhoto.url}
                  alt={activeStoryPhoto.caption || 'Our Story moment'}
                  onError={handleImageError}
                />
              </button>

              <div className="story-stage__overlay">
                <span className="story-stage__step">
                  {String(safeStoryIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
                {activeStoryPhoto.caption && (
                  <p className="story-stage__caption">
                    {activeStoryPhoto.caption}
                  </p>
                )}
              </div>

              {autoPlay && items.length > 1 && (
                <div
                  key={`bar-${safeStoryIndex}`}
                  className="story-stage__progress"
                  aria-hidden="true"
                />
              )}
            </div>

            <div className="story-controls">
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() =>
                      setStoryIndex(
                        (prev) => (prev - 1 + items.length) % items.length
                      )
                    }
                    aria-label="Previous story photo"
                  >
                    &larr; Prev
                  </button>

                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => setAutoPlay((prev) => !prev)}
                  >
                    {autoPlay ? 'Pause' : 'Play'}
                  </button>

                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() =>
                      setStoryIndex((prev) => (prev + 1) % items.length)
                    }
                    aria-label="Next story photo"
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

        {/* Automatic Smooth Left-Scrolling Animated Photo Reel */}
        {marqueeItems.length > 0 && (
          <div
            className="story-marquee"
            aria-label="Animated scrolling photo gallery"
          >
            <div
              className={`story-marquee__track ${
                autoPlay ? '' : 'story-marquee__track--paused'
              }`}
              style={{
                '--marquee-duration': `${Math.max(items.length * 4.2, 16)}s`,
              }}
            >
              {marqueeItems.map((photo, idx) => {
                const realIdx = idx % items.length;
                return (
                  <button
                    key={`${photo.id || realIdx}-${idx}`}
                    type="button"
                    className={`story-reel-card ${
                      realIdx === safeStoryIndex
                        ? 'story-reel-card--active'
                        : ''
                    }`}
                    onClick={() => {
                      setStoryIndex(realIdx);
                      setLightboxIndex(realIdx);
                    }}
                    aria-label={`View photo: ${photo.caption || 'Our Story'}`}
                  >
                    <div className="story-reel-card__frame">
                      <img
                        className="story-reel-card__img"
                        src={photo.url}
                        alt={photo.caption || 'Story moment'}
                        loading="lazy"
                        onError={handleImageError}
                      />
                    </div>
                    {photo.caption && (
                      <div className="story-reel-card__caption">
                        {photo.caption}
                      </div>
                    )}
                  </button>
                );
              })}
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
            {items.length > 1 && (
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

            {items.length > 1 && (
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
            {lightboxIndex + 1} / {items.length}
          </p>
        </div>
      )}
    </section>
  );
}
