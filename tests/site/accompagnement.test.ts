import { describe, expect, it } from 'vitest';
import { chargerContenu } from '../../src/lib/contenu';
import { lirePage } from './outils';

const accompagnement = chargerContenu('accompagnement');
const commun = chargerContenu('commun');
const { html, doc } = lirePage('accompagnement/index.html');

/** Les 8 axes, mot pour mot depuis SPEC.md §3.2. */
const AXES_SPEC = [
  'Une structure solide, un cap clair.',
  'Le juridique et la compta sous contrôle.',
  'Du pitch au jour J, vous pilotez.',
  'Vos dossiers, montés par vous.',
  'Des ressources diversifiées.',
  'Un lieu aux normes, des événements maîtrisés.',
  'Vous allez chercher vos interlocuteurs.',
  'Vous fédérez.',
];

describe('page Accompagnement fabriquée', () => {
  it('affiche les 8 axes de la spec', () => {
    const titres = doc.querySelectorAll('h3').map((h) => h.text.trim());
    for (const axe of AXES_SPEC) expect(titres).toContain(axe);
  });

  it('affiche la citation sur le financement', () => {
    expect(doc.text).toContain(
      'Notre accompagnement ne doit rien coûter à votre structure : on cherche ensemble qui le finance.',
    );
  });

  it('cite les dispositifs publics avec « ex. DLA »', () => {
    expect(doc.text).toContain('Dispositifs publics (ex. DLA)');
  });

  it("n'affiche aucun montant", () => {
    expect(html).not.toContain('€');
  });

  it('suit l’ordre : Temps 1, Temps 2, Réalisation, Comment ça marche, Qui finance', () => {
    const h2 = doc.querySelectorAll('main h2').map((h) => h.text.trim());
    expect(h2).toEqual([
      accompagnement.temps[0].titre,
      accompagnement.temps[1].titre,
      accompagnement.realisation.titre,
      accompagnement.etapes.titre,
      accompagnement.financement.titre,
    ]);
  });

  it("s'ouvre sur le titre, l'intro et le bouton de rendez-vous", () => {
    expect(doc.querySelector('main h1')?.text.trim()).toBe(accompagnement.titre);
    expect(doc.querySelector('main')?.text).toContain(accompagnement.intro);
    const bouton = doc.querySelectorAll('main a').find((a) => a.text.trim() === commun.bouton_rdv);
    expect(bouton?.getAttribute('href')).toBe('#contact');
  });

  it('marque « Accompagnement » comme page active dans le menu', () => {
    const actif = doc.querySelector('nav a[aria-current="page"]');
    expect(actif?.text.trim()).toBe(commun.menu.accompagnement);
  });
});
