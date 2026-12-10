import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Vercel uses '/', while the GitHub Pages workflow sets the repository subpath.
  base: process.env.GITHUB_PAGES === 'true' ? '/my-portfolio/' : '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
