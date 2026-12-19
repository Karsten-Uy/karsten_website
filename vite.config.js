import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Recompress raster images + minify SVGs at build time (sources untouched).
    // WebP is excluded on purpose: the page backgrounds and the Kirby mascot are
    // animated lossless WebPs that sharp would flatten to a single frame, and the
    // static WebP photos are already encoded at their final size/quality.
    ViteImageOptimizer({
      test: /\.(jpe?g|png|svg|avif|tiff)$/i,
      png: { quality: 80 },
      jpeg: { quality: 80 },
      jpg: { quality: 80 },
    }),
  ],
  base: "/",
  build: {
    // Keep images as separate files (they're mostly lazy-loaded, below-the-fold
    // logos) instead of base64-inlining them into the main JS bundle, where they
    // would block first render. Tiny icons under 1 KB still inline.
    assetsInlineLimit: 1024,
    rollupOptions: {
      output: {
        // Split rarely-changing libraries into their own long-cache chunks so
        // app-code deploys don't invalidate them, and the big animation lib
        // downloads in parallel with the app bundle.
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
})
