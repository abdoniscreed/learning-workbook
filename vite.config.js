import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change the base to '/' for Vercel, or '/your-repo-name/' for GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/',
})
