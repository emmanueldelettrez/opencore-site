import { describe, expect, it } from 'vitest';
import { chargerContenu } from '../../src/lib/contenu';
import { lirePage, pagesFabriquees } from './outils';

const coordonnees = chargerContenu('coordonnees');
const commun = chargerContenu('commun');

describe('mentions légales', () => {
  const { doc } = lirePage('mentions-legales/index.html');
  const texte = doc.querySelector('main')?.text ?? '';

  it.each(['944 774 470', 'SASU', 'Emmanuel Delettrez', 'GitHub', coordonnees.adresse, 'Limoges 944 774 470', '1 000 €'])('affiche « %s »', (attendu) => {
    expect(texte).toContain(attendu);
  });

  it('explique les données : aucun cookie, formulaire transmis par Web3Forms', () => {
    expect(texte).toContain('cookie');
    expect(texte).toContain('Web3Forms');
    expect(texte).not.toMatch(/sans être stockés(?! sur ce site)/);
  });

  it('donne le mail pour exercer ses droits', () => {
    const liens = doc.querySelectorAll('main a').map((a) => a.getAttribute('href'));
    expect(liens).toContain(`mailto:${coordonnees.mail}`);
  });
});

describe('pied de page', () => {
  it.each(pagesFabriquees())('%s : lien vers les mentions légales', (page) => {
    const { doc } = lirePage(page);
    const lienMentions = doc.querySelectorAll('footer a').find((a) => a.text.trim() === commun.pied.mentions);
    expect(lienMentions?.getAttribute('href')).toBe('/mentions-legales/');
  });
});
