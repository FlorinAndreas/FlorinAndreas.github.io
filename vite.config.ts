import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path defaults to './' so static output works cleanly on both
// GitHub Pages (project or user site) and Vercel without extra config.
export default defineConfig({
  plugins: [react()],
  base: './',
});
