import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// `base` must match the GitHub Pages project path (https://rafthouse.github.io/music-academy/)
// for production asset URLs to resolve, while dev keeps serving from root.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/music-academy/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
}))