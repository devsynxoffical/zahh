import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The app is uploaded into a sub-folder (e.g. public_html/portal), so all paths are relative.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', emptyOutDir: true, chunkSizeWarningLimit: 1500 },
  server: { proxy: { '/api': 'http://127.0.0.1:8099' } },
});
