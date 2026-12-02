import { z } from 'astro/zod';

/**
 * Schémas des fichiers de contenu (src/content/*.yml).
 * Un champ obligatoire vide fait échouer la fabrication du site :
 * la version en ligne reste alors inchangée.
 */

/** Texte obligatoire : au moins un caractère hors espaces. */
const texte = z.string().trim().min(1, 'ce champ est vide');

/** Texte facultatif : une chaîne vide (ou null) compte comme « absent ». */
const facultatif = z.preprocess(
  (v) => (v === '' || v === null ? undefined : v),
  z.string().trim().optional(),
);

export const NOMS_ICONES = [
  'boussole',
  'balance',
  'calendrier',
  'dossier',
  'pieces',
  'bouclier',
  'megaphone',
  'reseau',
  'outils',
  'cle',
  'ampoule',
  'micro',
] as const;

const seo = z.object({ titre: texte, description: texte });

export const schemas = {
  commun: z.object({
    menu: z.object({ accueil: texte, accompagnement: texte, parcours: texte }),
    bouton_rdv: texte,
    pied: z.object({ mentions: texte }),
  }),

  coordonnees: z.object({
    nom: texte,
    forme: texte,
    telephone: texte,
    mail: texte,
    adresse: texte,
    siren: texte,
    /** Ville du greffe (Kbis) : « RCS Limoges ». */
    greffe: texte,
    capital: texte,
    linkedin: facultatif,
    zone: texte,
    zone_au_dela: texte,
    directeur_publication: texte,
  }),

  contact: z.object({
    titre: texte,
    intro: texte,
    libelle_telephone: texte,
    libelle_mail: texte,
    libelle_zone: texte,
    formulaire: z.object({
      /** Clé Web3Forms : publique par conception (elle figure dans la page). */
      cle_acces: texte,
      sujet: texte,
      libelles: z.object({
        nom: texte,
        structure: texte,
        type: texte,
        commune: texte,
        mail: texte,
        telephone: texte,
        message: texte,
      }),
      type_invite: texte,
      types: z.array(texte).min(1),
      bouton: texte,
      note_confidentialite: texte,
    }),
  }),

  merci: z.object({ seo, titre: texte, texte, lien_retour: texte }),

  introuvable: z.object({ seo, titre: texte, texte, lien_retour: texte }),

  mentions: z.object({
    seo,
    titre: texte,
    libelles: z.object({
      editeur: texte,
      rcs: texte,
      capital: texte,
      telephone: texte,
      mail: texte,
      directeur: texte,
      hebergeur: texte,
      donnees: texte,
      droits: texte,
    }),
    hebergeur: z.object({ nom: texte, adresse: texte }),
    texte_donnees: texte,
  }),

  accueil: z.object({
    seo,
    accroche: texte,
    sous_titre: texte,
    note_financement: texte,
    photo: facultatif,
    photo_alt: facultatif,
    constat: z.object({ titre: texte, texte }),
    apercu: z.object({ titre: texte, lien_texte: texte }),
    references: z.object({ titre: texte, lien_texte: texte }),
  }),

  accompagnement: z.object({
    seo,
    titre: texte,
    intro: texte,
    temps: z.array(
      z.object({
        titre: texte,
        intro: texte,
        axes: z.array(z.object({ titre: texte, resultat: texte, icone: z.enum(NOMS_ICONES) })),
      }),
    ),
    realisation: z.object({
      titre: texte,
      intro: texte,
      financement: texte,
      offres: z.array(z.object({ titre: texte, texte })),
    }),
    etapes: z.object({ titre: texte, liste: z.array(z.object({ titre: texte, texte })) }),
    financement: z.object({
      titre: texte,
      citation: texte,
      pistes: z.array(z.object({ nom: texte, pour_qui: texte, explication: texte })),
    }),
  }),

  parcours: z.object({
    seo,
    titre: texte,
    message: texte,
    photo: facultatif,
    photo_alt: facultatif,
    experiences: z.array(
      z.object({
        titre: texte,
        fonction: facultatif,
        periode: texte,
        lien: facultatif,
        references: z.array(z.object({ nom: texte, mis_en_avant: z.boolean() })),
      }),
    ),
    partenaires: z.object({
      titre: texte,
      liste: z.array(z.object({ nom: texte, periode: facultatif, lien: facultatif })),
    }),
    linkedin_texte: texte,
  }),
};

export type NomContenu = keyof typeof schemas;
export type NomIcone = (typeof NOMS_ICONES)[number];
export type Commun = z.infer<typeof schemas.commun>;
export type Coordonnees = z.infer<typeof schemas.coordonnees>;
export type Contact = z.infer<typeof schemas.contact>;
export type Accueil = z.infer<typeof schemas.accueil>;
export type Accompagnement = z.infer<typeof schemas.accompagnement>;
export type Parcours = z.infer<typeof schemas.parcours>;
export type Merci = z.infer<typeof schemas.merci>;
export type Introuvable = z.infer<typeof schemas.introuvable>;
export type Mentions = z.infer<typeof schemas.mentions>;
