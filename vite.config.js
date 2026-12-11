import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Statische Website (ohne Backend). base './' damit sie unter jedem Pfad läuft, z. B. GitHub Pages.
const pages = {
  start: 'index.html',
  farben: 'farben.html',
  typografie: 'typografie.html',
  form: 'form.html',
  komponenten: 'komponenten.html',
  vergleich: 'vergleich.html',
  tokens: 'tokens.html',
  preview: 'preview.html',
  landingpage: 'beispiele/landingpage.html',
  kpi: 'beispiele/kpi.html',
  formular: 'beispiele/formular.html',
  finder: 'finder/index.html'
};

export default defineConfig({
  root: 'site',
  base: './',
  publicDir: false,
  build: {
    outDir: '../dist/site',
    emptyOutDir: true,
    chunkSizeWarningLimit: 4000,
    assetsInlineLimit: 0,
    rollupOptions: { input: Object.fromEntries(Object.entries(pages).map(([k, v]) => [k, resolve(import.meta.dirname, 'site', v)])) }
  },
  server: { fs: { allow: ['..'] } }
});
