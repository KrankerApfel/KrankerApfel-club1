# KrankerApfel - Blog statique

Générateur de site statique en Node.js : les pages écrites en Markdown ou HTML sont converties dans `build/`, avec une barre latérale générée automatiquement et des composants réutilisables.

## Structure du projet

```text
src/
├── components/
│   ├── sidebar.html     # Structure de la sidebar
│   └── footer.html      # Composant de pied de page
├── css/
├── js/
├── fonts/
├── img/
├── pages/
│   ├── index.md         # Racine du site : build/index.html
│   ├── groupe/
│   │   ├── categorie/
│   │   │   ├── categorie.md
│   │   │   ├── page-feuille.md
│   │   │   └── articles/
│   │   │       └── article.md
│   │   └── autre-page.md
│   └── autre-groupe/
├── conlang_template.html
├── template.html         # Template HTML principal
└── favicon.png           # Facultatif

build/                    # Site généré
build.js
package.json
```

## Installation

```bash
npm install
```

## Compilation

```bash
npm run build
```

Le build :

1. calcule les empreintes SHA-256 des CSS et scripts principaux pour ajouter une version de cache ;
2. génère la navigation depuis `src/pages/` ;
3. nettoie complètement `build/` ;
4. copie les dossiers `css/`, `js/`, `fonts/` et `img/`, ainsi que `favicon.png` s'il existe ;
5. minifie les fichiers JavaScript avec Terser ;
6. génère les pages Markdown et HTML sous `build/pages/` ;
7. traite également les articles situés directement dans `src/articles/`, lorsqu'il existe ;
8. compte les fichiers Markdown publiés sous `src/pages/` et `src/articles/` pour le footer, en excluant les brouillons (`draft: true`).

Les scripts sont également nettoyés avant copie, et les ressources principales sont référencées dans les pages avec leur empreinte de contenu sous forme de paramètre `?v=`.

## Mode watch

```bash
npm run watch
```

Chokidar surveille `src/` et relance automatiquement un build complet lors d'un ajout, d'une modification ou d'une suppression.

## Organisation des pages

Tout fichier `.md` ou `.html` sous `src/pages/` est compilé en conservant son arborescence.

- `src/pages/index.md` devient `build/index.html`.
- Les autres pages sont placées sous `build/pages/` :
  `src/pages/hongrois/cours/cours.md` devient
  `build/pages/hongrois/cours/cours.html`.
- Pour un fichier HTML, seul le contenu situé entre ses balises `<body>` est inséré dans le template.
- Pour un fichier Markdown, son contenu est converti avec Marked.
- Si le frontmatter définit `lang: lg-nbq` (ou un autre code de langue), les mots `_text_` sont rendus en `<span lang="lg-nbq">text</span>` sans être transformés en italique Markdown.

Un bloc de conseil Markdown peut être délimité par `>|` et `|<`. Le premier paragraphe fournit le header, et le reste le texte. Le build convertit le texte en Markdown puis insère ces deux valeurs dans le composant `src/components/tips.html` :

```markdown
>|
**Note**

Texte du conseil.
|<
```

Le dossier `src/articles/` est facultatif. S'il existe, ses fichiers Markdown sont également compilés sous `build/pages/`, en conservant leur arborescence interne.

## Frontmatter

Les fichiers Markdown peuvent contenir un frontmatter YAML :

```yaml
---
title: "Titre de la page"
draft: false
---
```

- `title` : remplace la balise `<title>` du HTML et sert de libellé dans la sidebar pour les pages du menu.
- `draft: true` : exclut la page du build et de la sidebar.
- `template` : permet de sélectionner un template alternatif, par exemple `conlang_template.html`.

Pour les dossiers de menu, le frontmatter `title` est obligatoire sur un fichier Markdown publiquement accessible utilisé comme page d'entrée. Une page en brouillon peut être sans titre.

`last-update` n'est actuellement pas interprété par `build.js`.

## Barre latérale et règles du menu

La sidebar est générée dans `src/components/sidebar.html` à l'emplacement suivant :

```html
<!-- sidebar-navigation:start --><!-- sidebar-navigation:end -->
```

Si ces marqueurs sont absents, le build échoue.

À chaque build, le script construit une structure numérotée :

- chaque sous-dossier direct de `src/pages/` devient une section principale ;
- les dossiers sont affichés sous forme de panneaux ;
- un dossier ayant un fichier `.md` portant exactement le même nom ouvre cette page ;
- si cette page d'entrée est en brouillon, le dossier et ses sous-entrées sont omis de la sidebar ;
- un dossier sans fichier correspondant conserve un libellé non cliquable ;
- les autres fichiers `.md` du dossier sont ajoutés comme entrées ;
- les fichiers racines de `src/pages/` deviennent des pages principales, sauf `index.md` ;
- tout dossier nommé `articles`, à n'importe quel niveau, est compilé mais exclu de la navigation.

Les libellés viennent du frontmatter `title`. Si un dossier n'a pas de page correspondante, son nom de dossier est humanisé. Les sections principales utilisent les icônes configurées dans `build.js`.

Avant de régénérer la sidebar, le build calcule un hash de sa structure. Si cette structure et le template n'ont pas changé, la version précédente est conservée.

Le script `src/js/sidebar.js` :

- adapte les liens de la sidebar au chemin réel du site ;
- met en évidence la page active ;
- ouvre automatiquement le panneau contenant la page active ;
- gère l'ouverture et la fermeture des panneaux ;
- replie automatiquement la sidebar au survol sur les appareils compatibles.

## Templates et composants

Le template `src/template.html` reçoit le contenu via `{{content}}` :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <title>Titre par défaut</title>
</head>
<body>
{{sidebar}}

<main>
    <article>
    {{content}}
    </article>
</main>

{{footer}}
</body>
</html>
```

Toute variable de forme `{{nom}}` charge `src/components/nom.html`. La sidebar générée est prioritaire pour `{{sidebar}}`.
La variable `{{articleCount}}` affiche le nombre total de fichiers Markdown publiés.

Le titre du frontmatter remplace automatiquement le titre par défaut du template.

## Template des langues construites

Une page peut utiliser `src/conlang_template.html` avec :

```yaml
---
title: "Nibel'qin"
template: conlang_template.html
conlang:
  name: "Nibel'qin"
  infobox:
    - ["Famille", "Créée"]
  phonology:
    consonants:
      title: "Consonnes"
      rowHeading: "Mode"
      columns: ["Bilabiale", "Alvéolaire"]
      rows:
        - label: "Nasale"
          cells: ["m", "n"]
    vowels:
      title: "Voyelles"
      description: "Trapèze vocalique"
      points:
        - label: "i"
          x: 10
          y: 7.14
---
```

Le Markdown doit contenir le marqueur `<!-- CONLANG_PHONOLOGY_TABLES -->` à l'emplacement où les tableaux phonologiques doivent être insérés. Les correspondances de romanisation utilisent des composants `<grapheme-card gp="Ą" name="long alef" ipa="aː"/>` dans un conteneur `.grapheme-card-list`. Le build affiche chaque graphème, sa réalisation IPA et son nom. Les phonèmes présents dans `PHONEME_AUDIO_FILES` sont lus depuis Wikimedia Commons ; sans correspondance audio, le clic affiche `no audio found` dans la console.

## Sortie générée

Le dossier `build/` est entièrement recréé à chaque build. Ne modifiez pas directement son contenu : les fichiers générés sont écrasés par `npm run build`.

## Idées

- [] Un dragon de compagnie que l'on peut patpat ou à qui on peut donner des offrandes
- [] Console
  - [] Outils pour les conlangs (conjugaison, déclinaison, dérivation phonétique, dictionnaire, etc.)
  - [] Outils pour le hongrois (coloration syntaxique, découpage, etc.)
  - [] Navigation sur le site avec une interface semblable à une console
  - [] Commandes pour interagir avec le dragon
