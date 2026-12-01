import { describe, expect, it } from 'vitest';
import { referencesMisesEnAvant } from '../../src/lib/references';
import type { Parcours } from '../../src/content/schemas';

function parcoursAvec(experiences: Parcours['experiences']): Parcours {
  return {
    seo: { titre: 't', description: 'd' },
    titre: 't',
    message: 'm',
    experiences,
    partenaires: { titre: 'p', liste: [] },
    linkedin_texte: 'l',
  };
}

describe('referencesMisesEnAvant', () => {
  it("garde les références « oui » dans l'ordre des expériences", () => {
    const p = parcoursAvec([
      { titre: 'A', periode: '1', references: [{ nom: 'X', mis_en_avant: true }, { nom: 'Y', mis_en_avant: false }] },
      { titre: 'B', periode: '2', references: [{ nom: 'Z', mis_en_avant: true }] },
    ]);
    expect(referencesMisesEnAvant(p)).toEqual(['X', 'Z']);
  });

  it('renvoie une liste vide si aucune référence n’est mise en avant', () => {
    const p = parcoursAvec([
      { titre: 'A', periode: '1', references: [{ nom: 'X', mis_en_avant: false }] },
    ]);
    expect(referencesMisesEnAvant(p)).toEqual([]);
  });
});
