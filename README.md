# KrankerApfel - Blog Statique

Système de build pour blog statique avec conversion markdown et inclusion de composants.

## Structure du projet

```
src/
├── articles/          # Articles en markdown avec frontmatter YAML (optionnel)
├── components/        # Composants réutilisables (sidebar, footer, etc.)
├── css/              # Styles globaux
├── js/               # Scripts JavaScript
├── pages/            # Groupes de menu et pages Markdown
│   ├── groupe/       # Nom du groupe principal dans la sidebar
│   │   ├── categorie/ # Entrée de menu
│   │   │   ├── categorie.md
│   │   │   ├── page-feuille.md
│   │   │   ├── sous-categorie/ # Sous-entrée de menu
│   │   │   │   └── sous-categorie.md
│   │   │   └── articles/ # Pages compilées, mais absentes du menu
│   │   │       └── article.md
│   └── index.md
└── template.html     # Template de base pour toutes les pages

build/                # Site généré (créé par le build)
```

## Installation

```bash
npm install
```

## Build

```bash
npm run build
```

Le script de build :
1. Compare l'arborescence du menu avec son hash précédent et ne régénère la sidebar qu'en cas de changement
2. Nettoie le dossier `build/`
3. Copie les assets CSS/JS
4. Écrit la sidebar générée depuis les groupes et les fichiers Markdown
5. Convertit les pages Markdown en HTML en conservant leurs chemins

Chaque sous-dossier direct de `src/pages/` est un groupe principal du menu. Tous les dossiers en dessous deviennent des entrées : si le dossier contient un `.md` de même nom, l'entrée ouvre cette page HTML ; sinon, elle est affichée sans lien. Le libellé d'une entrée cliquable vient du champ `title` du frontmatter de son `.md` ; ce champ est obligatoire pour les pages du menu. Les entrées sans lien utilisent le nom du dossier. Chaque `.md` qui n'est pas sous un dossier `articles` est aussi une page du menu, sauf le `.md` homonyme déjà représenté par son dossier. Le dossier `articles` et son contenu sont compilés, mais exclus du menu. `index.md` à la racine reste accessible par le logo.

## Watch mode (build à la volée)

```bash
npm run watch
```

Le mode watch surveille le dossier `src/` et rebuild automatiquement à chaque changement de fichier. Idéal pendant le développement.

## Template et variables

Le template `src/template.html` utilise des variables `{{nom}}` pour inclure des composants :

```html
{{sidebar}}

<main>
    <article>
    {{content}}
    </article>
</main>

{{footer}}
```

Les variables sont remplacées par le contenu de `src/components/nom.html`.

## Frontmatter des articles

Les fichiers markdown peuvent inclure un frontmatter YAML optionnel :

```yaml
---
title: "Titre de l'article"
last-update: "2026-06-23"
draft: false
---
```

- `title` : Titre de l'article (utilisé pour la balise `<title>`)
- `last-update` : Date de dernière mise à jour
- `draft` : Si `true`, l'article est ignoré au build

## Pages dans src/pages

Les fichiers dans `src/pages/` peuvent être :
- `.html` : Le contenu entre `<body>` est extrait et inséré dans `{{content}}`
- `.md` : Converti en HTML et inséré dans `{{content}}` (déjà enveloppé dans `<main><article>` dans le template)

Le dossier `src/articles/` est optionnel. S'il n'existe pas, le build continue sans erreur.

# Idées

- [] Un dragon de compagnie que l'on peut patpat ou à qui on peux donner des offrandes
- [] Console
    * [] Outils pour mes conlangs (conjugate, declinate, phonoderivate, dico, etc...)
    * [] Outils pour le hongrois (coloration syntaxique, découpage, etc...)
    * [] Naviguer sur le site (cd comme sur Rune)
    * [] Cmd pour intéragir avec le dragon