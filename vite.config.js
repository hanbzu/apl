import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/apl/',
  plugins: [react()],
  build: { outDir: 'build' },
});
