import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import deployment from './src/config/deployment.json' with { type: 'json' }

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || (process.env.GITHUB_ACTIONS ? deployment.basePath : '/'),
  server: {
    port: 3000,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  }
})
