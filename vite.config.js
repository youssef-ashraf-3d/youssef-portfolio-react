import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base, because the published site is served from the domain root with
// ./assets/... paths.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', assetsDir: 'assets' },
});
