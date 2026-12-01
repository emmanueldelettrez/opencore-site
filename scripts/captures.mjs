/**
 * Contrôle mobile + captures d'écran du site fabriqué (dist/).
 *
 * - À 320 px de large, aucune page ne doit défiler horizontalement
 *   (sinon : code de sortie 1).
 * - Captures pleine page dans captures/ : <page>-mobile.png (375 px)
 *   et <page>-ordi.png (1280 px), en haute définition.
 *
 * Usage : npm run build && npm run captures
 */
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const PORT = 4321;
const BASE = (process.env.SITE_BASE ?? '/').replace(/\/?$/, '/');
const RACINE = `http://localhost:${PORT}${BASE}`;

/** dist/accompagnement/index.html → { nom: 'accompagnement', chemin: 'accompagnement/' } */
function pages() {
  return readdirSync('dist', { recursive: true, encoding: 'utf8' })
    .filter((f) => f.endsWith('index.html'))
    .map((f) => f.split('\\').join('/').replace(/index\.html$/, ''))
    .map((chemin) => ({ nom: chemin === '' ? 'accueil' : chemin.replace(/\/$/, '').replace(/\//g, '-'), chemin }));
}

async function attendreServeur(url, essais = 50) {
  for (let i = 0; i < essais; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {
      /* pas encore prêt */
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Le serveur d'aperçu ne répond pas sur ${url}`);
}

const serveur = spawn('npx', ['astro', 'preview', '--port', String(PORT)], { stdio: 'ignore' });
let echecs = 0;

try {
  await attendreServeur(RACINE);
  mkdirSync('captures', { recursive: true });
  const navigateur = await chromium.launch();

  for (const { nom, chemin } of pages()) {
    const url = RACINE + chemin;

    const etroit = await navigateur.newPage({ viewport: { width: 320, height: 640 } });
    await etroit.goto(url);
    const largeur = await etroit.evaluate(() => document.documentElement.scrollWidth);
    await etroit.close();
    if (largeur > 320) {
      echecs++;
      console.error(`✗ ${nom} : défilement horizontal à 320 px (largeur ${largeur} px)`);
    } else {
      console.log(`✓ ${nom} : pas de défilement horizontal à 320 px`);
    }

    for (const [suffixe, viewport] of [
      ['mobile', { width: 375, height: 812 }],
      ['ordi', { width: 1280, height: 800 }],
    ]) {
      const p = await navigateur.newPage({ viewport, deviceScaleFactor: 2 });
      await p.goto(url);
      await p.screenshot({ path: `captures/${nom}-${suffixe}.png`, fullPage: true });
      await p.close();
    }
  }

  await navigateur.close();
} finally {
  serveur.kill();
  // Astro 7 garde l'aperçu en arrière-plan : on l'arrête explicitement.
  spawnSync('npx', ['astro', 'preview', 'stop'], { stdio: 'ignore' });
}

process.exit(echecs > 0 ? 1 : 0);
