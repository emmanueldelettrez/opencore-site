// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Phase de test sur GitHub Pages : SITE_URL = 'https://emmanueldelettrez.github.io',
// SITE_BASE = '/opencore-site'. Une fois sur opencore.fr : valeurs par défaut.
export default defineConfig({
  site: process.env.SITE_URL || 'https://opencore.fr',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  output: 'static',
  // La page « merci » n'a rien à faire dans Google.
  integrations: [sitemap({ filter: (page) => !page.includes('/merci/') })],
});
