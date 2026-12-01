import type { Coordonnees } from '../content/schemas';
import { lienTel } from './lien';

interface Entree {
  coordonnees: Coordonnees;
  description: string;
  urlSite: string;
  urlImage: string;
}

/**
 * Fiche « service professionnel » lue par Google (schema.org).
 * L'adresse « 1 rue X, 87130 Ville » est découpée en rue / code postal / ville.
 */
export function donneesStructurees({ coordonnees: c, description, urlSite, urlImage }: Entree) {
  const [rue, ...reste] = c.adresse.split(',').map((s) => s.trim());
  const [, codePostal, ville] = reste.join(', ').match(/^(\d{5})\s+(.+)$/) ?? [];
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: c.nom,
    description,
    url: urlSite,
    image: urlImage,
    telephone: lienTel(c.telephone).replace('tel:', ''),
    email: c.mail,
    address: {
      '@type': 'PostalAddress',
      streetAddress: rue,
      postalCode: codePostal,
      addressLocality: ville,
      addressCountry: 'FR',
    },
    areaServed: c.zone.split(',').map((nom) => ({ '@type': 'AdministrativeArea', name: nom.trim() })),
    ...(c.linkedin ? { sameAs: [c.linkedin] } : {}),
  };
}
