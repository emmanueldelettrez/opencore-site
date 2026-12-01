import type { Parcours } from '../content/schemas';

/** Noms des références « mises en avant », dans l'ordre des expériences. */
export function referencesMisesEnAvant(p: Parcours): string[] {
  return p.experiences.flatMap((e) => e.references.filter((r) => r.mis_en_avant).map((r) => r.nom));
}
