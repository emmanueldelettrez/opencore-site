import { describe, expect, it } from 'vitest';
import { lirePage, pagesFabriquees } from './outils';

const pages = pagesFabriquees();

describe('règles communes à toutes les pages', () => {
  it('le site contient au moins la page d’accueil', () => {
    expect(pages).toContain('index.html');
  });

  it.each(pages)('%s : aucun script exécutable', (page) => {
    const { doc } = lirePage(page);
    const scripts = doc.querySelectorAll('script').filter((s) => s.getAttribute('type') !== 'application/ld+json');
    expect(scripts).toHaveLength(0);
  });

  it.each(pages)('%s : aucune ressource chargée depuis un autre site', (page) => {
    const { doc } = lirePage(page);
    const ressources = [
      ...doc.querySelectorAll('img, source, script').map((e) => e.getAttribute('src') ?? e.getAttribute('srcset') ?? ''),
      ...doc.querySelectorAll('link').map((e) => e.getAttribute('href') ?? ''),
    ];
    const externes = ressources.filter((r) => /^(https?:)?\/\//.test(r) && !r.startsWith('https://opencore.fr/'));
    expect(externes).toEqual([]);
  });

  it.each(pages)('%s : aucun lien vide', (page) => {
    const { html } = lirePage(page);
    expect(html).not.toMatch(/href=""/);
  });
});
