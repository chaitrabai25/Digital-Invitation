import React, { useState } from 'react';
import { compressImageFile, handleImageError } from '../utils/imageHelpers';

const TABS = [
  { id: 'details', label: 'Details' },
  { id: 'events', label: 'Events' },
  { id: 'venue', label: 'Venue & Map' },
  { id: 'photos', label: 'Our Story' },
  { id: 'song', label: 'Song' },
  { id: 'rsvp', label: 'RSVP & Save' },
];

const THEME_OPTIONS = [
  {
    id: 'royal-wine',
    name: 'Royal Wine',
    primary: '#6B1232',
    accent: '#C49A3E',
    surface: '#FDF9F0',
  },
  {
    id: 'classic-rani',
    name: 'Classic Rani',
    primary: '#94154C',
    accent: '#D4A135',
    surface: '#FFFBF4',
  },
  {
    id: 'emerald-gold',
    name: 'Emerald Gold',
    primary: '#0F4C3A',
    accent: '#C79E44',
    surface: '#FCF9F2',
  },
];

function isoToLocalInput(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return (
    date.getFullYear() +
    '-' +
    pad(date.getMonth() + 1) +
    '-' +
    pad(date.getDate()) +
    'T' +
    pad(date.getHours()) +
    ':' +
    pad(date.getMinutes())
  );
}

function localInputToISO(localVal) {
  if (!localVal) return '';
  const date = new Date(localVal);
  if (Number.isNaN(date.getTime())) return localVal;
  const offsetMin = -date.getTimezoneOffset();
  const sign = offsetMin >= 0 ? '+' : '-';
  const absMin = Math.abs(offsetMin);
  const pad = (n) => String(n).padStart(2, '0');
  const tz = `${sign}${pad(Math.floor(absMin / 60))}:${pad(absMin % 60)}`;
  return `${localVal}:00${tz}`;
}

export default function CustomizeDrawer({
  config,
  updateConfig,
  resetConfig,
  exportConfigFile,
  exportConfigJSON,
  importConfigJSON,
  isOpen,
  setIsOpen,
  activeTab,
  setActiveTab,
  uploadedSongName,
  onUploadSongFile,
  onClearUploadedSong,
}) {
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const showStatus = (msg) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(''), 3400);
  };

  const updateFamily = (field, value) => {
    updateConfig((prev) => ({
      ...prev,
      families: { ...prev.families, [field]: value },
    }));
  };

  const updateVenue = (field, value) => {
    updateConfig((prev) => ({
      ...prev,
      venue: { ...prev.venue, [field]: value },
    }));
  };

  const updateRsvp = (field, value) => {
    updateConfig((prev) => ({
      ...prev,
      rsvp: { ...prev.rsvp, [field]: value },
    }));
  };

  const updateMusic = (field, value) => {
    updateConfig((prev) => ({
      ...prev,
      music: { ...(prev.music || {}), [field]: value },
    }));
  };

  const updateThankYou = (field, value) => {
    updateConfig((prev) => ({
      ...prev,
      thankYou: { ...(prev.thankYou || {}), [field]: value },
    }));
  };

  const handleUploadThankYouPhoto = async (file) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 900, 0.8);
      updateThankYou('photo', dataUrl);
      showStatus('Thank You photo updated.');
    } catch {
      showStatus('Could not process Thank You image.');
    }
  };

  const handleUploadEventImage = async (file, index) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 900, 0.8);
      updateEvent(index, 'image', dataUrl);
      showStatus('Ceremony photo updated.');
    } catch {
      showStatus('Could not process ceremony image.');
    }
  };

  const updateEvent = (index, field, value) => {
    updateConfig((prev) => {
      const nextEvents = prev.events.map((ev, i) =>
        i === index ? { ...ev, [field]: value } : ev
      );
      return { ...prev, events: nextEvents };
    });
  };

  const moveEvent = (index, direction) => {
    updateConfig((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.events.length) return prev;
      const next = [...prev.events];
      [next[index], next[target]] = [next[target], next[index]];
      return { ...prev, events: next };
    });
  };

  const addEvent = () => {
    updateConfig((prev) => ({
      ...prev,
      events: [
        ...prev.events,
        {
          id: `ev-${Date.now()}`,
          title: 'New Ceremony',
          date: prev.displayDate || 'Sunday, 14 February 2027',
          time: '6:00 PM',
          venue: prev.venue.name || 'Wedding Hall',
          dressCode: 'Festive Traditional',
          featured: false,
        },
      ],
    }));
    showStatus('Added new ceremony card.');
  };

  const deleteEvent = (index) => {
    updateConfig((prev) => ({
      ...prev,
      events: prev.events.filter((_, i) => i !== index),
    }));
  };

  const handleUploadHeroOrVenue = async (file, target) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 900, 0.8);
      if (target === 'hero') {
        updateConfig({ heroPhoto: dataUrl });
        showStatus('Hero photo updated.');
      } else {
        updateVenue('photo', dataUrl);
        showStatus('Venue photo updated.');
      }
    } catch {
      showStatus('Could not process that image file.');
    }
  };

  const handleUploadGalleryFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;
    try {
      const uploaded = await Promise.all(
        files.map(async (file, idx) => ({
          id: `g-${Date.now()}-${idx}`,
          url: await compressImageFile(file, 900, 0.78),
          caption: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' '),
        }))
      );
      updateConfig((prev) => ({
        ...prev,
        gallery: [...prev.gallery, ...uploaded],
      }));
      showStatus(`Added ${uploaded.length} photo(s) to Our Story.`);
    } catch {
      showStatus('Could not upload selected images.');
    }
  };

  const handleAddPhotoUrl = () => {
    const trimmed = newPhotoUrl.trim();
    if (!trimmed) return;
    updateConfig((prev) => ({
      ...prev,
      gallery: [
        ...prev.gallery,
        {
          id: `g-${Date.now()}`,
          url: trimmed,
          caption: newPhotoCaption.trim() || 'Cherished moment',
        },
      ],
    }));
    setNewPhotoUrl('');
    setNewPhotoCaption('');
    showStatus('Photo URL added to Our Story.');
  };

  const updateGalleryItem = (index, field, value) => {
    updateConfig((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const moveGalleryItem = (index, direction) => {
    updateConfig((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.gallery.length) return prev;
      const next = [...prev.gallery];
      [next[index], next[target]] = [next[target], next[index]];
      return { ...prev, gallery: next };
    });
  };

  const deleteGalleryItem = (index) => {
    updateConfig((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== index),
    }));
  };

  const handleImportJsonFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importConfigJSON(text);
      showStatus('JSON backup imported successfully.');
    } catch {
      showStatus('Invalid JSON backup file.');
    }
    e.target.value = '';
  };

  const handleSongUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ok = await onUploadSongFile(file);
    if (ok) {
      showStatus(`Loaded "${file.name}" for background music!`);
    } else {
      showStatus('Could not save audio file in browser storage.');
    }
    e.target.value = '';
  };

  const handleCopyGuestLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('mode', 'guest');
    const guestUrl = url.toString();
    try {
      await navigator.clipboard.writeText(guestUrl);
      showStatus('Guest share link (?mode=guest) copied!');
    } catch {
      window.prompt('Copy this guest link:', guestUrl);
    }
  };

  const handleReset = () => {
    if (
      window.confirm(
        'Reset all wedding details, events, and photos back to dummy defaults?'
      )
    ) {
      resetConfig();
      showStatus('Reset to default placeholder data.');
    }
  };

  const testMapHref =
    config.venue.googleMapsUrl && config.venue.googleMapsUrl.trim()
      ? config.venue.googleMapsUrl.trim()
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          config.venue.address || config.venue.city || ''
        )}`;

  return (
    <>
      <button
        type="button"
        className="customize-fab"
        onClick={() => setIsOpen(true)}
        aria-label="Customize Invitation"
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
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
        <span>Customize</span>
      </button>

      {isOpen && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Customize Wedding Invitation"
          onClick={() => setIsOpen(false)}
        >
          <aside
            className="drawer-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="drawer-header">
              <h2 className="drawer-header__title">Customize Invitation</h2>
              <button
                type="button"
                className="drawer-header__close"
                onClick={() => setIsOpen(false)}
                aria-label="Close Customize Drawer"
              >
                &times;
              </button>
            </header>

            <div className="drawer-tabs" role="tablist">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`drawer-tab ${
                    activeTab === tab.id ? 'drawer-tab--active' : ''
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="drawer-body">
              {statusMessage && (
                <div className="drawer-status" role="status">
                  {statusMessage}
                </div>
              )}

              {/* ---------------- TAB 1: DETAILS ---------------- */}
              {activeTab === 'details' && (
                <div>
                  <h3 className="drawer-section-title">Theme Palette</h3>
                  <div className="theme-pills">
                    {THEME_OPTIONS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className={`theme-pill ${
                          config.theme === t.id ? 'theme-pill--active' : ''
                        }`}
                        onClick={() => updateConfig({ theme: t.id })}
                      >
                        <div className="theme-pill__swatch">
                          <span
                            className="theme-pill__dot"
                            style={{ backgroundColor: t.primary }}
                          />
                          <span
                            className="theme-pill__dot"
                            style={{ backgroundColor: t.accent }}
                          />
                          <span
                            className="theme-pill__dot"
                            style={{ backgroundColor: t.surface }}
                          />
                        </div>
                        {t.name}
                      </button>
                    ))}
                  </div>

                  <h3 className="drawer-section-title">
                    Lord Ganesha &amp; Couple Blessing
                  </h3>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Ganesha Mantra</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.ganeshaMantra || ''}
                        onChange={(e) =>
                          updateConfig({ ganeshaMantra: e.target.value })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Ganesha Subtitle</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.ganeshaSubtitle || ''}
                        onChange={(e) =>
                          updateConfig({ ganeshaSubtitle: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Blessing Line</label>
                    <input
                      type="text"
                      className="form-control"
                      value={config.blessing}
                      onChange={(e) =>
                        updateConfig({ blessing: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Groom First Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.groomFirstName}
                        onChange={(e) =>
                          updateConfig({ groomFirstName: e.target.value })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Bride First Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.brideFirstName}
                        onChange={(e) =>
                          updateConfig({ brideFirstName: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Family Intro Line</label>
                    <input
                      type="text"
                      className="form-control"
                      value={config.familyIntro}
                      onChange={(e) =>
                        updateConfig({ familyIntro: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Invitation Line</label>
                    <input
                      type="text"
                      className="form-control"
                      value={config.inviteLine}
                      onChange={(e) =>
                        updateConfig({ inviteLine: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Display Date</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.displayDate}
                        onChange={(e) =>
                          updateConfig({ displayDate: e.target.value })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Display City</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.displayCity}
                        onChange={(e) =>
                          updateConfig({ displayCity: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Muhurtham Calendar &amp; Countdown Date-Time
                    </label>
                    <input
                      type="datetime-local"
                      className="form-control"
                      value={isoToLocalInput(config.muhurthamISO)}
                      onChange={(e) =>
                        updateConfig({
                          muhurthamISO: localInputToISO(e.target.value),
                        })
                      }
                    />
                  </div>

                  <h3 className="drawer-section-title">Family Details</h3>
                  <div className="drawer-card">
                    <div className="form-group">
                      <label className="form-label">Groom Card Label</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.families.groomLabel}
                        onChange={(e) =>
                          updateFamily('groomLabel', e.target.value)
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Groom Parents</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.families.groomParents}
                        onChange={(e) =>
                          updateFamily('groomParents', e.target.value)
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Groom Hometown</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.families.groomPlace}
                        onChange={(e) =>
                          updateFamily('groomPlace', e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="drawer-card">
                    <div className="form-group">
                      <label className="form-label">Bride Card Label</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.families.brideLabel}
                        onChange={(e) =>
                          updateFamily('brideLabel', e.target.value)
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Bride Parents</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.families.brideParents}
                        onChange={(e) =>
                          updateFamily('brideParents', e.target.value)
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Bride Hometown</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.families.bridePlace}
                        onChange={(e) =>
                          updateFamily('bridePlace', e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <h3 className="drawer-section-title">Thank You Card</h3>
                  <div className="drawer-card">
                    <div className="form-group">
                      <label className="form-label">Card Heading</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.thankYou?.title || ''}
                        onChange={(e) =>
                          updateThankYou('title', e.target.value)
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Thank You Message</label>
                      <textarea
                        rows="3"
                        className="form-control"
                        value={config.thankYou?.message || ''}
                        onChange={(e) =>
                          updateThankYou('message', e.target.value)
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Sign-off Line</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.thankYou?.signOff || ''}
                        onChange={(e) =>
                          updateThankYou('signOff', e.target.value)
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Thank You Photo URL</label>
                      <input
                        type="url"
                        className="form-control"
                        placeholder="https://..."
                        value={config.thankYou?.photo || ''}
                        onChange={(e) =>
                          updateThankYou('photo', e.target.value)
                        }
                      />
                    </div>
                    <label className="btn btn--outline btn--sm">
                      Upload Thank You Photo
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) =>
                          handleUploadThankYouPhoto(e.target.files?.[0])
                        }
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* ---------------- TAB 2: EVENTS ---------------- */}
              {activeTab === 'events' && (
                <div>
                  <div className="drawer-card__top">
                    <h3 className="drawer-section-title" style={{ margin: 0 }}>
                      Ceremonies ({config.events.length})
                    </h3>
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={addEvent}
                    >
                      + Add Ceremony
                    </button>
                  </div>
                  <p className="drawer-hint">
                    Mark a ceremony as Featured to give it the royal double-gold
                    Muhurtham highlight border.
                  </p>

                  {config.events.map((ev, index) => (
                    <div key={ev.id || index} className="drawer-card">
                      <div className="drawer-card__top">
                        <strong>
                          #{index + 1} {ev.title || 'Ceremony'}
                        </strong>
                        <div className="drawer-actions-row">
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() => moveEvent(index, -1)}
                            disabled={index === 0}
                            aria-label="Move event up"
                          >
                            &uarr;
                          </button>
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() => moveEvent(index, 1)}
                            disabled={index === config.events.length - 1}
                            aria-label="Move event down"
                          >
                            &darr;
                          </button>
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() => deleteEvent(index)}
                            aria-label="Delete event"
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Title</label>
                        <input
                          type="text"
                          className="form-control"
                          value={ev.title}
                          onChange={(e) =>
                            updateEvent(index, 'title', e.target.value)
                          }
                        />
                      </div>

                      <div className="form-row-2">
                        <div className="form-group">
                          <label className="form-label">Date</label>
                          <input
                            type="text"
                            className="form-control"
                            value={ev.date}
                            onChange={(e) =>
                              updateEvent(index, 'date', e.target.value)
                            }
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Time</label>
                          <input
                            type="text"
                            className="form-control"
                            value={ev.time}
                            onChange={(e) =>
                              updateEvent(index, 'time', e.target.value)
                            }
                          />
                        </div>
                      </div>

                      <div className="form-row-2">
                        <div className="form-group">
                          <label className="form-label">Venue</label>
                          <input
                            type="text"
                            className="form-control"
                            value={ev.venue}
                            onChange={(e) =>
                              updateEvent(index, 'venue', e.target.value)
                            }
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Dress Code</label>
                          <input
                            type="text"
                            className="form-control"
                            value={ev.dressCode}
                            onChange={(e) =>
                              updateEvent(index, 'dressCode', e.target.value)
                            }
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Ceremony Photo URL</label>
                        <input
                          type="url"
                          className="form-control"
                          placeholder="https://..."
                          value={ev.image || ''}
                          onChange={(e) =>
                            updateEvent(index, 'image', e.target.value)
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label className="btn btn--outline btn--sm">
                          Upload Ceremony Photo
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handleUploadEventImage(e.target.files?.[0], index)
                            }
                          />
                        </label>
                      </div>

                      <label className="drawer-checkbox">
                        <input
                          type="checkbox"
                          checked={Boolean(ev.featured)}
                          onChange={(e) =>
                            updateEvent(index, 'featured', e.target.checked)
                          }
                        />
                        Highlight as Featured Muhurtham Card
                      </label>
                    </div>
                  ))}
                </div>
              )}

              {/* ---------------- TAB 3: VENUE & MAP ---------------- */}
              {activeTab === 'venue' && (
                <div>
                  <h3 className="drawer-section-title">
                    Kalyana Mantapa / Choultry
                  </h3>
                  <div className="form-group">
                    <label className="form-label">Venue Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={config.venue.name}
                      onChange={(e) => updateVenue('name', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Full Street Address</label>
                    <textarea
                      rows="3"
                      className="form-control"
                      value={config.venue.address}
                      onChange={(e) => updateVenue('address', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      className="form-control"
                      value={config.venue.city}
                      onChange={(e) => updateVenue('city', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Google Maps Share Link</label>
                    <input
                      type="url"
                      className="form-control"
                      placeholder="https://maps.app.goo.gl/..."
                      value={config.venue.googleMapsUrl}
                      onChange={(e) =>
                        updateVenue('googleMapsUrl', e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <a
                      href={testMapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline btn--sm"
                    >
                      Test Map Link &rarr;
                    </a>
                  </div>

                  <h3 className="drawer-section-title">Venue Photo</h3>
                  <div className="drawer-card">
                    <div className="drawer-photo-row">
                      <img
                        className="drawer-thumb"
                        src={config.venue.photo}
                        alt="Venue thumbnail"
                        onError={handleImageError}
                      />
                      <div>
                        <div className="form-group">
                          <label className="form-label">Image URL</label>
                          <input
                            type="url"
                            className="form-control"
                            value={config.venue.photo}
                            onChange={(e) =>
                              updateVenue('photo', e.target.value)
                            }
                          />
                        </div>
                        <label className="btn btn--outline btn--sm">
                          Upload Venue Image
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handleUploadHeroOrVenue(
                                e.target.files?.[0],
                                'venue'
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ---------------- TAB 4: OUR STORY PHOTOS ---------------- */}
              {activeTab === 'photos' && (
                <div>
                  <h3 className="drawer-section-title">Hero Couple Portrait</h3>
                  <div className="drawer-card">
                    <div className="drawer-photo-row">
                      <img
                        className="drawer-thumb"
                        src={config.heroPhoto}
                        alt="Hero thumbnail"
                        onError={handleImageError}
                      />
                      <div>
                        <div className="form-group">
                          <label className="form-label">Hero Photo URL</label>
                          <input
                            type="url"
                            className="form-control"
                            value={config.heroPhoto}
                            onChange={(e) =>
                              updateConfig({ heroPhoto: e.target.value })
                            }
                          />
                        </div>
                        <label className="btn btn--outline btn--sm">
                          Upload Hero Photo
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handleUploadHeroOrVenue(
                                e.target.files?.[0],
                                'hero'
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <h3 className="drawer-section-title">
                    Add Our Story Photos
                  </h3>
                  <div className="drawer-card">
                    <p className="drawer-hint" style={{ marginTop: 0 }}>
                      Upload multiple photos from your device or paste URLs.
                      They animate one by one in the Our Story showcase.
                    </p>
                    <div className="form-group">
                      <label className="btn btn--primary btn--sm">
                        Upload Photos from Device
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          hidden
                          onChange={(e) => {
                            handleUploadGalleryFiles(e.target.files);
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Or Paste Image URL</label>
                      <input
                        type="url"
                        className="form-control"
                        placeholder="https://..."
                        value={newPhotoUrl}
                        onChange={(e) => setNewPhotoUrl(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Short Caption</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g., Engagement day"
                        value={newPhotoCaption}
                        onChange={(e) => setNewPhotoCaption(e.target.value)}
                      />
                    </div>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={handleAddPhotoUrl}
                    >
                      + Add Photo URL
                    </button>
                  </div>

                  <h3 className="drawer-section-title">
                    Story Photos ({config.gallery.length})
                  </h3>
                  {config.gallery.map((photo, index) => (
                    <div key={photo.id || index} className="drawer-card">
                      <div className="drawer-photo-row">
                        <img
                          className="drawer-thumb"
                          src={photo.url}
                          alt={photo.caption}
                          onError={handleImageError}
                        />
                        <div>
                          <div className="form-group">
                            <label className="form-label">Caption</label>
                            <input
                              type="text"
                              className="form-control"
                              value={photo.caption}
                              onChange={(e) =>
                                updateGalleryItem(
                                  index,
                                  'caption',
                                  e.target.value
                                )
                              }
                            />
                          </div>
                          <div className="drawer-actions-row">
                            <button
                              type="button"
                              className="btn btn--outline btn--sm"
                              onClick={() => moveGalleryItem(index, -1)}
                              disabled={index === 0}
                              aria-label="Move photo up"
                            >
                              &uarr;
                            </button>
                            <button
                              type="button"
                              className="btn btn--outline btn--sm"
                              onClick={() => moveGalleryItem(index, 1)}
                              disabled={index === config.gallery.length - 1}
                              aria-label="Move photo down"
                            >
                              &darr;
                            </button>
                            <button
                              type="button"
                              className="btn btn--outline btn--sm"
                              onClick={() => {
                                updateConfig({ heroPhoto: photo.url });
                                showStatus('Swapped Hero photo!');
                              }}
                            >
                              Set Hero
                            </button>
                            <button
                              type="button"
                              className="btn btn--outline btn--sm"
                              onClick={() => {
                                updateVenue('photo', photo.url);
                                showStatus('Swapped Venue photo!');
                              }}
                            >
                              Set Venue
                            </button>
                            <button
                              type="button"
                              className="btn btn--outline btn--sm"
                              onClick={() => deleteGalleryItem(index)}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* ---------------- TAB 5: BACKGROUND SONG ---------------- */}
              {activeTab === 'song' && (
                <div>
                  <h3 className="drawer-section-title">
                    Background Wedding Song
                  </h3>
                  <div className="drawer-card">
                    <div className="form-group">
                      <div className="form-group">
                        <label className="form-label">Ceremony Photo URL</label>
                        <input
                          type="url"
                          className="form-control"
                          placeholder="https://..."
                          value={ev.image || ''}
                          onChange={(e) =>
                            updateEvent(index, 'image', e.target.value)
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label className="btn btn--outline btn--sm">
                          Upload Ceremony Photo
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handleUploadEventImage(e.target.files?.[0], index)
                            }
                          />
                        </label>
                      </div>

                      <label className="drawer-checkbox">
                        <input
                          type="checkbox"
                          checked={config.music?.enabled !== false}
                          onChange={(e) =>
                            updateMusic('enabled', e.target.checked)
                          }
                        />
                        Enable Floating Music Player
                      </label>
                    </div>
                    <div className="form-group">
                      <div className="form-group">
                        <label className="form-label">Ceremony Photo URL</label>
                        <input
                          type="url"
                          className="form-control"
                          placeholder="https://..."
                          value={ev.image || ''}
                          onChange={(e) =>
                            updateEvent(index, 'image', e.target.value)
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label className="btn btn--outline btn--sm">
                          Upload Ceremony Photo
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handleUploadEventImage(e.target.files?.[0], index)
                            }
                          />
                        </label>
                      </div>

                      <label className="drawer-checkbox">
                        <input
                          type="checkbox"
                          checked={config.music?.autoplayOnOpen !== false}
                          onChange={(e) =>
                            updateMusic('autoplayOnOpen', e.target.checked)
                          }
                        />
                        Auto-play when guest clicks &ldquo;Open Invitation&rdquo;
                      </label>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Song Title</label>
                      <input
                        type="text"
                        className="form-control"
                        value={config.music?.title || ''}
                        onChange={(e) => updateMusic('title', e.target.value)}
                      />
                    </div>
                  </div>

                  <h3 className="drawer-section-title">
                    Upload MP3 / Audio File
                  </h3>
                  <div className="drawer-card">
                    <p className="drawer-hint" style={{ marginTop: 0 }}>
                      Upload your MP3 (for example,{' '}
                      <strong>Chandada Kampina Arishina Chandada</strong>) from
                      your computer/phone to preview locally right away.
                    </p>

                    <div className="drawer-actions-row">
                      <label className="btn btn--primary btn--sm">
                        Choose Audio File (.mp3 / .m4a)
                        <input
                          type="file"
                          accept="audio/*"
                          hidden
                          onChange={handleSongUpload}
                        />
                      </label>

                      {uploadedSongName && (
                        <button
                          type="button"
                          className="btn btn--outline btn--sm"
                          onClick={() => {
                            onClearUploadedSong();
                            showStatus('Removed local uploaded audio file.');
                          }}
                        >
                          Remove ({uploadedSongName})
                        </button>
                      )}
                    </div>
                  </div>

                  <h3 className="drawer-section-title">
                    Public Deploy Audio URL (For Guests)
                  </h3>
                  <div className="drawer-card">
                    <p className="drawer-hint" style={{ marginTop: 0 }}>
                      For guests opening your deployed GitHub link, place your
                      MP3 at <code>public/audio/song.mp3</code> and set this URL
                      to <code>./audio/song.mp3</code> (or paste any direct MP3
                      URL).
                    </p>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Audio URL / Path</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="./audio/song.mp3 or https://..."
                        value={config.music?.audioUrl || ''}
                        onChange={(e) =>
                          updateMusic('audioUrl', e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ---------------- TAB 6: RSVP & SAVE ---------------- */}
              {activeTab === 'rsvp' && (
                <div>
                  <h3 className="drawer-section-title">RSVP Configuration</h3>
                  <div className="form-group">
                    <label className="form-label">RSVP Deadline Date</label>
                    <input
                      type="text"
                      className="form-control"
                      value={config.rsvp.deadline}
                      onChange={(e) => updateRsvp('deadline', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      WhatsApp Number (Country code + digits)
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="919876543210"
                      value={config.rsvp.whatsappNumber}
                      onChange={(e) =>
                        updateRsvp('whatsappNumber', e.target.value)
                      }
                    />
                  </div>

                  <h3 className="drawer-section-title">
                    Share &amp; Permanent Export
                  </h3>
                  <p className="drawer-hint">
                    Edits save automatically in this browser. To make your edits
                    permanent before deploying to GitHub, export{' '}
                    <code>weddingConfig.js</code> and replace{' '}
                    <code>src/data/weddingConfig.js</code>.
                  </p>

                  <div className="drawer-card">
                    <div className="drawer-actions-row">
                      <button
                        type="button"
                        className="btn btn--primary btn--full"
                        onClick={exportConfigFile}
                      >
                        Export weddingConfig.js
                      </button>

                      <button
                        type="button"
                        className="btn btn--gold btn--full"
                        onClick={handleCopyGuestLink}
                      >
                        Copy Guest Share Link (?mode=guest)
                      </button>

                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={exportConfigJSON}
                      >
                        Export JSON Backup
                      </button>

                      <label className="btn btn--outline btn--sm">
                        Import JSON Backup
                        <input
                          type="file"
                          accept=".json,application/json"
                          hidden
                          onChange={handleImportJsonFile}
                        />
                      </label>

                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={handleReset}
                      >
                        Reset to Dummy Defaults
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
