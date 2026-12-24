import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages project-site URL: https://<owner>.github.io/<repo>/
  base: '/Gun/',
  plugins: [react()],
})
