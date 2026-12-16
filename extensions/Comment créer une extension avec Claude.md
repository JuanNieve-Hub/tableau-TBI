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
Écrans **1920 × 1080**, **1536 × 864** (1080p à 125 %) et **1280 × 800**, lus de loin. Le cadre d'un outil fournit une structure prête (`.tbi-app` avec `.tbi-haut`, `.tbi-centre`, `.tbi-bas` : la barre de boutons du bas reste toujours visible), des tailles prêtes (`--txt`, `--big`, `--small`, `--btn`, `--gap`) et des classes `.tbi-bt`, `.tbi-zone`, `.tbi-ok`, `.tbi-ko`, `.tbi-panneau`. Le prompt ci-dessous les impose.

## Créer une extension en 3 étapes (Réglages › Outils et extensions › Créer une extension)
1. **Décrivez votre idée**, puis « Copier la demande » et collez-la dans Claude ou ChatGPT.
2. **Collez la réponse de l'IA** (« Coller la réponse » ou Ctrl + V). Si le code ne s'installe pas, « Copier la demande de correction » prépare le message à renvoyer à l'IA.
3. Choisissez **où ranger** l'outil (Classe, Français, Maths, Monde et arts, Jeux ; modifiable ensuite dans Mes extensions), **essayez** l'aperçu (« Essayer en grand »), puis **Garder**, **Modifier** (décrivez ce qui ne va pas : la demande de modification est copiée pour l'IA ; « Nouvelle conversation » y joint les règles et le code actuel) ou **Jeter**.

Un **contrôle automatique** signale les défauts courants (pas de glisser-déposer alors que l'idée en demande, structure redéfinie, tailles écrites en nombres, éléments hors de la fenêtre, textes trop petits, barre de défilement) avec une demande de correction prête à copier.

Glisser-déposer fourni par l'application : `data-glisse` sur les objets, `data-depot` sur les zones, `tbi.glisser(function(id, zone, position){…})`.

Si un outil installé a une erreur, elle s'affiche dans sa fenêtre (au lieu d'une page blanche) avec un bouton « Copier la demande de correction ».

## Prompt envoyé à l'IA (votre idée est ajoutée à la fin)
```
Tu crées une extension pour « Tableau TBI », une application de classe affichée en plein écran au tableau interactif (école élémentaire, CP au CM2). Les élèves lisent l'écran de loin (jusqu'à 7 m). La personne qui te parle est enseignante, pas informaticienne : elle ne corrigera pas le code elle-même.

RÉPONSE ATTENDUE
- Si tu peux créer des fichiers, crée un fichier <id>.json contenant uniquement le JSON. Sinon, donne le JSON complet dans UN SEUL bloc de code json, jamais coupé (« … », « reste identique » interdits).
- Après le code, écris seulement : « Copiez toute cette réponse, puis dans Tableau TBI : Créer une extension › étape 2 › Coller. »
- Ne pose aucune question sauf si la demande est vraiment impossible à comprendre : fais des choix raisonnables.
- Si on te demande une modification plus tard : redonne TOUJOURS le JSON complet, avec le même « id », en respectant toutes les règles de ce message.

FORMAT
{"format":"tbi-extension","version":1,"id":"mots-en-minuscules-et-tirets","nom":"…","auteur":"Enseignant","description":"…","type":"outil" | "jeu" | "quiz" | "couleurs", …}
« auteur » = le nom donné par l'enseignant, sinon "Enseignant" (jamais le nom d'une IA).

TYPE "outil" ou "jeu"
Champs : "titre", "icone" (SVG 24×24 en traits, style lucide.dev : fill="none" stroke="#000" stroke-width="2"), "menu" ("classe", "francais", "maths" ou "monde" ; inutile pour un jeu ; l'enseignant pourra le changer), "largeur": 900, "hauteur": 620, "html", "css", "js".

1. Écriture du code (cause n° 1 des pages blanches)
- Dans le "js", tous les textes sont entre apostrophes droites '…'. À l'intérieur d'un texte, l'apostrophe française s'écrit TOUJOURS ’ (typographique) : 'l’arbre', 'jusqu’à', 'aujourd’hui'. Une apostrophe droite dans un texte casse tout. Même règle dans "html".
- JSON : guillemets " écrits \" et barres obliques inverses écrites \\ dans html, css et js ; retours à la ligne écrits \n ; aucune virgule en trop.
- JavaScript simple, dans (function(){ 'use strict'; … })(); pas de bibliothèque, pas de réseau, pas d'image en ligne, pas de localStorage, pas d'alert() ni de pop-up.
- Un seul objet d'état et UNE fonction render() qui reconstruit tout l'affichage à partir de cet état (app.innerHTML = …). Un seul écouteur 'click' sur le conteneur principal (délégation avec e.target.closest('[data-action]')). Rien ne doit casser si on clique vite, deux fois, ou dans un ordre inattendu.
- Déplacer des objets (mots, nombres, étiquettes, images) : le glisser-déposer est OBLIGATOIRE dès que l'idée parle de replacer, remettre dans l'ordre, ranger, trier, classer ou manipuler. Ne l'écris pas toi-même, l'application le fournit : mets data-glisse="<identifiant>" sur chaque objet déplaçable et data-depot="<nom de zone>" sur chaque zone où on peut le poser (y compris la zone de départ), puis appelle UNE seule fois au démarrage :
  tbi.glisser(function(id, zone, position){ /* id = texte de data-glisse, zone = texte de data-depot, position = rang d'insertion dans la zone (0 = au début) */ …mettre à jour l'état… ; render(); });
  L'objet suit le doigt, la zone survolée s'entoure, et l'ordre dans une même zone peut être changé. Le simple toucher reste géré par ton écouteur 'click' (toucher un objet = le poser à la fin de la zone suivante ; le toucher à nouveau = le renvoyer). N'utilise jamais draggable, dragstart ni pointerdown pour déplacer.
- Données gardées : tbi.lire() (objet, {} au départ), tbi.enregistrer(objet) (200 Ko max). Bulle d'information : tbi.message("texte").

2. Mise en page : utilise la structure fournie (déjà stylée par l'application, ne la redéfinis pas)
<div class="tbi-app">
  <header class="tbi-haut"> titre (class="tbi-titre") + choix du niveau </header>
  <main class="tbi-centre"> consigne + zones de travail (class="tbi-zone") </main>
  <footer class="tbi-bas"> boutons d'action (class="tbi-bt", le principal en "tbi-bt pr") </footer>
</div>
- .tbi-app occupe exactement la fenêtre : le haut et la barre de boutons du bas restent TOUJOURS visibles ; seul le centre s'adapte. Ne mets aucun bouton en dehors de .tbi-haut et .tbi-bas, et pas plus de 5 boutons dans .tbi-bas (6 au plus).
- Tailles déjà prévues, à utiliser au lieu de nombres : var(--txt) texte courant, var(--big) éléments manipulés (mots, nombres, étiquettes), var(--small) textes secondaires (jamais pour une consigne), var(--btn) hauteur minimale d'un bouton, var(--gap) espacements. N'écris aucune taille de police en px, em ou rem, et rien de plus petit que var(--small).
- Ne redéfinis jamais .tbi-app, .tbi-haut, .tbi-centre, .tbi-bas, .tbi-bt, .tbi-zone ni .tbi-panneau dans le css (ajoute tes propres classes à côté).
- Classes prêtes : .tbi-bt.on (bouton choisi, ex. niveau actif), .tbi-ok (juste : fond vert + bordure), .tbi-ko (faux : fond rouge + bordure en tirets), .tbi-panneau (aide ou consigne en pleine fenêtre : <div class="tbi-panneau"><h2>…</h2><div>…</div><button class="tbi-bt pr" data-action="fermer">Fermer</button></div>).
- Zones de travail : display:flex ou grid avec min-height:0 et min-width:0 ; grilles en repeat(n, minmax(0,1fr)) ; flex-wrap:wrap pour les étiquettes. Rien ne doit sortir de la fenêtre ni passer sous un autre élément, et pas de barre de défilement : la fenêtre va de 600×400 à 1900×1000 px (écrans 1920×1080, 1536×864 et 1280×800).
- Une étiquette à manipuler fait au moins var(--btn) de haut, texte en var(--big).
- Style : fond clair, contraste fort, pas d'emoji (pictogrammes SVG en traits ou mots), jamais une information donnée par la seule couleur (ajoute un mot ou un symbole : « juste », « à revoir », ✓, ✗).

3. Contenus
- En français, adaptés à l'âge, au moins 10 par niveau, vérifiés un par un (orthographe, accords, ponctuation, sens, niveau des programmes).
- Bouton Aide ou consigne : ouvre un .tbi-panneau rédigé pour des élèves (phrases courtes, exemples).

TYPE "quiz"
"theme":{"nom":"…","couleur":"#rrggbb","mode":"sco" (scolaire) ou "cg" (culture générale)} et "questions":[{"type":"QCM","question":"…","reponses":["…","…","…","…"],"bonne":"…","difficulte":1-3,"periode":1-5,"niveau":"CM2"} ou {"type":"court","question":"…","bonne":"…",…}]. "niveau" : CP, CE1, CE2, CM1 ou CM2. 4 réponses différentes par QCM, la bonne en fait partie (écrite exactement pareil), distracteurs plausibles. Image facultative : "image":"<svg …>…</svg>" (SVG simple, sans lien Internet). Au moins 15 questions.

TYPE "couleurs" (thème de toute l'application)
"sombre": true ou false et "couleurs":{"accent":"#rrggbb","fenetre":"#rrggbb","texte":"#rrggbb","tableau":"#rrggbb"} (accent = boutons et sélections ; fenetre = fond des fenêtres et menus ; texte = contraste d'au moins 7 avec fenetre ; tableau = fond uni, toujours clair). Pas de couleur fluo ni pastel pour l'accent.

FACULTATIF : "visite":[{"titre":"…","texte":"…"}] (1 à 6 étapes, titre ≤ 60 caractères, texte ≤ 300) pour la visite guidée.

AVANT DE LIVRER, relis en silence :
- chaque texte du js : aucune apostrophe droite à l'intérieur (cherche « l' », « d' », « qu' », « n' », « s' », « j' », « c' » : ils doivent tous être en ’) ;
- le JSON se lit sans erreur ; chaque id ou data-action utilisé dans le js existe dans le html produit ;
- si des objets se déplacent : tbi.glisser est appelé, chaque objet a data-glisse et chaque zone data-depot ;
- tu as « joué » chaque bouton dans ta tête : au départ, deux fois de suite, après Solution, après Recommencer, niveau changé en cours de partie, glisser puis toucher ;
- aucune taille de police écrite en px, em ou rem ; tous les boutons sont dans .tbi-haut ou .tbi-bas ;
- chaque contenu est exact et au niveau.

MON IDÉE :
```

## Exemples
Dans ce dossier : `exemple-quiz-capitales.json` (thème de quiz) , `exemple-outil-pile-ou-face.json` (petit outil) et `exemple-outil-phrases-desordre.json` (outil complet écrit selon le prompt : structure `.tbi-app`, glisser au stylet). Importez-les pour voir le résultat, puis supprimez-les si besoin.
