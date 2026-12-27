import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '^/api/v1/(group|professor|schedule)/': {
        target: process.env.API_TARGET || 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, ''),
        bypass(req) {
          if (req.method !== 'GET' && req.method !== 'HEAD') return false
        },
      },
    },
  },
})
