import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Let Vite choose the next available port if 3000 is already in use.
    strictPort: false,
    open: true,
    proxy: {
      '/api' : {
        target: 'http://localhost:5157',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '/api')
      }
    }
  }
})
