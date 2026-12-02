import { readFileSync } from 'node:fs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse as lireYaml } from 'yaml';
import { parse, type HTMLElement } from 'node-html-parser';
import { beforeAll, describe, expect, it } from 'vitest';
import BlocContact from '../../src/components/BlocContact.astro';
import { schemas } from '../../src/content/schemas';
import { chargerContenu } from '../../src/lib/contenu';

// Contenu réel, avec une clé de test (le test ne dépend pas de la vraie clé).
const brut = lireYaml(readFileSync('src/content/contact.yml', 'utf8'));
brut.formulaire.cle_acces = 'cle-de-test';
const contact = schemas.contact.parse(brut);
const coordonnees = chargerContenu('coordonnees');
const URL_MERCI = 'https://opencore.fr/merci/';

let form: HTMLElement;
beforeAll(async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(BlocContact, { props: { contact, coordonnees, urlMerci: URL_MERCI } });
  form = parse(html).querySelector('form')!;
});

const champ = (nom: string) => form.querySelector(`[name="${nom}"]`);

describe('formulaire de contact', () => {
  it('envoie en POST vers Web3Forms, sans JavaScript', () => {
    expect(form).not.toBeNull();
    expect(form.getAttribute('method')).toBe('post');
    expect(form.getAttribute('action')).toBe('https://api.web3forms.com/submit');
  });

  it.each(['nom', 'structure', 'commune', 'email', 'message'])('le champ %s est obligatoire', (nom) => {
    expect(champ(nom)?.hasAttribute('required')).toBe(true);
  });

  it('le mail du visiteur sert d’adresse de réponse (champ « email » de Web3Forms)', () => {
    expect(champ('email')?.getAttribute('type')).toBe('email');
    expect(champ('email')?.getAttribute('autocomplete')).toBe('email');
  });

  it('le téléphone est facultatif', () => {
    expect(champ('telephone')?.getAttribute('type')).toBe('tel');
    expect(champ('telephone')?.hasAttribute('required')).toBe(false);
    expect(champ('joignable')).toBeNull();
  });

  it('propose exactement les 5 types de structure, choix obligatoire', () => {
    const select = form.querySelector('select[name="type"]');
    expect(select?.hasAttribute('required')).toBe(true);
    const valeurs = select!
      .querySelectorAll('option')
      .map((o) => o.getAttribute('value'))
      .filter((v) => v);
    expect(valeurs).toEqual(['Association', 'Mairie / collectivité', 'Tiers-lieu', 'Théâtre', 'Autre']);
    // L'option d'invite, vide, oblige à choisir.
    expect(select!.querySelector('option')?.getAttribute('value')).toBe('');
  });

  it('chaque champ visible a son libellé', () => {
    for (const nom of ['nom', 'structure', 'type', 'commune', 'email', 'telephone', 'message']) {
      const id = champ(nom)?.getAttribute('id');
      expect(id).toBeTruthy();
      expect(form.querySelector(`label[for="${id}"]`)?.text.trim()).toBeTruthy();
    }
  });

  it('contient un champ piège « botcheck » masqué et non obligatoire', () => {
    const piege = champ('botcheck');
    expect(piege).not.toBeNull();
    expect(piege?.hasAttribute('required')).toBe(false);
    expect(piege?.closest('.piege') ?? piege?.classList.contains('piege')).toBeTruthy();
  });

  it('renvoie vers la page merci (adresse complète) et porte la clé d’accès', () => {
    expect(champ('redirect')?.getAttribute('type')).toBe('hidden');
    expect(champ('redirect')?.getAttribute('value')).toBe(URL_MERCI);
    expect(champ('access_key')?.getAttribute('value')).toBe('cle-de-test');
  });

  it('a un bouton d’envoi', () => {
    const bouton = form.querySelector('button[type="submit"]');
    expect(bouton?.text.trim()).toBe(contact.formulaire.bouton);
  });
});
