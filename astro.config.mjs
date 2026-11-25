// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.electronictales.io',
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
  // Anciennes URLs de la version React (une page par section)
  redirects: {
    '/why': '/#why',
    '/concept': '/#concept',
    '/programme': '/#programme',
    '/signup': '/#signup',
    '/team': '/#team',
  },
});
