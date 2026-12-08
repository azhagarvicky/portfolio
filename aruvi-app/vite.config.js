import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base './' keeps every URL relative, so the same build works at
// uat.azhagar.com/aruvi-ice-cream/, azhagar.com/aruvi-ice-cream/ and locally.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
