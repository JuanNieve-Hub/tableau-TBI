# Comment créer une extension avec Claude

Le Tableau TBI a une **base commune** identique pour tout le monde (elle ne se modifie pas).
Chacun peut seulement :
- **masquer** un outil, un jeu ou un thème de quiz de la base (Réglages › Outils et extensions › Masquer) ;
- **ajouter ses propres extensions** : un outil, un jeu ou un thème de quiz avec ses questions.

Une extension = **un fichier `.json`**. On le range dans le dossier de données `Tableau TBI\Extensions\` (application) ou on l'importe par Réglages › Outils et extensions › Mes extensions › Importer (fichier) ou › Coller le code (réponse d'une IA copiée). « Exporter tout » réunit toutes vos extensions dans un seul fichier, à réimporter ailleurs.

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

## Prompt à donner à Claude (ou à une autre IA)
Copiez ce texte (aussi disponible par le bouton « Copier le prompt » dans l'onglet « Créer avec Claude »), complétez la dernière ligne, envoyez-le.
- Si l'IA vous donne un **fichier** : téléchargez-le, puis Mes extensions › **Importer**.
- Si elle répond par du **texte** (cas des IA gratuites sans compte) : copiez toute sa réponse, puis Mes extensions › **Coller le code** › Ajouter l'extension. Le texte autour du code et les balises ```json sont ignorés.

```
Tu crées une extension pour le « Tableau TBI », un outil de classe plein écran utilisé au tableau interactif en école élémentaire (CP au CM2). La personne qui te parle est enseignante, pas informaticienne.

LIVRABLE
1. Si tu peux créer des fichiers (exécution de code, canevas, pièce jointe), crée un fichier téléchargeable nommé <id>.json contenant uniquement le JSON, et donne le lien.
2. Sinon, donne le JSON complet dans UN SEUL bloc de code json. Ne coupe jamais le code (« … », « reste identique » interdits).
Ensuite, écris seulement : « Pour l'installer : Tableau TBI › Réglages › Outils et extensions › Mes extensions, puis « Importer » (fichier) ou « Coller le code » (texte copié). »
Ne pose de questions (3 au plus) que si la demande est impossible à interpréter ; sinon fais des choix raisonnables et produis directement.

FORMAT
{"format":"tbi-extension","version":1,"id":"mots-en-minuscules-et-tirets","nom":"…","auteur":"…","description":"…","type":"quiz" | "outil" | "jeu" | "couleurs", …}
"auteur" = le nom donné par l'utilisateur, sinon "Enseignant" (jamais le nom d'une IA).

TYPE "quiz" : "theme":{"nom":"…","couleur":"#rrggbb","mode":"sco" (scolaire) ou "cg" (culture générale)} et "questions":[{"type":"QCM","question":"…","reponses":["…","…","…","…"],"bonne":"…","difficulte":1-3,"periode":1-5,"niveau":"CM2"} ou {"type":"court","question":"…","bonne":"…",…}]. "niveau" : CP, CE1, CE2, CM1 ou CM2. 4 réponses différentes par QCM, la bonne en fait partie (écrite exactement pareil), distracteurs plausibles. Image facultative : "image":"<svg …>…</svg>" (SVG simple, sans lien Internet). Au moins 15 questions.

TYPE "outil" ou "jeu" : "titre", "icone" (SVG 24×24 en traits, style lucide.dev : fill="none" stroke="#000" stroke-width="2"), "menu" ("classe", "francais" ou "maths" ; inutile pour un jeu), "largeur" et "hauteur" (px à l'ouverture, ex. 800 et 520), "html", "css", "js".
- Le code tourne dans un iframe isolé sans réseau : aucune bibliothèque ni image en ligne, pas de localStorage, pas de pop-up ni alert(). Données : tbi.lire() (objet, {} au départ), tbi.enregistrer(objet) (200 Ko max), tbi.message("texte") pour une bulle d'information.
- JavaScript simple dans une fonction auto-appelée avec 'use strict'. Un seul objet d'état et une fonction render() qui reconstruit tout l'affichage à partir de cet état (pas d'index qui se décalent, pas de plusieurs listes à synchroniser). Rien ne doit casser si on clique vite, deux fois, ou dans un ordre inattendu.
- Affichage : écrans 1920×1080, 1536×864 (1080p à 125 %) et 1280×800, fenêtre de 500×350 px à plein écran. Mise en page en vw, vh, vmin, %, em (dans l'iframe, vw/vh = la fenêtre) ; px seulement pour bordures, rayons, ombres. Textes et boutons en clamp() (ex. font-size: clamp(14px, 3vmin, 32px)) ; boutons d'au moins clamp(44px, 8vmin, 90px) de haut, utilisables au doigt et au stylet (événements pointer, aucun survol indispensable). Grilles en repeat(n, minmax(0,1fr)) avec min-width:0 ; aucun élément hors de la fenêtre ; pas de barre de défilement à 600×400. Une aide ou une consigne s'affiche dans la fenêtre (panneau qui remplace le contenu, avec un grand bouton Fermer).
- Style : fond clair, contraste fort, police sans empattement (system-ui), pas d'emoji (pictogrammes SVG en traits ou mots), jamais une information donnée par la couleur seule (ajoute un symbole ou un mot).
- Contenus (phrases, mots, consignes) en français, adaptés à l'âge, au moins 10 par niveau, vérifiés un par un (orthographe, accords, ponctuation, sens).

TYPE "couleurs" (thème de toute l'appli, Réglages › Thème) : "sombre": true ou false et "couleurs":{"accent":"#rrggbb","fenetre":"#rrggbb","texte":"#rrggbb","tableau":"#rrggbb"} (accent = boutons et sélections ; fenetre = fond des fenêtres et menus ; texte = contraste d'au moins 7 avec fenetre ; tableau = fond uni, toujours clair). Pas de couleur fluo ni pastel pour l'accent.

FACULTATIF (tout type) : "visite":[{"titre":"…","texte":"…"}] (1 à 6 étapes, titre ≤ 60 caractères, texte ≤ 300), ajoutées à la visite guidée.

AVANT DE LIVRER, vérifie en silence :
- le JSON est valide : guillemets et barres obliques inverses échappés dans html/css/js, retours à la ligne écrits \n, aucune virgule en trop ;
- chaque id utilisé dans le js existe dans le html ;
- tu as « joué » chaque bouton dans ta tête : au départ, deux fois de suite, après Solution, après Recommencer, avec un niveau changé en cours de partie ;
- chaque réponse et chaque contenu sont exacts et au niveau des programmes.

MA DEMANDE : [décrivez ici ce que vous voulez : thème et nombre de questions, fonctionnement de l'outil ou du jeu, ou ambiance du thème de couleurs]
```

## Exemples
Dans ce dossier : `exemple-quiz-capitales.json` (thème de quiz) et `exemple-outil-pile-ou-face.json` (petit outil). Importez-les pour voir le résultat, puis supprimez-les si besoin.
