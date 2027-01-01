import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const repositoryBase = '/HARDAX-VT-Intelligence/';
const isCapacitorBuild = process.env.CAPACITOR_BUILD === 'true';
const base = isCapacitorBuild ? '/' : process.env.GITHUB_ACTIONS === 'true' ? repositoryBase : '/';

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'HARDAX VT Intelligence',
        short_name: 'HARDAX VT',
        description: 'Consulta de hashes e informes VirusTotal',
        theme_color: '#10131d',
        background_color: '#0c1019',
        display: 'standalone',
        start_url: base,
        scope: base,
        lang: 'es',
        icons: [
          {
            src: `${base}favicon.svg`,
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,ico,png,webp}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true
      }
    })
  ],
  build: {
    target: 'es2022',
    sourcemap: false
  }
});