import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset paths relative, so the build works on any host
// (Netlify, Vercel, GitHub Pages sub-folders, or opening via a static server).
export default defineConfig({
  plugins: [react()],
  base: './',
});
