import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

function resolveSiteUrl() {
  const candidates = [process.env.SITE_URL, process.env.URL, 'https://royss.netlify.app'];
  for (const value of candidates) {
    if (!value) continue;
    try {
      return new URL(value).toString().replace(/\/$/, '');
    } catch {
      // Ignore invalid/placeholder values and try the next candidate
    }
  }
}

const SITE_URL = resolveSiteUrl();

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
      minify: 'esbuild',
    },
    esbuild: {
      drop: ['console', 'debugger'],
    },
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});