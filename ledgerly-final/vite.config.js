import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

// Multi-page build: landing + 7 dashboard pages = 8 real pages
const pages = ['index', 'overview', 'customers', 'orders', 'analytics', 'reports', 'settings', 'profile']

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, fileURLToPath(new URL(`./${p}.html`, import.meta.url))])),
    },
  },
})
