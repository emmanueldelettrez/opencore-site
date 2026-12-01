import { describe, expect, it } from 'vitest';
import { chargerContenu } from '../../src/lib/contenu';
import { lirePage } from './outils';

const parcours = chargerContenu('parcours');
const commun = chargerContenu('commun');
const { doc } = lirePage('parcours/index.html');

describe('page Parcours fabriquée', () => {
  it('cite Richard Walter Productions et la Compagnie AlixM', () => {
    expect(doc.text).toContain('Richard Walter Productions');
    expect(doc.text).toContain('Compagnie AlixM');
  });

  it('propose le lien LinkedIn', () => {
    const liens = doc.querySelectorAll('a').map((a) => a.getAttribute('href'));
    expect(liens).toContain('https://www.linkedin.com/in/emmanueldelettrez/');
  });

  it("s'ouvre sur le titre, le message et le bouton de rendez-vous", () => {
    expect(doc.querySelector('main h1')?.text.trim()).toBe(parcours.titre);
    expect(doc.querySelector('main')?.text).toContain(parcours.message);
    const bouton = doc.querySelectorAll('main a').find((a) => a.text.trim() === commun.bouton_rdv);
    expect(bouton?.getAttribute('href')).toBe('#contact');
  });

  it('affiche chaque expérience et toutes ses références, en texte', () => {
    for (const e of parcours.experiences) {
      expect(doc.text).toContain(e.titre);
      for (const r of e.references) expect(doc.text).toContain(r.nom);
    }
    expect(doc.querySelectorAll('.frise img')).toHaveLength(0);
  });

  it('marque « Parcours » comme page active dans le menu', () => {
    expect(doc.querySelector('nav a[aria-current="page"]')?.text.trim()).toBe(commun.menu.parcours);
  });

  it('affiche la photo en tête, décrite', () => {
    const img = doc.querySelector('.hero picture img');
    expect(img).not.toBeNull();
    expect(parcours.photo_alt).toBeTruthy();
    expect(img?.getAttribute('alt')).toBe(parcours.photo_alt);
  });
});
