// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: set this to the real domain once it's bought (e.g. https://jesseramos.com).
// It's used for the sitemap and for the preview images links show when texted.
const SITE_URL = process.env.SITE_URL ?? 'https://ramos.example.workers.dev';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  image: {
    responsiveStyles: true,
  },
});
