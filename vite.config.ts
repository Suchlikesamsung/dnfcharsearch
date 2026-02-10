import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  server: {
    proxy: {
      '/dnf': {
        target: 'https://api.neople.co.kr/df',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/dnf/, ''),
      },
    },
  },
});