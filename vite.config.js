import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5173,
    // Proxy API requests to backend - enables same-origin cookie handling
    proxy: {
      '/api': {
        target: 'http://84.247.147.193:8080',
        changeOrigin: true,
        secure: false,
        // Preserve cookies in proxy
        configure: (proxy, options) => {
          proxy.on('proxyReq', (proxyReq, req, res) => {
            // Log proxy requests for debugging
            console.log('[Vite Proxy] Proxying:', req.method, req.url);
          });
        }
      }
    }
  },
  css: {
    postcss: {
      plugins: [
        tailwindcss,
        autoprefixer,
      ],
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'icons/*.png'],

      manifest: {
        name: 'Joysnap - Make Your Memory Become Memorable',
        short_name: 'Joysnap',
        description: 'Chia sẻ khoảnh khắc đáng nhớ với bạn bè và gia đình',
        theme_color: '#ff5722',
        background_color: '#faf9f9',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: '/',
        scope: '/',
        lang: 'vi',
        icons: [
          {
            src: '/icons/icon-72x72.png',
            sizes: '72x72',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/icons/icon-96x96.png',
            sizes: '96x96',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/icons/icon-128x128.png',
            sizes: '128x128',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/icons/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/icons/icon-384x384.png',
            sizes: '384x384',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ],
        shortcuts: [
          {
            name: 'Tạo sự kiện',
            short_name: 'Tạo',
            description: 'Tạo sự kiện mới để chia sẻ khoảnh khắc',
            url: '/event/create',
            icons: [{ src: '/icons/icon-96x96.png', sizes: '96x96' }]
          },
          {
            name: 'Quét mã QR',
            short_name: 'Quét',
            description: 'Quét mã QR để tham gia sự kiện',
            url: '/scan',
            icons: [{ src: '/icons/icon-96x96.png', sizes: '96x96' }]
          },
          {
            name: 'Trang chủ',
            short_name: 'Home',
            description: 'Quay lại trang chủ Joysnap',
            url: '/',
            icons: [{ src: '/icons/icon-96x96.png', sizes: '96x96' }]
          }
        ],
        id: '/'
      },

      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],

        runtimeCaching: [
          {
            // Cache API responses - hardcoded URL vì import.meta không hoạt động trong Service Worker
            urlPattern: ({ url }) => {
              const apiBase = 'http://84.247.147.193:8080';
              try {
                const base = new URL(apiBase);
                return url.origin === base.origin && url.pathname.startsWith('/api');
              } catch {
                return false;
              }
            },
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 2 // 2 giờ thay vì 24 giờ để data luôn fresh
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/images\.unsplash\.com\/.*$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'image-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 30
              }
            }
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365
              }
            }
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'static-image-cache',
              expiration: {
                maxEntries: 200,
                maxAgeSeconds: 60 * 60 * 24 * 30
              }
            }
          }
        ],

        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api/],
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true
      },

      devOptions: {
        enabled: true,
        type: 'module',
        navigateFallback: 'index.html'
      }
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk - Core libraries
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],

          // Animations chunk - Heavy library
          'vendor-animation': ['framer-motion'],

          // QR chunk - Only needed for scanning features
          'vendor-qr': ['qrcode.react', 'html5-qrcode'],

          // Icons chunk
          'vendor-icons': ['lucide-react'],
        }
      }
    },
    // Increase chunk size warning limit temporarily
    chunkSizeWarningLimit: 600
  }
})

