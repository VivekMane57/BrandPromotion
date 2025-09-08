import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Enables fallback to index.html for SPA routes
    fs: {
      strict: false
    }
  },
  build: {
    rollupOptions: {
      input: '/index.html'
    }
  }
});
