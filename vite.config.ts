import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const rawBase = process.env.VITE_BASE_PATH || './';
const appBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const manifestRoot = appBase === './' ? './' : appBase;

export default defineConfig({
  base: appBase,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'image/icon.ico',
        'apple-touch-icon.png',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'pwa-maskable-512x512.png',
        'image/atlyss_loading_icon.png',
        'image/atlyss_save_editor_logo.png',
        'image/background.jpg',
        'image/item_config.png',
        'image/races/poon.png',
        'image/races/kubold.png',
        'image/races/imp.png',
        'image/races/chang.png',
        'image/races/byrdle.png',
        'data/level_item.txt',
        'data/level_item_legacy.txt',
        'config/item_config_72025_a3.json',
        'config/item_config_legacy.json',
      ],
      manifest: {
        id: manifestRoot,
        name: 'ATLYSS Save Editor',
        short_name: 'ATLYSS Edit',
        description:
          'Offline-ready save editor for ATLYSS with item catalog, race presets, and multi-language support.',
        theme_color: '#eedcc7',
        background_color: '#eedcc7',
        display: 'standalone',
        start_url: manifestRoot,
        scope: manifestRoot,
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,svg,txt,json,ogg,mp3,ogx,woff,woff2}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^\/api\/(items|patch-notes|item-icon)(\?.*)?$/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'atlyss-live-api-cache',
              networkTimeoutSeconds: 4,
              expiration: {
                maxEntries: 250,
                maxAgeSeconds: 60 * 60 * 24 * 14,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: true,
        type: 'module',
      },
    }),
  ],
  assetsInclude: ['**/*.ogx'],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
    hmr: false,
    watch: {
      ignored: ['**/extracted_release/**', '**/dist/**', '**/.aistudio/**'],
    },
  },
});
