import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset paths are REQUIRED for Protozoa (protozoa.amazon.dev)
  base: './',
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
});
