import { describe, expect, it } from 'vitest';
import { chargerContenu } from '../../src/lib/contenu';
import { lirePage, pagesFabriquees } from './outils';

const contact = chargerContenu('contact');
const merci = chargerContenu('merci');
const pages = pagesFabriquees();

describe('formulaire sur le site fabriqué', () => {
  it.each(pages)('%s : contient le formulaire avec la clé et le retour vers /merci/', (page) => {
    const { doc } = lirePage(page);
    const form = doc.querySelector('#contact form');
    expect(form?.getAttribute('action')).toBe('https://api.web3forms.com/submit');
    expect(form?.querySelector('[name="access_key"]')?.getAttribute('value')).toBe(contact.formulaire.cle_acces);
    expect(form?.querySelector('[name="redirect"]')?.getAttribute('value')).toBe('https://opencore.fr/merci/');
  });

  it('la page merci existe et affiche son titre', () => {
    expect(pages).toContain('merci/index.html');
    const { doc } = lirePage('merci/index.html');
    expect(doc.querySelector('main h1')?.text.trim()).toBe(merci.titre);
  });

  it("la page merci propose le retour à l'accueil", () => {
    const { doc } = lirePage('merci/index.html');
    const retour = doc.querySelectorAll('main a').find((a) => a.text.trim() === merci.lien_retour);
    expect(retour?.getAttribute('href')).toBe('/');
  });
});
