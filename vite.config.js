import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps the build portable (Vercel, any static host, or a preview link)
export default defineConfig({
  plugins: [react()],
  base: './',
})
