import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import BandeauReferences from '../../src/components/BandeauReferences.astro';
import Hero from '../../src/components/Hero.astro';
import { chargerContenu } from '../../src/lib/contenu';
import { lien } from '../../src/lib/lien';

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});

describe('BandeauReferences', () => {
  it("ne rend rien quand aucune référence n'est mise en avant", async () => {
    const html = await container.renderToString(BandeauReferences, {
      props: { noms: [], titre: 'Sur scène avec', lienTexte: 'Voir le parcours' },
    });
    expect(html).not.toContain('<section');
    expect(html).not.toContain('Sur scène avec');
  });

  it('affiche les noms et un lien vers le parcours', async () => {
    const html = await container.renderToString(BandeauReferences, {
      props: { noms: ['ZAZ', 'Patricia Kaas'], titre: 'Sur scène avec', lienTexte: 'Voir le parcours' },
    });
    expect(html).toContain('ZAZ');
    expect(html).toContain('Patricia Kaas');
    expect(html).toContain(`href="${lien('/parcours/')}"`);
  });
});

describe('Hero', () => {
  const accueil = chargerContenu('accueil');

  it("n'affiche aucune image quand la photo est absente", async () => {
    const html = await container.renderToString(Hero, {
      props: { accueil: { ...accueil, photo: undefined }, boutonRdv: 'Demander un rendez-vous' },
    });
    expect(html).not.toContain('<img');
  });

  it('envoie le bouton de rendez-vous vers le bloc contact', async () => {
    const html = await container.renderToString(Hero, {
      props: { accueil, boutonRdv: 'Demander un rendez-vous' },
    });
    expect(html).toMatch(/href="#contact"[^>]*>\s*Demander un rendez-vous/);
  });

  it('affiche la note sur le financement sous le bouton', async () => {
    const html = await container.renderToString(Hero, {
      props: { accueil: { ...accueil, note_financement: 'Je vous aide à trouver des financements.' }, boutonRdv: 'Prendre rendez-vous' },
    });
    expect(html).toMatch(/Prendre rendez-vous[\s\S]*Je vous aide à trouver des financements\./);
  });
});
