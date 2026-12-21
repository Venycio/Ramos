// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The live domain. Can be overridden with the SITE_URL build variable.
// It's used for the sitemap and for the preview images links show when texted.
const SITE_URL = process.env.SITE_URL ?? 'https://jessedanielramos.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  image: {
    responsiveStyles: true,
  },
});
