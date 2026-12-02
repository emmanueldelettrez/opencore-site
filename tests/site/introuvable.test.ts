import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { chargerContenu } from '../../src/lib/contenu';
import { lirePage, pagesFabriquees } from './outils';

const introuvable = chargerContenu('introuvable');

describe('page « introuvable » (adresse erronée)', () => {
  it('existe à l’endroit où GitHub Pages la cherche', () => {
    expect(pagesFabriquees()).toContain('404.html');
  });

  it('affiche son titre et ramène à l’accueil', () => {
    const { doc } = lirePage('404.html');
    expect(doc.querySelector('main h1')?.text.trim()).toBe(introuvable.titre);
    const retour = doc.querySelectorAll('main a').find((a) => a.text.trim() === introuvable.lien_retour);
    expect(retour?.getAttribute('href')).toBe('/');
  });

  it('est exclue de Google', () => {
    const { doc } = lirePage('404.html');
    expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
    expect(readFileSync('dist/sitemap-0.xml', 'utf8')).not.toContain('404');
  });
});
