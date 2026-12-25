/**
 * Lightweight IndexedDB wrapper for persisting user-uploaded background music
 * files (e.g., MP3/M4A) locally as an ArrayBuffer so reloads work reliably.
 */

const DB_NAME = 'royal_wedding_audio_db';
const STORE_NAME = 'audio_files';
const AUDIO_KEY = 'background_song';

function openAudioDB() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is unavailable.'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveUploadedSong(file) {
  const buffer = await file.arrayBuffer();
  const db = await openAudioDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(
      {
        buffer,
        name: file.name,
        type: file.type || 'audio/mpeg',
        size: file.size,
      },
      AUDIO_KEY
    );
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadUploadedSong() {
  try {
    const db = await openAudioDB();
    const record = await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(AUDIO_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
    if (!record) return null;
    if (record.buffer) {
      const blob = new Blob([record.buffer], {
        type: record.type || 'audio/mpeg',
      });
      return { blob, name: record.name || 'Custom Song' };
    }
    if (record.blob) {
      return { blob: record.blob, name: record.name || 'Custom Song' };
    }
    return null;
  } catch {
    return null;
  }
}

export async function clearUploadedSong() {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(AUDIO_KEY);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}
