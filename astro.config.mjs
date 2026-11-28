import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// [REPLACE: your-domain.com] — Update this when you add a custom domain
const SITE_URL = 'https://[REPLACE: your-domain.com]';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [
    sitemap({
      serialize(item) {
        return {
          ...item,
          url: item.url.replace(/\/$/, ''),
        };
      },
    }),
  ],
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      cssMinify: true,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
    },
  },
});