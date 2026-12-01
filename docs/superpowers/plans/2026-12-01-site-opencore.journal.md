# SDD ledger — plan: docs/superpowers/plans/2026-12-01-site-opencore.md
Setup: Ruling: titres « Tâche X.Y » renommés « Task X.Y » — les scripts d'exécution exigent le mot anglais — aucun coût
Setup: Ruling: exécution sur la branche claude/admiring-thompson-smhk0x sans worktree séparé — branche de travail dédiée, pas main — aucun
Pre-flight: 1.2 produit chargerContenu/lien/lienTel/referencesMisesEnAvant/types ; 1.3 les consomme tels quels — OK. 1.3 produit Base/BlocContact/Icone ; fonctions 2-5 les consomment — OK. 4.1 ajoute contact.formulaire + schéma merci ; 5.1 ajoute mentions — schemas déclarés tôt avec ces noms — OK.
Task 1.1: Ruling: Astro 7.4.13 + Vitest 5.1.2 au lieu d'Astro 5.18 + Vitest 3 — Astro 5 a 13 failles publiées non corrigées (dont 1 critique), Astro 7 : 0 ; API vérifiées présentes (getViteConfig, experimental_AstroContainer, astro/zod avec zod 4) — si l'API Astro 7 diffère ailleurs : un peu de temps d'adaptation
Task 1.1: Ruling: logo = « OPEN CORE LOGO copy.svg » (version propre, classes CSS) → src/assets/logo/logo-opencore.svg ; l'autre svg a des traits parasites, supprimé ; emblème OC2.png (O + circuits, conforme à la spec) gardé pour favicon/aperçu — aucun
Task 1.1: Ruling: charte = gris du logo #828282 / #c5c5c5 / #e8e8e8 ; texte anthracite ; couleur d'action cuivre — choix esthétique soumis à Emmanuel sur captures — une couleur à changer
Task 1.1: complete (commits e7c133d..8f1dd65, tests: npx vitest run →    Duration  149ms (import 44%, transform 23%, worker 17%, tests 15%, environment 1%))
Task 1.2: Ruling: champs ajoutés au plan — accueil.sous_titre (qui est concerné, lisible en < 1 min, but de la spec §1) et contact.libelle_mail (le bloc contact affiche le mail) — 2 champs de plus dans l'admin
Task 1.2: Ruling: partenaires.liste.periode rendu facultatif — la spec ne donne pas de période pour Richard Walter Productions — aucun
Task 1.2: Ruling: champs facultatifs vides ("" ou null) traités comme absents — Pages CMS écrit "" pour un champ vidé (Review Focus 1) — aucun
Task 1.2: Ruling: tests ajoutés — chaque fichier .yml valide + YAML mal écrit → message nommant le fichier — a attrapé une vraie erreur de guillemets dans accueil.yml — aucun
Task 1.2: complete (commits 8f1dd65..341f5a7, tests: npx vitest run tests/unite →    Duration  282ms (import 48%, tests 30%, transform 15%, worker 7%))
Task 1.3: Ruling: favicon + icône Apple générés depuis l'emblème OC2 (getImage, 64 et 180 px) — l'emblème correspond à la description du logo dans la spec — aucun
Task 1.3: Ruling: CSS intégré dans la page par Astro (petit fichier) — pas de requête en plus, bon pour les connexions rurales — aucun
Task 1.3: Ruling: aria-label du menu = nom du site (coordonnees.nom) plutôt qu'un texte en dur — règle « aucun texte en dur » — aucun
Task 1.3: complete (commits 341f5a7..f1262f0, tests: npm test →    Duration  819ms (import 45%, transform 41%, tests 11%, worker 3%))
Task 1.4: Ruling: colonnes de texte étroites alignées à gauche sur la grille (au lieu de centrées) — cohérence visuelle vue sur capture ordinateur — aucun
Task 1.4: Ruling: push sur la branche de travail avant la validation d'Emmanuel — protège le travail (conteneur éphémère), rien n'est en ligne ni fusionné — aucun
Note: revue finale de toute la branche prévue avant la fusion sur main (fonction 6), pas à chaque fonction
Task 1.4: complete (commits f1262f0..5c6cf1f, tests: npm test →    Duration  881ms (import 45%, transform 43%, tests 10%, worker 3%))
Task 1.4: retour Emmanuel — logo agrandi : 16rem mobile (≈256 px, était 176), 21rem ordinateur (≈336 px, était 208)
Task 1.4: retour Emmanuel — logo encore agrandi (pleine largeur mobile, max 22rem ; 28rem ordinateur) et titre principal réduit (clamp 1.6rem–2.6rem au lieu de 2rem–3.5rem) : le logo domine le titre
Task 1.4: retour Emmanuel — logo ordinateur 38rem (≈608 px, était 448)
Task 1.4: retour Emmanuel — logo ordinateur ×2 (≈1216 px) : pleine largeur, menu dessous ; largeur du site 80rem et marges ordinateur 2rem pour que tout reste aligné — Ruling: largeur globale du site élargie (68→80rem) pour permettre le ×2 demandé sans désaligner l'en-tête — sections un peu plus larges sur grand écran
Task 1.4: retour Emmanuel — logo ordinateur −20 % (61rem ≈ 976 px), menu toujours dessous
Fonction 1: validée par Emmanuel (« go ») — fin de session selon SPEC (une fonction par session). Ruling: journal copié dans docs/superpowers/plans/2026-12-01-site-opencore.journal.md et cases de la fonction 1 cochées dans le plan — le dossier .superpowers/ est ignoré par git et le conteneur est éphémère : la session suivante doit retrouver l'état — aucun
Task 2.1: Ruling: bouton de rendez-vous ajouté en tête de la page Accompagnement (titre + intro + bouton, mêmes styles que l'Accueil) — la page est longue sur téléphone, le bloc contact est tout en bas ; la spec fait mener ce bouton au bloc contact de la page — un bouton à retirer
Task 2.1: Ruling: tests ajoutés au plan — ordre des sections (h2), titre/intro/bouton, menu actif, rendu de Temps/Realisation/Etapes/Financement — vérifient l'ordre demandé à l'étape 3 — aucun
Task 2.1: Ruling: fonds alternés (Temps 1, Réalisation, Qui finance sur fond teinté), icônes gris anthracite dans un rond gris pâle, cuivre réservé au bouton, au liseré des offres Réalisation et à la citation — choix esthétique soumis sur captures — une couleur à changer
Task 2.1: complete (commits 296c4d8..df5a0b0, tests: npm test →    Duration  1.10s (transform 51%, import 39%, tests 8%, worker 2%))
Fonction 2: validée par Emmanuel (« go ») — fin de session selon SPEC (une fonction par session) ; cases de la tâche 2.1 cochées dans le plan
Task 3.1: Ruling: fonction 3 enchaînée dans la même session — demande explicite d'Emmanuel (« enchaîne ») — aucun
Task 3.1: Ruling: composant IntroPage (titre + intro + bouton de rendez-vous) créé et réutilisé par Accompagnement et Parcours — zéro doublon ; même ruling « bouton en tête de page » que la 2.1 — aucun
Task 3.1: Ruling: composant LienLinkedIn ajouté (non listé au plan) — le plan exige un test de composant pour « LinkedIn absent → pas de lien » — aucun
Task 3.1: Ruling: chaque expérience a un titre h2 (pas de titre de section : aucun champ prévu, pas de texte en dur) ; références affichées en pastilles, toutes au même poids ; liens externes sans nouvel onglet (rel="noopener") — un style à changer
Task 3.1: Ruling: tests ajoutés — partenaire avec/sans lien et période, expérience sans fonction ni référence (Review Focus 1), titre/message/bouton, toutes les références, menu actif — aucun
Task 3.1: complete (commits 0ba77fd..92bb1c8, tests: npm test →              at least ~270ms faster with isolate: false — reuses workers across files instead of one per file)
Fonction 3: validée par Emmanuel (« next ») ; cases de la tâche 3.1 cochées dans le plan
Task 4.1: Ruling: étape 1 — pages Web3Forms inaccessibles (réseau de la session ; Emmanuel a refusé l'ouverture d'accès et délégué : « démerde-toi »). Vérif par recherche web : FAQ officielle « aucun stockage », mais un avis tiers (concurrent) et la DPA de juillet 2026 indiquent un historique des envois (30 jours en gratuit). Envoi sans JS, aucun script ni cookie sur notre site, redirection vers son propre domaine en gratuit : confirmés par la doc. Web3Forms retenu — SPEC §3.4 « rien n'est stocké sur le site » reste vrai ; la note du formulaire ne prétend pas « zéro stockage » — si Emmanuel exige zéro stockage chez le tiers : changer de service (action du formulaire + 2 champs)
Task 4.1: Ruling: fonction 5 (mentions) — le texte des données doit nommer Web3Forms et ne pas affirmer « sans être stockés » tant que ce n'est pas vérifié sur leurs pages — aucun
Task 4.1: Ruling: champs ajoutés — formulaire.sujet (objet du mail reçu), formulaire.type_invite (option « Choisir… » vide : oblige à choisir le type) ; from_name = coordonnees.nom — 2 champs de plus dans l'admin
Task 4.1: Ruling: redirect = adresse complète construite depuis `site` (https://opencore.fr/merci/) — à la fonction 6 (test sur github.io), `site` devra suivre l'adresse de test, sinon le retour après envoi part vers opencore.fr — à traiter en 6.1
Task 4.1: Ruling: bloc contact sur 2 colonnes à partir de 64rem (coordonnées | formulaire), une colonne sur téléphone, coordonnées d'abord — aucun
Task 4.1: Ruling: commit avec cle_acces vide — la fabrication refuse (message clair) tant que la vraie clé manque ; rien n'est en ligne — aucun
Note: fonction 5 — page merci à exclure de Google (noindex)
Task 4.1: clé Web3Forms créée par Emmanuel (compte emmanuel.delettrez@gmail.com, formulaire « Site OPEN CORE », site déclaré opencore.fr) et ajoutée à contact.yml — les messages arrivent sur le compte Gmail (là où contact@opencore.fr arrive déjà)
Task 4.1: Ruling: étape 7 (envoi réel + champ piège) reportée au test en ligne de la fonction 6 (6.1 étape 5) — api.web3forms.com est bloqué depuis cette session et le site n'est pas encore en ligne ; à vérifier alors : envoi reçu, piège rempli → rien, retour vers /merci/ depuis github.io (site déclaré opencore.fr) — si Web3Forms refuse un autre domaine en gratuit : tester après la bascule (fonction 8)
Task 4.1: complete (commits 6ed2355..fd53334, tests: npm test →              at least ~348ms faster with isolate: false — reuses workers across files instead of one per file)
Task 5.1: adresse de GitHub, Inc. vérifiée : 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107 (déclaration de confidentialité GitHub, docs.github.com + dépôt github/site-policy)
Task 5.1: Ruling: champ mentions.libelles ajouté (titres de rubriques : éditeur, SIREN, téléphone, mail, directeur, hébergeur, données, droits) — aucun texte en dur — 8 champs de plus dans l'admin
Task 5.1: Ruling: texte des données = « aucun cookie, aucun suivi ; messages transmis par mail via Web3Forms, sans être stockés sur ce site » + mail pour exercer ses droits — conforme au ruling 4.1 (pas de promesse « zéro stockage » chez Web3Forms) — aucun
Task 5.1: Manque (non deviné) : capital social de la SASU et ville du RCS (mentions obligatoires pour une société) ; téléphone de l'hébergeur — à demander à Emmanuel
Task 5.1: complete (commits 1d4f264..bd1f57e, tests: npm test →              at least ~335ms faster with isolate: false — reuses workers across files instead of one per file)
Task 5.2: Ruling: robots.txt fabriqué par une route (src/pages/robots.txt.ts) au lieu de public/robots.txt — l'adresse du plan du site suit `site` et `base` (utile en 6.1) — aucun
Task 5.2: Ruling: page merci en noindex et exclue du plan du site — page sans intérêt pour Google — aucun
Task 5.2: Ruling: image de partage = emblème OC2 en 600×600 PNG (le SVG n'est pas accepté par les réseaux), partagée par Base et les données structurées (src/lib/image-partage.ts) — un visuel 1200×630 dédié serait plus beau — une image à fournir
Task 5.2: Ruling: adresse canonique = https://opencore.fr + chemin de la page (base comprise) — en phase de test (6.1) à revoir avec SITE_BASE — aucun
Task 5.2: Lighthouse mobile (12, Chromium local) : accueil, accompagnement, parcours, mentions → 100/100/100/100 ; poids des pages 25-35 Ko (HTML + CSS + logo + icône)
Task 5.2: Ruling: scripts/captures.mjs arrête l'aperçu (astro preview stop) — Astro 7 garde l'aperçu en arrière-plan après kill — aucun
Task 5.2: complete (commits bd1f57e..95503e8, tests: npm test →              at least ~395ms faster with isolate: false — reuses workers across files instead of one per file)
Fonction 5: RCS et capital trouvés sur le Kbis (Drive, kbis_944774470.pdf, à jour au 20/10/2025) : 944 774 470 R.C.S. Limoges, capital social 1 000 € — ajoutés à coordonnees (greffe, capital) et aux mentions (ligne RCS remplace la ligne SIREN : zéro doublon). Ruling: le capital social (1 000 €) apparaît sur les mentions légales malgré « aucun montant » — obligation légale, pas un prix — aucun
Task 6.1: Ruling: SITE_URL ajouté (config `site`) en plus de SITE_BASE — sans lui, en phase de test, le retour après envoi du formulaire, l'adresse canonique et le plan du site pointeraient vers opencore.fr (encore Wix) — 1 variable de dépôt de plus, à vider à la bascule (fonction 8)
Task 6.1: Ruling: le test de base retire BASE_URL/MODE/DEV/PROD/SSR de l'environnement de la fabrication qu'il lance — Vitest les injecte et une variable BASE_URL héritée écrase la base (vérifié par sonde) ; la mise en ligne n'est pas concernée — aucun
Task 6.1: test « liens sous /opencore-site/ » vérifié par mutation (lien du pied écrit en dur → échec), puis restauré
Task 6.1: Ruling: versions des actions — checkout@v5, setup-node@v5, upload-pages-artifact@v4, deploy-pages@v4 (pages officielles non lisibles d'ici ; v4/v5 confirmés par recherche) — si une version n'existe pas, le premier déploiement échoue sans rien casser
Final review: self-review (pas de sous-agent : règles de la session) sur src/, tests/, scripts/, config, workflow — Review Focus 1 à 5 couverts par des tests (champs vides, bandeau vide, 320 px, formulaire required + piège, base /opencore-site/) ; aucun point Critique ou Important
Final: minor (deferred): pas de page 404 propre au site — une adresse erronée affiche la 404 générique de GitHub
Final: minor (deferred): le mail reçu via Web3Forms n'a pas d'adresse de réponse (pas de champ « email » dédié : « Téléphone ou mail » est un champ libre) — il faut copier le contact à la main
Final: minor (deferred): champ « Téléphone ou mail » en autocomplete="tel" — le navigateur propose surtout le téléphone
Task 6.1: Ruling: SITE_URL/SITE_BASE écrits dans le workflow au lieu de variables de dépôt — les réglages du dépôt ne sont pas modifiables depuis cette session ; évite 2 manipulations à Emmanuel — à la bascule (fonction 8), supprimer 2 lignes du workflow
Task 6.1: Emmanuel a rendu le dépôt public et activé Pages (source GitHub Actions) à la main — les réglages du dépôt ne sont pas modifiables depuis cette session. Pull request emmanueldelettrez/opencore-site#1 fusionnée sur main (31da616) ; workflow « Mettre en ligne » : fabriquer ✓ (tests compris), publier ✓
Retours textes (Emmanuel, validés) : passage au « je », plus de « offert » (bouton « Prendre rendez-vous », « Le premier café est pour moi », « Le démarrage est à ma charge »), constat et Réalisation réécrits, Temps 2 → « Réseau et coopération », nouvelle ligne Accueil sous le bouton (accueil.note_financement : « L'accompagnement ne doit rien coûter à votre structure : je vous aide à trouver des financements. »). Ruling: « grandes scènes » gardé seulement dans l'accroche (axe 6 → « avec rigueur ») et descriptions Google alignées — application de ses décisions validées (« le reste ok ») — à corriger si un texte ne lui va pas
Task 9.1: fonction 9 avancée avant la 7 (photos fournies par Emmanuel ; le plan l'autorise « à tout moment »). Photos d'Emmanuel (il en est l'auteur) : salle vue des gradins → Accueil ; Royal Albert Hall → Parcours. Portrait écarté (photographe tiers, pas d'accord) — décision d'Emmanuel
Task 9.1: Ruling: métadonnées retirées (EXIF/GPS), JPEG recompressé, Royal Albert Hall recadré en 4:3 (orgue, scène, salle) — dépôt public — aucun
Task 9.1: Ruling: champs photo_alt ajoutés (accueil, parcours) — texte de description des photos, modifiable — 2 champs de plus dans l'admin
Task 9.1: Ruling: photos ajoutées directement dans le dépôt, pas via l'admin (étape 3) — l'admin (fonction 7) n'existe pas encore — aucun
Task 9.1: Ruling: photo du Parcours en tête via IntroPage (même mise en page que l'Accueil : texte | photo sur ordinateur, photo dessous sur téléphone) ; chemin inconnu → fabrication bloquée — aucun
Task 9.1: Lighthouse mobile accueil + parcours avec photos : 100/100/100/100, LCP 1,4 s, 50-52 Ko au total
Task 9.1: complete (commits 7d8bd5d..bdd0fb0, tests: npm test →              at least ~492ms faster with isolate: false — reuses workers across files instead of one per file)
