import { defineConfig, type UserConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const config = {
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['favicon.svg'],
    manifest: {
      name: 'Recall — Flashcard Studio',
      short_name: 'Recall',
      description: 'Offline-first flashcard learning app',
      theme_color: '#18233b',
      background_color: '#f5f7fb',
      display: 'standalone',
      start_url: '/',
      icons: [
        { src: '/pwa-192.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any' },
        { src: '/pwa-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any maskable' }
      ]
    },
    workbox: { navigateFallback: '/index.html' }
  })],
  test: { environment: 'jsdom', setupFiles: './tests/setup.ts' }
} as UserConfig & { test: { environment: string; setupFiles: string } };

export default defineConfig(config);
