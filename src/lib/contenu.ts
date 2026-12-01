import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import type { z } from 'astro/zod';
import { schemas, type NomContenu } from '../content/schemas';

/**
 * Lit et valide un fichier de contenu. Lève une erreur lisible
 * (fichier + champ + problème) si le contenu ne respecte pas son schéma.
 */
export function chargerContenu<N extends NomContenu>(
  nom: N,
  dossier = 'src/content',
): z.infer<(typeof schemas)[N]> {
  const fichier = join(dossier, `${nom}.yml`);
  let donnees: unknown;
  try {
    donnees = parse(readFileSync(fichier, 'utf8'));
  } catch (e) {
    throw new Error(`Contenu illisible dans ${fichier} : ${(e as Error).message}`);
  }
  const resultat = schemas[nom].safeParse(donnees);
  if (!resultat.success) {
    const problemes = resultat.error.issues
      .map((i) => `${i.path.join('.') || '(racine)'} — ${i.message}`)
      .join(' ; ');
    throw new Error(`Contenu invalide dans ${fichier} : ${problemes}`);
  }
  return resultat.data as z.infer<(typeof schemas)[N]>;
}
