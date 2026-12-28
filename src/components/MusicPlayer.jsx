import React, { useEffect, useState } from 'react';

/**
 * Floating glass background music pill supporting user-uploaded MP3s
 * or deployed audio URLs (defaulting to "Chandada Kampina Arishina Chandada").
 * Keeps the <audio> element mounted before gates open so clicking
 * "Open Invitation" starts playback synchronously inside the user gesture.
 */
export default function MusicPlayer({
  musicConfig,
  audioSrc,
  audioRef,
  isPlaying,
  setIsPlaying,
  isGuestMode,
  onOpenSongSettings,
  visible,
}) {
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    setAudioError(false);
  }, [audioSrc]);

  if (!musicConfig?.enabled) return null;

  const hasSource = Boolean(audioSrc) && !audioError;

  const togglePlayback = async () => {
    if (!hasSource) {
      if (onOpenSongSettings) onOpenSongSettings();
      return;
    }

    const el = audioRef.current;
    if (!el) return;

    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const showPill = visible && !(isGuestMode && !hasSource);

  return (
    <>
      {hasSource && (
        <audio
          ref={audioRef}
          src={audioSrc}
          loop
          preload="auto"
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setAudioError(true);
            setIsPlaying(false);
          }}
        />
      )}

      {showPill && (
        <div className="music-pill-wrap">
          <button
            type="button"
            className={`music-pill ${isPlaying ? 'music-pill--playing' : ''}`}
            onClick={togglePlayback}
            title={
              hasSource
                ? isPlaying
                  ? 'Pause background song'
                  : 'Play background song'
                : 'Add background song MP3'
            }
          >
            <span className="music-pill__disc" aria-hidden="true">
              &#9835;
            </span>
            <span className="music-pill__meta">
              <span className="music-pill__title">
                {musicConfig.title || 'Chandada Kampina Arishina Chandada'}
              </span>
              <span className="music-pill__state">
                {hasSource
                  ? isPlaying
                    ? 'Playing'
                    : 'Tap to Play'
                  : 'Add Song MP3'}
              </span>
            </span>
          </button>
        </div>
      )}
    </>
  );
}
