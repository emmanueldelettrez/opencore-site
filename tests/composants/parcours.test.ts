import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { beforeAll, describe, expect, it } from 'vitest';
import Experience from '../../src/components/Experience.astro';
import IntroPage from '../../src/components/IntroPage.astro';
import LienLinkedIn from '../../src/components/LienLinkedIn.astro';
import Partenaires from '../../src/components/Partenaires.astro';

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});

const experience = {
  titre: 'Richard Walter Productions',
  fonction: 'Coordinateur technique',
  periode: '2019 → aujourd’hui',
  lien: undefined as string | undefined,
  references: [
    { nom: 'ZAZ', mis_en_avant: true },
    { nom: 'Møme', mis_en_avant: false },
  ],
};

describe('Experience', () => {
  it("n'a aucun lien quand le champ lien est vide", async () => {
    const html = await container.renderToString(Experience, { props: { experience } });
    expect(html).not.toContain('<a');
    expect(html).toContain('Richard Walter Productions');
  });

  it('met un lien sur le titre quand le champ lien est rempli', async () => {
    const html = await container.renderToString(Experience, {
      props: { experience: { ...experience, lien: 'https://exemple.fr/' } },
    });
    expect(html).toMatch(/<a href="https:\/\/exemple\.fr\/" rel="noopener"[^>]*>\s*Richard Walter Productions/);
  });

  it('affiche période, fonction et toutes les références en texte', async () => {
    const html = await container.renderToString(Experience, { props: { experience } });
    const texte = parse(html).text;
    for (const t of ['2019 → aujourd’hui', 'Coordinateur technique', 'ZAZ', 'Møme']) expect(texte).toContain(t);
    expect(html).not.toContain('<img');
  });

  it('ne laisse aucun élément vide sans fonction ni référence', async () => {
    const html = await container.renderToString(Experience, {
      props: { experience: { ...experience, fonction: undefined, references: [] } },
    });
    expect(html).not.toContain('<ul');
    expect(html).not.toMatch(/<p[^>]*>\s*<\/p>/);
  });
});

describe('Partenaires', () => {
  const partenaires = {
    titre: "Ils m'ont fait confiance",
    liste: [
      { nom: 'Richard Walter Productions', periode: undefined, lien: undefined },
      { nom: 'Compagnie AlixM', periode: '2024-2026', lien: 'https://alixm.example/' },
    ],
  };

  it('affiche chaque partenaire, avec sa période quand elle existe', async () => {
    const html = await container.renderToString(Partenaires, { props: { partenaires } });
    const texte = parse(html).text;
    expect(texte).toContain("Ils m'ont fait confiance");
    expect(texte).toContain('Richard Walter Productions');
    expect(texte).toContain('2024-2026');
    expect(html).not.toMatch(/<(span|p)[^>]*>\s*<\/\1>/);
  });

  it('met un lien seulement sur le partenaire qui en a un', async () => {
    const html = await container.renderToString(Partenaires, { props: { partenaires } });
    const liens = parse(html).querySelectorAll('a');
    expect(liens).toHaveLength(1);
    expect(liens[0].getAttribute('href')).toBe('https://alixm.example/');
    expect(liens[0].getAttribute('rel')).toBe('noopener');
  });
});

describe('LienLinkedIn', () => {
  it("n'est pas rendu quand l'adresse LinkedIn est absente", async () => {
    const html = await container.renderToString(LienLinkedIn, {
      props: { url: undefined, texte: 'Voir le profil LinkedIn' },
    });
    expect(html).not.toContain('<a');
    expect(html).not.toContain('Voir le profil LinkedIn');
  });

  it("pointe vers l'adresse LinkedIn quand elle est remplie", async () => {
    const html = await container.renderToString(LienLinkedIn, {
      props: { url: 'https://www.linkedin.com/in/emmanueldelettrez/', texte: 'Voir le profil LinkedIn' },
    });
    expect(html).toMatch(/<a [^>]*href="https:\/\/www\.linkedin\.com\/in\/emmanueldelettrez\/"[^>]*>/);
    expect(html).toContain('rel="noopener"');
  });
});

describe('IntroPage', () => {
  it('affiche titre, intro et bouton vers le bloc contact', async () => {
    const html = await container.renderToString(IntroPage, {
      props: { titre: 'Parcours', intro: '25 ans de spectacle vivant.', boutonRdv: 'Demander un rendez-vous' },
    });
    const doc = parse(html);
    expect(doc.querySelector('h1')?.text.trim()).toBe('Parcours');
    expect(doc.text).toContain('25 ans de spectacle vivant.');
    expect(doc.querySelector('a')?.getAttribute('href')).toBe('#contact');
  });
});
