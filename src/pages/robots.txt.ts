import type { APIRoute } from 'astro';

/** robots.txt : tout est indexable ; indique le plan du site. */
export const GET: APIRoute = ({ site }) => {
  const plan = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}sitemap-index.xml`, site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${plan.href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
