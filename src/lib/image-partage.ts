import { getImage } from 'astro:assets';
import embleme from '../assets/logo/embleme-oc2.png';

/** Image d'aperçu (partage sur les réseaux, fiche Google) : l'emblème, en adresse absolue. */
export async function urlImagePartage(site: URL | undefined): Promise<string> {
  const image = await getImage({ src: embleme, width: 600, height: 600, format: 'png' });
  return new URL(image.src, site).href;
}
