# Conception — Site OPEN CORE (opencore.fr)

Source du besoin : `SPEC.md` (racine du dépôt). Ce document fixe **comment** on le construit. En cas de doute sur le contenu, `SPEC.md` fait foi.

## 1. Intention
Un acteur culturel rural (bénévole, élu, gérant de tiers-lieu), souvent sur téléphone avec une connexion faible, doit comprendre en moins d'une minute ce qu'OPEN CORE lui apporte et **demander le premier rendez-vous offert**. Tout le reste est secondaire.

Emmanuel, non développeur, est le seul éditeur : il modifie tous les textes lui-même, sans toucher au code.

## 2. Objectifs, non-objectifs, anti-objectifs
- **Objectifs** : 3 pages (Accueil, Accompagnement, Parcours) + mentions légales ; un bloc contact avec formulaire sur chaque page ; des textes 100 % modifiables via une page d'admin ; un site rapide sur mobile et bien référencé (Limousin, accompagnement culturel rural) ; le remplacement du site Wix sur opencore.fr.
- **Non-objectifs** : tout ce qui est listé au §6 de SPEC.md (blog, paiement, prise de rendez-vous en ligne, tarifs chiffrés…).
- **Anti-objectifs**, à proscrire même si « ça marche » : cookies, outil de suivi ou bandeau de consentement ; requête vers un service tiers au chargement des pages ; un texte écrit en dur dans le code ; une modification d'Emmanuel qui casse le site en ligne ; une coupure du mail contact@opencore.fr.

## 3. Contraintes constatées
- **IONOS** : contrat « Pack Domaine » seul (domaine, environ 13 €/an), sans hébergement web.
- **contact@opencore.fr** fonctionne déjà : le courrier arrive dans le Gmail d'Emmanuel. Les réglages mail du domaine (enregistrements MX et associés) ne doivent pas changer.
- **Logo** : dans Google Drive, dossier `OPEN CORE/LOGO/final` (« OPEN CORE LOGO.svg », png OC1/OC2).
- **Photos** : non fournies pour l'instant (des « photos pro » sont sans doute sur le Mac d'Emmanuel ; un dossier Drive « cast » contient des portraits de 2021).
- **LinkedIn** : https://www.linkedin.com/in/emmanueldelettrez/

## 4. Approches envisagées
**Modification des textes**
- **Page d'admin Pages CMS — retenue par Emmanuel.** Outil gratuit en ligne : connexion avec le compte GitHub, champs nommés en français, historique et retour arrière automatiques.
- Google Sheet comme source des textes — écarté : textes longs pénibles dans des cellules, structure fragile, pas d'aperçu.

**Hébergement**
- **GitHub Pages — retenu par Emmanuel.** Gratuit, mises à jour illimitées, https propre sur opencore.fr et www. Le dépôt passe en **public** (accepté par Emmanuel ; son adresse Gmail sera visible dans l'historique des modifications).
- Cloudflare Pages — écarté : un compte de plus, et opencore.fr sans www devient une redirection IONOS, ou bien tout le domaine (mail compris) doit être confié à Cloudflare.
- Netlify — écarté : l'offre gratuite plafonne le nombre de mises en ligne par mois, alors que chaque enregistrement de texte en déclenche une.
- Wix ou autre constructeur de site — écarté par la spec (remplacer Wix ; ces outils posent des cookies).

## 5. Choix techniques
1. **Astro**, en sortie 100 % statique : les pages sont fabriquées à l'avance, sans aucun JavaScript côté visiteur. Le site fonctionne même si le JavaScript est désactivé.
2. **Contenu séparé de la mise en page** : tous les textes sont dans `src/content/` (fichiers YAML), y compris les libellés du menu, des boutons et du formulaire, ainsi que le pied de page, les titres et les descriptions Google de chaque page.
   - Un fichier par page ou par bloc : `commun`, `coordonnees`, `accueil`, `accompagnement`, `parcours`, `mentions`, `merci`.
   - Les listes du modèle de données (Temps, Axes, Offres Réalisation, Étapes, Pistes de financement, Expériences, Références, Partenaires) sont des **listes dans ces fichiers**. L'ordre d'affichage est l'ordre de la liste, réordonnable par glisser-déposer dans l'admin. Le champ « ordre » du modèle est donc supprimé. *(Choix de Claude.)*
   - Les **Coordonnées** sont saisies une seule fois et réutilisées par le bloc contact, le pied de page, les mentions légales et les données Google.
3. **Garde-fou** : chaque fichier de contenu a un schéma, c'est-à-dire la liste des champs obligatoires et de leur type. Si une modification le viole (champ obligatoire vide…), la fabrication échoue, **le site en ligne reste sur la version précédente** et GitHub envoie un mail d'échec à Emmanuel.
4. **Admin Pages CMS** : un fichier `.pages.yml` décrit les champs avec des libellés en français. Pour chaque axe, l'icône se choisit dans une liste fermée (une douzaine d'icônes SVG intégrées). *(Choix de Claude.)*
5. **Formulaire** : envoi par un service d'envoi de mail gratuit (candidat : Web3Forms). Avant de le retenir, on vérifie qu'il ne stocke rien, ne dépose aucun cookie et accepte l'envoi sans JavaScript. La protection anti-spam se fait par un champ piège invisible, sans captcha (les captchas déposent des cookies). Après l'envoi, le visiteur arrive sur une page « merci » dont le texte est modifiable. Si Web3Forms ne passe pas ces vérifications, un équivalent est choisi à l'étape du formulaire.
6. **Photos** : champs image facultatifs (portrait sur l'Accueil, portrait sur le Parcours, territoire). Tant qu'un champ est vide, rien ne s'affiche, ni cadre vide ni trou dans la mise en page. Les images sont redimensionnées et compressées automatiquement.
7. **Référencement** : titre et description par page (modifiables), plan du site (sitemap), robots.txt, données structurées « service professionnel » avec zone desservie (Haute-Vienne, Corrèze, Creuse), aperçu de partage (logo). Le site sera inscrit sur Google Search Console à la mise en ligne.
8. **Identité visuelle** : gris monochrome du logo, sobre, beaucoup d'espace, une seule couleur d'action pour le bouton de rendez-vous. Les polices sont auto-hébergées ou système : aucune requête vers Google Fonts.
9. **Qualité visée** : Lighthouse mobile ≥ 95 sur les 4 critères ; poids d'une page (hors photos) ≤ 200 Ko ; textes ≥ 16 px ; contrastes conformes AA ; zones cliquables ≥ 44 px.

## 6. Pages et navigation
- `/` Accueil · `/accompagnement/` · `/parcours/` · `/mentions-legales/` · `/merci/`
- Le menu affiche les 3 liens en clair, sans menu « hamburger » (3 entrées tiennent sur un téléphone).
- Le bouton « Demander un premier rendez-vous offert » mène au bloc contact de la page (`#contact`).
- Le bloc contact apparaît en bas de chaque page ; les mentions légales sont en lien dans le pied de page.

## 7. Mise en ligne et bascule
- **Test** : le site est publié d'abord sur l'adresse GitHub (`emmanueldelettrez.github.io/opencore-site`), le dépôt passant alors en public. Emmanuel valide sur son téléphone.
- **Bascule** :
  1. Sauvegarde du site Wix (captures et textes) et des réglages DNS IONOS.
  2. Modification chez IONOS des **seuls** enregistrements web (`opencore.fr` → GitHub Pages ; `www` → GitHub Pages), en ne touchant à rien de ce qui concerne le mail.
  3. Vérification du https et du mail.
  4. Déconnexion du domaine côté Wix.
- Chaque action irréversible (passage en public, modification DNS, déconnexion de Wix) demande une **validation explicite d'Emmanuel**.
- **Mentions légales**, rubrique hébergeur : GitHub, Inc. (adresse exacte vérifiée à l'étape des mentions).

## 8. Découpage en fonctions (une par session)
1. **Socle + Accueil** : projet, charte, logo, en-tête, pied de page, contenu séparé et schémas.
2. **Accompagnement.**
3. **Parcours.**
4. **Bloc contact + formulaire + page merci** (envoi réel testé vers contact@opencore.fr).
5. **Mentions légales + référencement.**
6. **Mise en ligne de test** (dépôt public, GitHub Pages).
7. **Admin Pages CMS** : Emmanuel modifie un texte et le voit changer en ligne.
8. **Bascule opencore.fr** (sauvegardes, DNS, Search Console).
9. **Photos**, dès qu'elles sont fournies (peut s'insérer à tout moment).

Chaque fonction suit le même cycle : codée, testée (fabrication + contrôles automatiques + captures mobile et ordinateur), montrée à Emmanuel, validée, sauvegardée sur GitHub.

## 9. Contenu de départ (choix de Claude, modifiable par Emmanuel dans l'admin)
- **Accroche** : celle proposée dans la spec.
- **Pistes de financement** : formulation « ex. DLA » conservée.
- **Références mises en avant sur l'Accueil** : Héritage Goldman, ZAZ, Patricia Kaas, Ibrahim Maalouf, Yann Tiersen, Feu! Chatterton, Gaël Faye. Chaque référence a un interrupteur oui/non dans l'admin.
- **Textes de l'Accueil** (constat, aperçu de l'offre) : rédigés à partir de la spec, en phrases courtes.

## 10. Laissé au constructeur
Le détail de la mise en page, le choix précis des icônes, la structure exacte des champs YAML (dans le respect du §5) et l'outillage de test.
