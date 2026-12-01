// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// SITE_BASE : '/opencore-site' pendant la phase de test sur GitHub Pages,
// '/' une fois le site servi sur opencore.fr.
export default defineConfig({
  site: 'https://opencore.fr',
  base: process.env.SITE_BASE ?? '/',
  trailingSlash: 'always',
  output: 'static',
  // La page « merci » n'a rien à faire dans Google.
  integrations: [sitemap({ filter: (page) => !page.includes('/merci/') })],
});
