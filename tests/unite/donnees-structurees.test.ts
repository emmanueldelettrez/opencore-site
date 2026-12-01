import { describe, expect, it } from 'vitest';
import { chargerContenu } from '../../src/lib/contenu';
import { donneesStructurees } from '../../src/lib/donnees-structurees';

const coordonnees = chargerContenu('coordonnees');
const d = donneesStructurees({
  coordonnees,
  description: 'Description',
  urlSite: 'https://opencore.fr/',
  urlImage: 'https://opencore.fr/image.png',
});

describe('donneesStructurees', () => {
  it('décrit un ProfessionalService joignable', () => {
    expect(d['@type']).toBe('ProfessionalService');
    expect(d.name).toBe('OPEN CORE');
    expect(d.telephone).toBe('+33610578209');
    expect(d.email).toBe('contact@opencore.fr');
  });

  it("découpe l'adresse postale", () => {
    expect(d.address).toEqual({
      '@type': 'PostalAddress',
      streetAddress: '1 rue du Chataignol',
      postalCode: '87130',
      addressLocality: 'La Croisille-sur-Briance',
      addressCountry: 'FR',
    });
  });

  it('liste les 3 départements desservis', () => {
    expect(d.areaServed.map((a) => a.name)).toEqual(['Haute-Vienne', 'Corrèze', 'Creuse']);
  });

  it('renvoie vers LinkedIn, et seulement si le champ est rempli', () => {
    expect(d.sameAs).toEqual(['https://www.linkedin.com/in/emmanueldelettrez/']);
    const sansLinkedin = donneesStructurees({
      coordonnees: { ...coordonnees, linkedin: undefined },
      description: 'x',
      urlSite: 'https://opencore.fr/',
      urlImage: 'https://opencore.fr/image.png',
    });
    expect(sansLinkedin.sameAs).toBeUndefined();
  });
});
