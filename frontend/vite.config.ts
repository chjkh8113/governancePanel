import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      'governancepanel.cloudinative.com'
    ],
    proxy: {
      '/api': {
        target: process.env.NODE_ENV === 'development' && process.env.DOCKER_ENV 
          ? 'http://backend:8080' 
          : 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
  build: {
    // Ensure all dependencies are properly bundled
    commonjsOptions: {
      include: [/node_modules/],
      transformMixedEsModules: true
    },
    rollupOptions: {
      output: {
        // Ensure proper code splitting for large libraries
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'chart-vendor': ['chart.js', 'react-chartjs-2', 'recharts'],
          'map-vendor': ['leaflet', 'react-leaflet'],
          'ui-vendor': ['lucide-react', '@heroicons/react'],
          'i18n-vendor': ['i18next', 'react-i18next', 'i18next-browser-languagedetector']
        },
        // Add chunk file naming for better CDN caching
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]'
      }
    },
    // Inline small assets to reduce CDN requests
    assetsInlineLimit: 4096,
    // Generate source maps for debugging
    sourcemap: true
  },
  optimizeDeps: {
    // Ensure these packages are pre-bundled for production
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'chart.js',
      'react-chartjs-2',
      'recharts',
      'leaflet',
      'react-leaflet',
      'lucide-react',
      '@heroicons/react/20/solid',
      '@heroicons/react/24/outline',
      '@heroicons/react/24/solid',
      'i18next',
      'react-i18next',
      'i18next-browser-languagedetector',
      'axios',
      'date-fns'
    ]
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    testTimeout: 30000, // 30 seconds timeout per test
    exclude: [
      'node_modules/**',
      'tests/**', // Exclude Playwright e2e tests
      'dist/**',
      '**/*.spec.ts' // Exclude any .spec.ts files (Playwright convention)
    ],
    coverage: {
      provider: 'c8',
      reporter: ['text', 'lcov', 'html'],
      exclude: [
        'node_modules/',
        'src/test/',
        '**/*.test.{ts,tsx}',
        '**/*.config.{js,ts}',
        'dist/',
        'tests/**' // Also exclude from coverage
      ],
    },
  },
})