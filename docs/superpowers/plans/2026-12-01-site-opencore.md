# Site OPEN CORE — Plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** remplacer le site Wix par un site vitrine statique sur opencore.fr, dont tous les textes sont modifiables par Emmanuel via une page d'admin, et qui pousse à demander le premier rendez-vous offert.

**Architecture :**
- **Astro 5** en sortie 100 % statique, sans aucun JavaScript côté visiteur.
- Tous les textes sont dans `src/content/*.yml`. Ils sont lus et validés au moment de la fabrication par `chargerContenu()` (avec la librairie de validation zod), puis passés en props à des composants purs, testés un par un.
- Hébergement sur GitHub Pages via GitHub Actions : les tests et la fabrication tournent avant chaque mise en ligne.
- Admin : Pages CMS.

**Tech Stack :** Node 22, Astro 5.18.x (dernière 5.x, API connue et stable), `yaml`, `astro/zod`, Vitest 3.x (compatible avec le Vite 6 d'Astro 5), `node-html-parser`, Playwright (préinstallé), `@astrojs/sitemap` 3.x.

**Spec :** `docs/superpowers/specs/2026-12-01-site-opencore-design.md` (conception) + `SPEC.md` (besoin et textes). Lire les deux.

## Global Constraints
- Une fonction par session : la coder, la tester, la montrer à Emmanuel (captures), attendre sa validation, la pousser sur GitHub, puis s'arrêter.
- Aucun texte visible écrit en dur dans un fichier `.astro` : tout vient de `src/content/*.yml`.
- Aucun `<script>` dans le HTML produit, sauf `type="application/ld+json"` (fonction 5).
- Aucune ressource chargée depuis un autre domaine (polices, images, CSS) : seul l'envoi du formulaire part vers un tiers.
- Aucun cookie, aucun outil de mesure d'audience.
- Français uniquement. Textes de SPEC.md recopiés **mot pour mot** quand la spec les donne. Quand elle n'en donne pas : 2 phrases courtes maximum, sans chiffre ni fait inventé.
- Aucun montant ni fourchette de prix.
- Noms d'artistes en texte, jamais de logos.
- Téléphone `06 10 57 82 09` ; mail `contact@opencore.fr` ; SIREN `944 774 470` ; adresse `1 rue du Chataignol, 87130 La Croisille-sur-Briance` ; LinkedIn `https://www.linkedin.com/in/emmanueldelettrez/` ; zone « Haute-Vienne, Corrèze, Creuse » + « au-delà, parlons-en ».
- Qualité visée : Lighthouse mobile ≥ 95 (4 critères) ; page ≤ 200 Ko hors photos ; texte ≥ 16 px ; contraste AA ; zones cliquables ≥ 44 px ; aucun défilement horizontal à 320 px de large.
- Actions irréversibles (dépôt public, fusion sur `main`, DNS, Wix) : validation explicite d'Emmanuel à chaque fois.
- Ne jamais écrire dans le dépôt le numéro client IONOS ni un identifiant personnel.

## Review Focus
1. **Champ facultatif laissé vide** (lien d'une expérience, photo, lien d'un partenaire) : l'élément disparaît proprement, sans lien vide ni cadre vide. Tests : tâches 1.3, 3.1, 9.1.
2. **Aucune référence « mise en avant »** : le bandeau de l'Accueil disparaît entièrement, titre compris. Test : tâche 1.3.
3. **Texte long ou mot long** (ex. « Communauté de communes du Pays de Saint-Yrieix ») sur un écran de 320 px : pas de défilement horizontal. Test : `scripts/captures.mjs`, tâche 1.4, lancé à chaque fonction.
4. **Formulaire envoyé sans JavaScript ou incomplet** : la validation native du navigateur bloque l'envoi (attributs `required`) et l'envoi fonctionne sans JS. Le champ piège rempli ne déclenche aucun envoi. Test : tâche 4.1.
5. **Site servi sous `/opencore-site/`** (phase de test), puis à la racine : tous les liens internes et ressources fonctionnent dans les deux cas. Test : tâche 6.1.

---

## Fonction 1 — Socle + Accueil

### Task 1.1 — projet, outillage, logo

**Files :**
- Create : `package.json`, `astro.config.mjs`, `vitest.config.ts`, `tsconfig.json`, `.gitignore`, `src/assets/logo/` (svg du logo)
- Test : `tests/unite/outillage.test.ts`

**Interfaces :**
- Produces : `npm test` = `astro build && vitest run` ; `npm run dev` ; `npm run captures` (tâche 1.4). `astro.config.mjs` : `site: 'https://opencore.fr'`, `base: process.env.SITE_BASE ?? '/'`, `trailingSlash: 'always'`, `output: 'static'`.

- [x] **Step 1 :** `npm init`, installer `astro@5.18`, `yaml`, `vitest@3`, `node-html-parser`. `vitest.config.ts` utilise `getViteConfig` de `astro/config`. `.gitignore` : `node_modules/`, `dist/`, `.astro/`, `captures/`.
- [x] **Step 2 : test** `tests/unite/outillage.test.ts` → `expect(1 + 1).toBe(2)` (vérifie que Vitest tourne dans la config Astro).
- [x] **Step 3 :** `npx vitest run` → PASS.
- [x] **Step 4 : logo.** Télécharger depuis Google Drive (connecteur) `OPEN CORE LOGO.svg` (id `1n0zNfPtdjIczonrLHyzAeei_4H-j5FaI`) et la version typo `OPEN CORE LOGO copy.svg` (id `1cDVKjVqg7bZVqbZM2668i2UZ_cjU3Z4C`) vers `src/assets/logo/`. Les ouvrir, noter les gris exacts utilisés : ils deviennent les couleurs de la charte (tâche 1.3).
- [x] **Step 5 : commit** `chore: socle Astro + outillage de test`.

### Task 1.2 — contenu séparé et validé

**Files :**
- Create : `src/content/schemas.ts`, `src/lib/contenu.ts`, `src/lib/lien.ts`, `src/lib/references.ts`, `src/content/{commun,contact,coordonnees,accueil,accompagnement,parcours}.yml`
- Test : `tests/unite/contenu.test.ts`, `tests/unite/lien.test.ts`, `tests/unite/references.test.ts`, `tests/fixtures/invalide/accueil.yml`

**Interfaces :**
- Produces :
  - `schemas` : objet `{ commun, contact, coordonnees, accueil, accompagnement, parcours, mentions, merci }` de schémas zod. Type `NomContenu = keyof typeof schemas`. Types exportés : `Commun`, `Contact`, `Coordonnees`, `Accueil`, `Accompagnement`, `Parcours`, `Mentions`, `Merci`, `NomIcone`, et la constante `NOMS_ICONES` (les 12 valeurs ci-dessous). Les schémas `mentions` et `merci` sont ajoutés à la fonction 5 et à la fonction 4.
  - `chargerContenu<N extends NomContenu>(nom: N, dossier = 'src/content'): z.infer<(typeof schemas)[N]>` : lit `${dossier}/${nom}.yml`. En cas d'erreur, lève `Error("Contenu invalide dans src/content/<nom>.yml : <chemin du champ> — <problème>")`.
  - `lien(chemin: string, base = import.meta.env.BASE_URL): string` : préfixe `base` et normalise les `/`.
  - `lienTel(tel: string): string` : `'06 10 57 82 09'` → `'tel:+33610578209'`.
  - `referencesMisesEnAvant(p: Parcours): string[]` : noms des références `mis_en_avant: true`, dans l'ordre des expériences.

**Forme des fichiers** (noms de champs figés ; les champs marqués `?` sont facultatifs) :
- `commun` : `menu {accueil, accompagnement, parcours}`, `bouton_rdv`, `pied {mentions}`.
- `coordonnees` : `nom`, `forme`, `telephone`, `mail`, `adresse`, `siren`, `linkedin?`, `zone`, `zone_au_dela`, `directeur_publication`.
- `contact` : `titre`, `intro`, `libelle_telephone`, `libelle_zone`. Les champs du formulaire sont ajoutés à la fonction 4.
- `accueil` : `seo {titre, description}`, `accroche`, `photo?`, `constat {titre, texte}`, `apercu {titre, lien_texte}`, `references {titre, lien_texte}`.
- `accompagnement` : `seo`, `titre`, `intro`, `temps[] {titre, intro, axes[] {titre, resultat, icone}}`, `realisation {titre, intro, financement, offres[] {titre, texte}}`, `etapes {titre, liste[] {titre, texte}}`, `financement {titre, citation, pistes[] {nom, pour_qui, explication}}`.
- `parcours` : `seo`, `titre`, `message`, `photo?`, `experiences[] {titre, fonction?, periode, lien?, references[] {nom, mis_en_avant}}`, `partenaires {titre, liste[] {nom, periode, lien?}}`, `linkedin_texte`.
- `icone` est une liste fermée : `boussole, balance, calendrier, dossier, pieces, bouclier, megaphone, reseau, outils, cle, ampoule, micro`.
- `accompagnement` contient le texte de l'aperçu de l'Accueil (titres et intros des Temps, intro de Réalisation) : rien n'est dupliqué dans `accueil.yml`.

- [x] **Step 1 : tests.**
  - `contenu.test.ts` :
    - `chargerContenu('accompagnement')` → `temps.length === 2` ; `temps[0].axes.length === 6` ; `temps[1].axes.length === 2` ; `temps[0].axes[3].titre === 'Vos dossiers, montés par vous.'` ; `realisation.offres.length === 2` ; `etapes.liste.length === 3` ; `financement.pistes.length === 3`.
    - `chargerContenu('coordonnees').telephone === '06 10 57 82 09'`.
    - `chargerContenu('accueil', 'tests/fixtures/invalide')` lève une erreur dont le message contient `accueil.yml` et `accroche`.
  - `lien.test.ts` : `lien('/parcours/', '/') === '/parcours/'` ; `lien('/parcours/', '/opencore-site/') === '/opencore-site/parcours/'` ; `lien('/', '/opencore-site') === '/opencore-site/'` ; `lienTel('06 10 57 82 09') === 'tel:+33610578209'`.
  - `references.test.ts` : avec une fixture de 2 expériences (A : X oui, Y non ; B : Z oui) → `['X', 'Z']` ; sans aucun « oui » → `[]`.
- [x] **Step 2 :** `npx vitest run tests/unite` → FAIL (modules absents).
- [x] **Step 3 :** écrire `schemas.ts`, `contenu.ts`, `lien.ts`, `references.ts`, puis les fichiers YAML en recopiant SPEC.md §3 mot pour mot. Les références mises en avant sont celles de la conception, §9. La fixture `invalide/accueil.yml` a une `accroche` vide (`z.string().min(1)`).
- [x] **Step 4 :** `npx vitest run tests/unite` → PASS.
- [x] **Step 5 : commit** `feat: contenu séparé et validé`.

### Task 1.3 — charte, gabarit et page d'Accueil

**Files :**
- Create : `src/styles/charte.css`, `src/layouts/Base.astro`, `src/components/{EnTete,PiedDePage,BlocContact,Hero,Constat,ApercuOffre,BandeauReferences,Icone}.astro`, `src/pages/index.astro`
- Test : `tests/composants/accueil.test.ts`, `tests/site/regles.test.ts`, `tests/site/accueil.test.ts`

**Interfaces :**
- Consumes : tâche 1.2.
- Produces :
  - `Base.astro` (props `{ titre: string; description: string; pageActive: 'accueil' | 'accompagnement' | 'parcours' | null }`) : en-tête, `<main>`, `BlocContact` (`id="contact"`), pied de page.
  - `Icone.astro` (props `{ nom: NomIcone }`) : SVG en ligne, tracés copiés de Lucide (licence ISC, mention dans `src/components/Icone.astro`).
  - `BlocContact.astro` (props `{ contact: Contact; coordonnees: Coordonnees }`) : à cette étape, téléphone cliquable, mail et zone. Le formulaire arrive à la fonction 4.
- Charte : les gris du logo, une seule couleur d'action pour le bouton de rendez-vous, polices système, base de 16 px minimum, colonne lisible (≈ 65 caractères), mise en page pensée d'abord pour le mobile. Les mots longs se coupent (`overflow-wrap: anywhere` sur les titres).

- [x] **Step 1 : tests de composants** (rendu avec `experimental_AstroContainer`) :
  - `BandeauReferences` avec `noms: []` → rendu vide (chaîne sans `<section`).
  - `BandeauReferences` avec `noms: ['ZAZ', 'Patricia Kaas']` → contient les deux noms et un lien vers `lien('/parcours/')`.
  - `Hero` sans `photo` → aucun `<img` ; avec le bouton → `href="#contact"`.
- [x] **Step 2 : tests du site fabriqué** (lisent `dist/`) :
  - `regles.test.ts`, pour chaque `dist/**/*.html` : aucun `<script` hors `application/ld+json` ; aucun `src=`/`href=` de `<img>`, `<link>`, `<source>` commençant par `http` ; aucun attribut `href=""`.
  - `accueil.test.ts` : `dist/index.html` contient l'`accroche` de `accueil.yml`, le `bouton_rdv` avec `href="#contact"`, un élément `id="contact"`, un lien `tel:+33610578209`, et les 7 noms mis en avant.
- [x] **Step 3 :** `npm test` → FAIL.
- [x] **Step 4 :** écrire la charte, le gabarit, les composants et `index.astro`. L'Accueil contient, dans l'ordre : Hero, Constat, ApercuOffre (2 Temps + Réalisation, liens vers `/accompagnement/`), BandeauReferences.
- [x] **Step 5 :** `npm test` → PASS.
- [x] **Step 6 : commit** `feat: gabarit et page d'Accueil`.

### Task 1.4 — captures et contrôle mobile (outil réutilisé à chaque fonction)

**Files :**
- Create : `scripts/captures.mjs`

**Interfaces :**
- Produces : `npm run captures`. Le script lance `astro preview` et parcourt toutes les pages de `dist/`. À 320 px, il vérifie que `document.documentElement.scrollWidth <= 320` et sort avec le code 1 sinon. Il enregistre `captures/<page>-mobile.png` (375×812, deviceScaleFactor 2) et `captures/<page>-ordi.png` (1280×800, deviceScaleFactor 2), avec la page entière.

- [x] **Step 1 :** remplacer temporairement l'accroche par un mot de 60 caractères sans espace, puis `npm run build && npm run captures` → doit échouer (code 1) si la coupure des mots longs est retirée. Remettre l'accroche.
- [x] **Step 2 :** `npm run build && npm run captures` → code 0, captures créées.
- [x] **Step 3 :** envoyer à Emmanuel `captures/accueil-mobile.png` et `captures/accueil-ordi.png`, attendre sa validation, intégrer ses retours.
- [x] **Step 4 : commit + push** `feat: contrôle mobile et captures`. **Fin de session.**

---

## Fonction 2 — Accompagnement

### Task 2.1 — page Accompagnement

**Files :** Create `src/pages/accompagnement/index.astro`, `src/components/{Temps,Axe,Realisation,Etapes,Financement}.astro` · Test `tests/composants/accompagnement.test.ts`, `tests/site/accompagnement.test.ts`

**Interfaces :** Consumes `chargerContenu('accompagnement')`, `Icone`, `Base`.

- [x] **Step 1 : tests.**
  - Composant `Axe` → affiche `titre`, `resultat` et le SVG de l'`icone`.
  - Site : `dist/accompagnement/index.html` contient les 8 titres d'axes de SPEC.md §3.2, la citation « Notre accompagnement ne doit rien coûter à votre structure : on cherche ensemble qui le finance. », « Dispositifs publics (ex. DLA) », et aucun caractère `€`.
- [x] **Step 2 :** `npm test` → FAIL. **Step 3 :** implémenter (ordre de la page : intro, Temps 1, Temps 2, Réalisation, Comment ça marche, Qui finance). **Step 4 :** `npm test` → PASS.
- [x] **Step 5 :** `npm run captures` → code 0 ; envoyer les captures ; validation.
- [x] **Step 6 : commit + push** `feat: page Accompagnement`. **Fin de session.**

## Fonction 3 — Parcours

### Task 3.1 — page Parcours

**Files :** Create `src/pages/parcours/index.astro`, `src/components/{Experience,Partenaires}.astro` · Test `tests/composants/parcours.test.ts`, `tests/site/parcours.test.ts`

- [x] **Step 1 : tests.**
  - `Experience` sans `lien` → aucun `<a` ; avec `lien` → `<a href="<lien>" rel="noopener">`.
  - Site : `dist/parcours/index.html` contient « Richard Walter Productions », « Compagnie AlixM », et un lien vers `https://www.linkedin.com/in/emmanueldelettrez/`.
  - Si `coordonnees.linkedin` est absent, le lien LinkedIn n'est pas rendu (test de composant).
- [x] **Step 2 :** FAIL. **Step 3 :** implémenter (message en tête, expériences avec leurs références en texte, « Ils m'ont fait confiance », LinkedIn). **Step 4 :** PASS.
- [x] **Step 5 :** captures, validation. **Step 6 : commit + push** `feat: page Parcours`. **Fin de session.**

## Fonction 4 — Bloc contact + formulaire

### Task 4.1 — formulaire et page merci

**Files :** Modify `src/components/BlocContact.astro`, `src/content/schemas.ts`, `src/content/contact.yml` · Create `src/content/merci.yml`, `src/pages/merci/index.astro` · Test `tests/composants/contact.test.ts`, `tests/site/contact.test.ts`

**Interfaces :** `contact` gagne les champs `formulaire { cle_acces, libelles {nom, structure, type, commune, joignable, message}, types[], bouton, note_confidentialite }` ; nouveau schéma `merci {seo, titre, texte, lien_retour}`.

- [x] **Step 1 : vérification du service** (avant tout code). Lire les pages confidentialité et fonctionnement de Web3Forms et confirmer 4 points : aucun stockage des messages, aucun cookie sur notre site, envoi sans JS possible, redirection vers notre page merci disponible en gratuit. Si un point échoue, comparer au plus 2 alternatives sur ces mêmes 4 critères. Présenter le résultat à Emmanuel.
- [x] **Step 2 : Emmanuel** crée la clé d'accès avec l'adresse contact@opencore.fr. La clé est publique par conception (elle figure dans la page). Elle va dans `contact.yml` sous `formulaire.cle_acces`.
- [x] **Step 3 : tests.**
  - Composant : `<form method="post" action="https://api.web3forms.com/submit">` (ou l'URL du service retenu) ; champs `nom`, `structure`, `commune`, `joignable`, `message` en `required` ; un `<select name="type" required>` avec exactement les 5 options « Association », « Mairie / collectivité », « Tiers-lieu », « Théâtre », « Autre » ; un champ piège `botcheck` masqué ; un champ caché `redirect` = URL absolue de `/merci/`.
  - Site : chaque page fabriquée contient ce formulaire ; `dist/merci/index.html` existe et contient le `titre` de `merci.yml`.
- [x] **Step 4 :** FAIL. **Step 5 :** implémenter. **Step 6 :** PASS.
- [x] **Step 7 (reporté en 6.1, étape 5) : test réel** depuis le site en aperçu : un envoi arrive dans la boîte contact@opencore.fr (Emmanuel confirme). Envoyer aussi avec le champ piège rempli : rien ne doit arriver.
- [x] **Step 8 :** captures, validation. **Step 9 : commit + push** `feat: formulaire de contact`. **Fin de session.**

## Fonction 5 — Mentions légales + référencement

### Task 5.1 — mentions légales

**Files :** Create `src/content/mentions.yml`, `src/pages/mentions-legales/index.astro` · Modify `src/content/schemas.ts` · Test `tests/site/mentions.test.ts`

**Interfaces :** schéma `mentions {seo, titre, hebergeur {nom, adresse}, texte_donnees}`. L'éditeur (nom, forme, SIREN, adresse, directeur de publication) vient de `coordonnees`, sans duplication.

- [x] **Step 1 :** vérifier l'adresse légale de GitHub, Inc. sur les conditions d'utilisation de GitHub.
- [x] **Step 2 : test** : la page contient « 944 774 470 », « SASU », « Emmanuel Delettrez », « GitHub » ; le pied de page de chaque page a un lien vers `lien('/mentions-legales/')`.
- [x] **Step 3 :** FAIL → implémenter → PASS. Le texte des données dit : aucun cookie, aucun suivi, et les messages du formulaire sont envoyés par mail sans être stockés sur le site.

### Task 5.2 — référencement

**Files :** Modify `src/layouts/Base.astro`, `astro.config.mjs` · Create `public/robots.txt`, `src/components/DonneesStructurees.astro` · Test `tests/site/seo.test.ts`

- [x] **Step 1 : tests**, pour chaque page : `<title>` = `seo.titre`, `<meta name="description">` = `seo.description`, `<link rel="canonical">` absolu en `https://opencore.fr/…`, `<html lang="fr">`, balises Open Graph (`og:title`, `og:description`, `og:image` absolu). `dist/sitemap-index.xml` existe. `dist/robots.txt` le référence. `dist/index.html` contient un JSON-LD `ProfessionalService` avec `telephone`, `email`, `address`, `areaServed` (`Haute-Vienne`, `Corrèze`, `Creuse`) et `sameAs` LinkedIn.
- [x] **Step 2 :** FAIL → ajouter `@astrojs/sitemap`, implémenter → PASS.
- [x] **Step 3 :** Lighthouse mobile sur les 4 pages (Chromium préinstallé) → ≥ 95 partout ; corriger sinon.
- [x] **Step 4 :** captures, validation. **Step 5 : commit + push** `feat: mentions légales et référencement`. **Fin de session.**

## Fonction 6 — Mise en ligne de test

### Task 6.1 — déploiement GitHub Pages

**Files :** Create `.github/workflows/deployer.yml` · Test `tests/site/base.test.ts`

- [x] **Step 1 : test** : avec `SITE_BASE=/opencore-site npm run build`, chaque `href`/`src` interne de `dist/**/*.html` (hors `#…`, `tel:`, `mailto:`, `http…`) commence par `/opencore-site/`. Le test lance lui-même ce build dans un dossier de sortie séparé (`--outDir dist-base`).
- [x] **Step 2 :** FAIL si un lien n'utilise pas `lien()` → corriger → PASS.
- [x] **Step 3 :** workflow sur `push` vers `main` : Node 22, `npm ci`, `npm test`, build avec `SITE_BASE` (variable du dépôt, valeur `/opencore-site` pendant le test), `actions/upload-pages-artifact`, `actions/deploy-pages`. Si les tests échouent, rien n'est publié.
- [x] **Step 4 : validations d'Emmanuel**, une par une : (a) passage du dépôt en public ; (b) fusion de la branche de travail sur `main` (pull request) ; (c) activation de Pages (source : GitHub Actions).
- [x] **Step 5 :** ouvrir `https://emmanueldelettrez.github.io/opencore-site/` ; Emmanuel teste sur son téléphone, formulaire compris.
- [ ] **Step 6 : commit + push** `feat: mise en ligne GitHub Pages`. **Fin de session.**

## Fonction 7 — Admin Pages CMS

### Task 7.1 — configuration de l'admin

**Files :** Create `.pages.yml` · Test `tests/unite/admin.test.ts`

- [ ] **Step 1 : test** : en parcourant récursivement chaque schéma (objets et listes d'objets), chaque clé a un champ de même nom dans l'entrée `.pages.yml` du fichier correspondant, et inversement. Chaque fichier de `src/content/*.yml` a une entrée. `icone` est un champ `select` avec exactement les 12 valeurs du schéma.
- [ ] **Step 2 :** FAIL → écrire `.pages.yml` (libellés en français, `photo` en type image vers `src/assets/photos/`, `mis_en_avant` en booléen, listes réordonnables) → PASS.
- [ ] **Step 3 : Emmanuel** se connecte sur app.pagescms.org avec GitHub, installe l'app sur le dépôt, modifie l'accroche et enregistre. Vérifier ensemble : un commit apparaît sur `main`, le déploiement passe et le site en ligne affiche le nouveau texte. Il remet ensuite l'accroche d'origine.
- [ ] **Step 4 : test du garde-fou** : vider un champ obligatoire depuis l'admin → le déploiement échoue, le site en ligne ne change pas, GitHub envoie un mail d'échec. Restaurer le champ.
- [ ] **Step 5 :** rédiger `docs/GUIDE-ADMIN.md` (1 page : se connecter, modifier, ajouter une photo, quoi faire si mail d'échec). **Commit + push.** **Fin de session.**

## Fonction 8 — Bascule opencore.fr

### Task 8.1 — sauvegardes puis bascule

- [ ] **Step 1 (reportée : le site Wix reste intact à son adresse, à faire avant toute suppression) : sauvegarde Wix** : captures pleine page de chaque page de `opencorefr.wixsite.com/website` + textes dans `docs/sauvegardes/wix/`.
- [x] **Step 2 : sauvegarde DNS IONOS** : Emmanuel exporte ou capture la zone DNS complète d'opencore.fr ; la capture va dans `docs/sauvegardes/` (sans identifiant client).
- [x] **Step 3 :** relever les enregistrements mail (MX, SPF, etc.). Ils ne changeront pas.
- [x] **Step 4 : validation d'Emmanuel** sur la liste exacte des modifications. Les adresses IP et la cible de GitHub Pages sont relevées dans la doc GitHub du jour. On ne touche qu'à `@` et `www`.
- [x] **Step 5 :** Emmanuel applique les modifications chez IONOS (guidage pas à pas). Domaine personnalisé `opencore.fr` réglé dans GitHub Pages. Variable `SITE_BASE` → `/`. Https forcé.
- [x] **Step 6 : vérifications** : `https://opencore.fr` et `https://www.opencore.fr` servent le nouveau site ; un mail de test envoyé à contact@opencore.fr arrive ; le formulaire arrive.
- [x] **Step 7 :** déconnecter le domaine côté Wix (validation d'Emmanuel). Inscrire le site sur Google Search Console et soumettre `sitemap-index.xml`.
- [x] **Step 8 : commit + push** `docs: bascule opencore.fr`. **Fin de session.**

## Fonction 9 — Photos (dès qu'elles sont fournies)

### Task 9.1 — photos optimisées

**Files :** Create `src/lib/photos.ts`, `src/components/Photo.astro` · Modify `Hero.astro`, `src/pages/parcours/index.astro` · Test `tests/composants/photo.test.ts`

**Interfaces :** `photoDepuisChemin(chemin: string | undefined): ImageMetadata | undefined` résout un chemin `src/assets/photos/…` via `import.meta.glob` (eager). `Photo.astro` (props `{ chemin?: string; alt: string }`) utilise `<Picture>` d'Astro (formats avif/webp) et ne rend rien si `chemin` est absent.

- [x] **Step 1 : tests** : `Photo` sans `chemin` → chaîne vide ; avec une photo de fixture → `<picture>` contenant une `<img` avec `alt`, `width`, `height` et `loading="lazy"` (sauf en Hero : `loading="eager"`).
- [x] **Step 2 :** FAIL → implémenter → PASS.
- [x] **Step 3 :** Emmanuel indique où sont ses photos pro ; il en choisit 1 à 3 ; on les ajoute via l'admin.
- [x] **Step 4 :** captures, Lighthouse ≥ 95, validation. **Commit + push.** **Fin de session.**
