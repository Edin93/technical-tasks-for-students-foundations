# C·Lab — atelier d’apprentissage du langage C

C·Lab est un site pédagogique statique en français. Il rassemble des cours progressifs, des cartes mémoire et les cahiers de défis C fournis avec le dépôt de référence.

## Ouvrir le site

Ouvre index.html dans un navigateur pour consulter les pages. Pour une utilisation complète, héberge le dossier sur Netlify ou GitHub Pages afin que les pages de cours chargent leurs fichiers de données.

## Publier sur Netlify

1. Dépose le dossier dans un dépôt GitHub.
2. Dans Netlify, importe le dépôt.
3. Choisis le dossier de publication . (la racine du dépôt). Aucun framework, commande de compilation ou serveur n’est nécessaire.

Le fichier netlify.toml configure déjà la publication de la racine. GitHub Pages peut publier la branche principale depuis la racine du dépôt.

## Navigation

- index.html : accueil et accès aux parcours.
- cours.html?module=gcc : cours guidés. Le paramètre module choisit la notion; chaque cours possède un lien direct depuis l’accueil et la navigation latérale.
- cheat-sheets.html : cartes réversibles; sélection d’une catégorie puis d’une notion à gauche, avec le bouton « Plus d’infos » sous la carte.
- defis.html : catalogue filtrable de tous les cahiers par thème.
- defis-tableaux.html : 12 nouveaux défis progressifs sur les tableaux d’entiers, les tableaux multidimensionnels et les chaînes de caractères.
- defis-c-bases-1.html : adresse conservée pour le premier cahier de défis.
- c-defis-boucles-conditions-formes-a-dessiner.html : adresse conservée pour le second cahier de défis.

## Contenu pédagogique

Les cours traitent GCC et la compilation, les fondations du C, variables et constantes, types et tableaux, boucles et choix, fonctions, pointeurs, structures, mémoire dynamique, outils de débogage, structures de données, algorithmes de tri et complexité. Les exemples guidés sont distincts des énoncés des cahiers.

Chaque leçon comprend un organigramme Mermaid : terminaux arrondis pour le début et la fin, rectangles pour les actions, losanges pour les décisions et parallélogrammes pour les entrées/sorties. La bibliothèque Mermaid est chargée depuis jsDelivr; si le CDN est inaccessible, le texte du diagramme reste dans la page comme solution de repli.

Les cahiers d’exercices gardent leurs noms de fichier et leurs ancres #defi-...; ils contiennent les consignes et les sorties attendues, sans corrigés.

Les cahiers de défis gardent leurs noms, leurs ancres et leur organisation en pages HTML, en suivant le dépôt [technical-tasks-for-students-foundations](https://github.com/Edin93/technical-tasks-for-students-foundations). Le corrigé fourni avec le dépôt de référence est volontairement absent.

## Organisation

- assets/ contient le style partagé et les interactions du site.
- data/courses.js décrit les pages de cours.
- data/guides.js fournit les explications détaillées et les parcours étape par étape.
- data/flowcharts.js décrit les organigrammes pédagogiques de chaque leçon.
- data/cards.js contient les cartes mémoire.
- assets/challenges.js filtre le catalogue de défis sans backend.
- styles.css définit le design responsive.
- Les deux pages defis...html conservent les contenus et liens des exercices de référence.

