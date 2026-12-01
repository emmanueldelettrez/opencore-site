import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import Photo from '../../src/components/Photo.astro';
import { photoDepuisChemin } from '../../src/lib/photos';

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});

const CHEMIN = 'src/assets/photos/salle-gradins.jpg';

describe('Photo', () => {
  it('ne rend rien sans chemin (champ vide dans l’admin)', async () => {
    const html = await container.renderToString(Photo, { props: { chemin: undefined, alt: 'x' } });
    expect(html.trim()).toBe('');
  });

  it('rend une image optimisée, décrite et dimensionnée, chargée en différé', async () => {
    const html = await container.renderToString(Photo, { props: { chemin: CHEMIN, alt: 'Salle comble' } });
    expect(html).toContain('<picture');
    const img = html.match(/<img[^>]*>/)?.[0] ?? '';
    expect(img).toContain('alt="Salle comble"');
    expect(img).toMatch(/width="\d+"/);
    expect(img).toMatch(/height="\d+"/);
    expect(img).toContain('loading="lazy"');
  });

  it('se charge tout de suite quand elle est en haut de page', async () => {
    const html = await container.renderToString(Photo, { props: { chemin: CHEMIN, alt: 'x', prioritaire: true } });
    expect(html.match(/<img[^>]*>/)?.[0]).toContain('loading="eager"');
  });
});

describe('photoDepuisChemin', () => {
  it('accepte le chemin tel que l’écrit l’admin, avec ou sans « / » initial', () => {
    expect(photoDepuisChemin(CHEMIN)?.width).toBe(1440);
    expect(photoDepuisChemin(`/${CHEMIN}`)?.width).toBe(1440);
    expect(photoDepuisChemin(undefined)).toBeUndefined();
  });

  it('bloque la fabrication si la photo indiquée n’existe pas', () => {
    expect(() => photoDepuisChemin('src/assets/photos/absente.jpg')).toThrow(/Photo introuvable.*absente\.jpg/);
  });
});
