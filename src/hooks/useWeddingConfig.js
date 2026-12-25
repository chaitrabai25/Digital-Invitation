import { useState, useEffect, useCallback, useRef } from 'react';
import { defaultWeddingConfig } from '../data/weddingConfig';
import {
  saveConfigToIDB,
  loadConfigFromIDB,
  clearConfigFromIDB,
} from '../utils/configStorage';

const STORAGE_KEY = 'royal_south_indian_wedding_config_v1';

/**
 * Deeply merges a saved/imported config object onto defaultWeddingConfig
 * so missing fields never break rendering.
 */
function mergeWithDefaults(parsed) {
  if (!parsed || typeof parsed !== 'object') {
    return defaultWeddingConfig;
  }

  return {
    ...defaultWeddingConfig,
    ...parsed,
    families: {
      ...defaultWeddingConfig.families,
      ...(parsed.families || {}),
    },
    venue: {
      ...defaultWeddingConfig.venue,
      ...(parsed.venue || {}),
    },
    rsvp: {
      ...defaultWeddingConfig.rsvp,
      ...(parsed.rsvp || {}),
    },
    thankYou: {
      ...defaultWeddingConfig.thankYou,
      ...(parsed.thankYou || {}),
    },
    music: {
      ...defaultWeddingConfig.music,
      ...(parsed.music || {}),
    },
    events: Array.isArray(parsed.events)
      ? parsed.events
      : defaultWeddingConfig.events,
    gallery: Array.isArray(parsed.gallery)
      ? parsed.gallery
      : defaultWeddingConfig.gallery,
  };
}

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Hook that manages wedding configuration synced to IndexedDB + localStorage,
 * with helpers for updating, force-saving, resetting, exporting JS/JSON, and importing JSON.
 */
export function useWeddingConfig(isGuestMode = false) {
  const [config, setConfig] = useState(() => {
    if (isGuestMode) return defaultWeddingConfig;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultWeddingConfig;
      return mergeWithDefaults(JSON.parse(saved));
    } catch {
      return defaultWeddingConfig;
    }
  });

  const hydratedRef = useRef(false);

  // Hydrate from IndexedDB on mount only in editor mode (guests always see live published config)
  useEffect(() => {
    if (isGuestMode) return undefined;
    let cancelled = false;
    loadConfigFromIDB().then((idbConfig) => {
      hydratedRef.current = true;
      if (!cancelled && idbConfig) {
        setConfig(mergeWithDefaults(idbConfig));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isGuestMode]);

  const persistNow = useCallback(
    async (nextConfig) => {
      if (isGuestMode) return;
      try {
        await saveConfigToIDB(nextConfig);
      } catch (err) {
        console.warn('IndexedDB save failed:', err);
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextConfig));
      } catch {
        // Large photo batches may exceed localStorage 5MB quota; IndexedDB handles them.
      }
    },
    [isGuestMode]
  );

  useEffect(() => {
    if (isGuestMode || !hydratedRef.current) return;
    persistNow(config);
  }, [config, isGuestMode, persistNow]);

  const updateConfig = useCallback((updater) => {
    setConfig((prev) => {
      const next =
        typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      return mergeWithDefaults(next);
    });
  }, []);

  const saveNow = useCallback(async () => {
    await persistNow(config);
    return true;
  }, [config, persistNow]);

  const resetConfig = useCallback(async () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    await clearConfigFromIDB();
    setConfig(defaultWeddingConfig);
  }, []);

  const exportConfigFile = useCallback(() => {
    const fileContent = `export const defaultWeddingConfig = ${JSON.stringify(
      config,
      null,
      2
    )};\n`;
    triggerDownload(
      'weddingConfig.js',
      fileContent,
      'application/javascript;charset=utf-8'
    );
  }, [config]);

  const exportConfigJSON = useCallback(() => {
    const jsonContent = JSON.stringify(config, null, 2);
    triggerDownload(
      'wedding-invitation-backup.json',
      jsonContent,
      'application/json;charset=utf-8'
    );
  }, [config]);

  const importConfigJSON = useCallback(
    (jsonText) => {
      const parsed = JSON.parse(jsonText);
      const merged = mergeWithDefaults(parsed);
      setConfig(merged);
      persistNow(merged);
      return merged;
    },
    [persistNow]
  );

  return {
    config,
    updateConfig,
    saveNow,
    resetConfig,
    exportConfigFile,
    exportConfigJSON,
    importConfigJSON,
  };
}
