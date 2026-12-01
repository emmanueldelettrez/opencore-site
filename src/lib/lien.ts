/** Préfixe un chemin interne par la base du site (« / » ou « /opencore-site/ »). */
export function lien(chemin: string, base: string = import.meta.env.BASE_URL): string {
  const b = base.endsWith('/') ? base : `${base}/`;
  return b + chemin.replace(/^\/+/, '');
}

/** « 06 10 57 82 09 » → « tel:+33610578209 » */
export function lienTel(tel: string): string {
  const chiffres = tel.replace(/\D/g, '');
  return `tel:+33${chiffres.replace(/^0/, '')}`;
}
