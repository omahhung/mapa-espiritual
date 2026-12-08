import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// Publicado en GitHub Pages: https://omahhung.github.io/mapa-espiritual/
export default defineConfig({
  site: 'https://omahhung.github.io',
  base: '/mapa-espiritual',
  integrations: [sitemap()],
});