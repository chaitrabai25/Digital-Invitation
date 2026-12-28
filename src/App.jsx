import React, { useState, useEffect, useRef } from 'react';
import { useWeddingConfig } from './hooks/useWeddingConfig';
import {
  saveUploadedSong,
  loadUploadedSong,
  clearUploadedSong,
} from './utils/audioStorage';
import OpeningGates from './components/OpeningGates';
import SparkleBurstLayer from './components/SparkleBurstLayer';
import MusicPlayer from './components/MusicPlayer';
import HeroSection from './components/HeroSection';
import FamiliesSection from './components/FamiliesSection';
import CountdownSection from './components/CountdownSection';
import EventsTimeline from './components/EventsTimeline';
import VenueSection from './components/VenueSection';
import GallerySection from './components/GallerySection';
import RsvpSection from './components/RsvpSection';
import ThankYouSection from './components/ThankYouSection';
import FooterSection from './components/FooterSection';
import FloatingNav from './components/FloatingNav';
import CustomizeDrawer from './components/CustomizeDrawer';

export default function App() {
  // Default to clean read-only Guest Mode on live deployed URLs so guests
  // never see Customize/Edit controls. Editing is enabled on localhost or with ?mode=edit.
  const isGuestMode = (() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'guest') return true;
      if (params.get('mode') === 'edit') return false;
      const host = window.location.hostname;
      const isLocal = host === 'localhost' || host === '127.0.0.1';
      return !isLocal;
    } catch {
      return true;
    }
  })();

  const {
    config,
    updateConfig,
    saveNow,
    resetConfig,
    exportConfigFile,
    exportConfigJSON,
    importConfigJSON,
  } = useWeddingConfig(isGuestMode);

  const [gatesOpened, setGatesOpened] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('details');

  // Background audio state
  const audioRef = useRef(null);
  const [uploadedSongUrl, setUploadedSongUrl] = useState('');
  const [uploadedSongName, setUploadedSongName] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  // Restore user-uploaded audio blob from IndexedDB on mount (editor mode only)
  useEffect(() => {
    if (isGuestMode) return undefined;
    let activeUrl = '';
    loadUploadedSong().then((record) => {
      if (record && record.blob) {
        activeUrl = URL.createObjectURL(record.blob);
        setUploadedSongUrl(activeUrl);
        setUploadedSongName(record.name || 'Custom Song');
      }
    });
    return () => {
      if (activeUrl) URL.revokeObjectURL(activeUrl);
    };
  }, [isGuestMode]);

  // Keep root data-theme synchronized for outer backdrop and overlays
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      config.theme || 'royal-wine'
    );
  }, [config.theme]);

  // Update document title dynamically with couple names
  useEffect(() => {
    document.title = `${config.groomFirstName} & ${config.brideFirstName} — Wedding Invitation`;
  }, [config.groomFirstName, config.brideFirstName]);

  const effectiveAudioSrc =
    uploadedSongUrl || (config.music?.audioUrl || '').trim();

  const coupleTitle = `${config.groomFirstName} & ${config.brideFirstName}`;

  const triggerDateCelebration = (x, y) => {
    setBurstTrigger({ x, y, ts: Date.now() });
  };

  const handleOpenInvitation = () => {
    setGatesOpened(true);
    triggerDateCelebration(window.innerWidth / 2, window.innerHeight / 2);

    if (
      config.music?.enabled !== false &&
      config.music?.autoplayOnOpen !== false &&
      effectiveAudioSrc &&
      audioRef.current
    ) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleReplayGates = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setGatesOpened(false);
  };

  const handleUploadSongFile = async (file) => {
    try {
      await saveUploadedSong(file);
      if (uploadedSongUrl) URL.revokeObjectURL(uploadedSongUrl);
      const nextUrl = URL.createObjectURL(file);
      setUploadedSongUrl(nextUrl);
      setUploadedSongName(file.name);
      // Update song title automatically if user hasn't customized away from default or keep clean title
      window.setTimeout(() => {
        if (audioRef.current) {
          audioRef.current
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        }
      }, 150);
      return true;
    } catch {
      return false;
    }
  };

  const handleClearUploadedSong = async () => {
    await clearUploadedSong();
    if (uploadedSongUrl) URL.revokeObjectURL(uploadedSongUrl);
    setUploadedSongUrl('');
    setUploadedSongName('');
    setIsPlaying(false);
  };

  return (
    <div className="app-shell" data-theme={config.theme || 'royal-wine'}>
      <SparkleBurstLayer burstTrigger={burstTrigger} />

      <OpeningGates
        isOpen={gatesOpened}
        onOpen={handleOpenInvitation}
        groomFirstName={config.groomFirstName}
        brideFirstName={config.brideFirstName}
        blessing={config.blessing}
      />

      <MusicPlayer
        musicConfig={config.music}
        audioSrc={effectiveAudioSrc}
        audioRef={audioRef}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        isGuestMode={isGuestMode}
        visible={gatesOpened}
        onOpenSongSettings={() => {
          setDrawerTab('song');
          setDrawerOpen(true);
        }}
      />

      <main className="invitation-card">
        <HeroSection
          config={config}
          onDateCelebrate={triggerDateCelebration}
        />
        <FamiliesSection families={config.families} />
        <CountdownSection
          muhurthamISO={config.muhurthamISO}
          displayCity={config.displayCity}
          onDateCelebrate={triggerDateCelebration}
        />
        <EventsTimeline events={config.events} />
        <VenueSection
          venue={config.venue}
          onDateCelebrate={triggerDateCelebration}
        />
        <GallerySection
          gallery={config.gallery}
          isGuestMode={isGuestMode}
          onOpenAddPhotos={() => {
            setDrawerTab('photos');
            setDrawerOpen(true);
          }}
        />
        <RsvpSection rsvp={config.rsvp} coupleTitle={coupleTitle} />
        <ThankYouSection
          thankYou={config.thankYou}
          groomFirstName={config.groomFirstName}
          brideFirstName={config.brideFirstName}
          heroPhoto={config.heroPhoto}
          onDateCelebrate={triggerDateCelebration}
        />
        <FooterSection config={config} onReplayGates={handleReplayGates} />
      </main>

      <FloatingNav visible={gatesOpened} />

      {!isGuestMode && (
        <CustomizeDrawer
          config={config}
          updateConfig={updateConfig}
          saveNow={saveNow}
          resetConfig={resetConfig}
          exportConfigFile={exportConfigFile}
          exportConfigJSON={exportConfigJSON}
          importConfigJSON={importConfigJSON}
          isOpen={drawerOpen}
          setIsOpen={setDrawerOpen}
          activeTab={drawerTab}
          setActiveTab={setDrawerTab}
          uploadedSongName={uploadedSongName}
          effectiveAudioSrc={effectiveAudioSrc}
          onUploadSongFile={handleUploadSongFile}
          onClearUploadedSong={handleClearUploadedSong}
        />
      )}
    </div>
  );
}
