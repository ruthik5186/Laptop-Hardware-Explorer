import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: { dedupe: ['three'] },
  base: '/Laptop-Hardware-Explorer/',
  plugins: [react(), tailwindcss(), {
    name: 'compressed-models',
    apply: 'build',
    generateBundle() {
      for (const name of ['overview.glb', 'studies.glb']) {
        const fileName = 'models/' + name;
        const source = gzipSync(readFileSync('public/' + fileName), { level: 9 });
        this.emitFile({ type: 'asset', fileName: fileName + '.gz.bin', source });
      }
    },
  }],
});
