import { useState, useEffect, useCallback } from 'react';
import { defaultWeddingConfig } from '../data/weddingConfig';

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
 * Hook that manages wedding configuration synced to localStorage,
 * with helpers for updating, resetting, exporting JS/JSON, and importing JSON.
 */
export function useWeddingConfig() {
  const [config, setConfig] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultWeddingConfig;
      return mergeWithDefaults(JSON.parse(saved));
    } catch {
      return defaultWeddingConfig;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (err) {
      console.warn('Could not persist wedding config to localStorage:', err);
    }
  }, [config]);

  const updateConfig = useCallback((updater) => {
    setConfig((prev) => {
      const next =
        typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      return mergeWithDefaults(next);
    });
  }, []);

  const resetConfig = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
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

  const importConfigJSON = useCallback((jsonText) => {
    const parsed = JSON.parse(jsonText);
    const merged = mergeWithDefaults(parsed);
    setConfig(merged);
    return merged;
  }, []);

  return {
    config,
    updateConfig,
    resetConfig,
    exportConfigFile,
    exportConfigJSON,
    importConfigJSON,
  };
}
