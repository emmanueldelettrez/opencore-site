import { describe, expect, it } from 'vitest';
import { chargerContenu } from '../../src/lib/contenu';
import { referencesMisesEnAvant } from '../../src/lib/references';
import { lirePage } from './outils';

const accueil = chargerContenu('accueil');
const commun = chargerContenu('commun');
const { html, doc } = lirePage('index.html');

describe("page d'accueil fabriquée", () => {
  it("affiche l'accroche", () => {
    expect(doc.querySelector('h1')?.text).toContain(accueil.accroche);
  });

  it('le bouton de rendez-vous mène au bloc contact', () => {
    const bouton = doc.querySelectorAll('a').find((a) => a.text.trim() === commun.bouton_rdv);
    expect(bouton?.getAttribute('href')).toBe('#contact');
    expect(doc.getElementById('contact')).not.toBeNull();
  });

  it('propose le téléphone cliquable', () => {
    expect(html).toContain('href="tel:+33610578209"');
  });

  it('affiche les 7 références mises en avant', () => {
    const noms = referencesMisesEnAvant(chargerContenu('parcours'));
    expect(noms).toHaveLength(7);
    for (const nom of noms) expect(doc.text).toContain(nom);
  });

  it('affiche la photo, décrite', () => {
    const img = doc.querySelector('.hero picture img');
    expect(img).not.toBeNull();
    expect(accueil.photo_alt).toBeTruthy();
    expect(img?.getAttribute('alt')).toBe(accueil.photo_alt);
    expect(img?.getAttribute('loading')).toBe('eager');
  });
});
