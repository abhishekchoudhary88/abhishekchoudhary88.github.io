import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base './' ensures assets and bundles resolve properly on GitHub Pages (root or subpath)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'motion-vendor': ['framer-motion', 'gsap'],
        },
      },
    },
  },
})
