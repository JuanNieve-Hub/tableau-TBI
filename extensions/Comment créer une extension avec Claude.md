# Comment créer une extension avec Claude

Le Tableau TBI a une **base commune** identique pour tout le monde (elle ne se modifie pas).
Chacun peut seulement :
- **masquer** un outil, un jeu ou un thème de quiz de la base (Réglages › Outils et extensions › Masquer) ;
- **ajouter ses propres extensions** : un outil, un jeu ou un thème de quiz avec ses questions.

Une extension = **un fichier `.json`**. On le range dans le dossier de données `Tableau TBI\Extensions\` (application) ou on l'importe par Réglages › Outils et extensions › Mes extensions › Importer. « Exporter tout » réunit toutes vos extensions dans un seul fichier, à réimporter ailleurs.

Une extension mal écrite est **ignorée** (message clair dans « Mes extensions »), l'outil continue de fonctionner.

## Sécurité
Le code d'un outil ou d'un jeu tourne dans un **cadre isolé** : il n'a accès ni à vos fichiers, ni au Drive, ni aux prénoms, ni aux réglages, ni à Internet. Il ne peut garder que ses propres données (`tbi.enregistrer`). Les thèmes de quiz ne contiennent pas de code.
N'importez quand même que des extensions dont vous connaissez l'origine.

## Format (version 1)

Champs communs :

| Champ | Obligatoire | Valeur |
|---|---|---|
| `format` | oui | `"tbi-extension"` |
| `version` | oui | `1` |
| `id` | oui | 2 à 40 caractères : minuscules, chiffres, tirets (ex. `quiz-capitales`). Unique. |
| `nom` | oui | nom affiché dans « Mes extensions » |
| `type` | oui | `"quiz"`, `"outil"`, `"jeu"` ou `"couleurs"` |
| `auteur`, `description` | non | texte |
| `visite` | non | 1 à 6 étapes `[{"titre":"…","texte":"…"}]` (titre ≤ 60, texte ≤ 300 caractères) ajoutées à la visite guidée (Réglages › Visite guidée › Extensions) |

### Thème de quiz (`"type": "quiz"`)
- `theme` : `{ "nom": "…", "couleur": "#rrggbb", "mode": "sco" | "cg" }` (`sco` = Scolaire, `cg` = Culture générale). Si `nom` est celui d'un thème existant (ex. `"Conjugaison et grammaire"`), les questions s'y ajoutent.
- `questions` : liste de questions :
  - `question` (texte), `bonne` (la bonne réponse) ;
  - `type` : `"QCM"` (avec `reponses` : 2 à 6 réponses différentes, dont la bonne) ou `"court"` (réponse tapée, comparée à `bonne`) ;
  - `difficulte` 1 à 3, `periode` 1 à 5, `niveau` (ex. `"CM2"`) ;
  - `image` (facultatif) : un dessin SVG (`"<svg …>…</svg>"`) ou une image `data:image/png;base64,…`. Pas de lien Internet.
- Une question incorrecte est sautée ; le nombre de questions sautées est affiché.

### Outil ou jeu (`"type": "outil"` ou `"jeu"`)
- `titre` : nom dans le menu ; `icone` : un petit dessin SVG en traits (`"<svg viewBox='0 0 24 24' …>…</svg>"`, style Lucide : `fill="none" stroke="#000" stroke-width="2"`) ou le nom d'un pictogramme déjà présent dans l'outil (ex. `"dices"`) ; sinon pièce de puzzle ;
- `menu` (outil seulement) : `"classe"`, `"francais"` ou `"maths"` (un jeu va dans Jeux) ;
- `largeur`, `hauteur` : taille de la fenêtre à l'ouverture (px, ex. 800 × 520) ;
- `html`, `css`, `js` : le contenu (une page web dans la fenêtre).
- Dans le `js`, l'objet `tbi` est disponible :
  - `tbi.lire()` → les données gardées la dernière fois (objet, `{}` au départ) ;
  - `tbi.enregistrer(objet)` → garde des données (200 Ko au plus) ;
  - `tbi.message("texte")` → petite bulle d'information dans le tableau.
- Interdit / impossible : Internet (images en ligne, bibliothèques externes), `localStorage`, fenêtres pop-up.

### Thème de couleurs (`"type": "couleurs"`)
Change les couleurs de toute l'appli (fenêtres, outils, quiz, menus, Réglages, fond uni du tableau). Il apparaît dans **Réglages › Thème**, à côté des thèmes intégrés (Couleurs, Sobre, Océan, Forêt, Lavande, Sable, Nuit, Contraste élevé). Exemple : `exemple-theme-ardoise.json`.
- `couleurs` : `{ "accent": "#rrggbb", "fenetre": "#rrggbb", "texte": "#rrggbb", "tableau": "#rrggbb" }`
  - `accent` : boutons principaux, sélections, liens ;
  - `fenetre` : fond des fenêtres, menus et Réglages (les nuances secondaires, lignes et textes gris en sont déduites) ;
  - `texte` : texte principal (contraste d'au moins **7** avec `fenetre`, sinon l'extension est refusée) ;
  - `tableau` (facultatif, blanc par défaut) : fond uni du tableau, **toujours clair** (on y écrit en foncé).
- `sombre` : `true` pour un thème sombre (déduit de `fenetre` s'il manque).
- La couleur du texte sur l'accent (blanc ou noir) et une version plus lisible de l'accent pour les textes sont calculées automatiquement.
- Le mode daltonien (Réglages) se cumule avec tout thème.

## Règles d'affichage (obligatoires)
Le tableau sert sur des écrans **1920 × 1080** et **1280 × 800** (vidéoprojecteurs interactifs). La fenêtre de l'outil peut faire de 500 × 350 px à plein écran. Donc :
- tailles en unités relatives à la fenêtre : `vw`, `vh`, `vmin`, `%`, `em` (dans le cadre, `vw`/`vh` = la fenêtre de l'outil) ; `px` seulement pour bordures, rayons, ombres ;
- textes et boutons : `font-size: clamp(14px, 3vmin, 32px)` (adapter les valeurs) ; boutons d'au moins `clamp(44px, 8vmin, 90px)` de haut (doigt, stylet) ;
- grilles : `grid-template-columns: repeat(n, minmax(0, 1fr))`, enfants `min-width: 0`, textes longs `overflow-wrap: anywhere` ;
- rien hors de la fenêtre, rien qui se superpose ; tout tient sans barre de défilement à 600 × 400 et reste lisible au fond de la classe ;
- contraste fort, police sans empattement, pas d'information donnée seulement par la couleur.

## Prompt à donner à Claude
Copiez ce texte (aussi disponible par le bouton « Copier le prompt » dans Mes extensions), complétez la dernière ligne, envoyez-le à Claude. Enregistrez sa réponse dans un fichier `.json`, puis importez-le.

```
Tu crées une extension pour le « Tableau TBI » (outil de classe plein écran, cycle 3). Réponds uniquement par le contenu d'un fichier JSON valide, sans texte autour.

Format : {"format":"tbi-extension","version":1,"id":"mots-en-minuscules-et-tirets","nom":"…","auteur":"…","description":"…","type":"quiz" | "outil" | "jeu" | "couleurs", …}

Si type = "quiz" : ajoute "theme":{"nom":"…","couleur":"#rrggbb","mode":"sco" (scolaire) ou "cg" (culture générale)} et "questions":[{"type":"QCM","question":"…","reponses":["…","…","…","…"],"bonne":"…","difficulte":1-3,"periode":1-5,"niveau":"CM2"} ou {"type":"court","question":"…","bonne":"…",…}]. 4 réponses différentes par QCM, la bonne en fait partie, distracteurs plausibles. Image facultative : "image":"<svg …>…</svg>" (SVG simple, pas de lien Internet). Vérifie chaque réponse (orthographe, exactitude, niveau des programmes).

Si type = "outil" ou "jeu" : ajoute "titre", "icone" (SVG 24×24 en traits, style lucide.dev : fill="none" stroke="#000" stroke-width="2"), "menu" ("classe", "francais" ou "maths" ; inutile pour un jeu), "largeur" et "hauteur" (px à l'ouverture, ex. 800 et 520), "html", "css", "js" (chaînes JSON correctement échappées).
Le code tourne dans un iframe isolé sans réseau : aucune bibliothèque ni image en ligne, pas de localStorage, pas de pop-up. Pour garder des données : tbi.lire() (objet, {} au départ), tbi.enregistrer(objet) (200 Ko max), tbi.message("texte") pour une bulle d'information.
Règles d'affichage obligatoires : l'outil s'affiche sur des écrans 1920×1080 et 1280×800, dans une fenêtre de 500×350 px à plein écran. Mise en page uniquement en vw, vh, vmin, %, em (dans l'iframe, vw/vh = la fenêtre) ; px seulement pour bordures, rayons, ombres. Textes et boutons en clamp() (ex. font-size: clamp(14px, 3vmin, 32px)) ; boutons d'au moins clamp(44px, 8vmin, 90px) de haut, utilisables au doigt et au stylet (événements pointer, pas de survol indispensable). Grilles en repeat(n, minmax(0,1fr)) avec min-width:0 ; aucun élément hors de la fenêtre ni superposé ; pas de barre de défilement à 600×400. Fond clair, contraste fort, police sans empattement, jamais une information donnée par la couleur seule. Textes en français, adaptés à des élèves de 9-11 ans.

Si type = "couleurs" (thème de couleurs de toute l'appli, choisi dans Réglages › Thème) : ajoute "sombre": true ou false et "couleurs":{"accent":"#rrggbb","fenetre":"#rrggbb","texte":"#rrggbb","tableau":"#rrggbb"} (accent = boutons et sélections ; fenetre = fond des fenêtres et menus ; texte = texte principal, contraste d'au moins 7 avec fenetre ; tableau = fond uni du tableau, toujours clair car on y écrit en foncé). Lisible de loin au TBI : pas de couleurs fluo ni pastel pour l'accent.

Facultatif (tout type) : "visite":[{"titre":"…","texte":"…"}] (1 à 6 étapes, titre ≤ 60 caractères, texte ≤ 300) : elles s'ajoutent à la visite guidée de l'outil pour présenter l'extension.

Mon extension : [décrivez ici ce que vous voulez : thème et nombre de questions, fonctionnement de l'outil / du jeu, ou ambiance du thème de couleurs]
```

## Exemples
Dans ce dossier : `exemple-quiz-capitales.json` (thème de quiz) et `exemple-outil-pile-ou-face.json` (petit outil). Importez-les pour voir le résultat, puis supprimez-les si besoin.
