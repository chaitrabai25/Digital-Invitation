import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Relative base ('./') ensures assets work on any GitHub Pages repo subpath
// (e.g. https://ChaitraBai22.github.io/aarav-meera-wedding/) OR custom domain.
export default defineConfig(({ mode }) => {
  const isSingleFile = mode === 'single';

  return {
    base: './',
    plugins: [
      react(),
      ...(isSingleFile ? [viteSingleFile()] : []),
    ],
    build: {
      outDir: isSingleFile ? 'dist-single' : 'dist',
      emptyOutDir: true,
    },
  };
});
