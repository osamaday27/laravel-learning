import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  base: './',
  plugins: [vue(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    // mermaid ships large optional layout engines; they are lazy-loaded only when a diagram renders
    chunkSizeWarningLimit: 3000 // Monaco + Mermaid chunks are lazy-loaded on demand
  }
})
