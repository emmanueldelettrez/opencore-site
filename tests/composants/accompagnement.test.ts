import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { beforeAll, describe, expect, it } from 'vitest';
import Axe from '../../src/components/Axe.astro';
import Etapes from '../../src/components/Etapes.astro';
import Financement from '../../src/components/Financement.astro';
import Realisation from '../../src/components/Realisation.astro';
import Temps from '../../src/components/Temps.astro';
import { chargerContenu } from '../../src/lib/contenu';

const accompagnement = chargerContenu('accompagnement');

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});

describe('Axe', () => {
  it('affiche le titre, le résultat et le dessin de son icône', async () => {
    const html = await container.renderToString(Axe, {
      props: { titre: 'Vos dossiers, montés par vous.', resultat: 'Vous construisez seul chaque demande.', icone: 'dossier' },
    });
    expect(html).toContain('Vos dossiers, montés par vous.');
    expect(html).toContain('Vous construisez seul chaque demande.');
    expect(html).toContain('<svg');
    // Tracé propre à l'icône « dossier » (et pas celui d'une autre icône).
    expect(html).toContain('m6 14 1.5-2.9');
    expect(html).not.toContain('m16.24 7.76');
  });
});

describe('Temps', () => {
  it('affiche son titre, son intro et tous ses axes', async () => {
    const temps = accompagnement.temps[0];
    const html = await container.renderToString(Temps, { props: { temps } });
    const texte = parse(html).text;
    expect(texte).toContain(temps.titre);
    expect(texte).toContain(temps.intro);
    expect(html.match(/<svg/g)).toHaveLength(temps.axes.length);
  });
});

describe('Realisation', () => {
  it('affiche les offres et leur mode de financement', async () => {
    const html = await container.renderToString(Realisation, { props: { realisation: accompagnement.realisation } });
    for (const offre of accompagnement.realisation.offres) expect(html).toContain(offre.titre);
    expect(parse(html).text).toContain(accompagnement.realisation.financement);
  });
});

describe('Etapes', () => {
  it('affiche les étapes dans une liste numérotée, dans l’ordre', async () => {
    const html = await container.renderToString(Etapes, { props: { etapes: accompagnement.etapes } });
    expect(html).toContain('<ol');
    const positions = accompagnement.etapes.liste.map((e) => html.indexOf(e.titre));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });
});

describe('Financement', () => {
  it('affiche la citation et chaque piste avec son public', async () => {
    const html = await container.renderToString(Financement, { props: { financement: accompagnement.financement } });
    expect(html).toContain('<blockquote');
    for (const piste of accompagnement.financement.pistes) {
      expect(html).toContain(piste.nom);
      expect(html).toContain(piste.pour_qui);
    }
  });
});
