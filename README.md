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
- defis-tableaux.html : 16 défis progressifs sur les tableaux d’entiers, les tableaux multidimensionnels et les chaînes de caractères.
- defis-c-bases-1.html : adresse conservée pour le premier cahier de défis.
- c-defis-boucles-conditions-formes-a-dessiner.html : adresse conservée pour le second cahier de défis.
- support-pedagogique.html?module=gcc : fiches interactives pour préparer et animer chacune des 24 notions du parcours.

## Contenu pédagogique

Les cours traitent GCC et la compilation, les fondations du C, variables et constantes, types et tableaux, boucles et choix, fonctions, pointeurs, structures, mémoire dynamique, outils de débogage, structures de données, algorithmes de tri et complexité. Les exemples guidés sont distincts des énoncés des cahiers.

Chaque leçon comprend plusieurs organigrammes Mermaid courts, répartis par notion. Les traces interactives affichent le code C, mettent en évidence la ligne active, suivent les valeurs en mémoire et actualisent la sortie à chaque instruction et itération. Les visualisateurs guident une trace prédéfinie et ne lancent pas de compilateur dans le navigateur. Mermaid est chargée depuis jsDelivr; si le CDN est inaccessible, le texte des diagrammes reste disponible.

Les cahiers d’exercices gardent leurs noms de fichier et leurs ancres #defi-...; ils contiennent les consignes et les sorties attendues, sans corrigés.

Les cahiers de défis gardent leurs noms, leurs ancres et leur organisation en pages HTML, en suivant le dépôt [technical-tasks-for-students-foundations](https://github.com/Edin93/technical-tasks-for-students-foundations). Le corrigé fourni avec le dépôt de référence est volontairement absent.

Chaque page de défi détaille les consignes générales et les commandes GCC propres à chaque exercice. Les pages de cahier utilisent `assets/challenge-pages.js` pour créer la navigation latérale et les commandes de fichier, compilation et exécution. Pour un nouveau cahier, utiliser `<main class="exercise-page" data-challenge-prefix="structures">`, ajouter une section par exercice avec un identifiant unique et la classe `exercise-card`, puis charger `assets/challenge-pages.js` après `assets/site.js`. Le préfixe fournit le dossier et le nom des fichiers `.c`; `data-source` et `data-program` permettent de définir un nom personnalisé.

La rubrique Support pédagogique fournit pour chaque leçon un objectif de séance, une question d’ouverture, des repères de tableau, un déroulé interactif à cocher, des réponses enseignant, une activité, une vérification rapide et le visualisateur de trace du cours. Le mode projection agrandit la fiche; l’état de préparation est conservé localement dans le navigateur.

## Organisation

- assets/ contient le style partagé et les interactions du site.
- data/courses.js décrit les pages de cours.
- data/guides.js fournit les explications détaillées et les parcours étape par étape.
- data/flowcharts.js décrit les organigrammes pédagogiques de chaque leçon.
- data/teaching.js fournit des définitions, des modèles mentaux et des explications de syntaxe plus développés, avec des questions interactives.
- data/simulations.js contient les traces C instruction par instruction; data/visuals.js contient les schémas visuels complémentaires.
- data/supports.js contient les fiches enseignant de chaque cours.
- data/cards.js contient les cartes mémoire.
- assets/interactives.js gère les mini-quiz et les visualisations sans serveur.
- assets/support.js affiche les fiches enseignant; assets/challenge-pages.js améliore la navigation et ajoute les consignes techniques des défis.
- assets/challenges.js filtre le catalogue de défis sans backend.
- styles.css définit le design responsive.
- Les deux pages defis...html conservent les contenus et liens des exercices de référence.

