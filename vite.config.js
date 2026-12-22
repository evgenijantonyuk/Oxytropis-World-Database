import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Для GitHub Pages используется '/Oxytropis-World-Database/',
  // при переносе на Vercel/Netlify/Cloudflare Pages можно задать VITE_BASE_PATH='/'
  base:
    process.env.VITE_BASE_PATH ||
    (command === 'build' ? '/Oxytropis-World-Database/' : '/'),
  server: {
    proxy: {
      '/api': {
        target: 'https://trefle.io',
        changeOrigin: true,
        secure: false,
      },
    },
  },
}));
