import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { lirePage, pagesFabriquees } from './outils';

/**
 * Phase de test : site servi sur https://emmanueldelettrez.github.io/opencore-site/.
 * Le test fabrique lui-même cette version, dans un dossier séparé.
 */
const DOSSIER = 'dist-base';
const SITE = 'https://emmanueldelettrez.github.io';
const BASE = '/opencore-site/';

beforeAll(() => {
  // Vitest injecte BASE_URL, MODE, DEV… dans l'environnement : la fabrication
  // en hériterait (BASE_URL écraserait la base). On les retire.
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([k]) => !['BASE_URL', 'MODE', 'DEV', 'PROD', 'SSR'].includes(k)),
  );
  execSync(`npx astro build --outDir ${DOSSIER}`, {
    env: { ...env, SITE_BASE: '/opencore-site', SITE_URL: SITE },
    stdio: 'ignore',
  });
}, 180_000);

const interne = (v: string) => !/^(#|tel:|mailto:|https?:|\/\/)/.test(v);

describe('site servi sous /opencore-site/', () => {
  it('chaque lien et ressource interne commence par /opencore-site/', () => {
    const fautifs: string[] = [];
    for (const page of pagesFabriquees(DOSSIER)) {
      const { doc } = lirePage(page, DOSSIER);
      for (const el of doc.querySelectorAll('[href], [src]')) {
        const v = el.getAttribute('href') ?? el.getAttribute('src') ?? '';
        if (interne(v) && !v.startsWith(BASE)) fautifs.push(`${page} : ${v}`);
      }
    }
    expect(fautifs).toEqual([]);
  });

  it('après envoi du formulaire, le retour se fait sur la page merci du site de test', () => {
    const { doc } = lirePage('index.html', DOSSIER);
    expect(doc.querySelector('[name="redirect"]')?.getAttribute('value')).toBe(`${SITE}${BASE}merci/`);
  });

  it('adresse canonique et plan du site suivent l’adresse de test', () => {
    const { doc } = lirePage('parcours/index.html', DOSSIER);
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${SITE}${BASE}parcours/`);
    expect(readFileSync(`${DOSSIER}/robots.txt`, 'utf8')).toContain(`Sitemap: ${SITE}${BASE}sitemap-index.xml`);
  });
});
