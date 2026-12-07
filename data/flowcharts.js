window.COURSE_FLOWCHARTS = {
  "gcc": { intro:"Deux vues courtes séparent la fabrication du fichier et son lancement.", diagrams:[
    {title:"1. Construire l’exécutable", caption:"GCC transforme un fichier source en exécutable. Une erreur pendant la construction empêche d’obtenir le programme.", diagram:`flowchart TD
      A([jeu.c]) --> B[Prétraiter]
      B --> C[Compiler et assembler]
      C --> D{Construction réussie ?}
      D -- Non --> E[Lire le diagnostic et corriger]
      E --> C
      D -- Oui --> F([Exécutable jeu])`},
    {title:"2. Lancer le programme", caption:"Une compilation réussie crée un fichier; une commande distincte démarre ce fichier.", diagram:`flowchart TD
      A([Exécutable présent]) --> B[Commande ./jeu]
      B --> C[Le système lance main]
      C --> D([Sortie du programme])`}
  ]},
  "langage-c": { intro:"Le C s’écrit, se vérifie puis se compile avant que le processeur exécute le programme.", diagrams:[
    {title:"1. Du texte C au programme lancé", caption:"Le code source reste un fichier texte jusqu’à sa compilation.", diagram:`flowchart LR
      A([Code source .c]) --> B[Compiler]
      B --> C([Exécutable])
      C --> D[Lancer]
      D --> E([Instructions exécutées])`},
    {title:"2. Vérifier une expression typée", caption:"Le compilateur vérifie les règles de syntaxe et les contraintes de types avant de produire le fichier exécutable.", diagram:`flowchart TD
      A([Expression C]) --> B{Syntaxe et types acceptés ?}
      B -- Non --> C[Diagnostic à corriger]
      B -- Oui --> D[Code compilé]`}
  ]},
  "variables": { intro:"Les deux petits parcours montrent comment une valeur apparaît, est lue, puis remplacée.", diagrams:[
    {title:"1. Créer et lire une variable", caption:"Une déclaration associe un type et un nom; une initialisation fournit la première valeur.", diagram:`flowchart TD
      A([Début]) --> B[Déclarer un nom et un type]
      B --> C[Initialiser la valeur]
      C --> D[Lire ou calculer]
      D --> E([Utiliser la valeur])`},
    {title:"2. Mettre à jour une variable", caption:"Le membre droit est calculé d’abord; son résultat remplace ensuite la valeur à gauche du signe égal.", diagram:`flowchart TD
      A([Ancienne valeur]) --> B[Calculer l’expression à droite]
      B --> C[Assigner le résultat au nom]
      C --> D([Nouvelle valeur])`}
  ]},
  "constantes": { intro:"Une valeur peut être nommée par un objet C constant ou par une macro du préprocesseur.", diagrams:[
    {title:"1. Objet const", caption:"L’objet reçoit son type et sa valeur au moment de sa déclaration.", diagram:`flowchart TD
      A([Choisir une valeur]) --> B[Déclarer const type nom]
      B --> C[Lire l’objet dans les calculs]
      C --> D{Tentative de modification ?}
      D -- Oui --> E[Le compilateur la signale]
      D -- Non --> F([Valeur conservée])`},
    {title:"2. Macro #define", caption:"La macro est substituée par le préprocesseur avant la compilation; elle ne crée pas un objet typé.", diagram:`flowchart TD
      A([Nom de macro]) --> B[Préprocesseur remplace le texte]
      B --> C[Le compilateur lit le résultat]
      C --> D([Programme construit])`}
  ]},
  "types-tableaux": { intro:"Chaque schéma traite un geste simple : choisir un type, indexer un tableau, ou reconnaître la fin d’une chaîne.", diagrams:[
    {title:"1. Choisir un type simple", caption:"Le type indique au compilateur comment interpréter une valeur et quelles opérations lui sont adaptées.", diagram:`flowchart TD
      A([Valeur à représenter]) --> B{Nombre entier ?}
      B -- Oui --> C[int]
      B -- Non --> D{Un caractère ?}
      D -- Oui --> E[char]
      D -- Non --> F[Choisir un autre type adapté]`},
    {title:"2. Lire un tableau", caption:"Pour n cases, la première position vaut 0 et la dernière vaut n - 1.", diagram:`flowchart TD
      A([Indice i = 0]) --> B{i < n ?}
      B -- Oui --> C[Lire tableau[i]]
      C --> D[i = i + 1]
      D --> B
      B -- Non --> E([Arrêter le parcours])`},
    {title:"3. Parcourir une chaîne C", caption:"La boucle s’arrête quand elle rencontre le caractère nul; elle ne l’affiche pas comme une lettre.", diagram:`flowchart TD
      A([Lire le caractère courant]) --> B{Caractère != '\\0' ?}
      B -- Oui --> C[Afficher le caractère]
      C --> D[Avancer l’indice]
      D --> A
      B -- Non --> E([Fin de la chaîne])`}
  ]},
  "boucles": { intro:"Chaque boucle a son propre petit organigramme. Compare le moment où le test se fait et où l’indice change.", diagrams:[
    {title:"1. Boucle for", caption:"for rassemble initialisation, test et mise à jour dans l’en-tête.", diagram:`flowchart TD
      A([Initialiser i]) --> B{i respecte la limite ?}
      B -- Oui --> C[Exécuter le corps]
      C --> D[Mettre i à jour]
      D --> B
      B -- Non --> E([Sortir de for])`},
    {title:"2. Boucle while", caption:"while teste avant le corps; si le test est faux dès le départ, le corps ne s’exécute pas.", diagram:`flowchart TD
      A([Préparer la condition]) --> B{Condition vraie ?}
      B -- Oui --> C[Exécuter le corps]
      C --> D[Mettre à jour l’état]
      D --> B
      B -- Non --> E([Sortir de while])`},
    {title:"3. Boucle do while", caption:"do while exécute le corps une première fois, puis teste la condition.", diagram:`flowchart TD
      A([Entrer dans do]) --> B[Exécuter le corps]
      B --> C[Mettre à jour l’état]
      C --> D{Condition vraie ?}
      D -- Oui --> B
      D -- Non --> E([Sortir de do while])`}
  ]},
  "conditions": { intro:"Ces vues isolent un test, une chaîne exclusive et plusieurs tests indépendants.", diagrams:[
    {title:"1. Un if", caption:"Le corps de if est exécuté uniquement lorsque la condition est vraie.", diagram:`flowchart TD
      A([Évaluer une condition]) --> B{Vraie ?}
      B -- Oui --> C[Exécuter le bloc]
      B -- Non --> D[Sauter le bloc]
      C --> E([Suite])
      D --> E`},
    {title:"2. if / else if / else", caption:"Les tests sont examinés dans l’ordre; le premier vrai bloque la suite de la chaîne.", diagram:`flowchart TD
      A([Tester condition 1]) --> B{Vraie ?}
      B -- Oui --> C[Bloc 1]
      B -- Non --> D{Condition 2 vraie ?}
      D -- Oui --> E[Bloc 2]
      D -- Non --> F[Bloc else]
      C --> G([Suite])
      E --> G
      F --> G`},
    {title:"3. Plusieurs if indépendants", caption:"Chaque if est évalué; plusieurs blocs peuvent donc s’exécuter pendant le même passage.", diagram:`flowchart TD
      A([Début]) --> B{Test 1 vrai ?}
      B -- Oui --> C[Action 1]
      B -- Non --> D[Continuer]
      C --> D
      D --> E{Test 2 vrai ?}
      E -- Oui --> F[Action 2]
      E -- Non --> G([Suite])
      F --> G`}
  ]},
  "switch": { intro:"Le switch choisit un case; le break évite de continuer vers le code suivant.", diagrams:[
    {title:"1. Choisir le case", caption:"L’expression est évaluée une fois puis comparée aux étiquettes case.", diagram:`flowchart TD
      A([Évaluer l’expression]) --> B{Case correspondant ?}
      B -- Case 1 --> C[Exécuter case 1]
      B -- Case 2 --> D[Exécuter case 2]
      B -- Aucun --> E[Exécuter default si présent]`},
    {title:"2. Sortir du switch", caption:"Après le bloc choisi, break saute à la première instruction après le switch.", diagram:`flowchart TD
      A([Entrer dans un case]) --> B[Exécuter ses instructions]
      B --> C{break ?}
      C -- Oui --> D([Après le switch])
      C -- Non --> E[Continuer au code du case suivant]`}
  ]},
  "ruptures": { intro:"Les trois organigrammes différencient les effets de break, continue et les boucles imbriquées.", diagrams:[
    {title:"1. break dans une boucle", caption:"break quitte immédiatement la boucle la plus proche qui l’entoure.", diagram:`flowchart TD
      A([Début du tour]) --> B{Condition d’arrêt ?}
      B -- Oui --> C[break]
      C --> D([Après la boucle])
      B -- Non --> E[Terminer le corps]
      E --> A`},
    {title:"2. continue dans une boucle", caption:"continue saute le reste du corps et reprend au prochain test ou incrément.", diagram:`flowchart TD
      A([Début du tour]) --> B{Tour à ignorer ?}
      B -- Oui --> C[continue]
      C --> D[Prochain test ou incrément]
      B -- Non --> E[Finir le corps]
      E --> D
      D --> A`},
    {title:"3. break dans des boucles imbriquées", caption:"Un break situé dans la boucle intérieure sort de cette boucle seulement.", diagram:`flowchart TD
      A([Boucle extérieure]) --> B[Boucle intérieure]
      B --> C{break intérieur ?}
      C -- Oui --> D[Suite après la boucle intérieure]
      C -- Non --> B
      D --> E[Prochain tour extérieur]
      E --> A`}
  ]},
  "fonctions": { intro:"Un schéma présente le contrat de fonction; l’autre suit un appel et son retour.", diagrams:[
    {title:"1. Prototype et définition", caption:"Le prototype rend la signature visible avant que le compilateur vérifie l’appel.", diagram:`flowchart TD
      A([Prototype]) --> B[Nom et types des paramètres]
      B --> C[Type de retour]
      C --> D[Définition avec le corps]
      D --> E([Fonction disponible])`},
    {title:"2. Appeler et retourner", caption:"Les arguments initialisent les paramètres; return renvoie une valeur à l’instruction appelante.", diagram:`flowchart TD
      A([Appel avec arguments]) --> B[Initialiser les paramètres]
      B --> C[Exécuter le corps]
      C --> D{Valeur à renvoyer ?}
      D -- Oui --> E[return valeur]
      D -- Non --> F[return ou fin de void]
      E --> G([Reprendre après l’appel])
      F --> G`}
  ]},
  "pointeurs": { intro:"Le schéma garde visibles les deux choses à ne pas confondre : adresse et valeur ciblée.", diagrams:[
    {title:"1. Suivre un pointeur", caption:"& obtient une adresse; * accède à l’objet situé à cette adresse.", diagram:`flowchart LR
      A[score contient 4] -->|adresse de score| B[p contient A]
      B -->|*p accède à| A`},
    {title:"2. Deux niveaux de pointeurs", caption:"Chaque étoile ajoutée indique un niveau de relation supplémentaire.", diagram:`flowchart LR
      A[pp : int **] -->|pointe vers| B[p : int *]
      B -->|pointe vers| C[score : int]
      C --> D[valeur 7]`},
    {title:"3. Passage par valeur et par adresse", caption:"Un paramètre ordinaire reçoit une copie; un pointeur peut désigner l’objet de l’appelant.", diagram:`flowchart TD
      A([Appeler la fonction]) --> B{Paramètre ?}
      B -- int --> C[La fonction reçoit une copie]
      B -- int * --> D[La fonction reçoit une adresse]
      C --> E([L’original reste inchangé])
      D --> F[ dereferencer pour modifier la cible ]`}
  ]},
  "structures": { intro:"La structure décrit un type; un objet concret possède ses propres champs.", diagrams:[
    {title:"1. Définir les champs", caption:"Chaque champ a un nom et un type; typedef peut donner un nom plus court au type struct.", diagram:`flowchart TD
      A([struct]) --> B[Déclarer champ nom]
      B --> C[Déclarer champ points]
      C --> D[Nommer le type avec typedef]
      D --> E([Type Joueur])`},
    {title:"2. Créer et utiliser un objet", caption:"L’opérateur point sélectionne un champ à partir d’une variable structure.", diagram:`flowchart TD
      A([Déclarer Joueur joueur]) --> B[Initialiser les champs]
      B --> C[Lire joueur.nom]
      B --> D[Modifier joueur.points]
      C --> E([Utiliser les données])
      D --> E`}
  ]},
  "allocation": { intro:"Chaque appel a un rôle différent. Ces vues isolent réservation, extension et libération.", diagrams:[
    {title:"1. malloc", caption:"malloc réserve des octets; le résultat doit être vérifié avant d’être utilisé.", diagram:`flowchart TD
      A([Demander n octets]) --> B[malloc]
      B --> C{Résultat NULL ?}
      C -- Oui --> D[Signaler ou gérer l’échec]
      C -- Non --> E[Initialiser avant de lire]`},
    {title:"2. calloc", caption:"calloc réserve plusieurs éléments et met leurs octets à zéro.", diagram:`flowchart TD
      A([Choisir nombre et taille]) --> B[calloc]
      B --> C{Réservation réussie ?}
      C -- Oui --> D[Utiliser les éléments initialisés à zéro]
      C -- Non --> E[Gérer l’échec]`},
    {title:"3. realloc", caption:"Conserver le résultat dans un pointeur temporaire pour garder l’ancien bloc si l’agrandissement échoue.", diagram:`flowchart TD
      A([Ancien bloc valide]) --> B[Appeler realloc]
      B --> C{Nouveau bloc obtenu ?}
      C -- Oui --> D[Remplacer l’ancien pointeur]
      C -- Non --> E[Ancien bloc toujours à libérer]`},
    {title:"4. free", caption:"Une zone dynamique doit être libérée une seule fois après la dernière utilisation.", diagram:`flowchart TD
      A([Dernière utilisation]) --> B[Appeler free]
      B --> C[Ne plus déréférencer la zone]
      C --> D[Mettre éventuellement le pointeur à NULL]`}
  ]},
  "pointeurs-fonction": { intro:"L’un choisit une seule cible; l’autre permet de sélectionner parmi plusieurs fonctions.", diagrams:[
    {title:"1. Pointeur unique", caption:"Le pointeur garde l’adresse d’une fonction dont la signature correspond au type déclaré.", diagram:`flowchart TD
      A([Déclarer le type du pointeur]) --> B[Assigner une fonction compatible]
      B --> C[Appeler par le pointeur]
      C --> D([Recevoir le résultat])`},
    {title:"2. Tableau de pointeurs", caption:"L’indice choisit une entrée du tableau; cette entrée désigne ensuite la fonction à appeler.", diagram:`flowchart LR
      A[Indice choisi] --> B[operations[indice]]
      B --> C[Adresse de fonction]
      C --> D[Appel avec arguments]`}
  ]},
  "variadiques": { intro:"Une fonction variadique doit connaître le nombre d’arguments et terminer proprement la lecture.", diagrams:[
    {title:"1. Préparer la liste", caption:"va_start initialise le parcours après le dernier paramètre fixe.", diagram:`flowchart TD
      A([Recevoir nombre]) --> B[Déclarer va_list]
      B --> C[va_start après le paramètre fixe]
      C --> D[Lire les arguments annoncés]`},
    {title:"2. Consommer puis terminer", caption:"Chaque va_arg doit utiliser le type réellement passé; va_end clôt le parcours.", diagram:`flowchart TD
      A([i = 0]) --> B{i < nombre ?}
      B -- Oui --> C[va_arg avec le bon type]
      C --> D[Mettre à jour le total et i]
      D --> B
      B -- Non --> E[va_end puis return]`}
  ]},
  "arguments": { intro:"argc donne la limite; argv[0] est le nom du programme et les arguments utilisateur commencent à 1.", diagrams:[
    {title:"1. Lire un argument sûr", caption:"Vérifier argc avant d’utiliser un indice de argv évite de demander un argument absent.", diagram:`flowchart TD
      A([Entrée dans main]) --> B[Lire argc]
      B --> C{argc assez grand ?}
      C -- Oui --> D[Lire argv[indice valide]]
      C -- Non --> E[Afficher l’usage attendu]`},
    {title:"2. Parcourir les arguments", caption:"On s’arrête avant argc; argv[argc] vaut un pointeur nul qui marque la fin.", diagram:`flowchart TD
      A([i = 1]) --> B{i < argc ?}
      B -- Oui --> C[Afficher argv[i]]
      C --> D[i = i + 1]
      D --> B
      B -- Non --> E([Fin des arguments])`}
  ]},
  "valgrind": { intro:"Valgrind aide à repérer certains accès mémoire invalides; le rapport n’est pas une preuve que le programme est correct.", diagrams:[
    {title:"1. Rechercher un accès hors limites", caption:"Pour un tableau de n éléments, toute lecture ou écriture doit utiliser un indice entre 0 et n - 1.", diagram:`flowchart TD
      A([Choisir indice i]) --> B{i entre 0 et n - 1 ?}
      B -- Oui --> C[Accéder au tableau]
      B -- Non --> D[Accès hors limites]
      D --> E[Valgrind peut le signaler]`},
    {title:"2. Lire un rapport Valgrind", caption:"Relier le type d’erreur et la ligne de source au parcours qui a produit l’adresse fautive.", diagram:`flowchart TD
      A([Lancer sous Valgrind]) --> B{Rapport mémoire ?}
      B -- Oui --> C[Repérer l’accès et la ligne]
      C --> D[Corriger la condition ou la durée de vie]
      D --> A
      B -- Non --> E([Poursuivre les vérifications])`}
  ]},
  "gdb": { intro:"L’arrêt et l’inspection de variables permettent de comparer l’intention du code aux valeurs réelles.", diagrams:[
    {title:"1. Installer un point d’arrêt", caption:"Compiler avec les informations de débogage puis demander à GDB de s’arrêter à un emplacement.", diagram:`flowchart TD
      A([Compiler avec -g]) --> B[Lancer gdb]
      B --> C[break main ou ligne]
      C --> D[run]
      D --> E([Programme suspendu])`},
    {title:"2. Avancer et inspecter", caption:"next avance sans entrer dans chaque fonction; print observe une expression à l’arrêt.", diagram:`flowchart TD
      A([Arrêt courant]) --> B[next ou step]
      B --> C[print expression]
      C --> D{Valeur attendue ?}
      D -- Non --> E[Corriger puis relancer]
      D -- Oui --> F([Continuer])`}
  ]},
  "tableaux": { intro:"Les indices deviennent plus précis à chaque dimension; chaque boucle correspond à un axe.", diagrams:[
    {title:"1. Tableau 1D", caption:"Une boucle fait évoluer un seul indice et traite les cases de gauche à droite.", diagram:`flowchart TD
      A([i = 0]) --> B{i < longueur ?}
      B -- Oui --> C["Traiter tableau[i]"]
      C --> D[i++]
      D --> B
      B -- Non --> E([Fin])`},
    {title:"2. Tableau 2D", caption:"La boucle extérieure choisit une ligne; la boucle intérieure parcourt ses colonnes.", diagram:`flowchart TD
      A([Choisir ligne]) --> B{Reste une ligne ?}
      B -- Oui --> C[Parcourir colonnes]
      C --> D[Traiter une cellule]
      D --> C
      B -- Non --> E([Fin de grille])`},
    {title:"3. Tableau 3D", caption:"Chaque indice identifie un axe, par exemple bâtiment, étage et salle.", diagram:`flowchart TD
      A([Choisir bâtiment]) --> B[Choisir étage]
      B --> C[Choisir salle]
      C --> D["Lire volume[bâtiment][étage][salle]"]
      D --> E[Avancer un indice]`}
  ]},
  "listes": { intro:"Chaque représentation porte sur les liens nécessaires et les conditions d’arrêt du parcours.", diagrams:[
    {title:"1. Liste simplement chaînée", caption:"Le parcours suit next jusqu’à NULL.", diagram:`flowchart LR
      A[tête] --> B[4]
      B --> C[7]
      C --> D[9]
      D --> E([NULL])`},
    {title:"2. Liste doublement chaînée", caption:"Chaque insertion doit maintenir cohérents les liens suivant et précédent.", diagram:`flowchart LR
      A[4] <-->|suivant / précédent| B[7]
      B <-->|suivant / précédent| C[9]`},
    {title:"3. Liste circulaire", caption:"Le dernier lien revient à la tête; un parcours doit détecter ce retour pour s’arrêter.", diagram:`flowchart LR
      A[tête 4] --> B[7]
      B --> C[9]
      C --> A`}
  ]},
  "hash-tables": { intro:"Le hachage propose un compartiment; une stratégie de collision détermine comment poursuivre.", diagrams:[
    {title:"1. Insérer une clé", caption:"Calculer l’indice puis appliquer la règle de collision choisie.", diagram:`flowchart TD
      A([Clé]) --> B[Calculer h(clé)]
      B --> C{Case libre ?}
      C -- Oui --> D[Insérer]
      C -- Non --> E[Appliquer la stratégie de collision]
      E --> C`},
    {title:"2. Rechercher une clé", caption:"Une recherche doit refaire la même séquence de cases que l’insertion.", diagram:`flowchart TD
      A([Clé à trouver]) --> B[Calculer h(clé)]
      B --> C{Clé présente ?}
      C -- Oui --> D([Valeur trouvée])
      C -- Non --> E{Fin de la séquence ?}
      E -- Non --> F[Examiner la case suivante]
      F --> C
      E -- Oui --> G([Clé absente])`}
  ]},
  "arbres": { intro:"Une vue suit la recherche; l’autre rappelle comment un parcours visite les nœuds.", diagrams:[
    {title:"1. Chercher dans un arbre binaire", caption:"Chaque comparaison élimine un côté de l’arbre selon l’ordre des valeurs.", diagram:`flowchart TD
      A([Comparer à la racine]) --> B{Égal ?}
      B -- Oui --> C([Trouvé])
      B -- Non --> D{Plus petit ?}
      D -- Oui --> E[Aller à gauche]
      D -- Non --> F[Aller à droite]
      E --> A
      F --> A`},
    {title:"2. Parcours en ordre", caption:"Un parcours infixe visite gauche, nœud, puis droite; dans un arbre de recherche, les valeurs apparaissent triées.", diagram:`flowchart TD
      A([Visiter un nœud]) --> B[Parcourir gauche]
      B --> C[Traiter le nœud]
      C --> D[Parcourir droite]
      D --> E([Retour])`}
  ]},
  "tri": { intro:"Les petits diagrammes montrent un passage de tri et la décision d’échanger deux valeurs voisines.", diagrams:[
    {title:"1. Comparer deux voisins", caption:"Le tri à bulles échange uniquement si le voisin de gauche est plus grand.", diagram:`flowchart TD
      A([Choisir voisins i et i+1]) --> B{gauche > droite ?}
      B -- Oui --> C[Échanger les deux valeurs]
      B -- Non --> D[Garder leur ordre]
      C --> E([Paire suivante])
      D --> E`},
    {title:"2. Répéter des passages", caption:"Chaque passage compare des paires voisines; on réduit ensuite la partie qui reste à examiner.", diagram:`flowchart TD
      A([Début du passage]) --> B[Comparer toutes les paires restantes]
      B --> C{Un échange est requis ?}
      C -- Oui --> D[Échanger]
      C -- Non --> E[Passer à la paire suivante]
      D --> E
      E --> F{Fin du passage ?}
      F -- Non --> B
      F -- Oui --> G([Raccourcir la partie à trier])`}
  ]},
  "complexite": { intro:"Une opération qui se répète une fois par élément croît différemment de deux parcours imbriqués.", diagrams:[
    {title:"1. Une boucle sur n éléments", caption:"Le corps est exécuté n fois; doubler n double le nombre d’opérations dominant.", diagram:`flowchart TD
      A([n éléments]) --> B[Une opération par élément]
      B --> C[n opérations]
      C --> D([O(n)])`},
    {title:"2. Deux boucles imbriquées", caption:"Pour chaque élément extérieur, la boucle intérieure parcourt n éléments supplémentaires.", diagram:`flowchart TD
      A([n lignes]) --> B[Pour chaque ligne, parcourir n colonnes]
      B --> C[n × n opérations]
      C --> D([O(n²)])`}
  ]}
};
