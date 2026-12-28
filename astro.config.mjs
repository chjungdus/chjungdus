import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  integrations: [
    tailwind(),
    sitemap({
      // Nur Seiten, die in Google stehen sollen: keine Rechtsseiten, von EN/DE nur die Startseiten.
      filter: (page) => {
        const path = new URL(page).pathname;
        if (/^\/(en|de)\/.+/.test(path)) return false;
        return !['/aviso-legal/', '/privacidad/', '/condiciones/'].includes(path);
      },
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-ES',
          en: 'en-GB',
          de: 'de-DE',
        },
      },
    }),
  ],
  site: 'https://limpiezas-el-valle.es',
  redirects: {
    '/limpieza-en-las-merindades/': '/',
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
});
