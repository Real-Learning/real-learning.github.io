import { defineConfig } from 'vite';
import injectHTML from 'vite-plugin-html-inject';
import { resolve } from 'path';

export default defineConfig({
  base: '/',

  plugins: [
    injectHTML(),
  ],

  build: {
    outDir: 'dist',
    manifest: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        faq: resolve(__dirname, 'faq.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        careers: resolve(__dirname, 'careers.html'),
        signup: resolve(__dirname, 'signup.html'),
        offer: resolve(__dirname, 'offer.html'),
        earlyaccess: resolve(__dirname, 'earlyaccess.html'),
      },
    },
  },
});
