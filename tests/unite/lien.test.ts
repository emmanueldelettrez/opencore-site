import { describe, expect, it } from 'vitest';
import { lien, lienTel } from '../../src/lib/lien';

describe('lien', () => {
  it('garde le chemin quand le site est à la racine', () => {
    expect(lien('/parcours/', '/')).toBe('/parcours/');
  });
  it('préfixe le chemin de base du site de test', () => {
    expect(lien('/parcours/', '/opencore-site/')).toBe('/opencore-site/parcours/');
  });
  it('gère une base sans barre finale et la page racine', () => {
    expect(lien('/', '/opencore-site')).toBe('/opencore-site/');
  });
});

describe('lienTel', () => {
  it('convertit un numéro français en lien international', () => {
    expect(lienTel('06 10 57 82 09')).toBe('tel:+33610578209');
  });
});
