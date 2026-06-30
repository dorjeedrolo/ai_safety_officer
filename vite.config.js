import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
//
// `base: './'` makes all built asset paths relative, so the app works
// whether it's served from a GitHub Pages project site
// (https://username.github.io/repo-name/) or a custom domain at the root.
export default defineConfig({
  plugins: [react()],
  base: './',
})
