import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: { dedupe: ['three'] },
  base: '/Laptop-Hardware-Explorer/',
  plugins: [react(), tailwindcss()],
});
