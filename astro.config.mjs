// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kumo-seo.ch',
  integrations: [sitemap()],
  output: 'static',
});
