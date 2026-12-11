import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://basilea-impressions.netlify.app', // change when the real domain exists
  trailingSlash: 'always',
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', am: 'am' } } })],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'am'],
    routing: { prefixDefaultLocale: false },
  },
});