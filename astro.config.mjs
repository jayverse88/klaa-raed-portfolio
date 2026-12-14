// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://klaa-raed.netlify.app',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Thank-you pages are only reached after sending the form,
      // and the demos show fictional businesses that must stay out of search results.
      filter: (page) => !/\/(merci|thanks)\/$/.test(page) && !page.includes('/demos/'),
    }),
  ],
});
