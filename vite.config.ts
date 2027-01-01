import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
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
        start_url: '/',
        lang: 'es'
      }
    })
  ]
});