import React, { useEffect, useState } from 'react';

/**
 * Background wedding audio player.
 * Keeps the <audio> element mounted invisibly so clicking "Open Invitation"
 * starts playback immediately without displaying a floating pill at top-right.
 */
export default function MusicPlayer({
  musicConfig,
  audioSrc,
  audioRef,
  setIsPlaying,
}) {
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    setAudioError(false);
  }, [audioSrc]);

  if (!musicConfig?.enabled) return null;

  const hasSource = Boolean(audioSrc) && !audioError;
  if (!hasSource) return null;

  return (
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
  );
}
