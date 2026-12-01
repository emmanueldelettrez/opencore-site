import type { ImageMetadata } from 'astro';

/** Toutes les photos du site (ajoutées via l'admin dans src/assets/photos/). */
const photos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
});

/**
 * « src/assets/photos/x.jpg » (tel que l'écrit l'admin) → image prête pour <Picture>.
 * Champ vide → undefined (rien ne s'affiche). Chemin inconnu → la fabrication échoue.
 */
export function photoDepuisChemin(chemin: string | undefined): ImageMetadata | undefined {
  if (!chemin) return undefined;
  const cle = `/${chemin.replace(/^\.?\/+/, '')}`;
  const photo = photos[cle]?.default;
  if (!photo) throw new Error(`Photo introuvable : ${chemin} (elle doit être dans src/assets/photos/)`);
  return photo;
}
