import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse, type HTMLElement } from 'node-html-parser';

export const DIST = 'dist';

/** Toutes les pages du site fabriqué (…/index.html et 404.html), chemin relatif à dist/. Le fichier de validation Google n'en est pas une. */
export function pagesFabriquees(dossier = DIST): string[] {
  return readdirSync(dossier, { recursive: true, encoding: 'utf8' })
    .filter((f) => f.endsWith('index.html') || f === '404.html')
    .map((f) => f.split('\\').join('/'));
}

export function lirePage(chemin: string, dossier = DIST): { html: string; doc: HTMLElement } {
  const html = readFileSync(join(dossier, chemin), 'utf8');
  return { html, doc: parse(html) };
}
