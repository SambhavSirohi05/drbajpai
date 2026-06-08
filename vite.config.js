import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        journals: resolve(__dirname, 'journals.html'),
        events: resolve(__dirname, 'events.html'),
        medals: resolve(__dirname, 'progress-medals.html'),
        news: resolve(__dirname, 'news.html'),
        products: resolve(__dirname, 'products.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
});
