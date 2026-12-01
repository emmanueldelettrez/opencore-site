import { describe, expect, it } from 'vitest';
import { chargerContenu } from '../../src/lib/contenu';
import { schemas, type NomContenu } from '../../src/content/schemas';

describe('chargerContenu', () => {
  it("lit l'accompagnement : 2 temps, 6 + 2 axes, 2 offres, 3 étapes, 3 pistes", () => {
    const a = chargerContenu('accompagnement');
    expect(a.temps.length).toBe(2);
    expect(a.temps[0].axes.length).toBe(6);
    expect(a.temps[1].axes.length).toBe(2);
    expect(a.temps[0].axes[3].titre).toBe('Vos dossiers, montés par vous.');
    expect(a.realisation.offres.length).toBe(2);
    expect(a.etapes.liste.length).toBe(3);
    expect(a.financement.pistes.length).toBe(3);
  });

  it('lit les coordonnées', () => {
    expect(chargerContenu('coordonnees').telephone).toBe('06 10 57 82 09');
  });

  it('refuse un contenu invalide en nommant le fichier et le champ', () => {
    expect(() => chargerContenu('accueil', 'tests/fixtures/invalide')).toThrow(
      /accueil\.yml.*accroche/s,
    );
  });

  it('signale un fichier YAML mal écrit en nommant le fichier', () => {
    expect(() => chargerContenu('accueil', 'tests/fixtures/illisible')).toThrow(
      /illisible\/accueil\.yml/,
    );
  });

  it.each(Object.keys(schemas) as NomContenu[])('le fichier %s.yml est valide', (nom) => {
    expect(() => chargerContenu(nom)).not.toThrow();
  });
});
