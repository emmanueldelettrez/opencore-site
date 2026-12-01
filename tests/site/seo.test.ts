import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { NomContenu } from '../../src/content/schemas';
import { chargerContenu } from '../../src/lib/contenu';
import { lirePage } from './outils';

/** Page fabriquée → fichier de contenu qui porte son titre et sa description. */
const PAGES: [string, string, NomContenu][] = [
  ['index.html', '', 'accueil'],
  ['accompagnement/index.html', 'accompagnement/', 'accompagnement'],
  ['parcours/index.html', 'parcours/', 'parcours'],
  ['mentions-legales/index.html', 'mentions-legales/', 'mentions'],
  ['merci/index.html', 'merci/', 'merci'],
];

describe.each(PAGES)('référencement de %s', (page, chemin, nom) => {
  const { doc } = lirePage(page);
  const seo = (chargerContenu(nom) as { seo: { titre: string; description: string } }).seo;
  const meta = (attr: string, val: string) => doc.querySelector(`meta[${attr}="${val}"]`)?.getAttribute('content');

  it('titre et description viennent du contenu', () => {
    expect(doc.querySelector('title')?.text).toBe(seo.titre);
    expect(meta('name', 'description')).toBe(seo.description);
  });

  it('adresse canonique absolue sur opencore.fr', () => {
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`https://opencore.fr/${chemin}`);
  });

  it('langue française', () => {
    expect(doc.querySelector('html')?.getAttribute('lang')).toBe('fr');
  });

  it('aperçu de partage complet, image en adresse absolue', () => {
    expect(meta('property', 'og:title')).toBe(seo.titre);
    expect(meta('property', 'og:description')).toBe(seo.description);
    expect(meta('property', 'og:image')).toMatch(/^https:\/\/opencore\.fr\/.+\.png$/);
  });
});

describe('plan du site et robots', () => {
  it('le plan du site existe et exclut la page merci', () => {
    expect(existsSync('dist/sitemap-index.xml')).toBe(true);
    const plan = readFileSync('dist/sitemap-0.xml', 'utf8');
    expect(plan).toContain('<loc>https://opencore.fr/</loc>');
    expect(plan).toContain('<loc>https://opencore.fr/parcours/</loc>');
    expect(plan).not.toContain('/merci/');
  });

  it('robots.txt référence le plan du site', () => {
    expect(readFileSync('dist/robots.txt', 'utf8')).toContain('Sitemap: https://opencore.fr/sitemap-index.xml');
  });

  it('la page merci est exclue de Google, les autres non', () => {
    expect(lirePage('merci/index.html').doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
    expect(lirePage('index.html').doc.querySelector('meta[name="robots"]')).toBeNull();
  });
});

describe('données structurées', () => {
  it("l'accueil déclare un ProfessionalService complet", () => {
    const script = lirePage('index.html').doc.querySelector('script[type="application/ld+json"]');
    const d = JSON.parse(script?.text ?? '{}');
    expect(d['@type']).toBe('ProfessionalService');
    expect(d.telephone).toBeTruthy();
    expect(d.email).toBe('contact@opencore.fr');
    expect(d.address?.postalCode).toBe('87130');
    expect(d.areaServed.map((a: { name: string }) => a.name)).toEqual(['Haute-Vienne', 'Corrèze', 'Creuse']);
    expect(d.sameAs).toContain('https://www.linkedin.com/in/emmanueldelettrez/');
  });
});

describe('Google Search Console', () => {
  it('le fichier de validation est servi à la racine, au contenu attendu par Google', () => {
    expect(readFileSync('dist/googlea0a0fc833c8eb3cb.html', 'utf8').trim()).toBe(
      'google-site-verification: googlea0a0fc833c8eb3cb.html',
    );
  });
});
