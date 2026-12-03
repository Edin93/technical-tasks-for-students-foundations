window.COURSE_TEACHING = {
  "gcc": {
    definition: "GCC est une collection de compilateurs qui transforme un ou plusieurs fichiers source en programme exécutable pour une cible donnée.",
    model: "Pense à une chaîne de fabrication : chaque poste prend une forme du programme et la transforme pour le poste suivant. Une erreur de fabrication se corrige à l’étape qui l’a produite.",
    syntax: { code: "gcc -std=c11 -Wall -Wextra -Wpedantic jeu.c -o jeu", notes: ["gcc lance la chaîne de compilation; -std=c11 demande les règles du C11.", "-Wall -Wextra -Wpedantic activent des avertissements; jeu.c est la source; -o jeu nomme l’exécutable.", "La commande construit le programme. Une deuxième commande, ./jeu, le lance."] },
    questions: [
      { q: "Que fait l’option -o dans cette commande ?", options: ["Elle lance le programme", "Elle choisit le nom du fichier produit", "Elle désactive les erreurs"], answer: 1, explanation: "-o nomme la sortie de compilation; il ne lance pas cette sortie." },
      { q: "Quand un fichier source est-il transformé en exécutable ?", options: ["Quand GCC réussit toutes ses étapes", "Dès que le fichier est enregistré", "Au premier printf"], answer: 0, explanation: "La compilation doit se terminer sans erreur avant qu’on puisse lancer le programme produit." }
    ]
  },
  "langage-c": {
    definition: "Le C est un langage compilé, généraliste et à types statiques, conçu pour écrire des programmes structurés avec un contrôle précis des ressources.",
    model: "Le source est le plan de montage; le compilateur le vérifie et le traduit pour une plateforme; le processeur exécute ensuite le programme produit. Le plan ne s’exécute pas lui-même.",
    syntax: { code: "#include <stdio.h>\n\nint main(void) {\n    puts(\"Bonjour !\");\n    return 0;\n}", notes: ["#include rend les déclarations de la bibliothèque visibles pendant la compilation.", "int main(void) donne le point d’entrée et indique qu’aucun argument n’est attendu.", "Les accolades délimitent un bloc; chaque instruction simple se termine par un point-virgule."] },
    questions: [
      { q: "À quoi sert main dans un programme C autonome ?", options: ["À fournir le point d’entrée du programme", "À compiler les autres fonctions", "À réserver toute la mémoire"], answer: 0, explanation: "Le lancement du programme conduit normalement à main, qui contient le flot principal." },
      { q: "Que signifie le type int dans une déclaration ?", options: ["La variable ne peut jamais changer", "La valeur est un entier", "La valeur est une chaîne"], answer: 1, explanation: "int indique une valeur entière; il ne rend pas l’objet constant." }
    ]
  },
  "variables": {
    definition: "Une variable est un objet nommé, d’un type donné, dont le programme peut lire la valeur et, si elle n’est pas constante, remplacer cette valeur.",
    model: "Imagine une boîte étiquetée : le nom permet de retrouver son contenu; une affectation remplace ce qu’elle contient. Une variable locale non initialisée n’est pas une boîte remplie de zéro.",
    syntax: { code: "int autocollants = 12;\nautocollants = autocollants - 3;", notes: ["int annonce le type; autocollants est le nom de l’objet.", "Le premier = initialise la variable. À droite d’une affectation, l’expression est calculée avant d’écrire le nouveau contenu.", "L’opérateur += ou -= peut raccourcir une mise à jour, mais = reste une affectation et == une comparaison."] },
    questions: [
      { q: "Que contient autocollants après la deuxième instruction ?", options: ["12", "3", "9"], answer: 2, explanation: "La valeur à droite est calculée (12 - 3), puis le résultat 9 remplace l’ancien contenu." },
      { q: "Pourquoi initialiser une variable locale avant de la lire ?", options: ["Sa valeur initiale n’est pas automatiquement zéro", "C rend toute variable locale constante", "La lecture efface toujours sa valeur"], answer: 0, explanation: "Une variable automatique sans initialisation a une valeur indéterminée; il ne faut pas la lire." }
    ]
  },
  "constantes": {
    definition: "Une constante est une valeur nommée que le programme ne doit pas modifier par l’intermédiaire de cet objet ou de cette définition.",
    model: "Donner un nom à une règle évite les nombres mystérieux. const protège un objet typé; #define remplace du texte avant la compilation. Ces deux outils se ressemblent à l’usage, mais n’ont pas le même mécanisme.",
    syntax: { code: "const double prix = 8.50;\n#define CAPACITE 12", notes: ["const qualifie un objet typé; il doit être initialisé et ne peut pas être réaffecté via ce nom.", "#define est une directive du préprocesseur, sans point-virgule final; elle n’alloue pas un objet.", "Les noms de macros sont souvent écrits en majuscules pour les distinguer des variables."] },
    questions: [
      { q: "Laquelle de ces constructions possède un type C ?", options: ["Une macro #define", "Un objet const double", "Les deux de la même façon"], answer: 1, explanation: "const double est un objet de type double; une macro est une substitution textuelle du préprocesseur." },
      { q: "Faut-il mettre un point-virgule à la fin de #define CAPACITE 12 ?", options: ["Oui, toujours", "Non", "Seulement si CAPACITE est un int"], answer: 1, explanation: "Le préprocesseur substitue le texte tel quel; le point-virgule ferait partie de cette substitution." }
    ]
  },
  "types-tableaux": {
    definition: "Un type décrit les valeurs qu’un objet peut représenter; un tableau C rassemble un nombre fixe d’objets consécutifs de même type.",
    model: "Pour une rangée de casiers, l’indice est l’étiquette de la case : le premier casier porte 0. Une chaîne C est une rangée de char avec une marque finale '\\0'. Une grille ajoute des axes, donc des indices supplémentaires.",
    syntax: { code: "int score = 7;\nchar initiale = 'M';\nint notes[3] = {12, 15, 18};\nchar nom[] = \"Milo\";\nint grille[2][3] = {{1,2,3},{4,5,6}};", notes: ["int et char déclarent une valeur seule; les apostrophes délimitent une constante caractère.", "notes[3] réserve trois int, dont les indices valides vont de 0 à 2.", "nom[] déduit sa taille depuis la chaîne et réserve aussi le caractère nul; grille ajoute rangée et colonne."] },
    questions: [
      { q: "Quels indices sont valides pour int notes[3] ?", options: ["1, 2 et 3", "0, 1 et 2", "0 à 3 inclus"], answer: 1, explanation: "Les tableaux C commencent à l’indice zéro; la taille n est une limite, pas un indice valide." },
      { q: "Combien de caractères sont réservés pour char nom[] = \"Milo\" ?", options: ["4", "5", "8"], answer: 1, explanation: "Les quatre lettres sont suivies du terminateur nul, soit cinq éléments au total." }
    ]
  },
  "boucles": {
    definition: "Une boucle répète un bloc tant que sa règle de continuation le permet; son initialisation, son test et sa mise à jour déterminent son comportement.",
    model: "C’est un trajet avec un point de contrôle. for range les trois éléments du parcours dans son en-tête; while vérifie avant le passage; do while vérifie après et garantit un premier passage.",
    syntax: { code: "for (int i = 0; i < n; i++) {\n    traiter(i);\n}\n\nwhile (condition) { ... }\ndo { ... } while (condition);", notes: ["Dans for, initialisation, test et mise à jour sont séparés par deux points-virgules.", "while peut exécuter son corps zéro fois si le test est faux dès le départ.", "do while exécute d’abord le corps; le point-virgule après la condition est requis."] },
    questions: [
      { q: "Quelle boucle garantit au moins un passage dans le corps ?", options: ["for", "while", "do while"], answer: 2, explanation: "Le test de do while se fait après le premier passage." },
      { q: "Pour un tableau de longueur n, quel test évite l’indice n ?", options: ["i <= n", "i < n", "i != n + 1"], answer: 1, explanation: "Les indices vont de 0 à n - 1; la condition i < n arrête avant n." }
    ]
  },
  "conditions": {
    definition: "Une condition est une expression évaluée comme vraie ou fausse qui décide si un bloc s’exécute ou quel chemin d’un choix est suivi.",
    model: "Plusieurs if indépendants sont plusieurs questions : plusieurs réponses peuvent être oui. Une chaîne if / else if / else est un aiguillage exclusif : la première branche vraie gagne.",
    syntax: { code: "if (batterie < 20) { recharger(); }\nif (pluie) { parapluie(); }\n\nif (score >= 16) { ... }\nelse if (score >= 10) { ... }\nelse { ... }", notes: ["Les parenthèses contiennent une expression; les accolades délimitent exactement son bloc.", "Les deux premiers if peuvent tous deux exécuter leur action.", "Dans la chaîne else if, les tests suivants sont ignorés dès qu’une branche s’exécute."] },
    questions: [
      { q: "Deux alertes peuvent-elles s’afficher dans deux if séparés ?", options: ["Oui, si les deux conditions sont vraies", "Non, un seul if peut fonctionner", "Seulement avec switch"], answer: 0, explanation: "Chaque if séparé évalue sa propre condition." },
      { q: "Que fait la chaîne else if après un test déjà vrai ?", options: ["Évalue tout de même les tests suivants", "Saute les branches restantes", "Recommence le premier test"], answer: 1, explanation: "Une seule branche d’une chaîne if / else if / else est exécutée." }
    ]
  },
  "switch": {
    definition: "switch choisit une entrée parmi plusieurs valeurs constantes exactes d’une même expression entière ou caractère.",
    model: "Imagine un panneau de portes numérotées : le programme saute à l’étiquette qui correspond, puis continue dans le code jusqu’à rencontrer break ou la fin du switch.",
    syntax: { code: "switch (commande) {\ncase 'p':\n    pause();\n    break;\ncase 'l':\n    lecture();\n    break;\ndefault:\n    aide();\n}", notes: ["L’expression de switch est évaluée une fois; case utilise des constantes entières ou caractère.", "break sort du switch. Sans lui, l’exécution peut tomber dans le case suivant.", "default traite une valeur qui n’a pas de case correspondant; if convient mieux aux plages."] },
    questions: [
      { q: "Pourquoi met-on souvent break à la fin d’un case ?", options: ["Pour quitter le switch", "Pour sauter tout le programme", "Pour répéter le case"], answer: 0, explanation: "break quitte le switch le plus proche; il ne termine pas le programme entier." },
      { q: "Quel type de choix convient à une plage comme note >= 10 ?", options: ["Une valeur exacte de case", "Une condition if", "Une chaîne de caractères"], answer: 1, explanation: "switch choisit des valeurs constantes exactes, alors qu’if teste une plage ou une expression composée." }
    ]
  },
  "ruptures": {
    definition: "break termine la boucle ou le switch le plus proche; continue ignore la suite du tour courant et reprend au prochain tour de la boucle la plus proche.",
    model: "Dans un bâtiment à pièces emboîtées, break sort de la structure autorisée la plus proche. Un if n’est pas une structure que break quitte. continue n’a de sens que si une boucle est englobante.",
    syntax: { code: "for (int i = 0; i < n; i++) {\n    if (manquante) continue;\n    if (urgence) break;\n    traiter();\n}", notes: ["continue saute le reste du corps; dans for, l’expression de mise à jour est ensuite exécutée.", "break sort de la boucle entière, même s’il est à l’intérieur d’un if.", "Dans un switch à l’intérieur d’une boucle, break quitte le switch; continue vise la boucle englobante."] },
    questions: [
      { q: "Dans une boucle, que se passe-t-il après continue ?", options: ["Le programme quitte toutes les boucles", "Le tour courant saute à l’itération suivante", "Le programme quitte le if seulement"], answer: 1, explanation: "continue ne sort pas de la boucle; il passe au prochain tour de la boucle la plus proche." },
      { q: "Dans un switch imbriqué dans une boucle, break placé dans un case quitte quoi ?", options: ["Le switch uniquement", "La boucle et le switch", "Le programme entier"], answer: 0, explanation: "break agit sur la structure la plus proche qu’il peut quitter, ici le switch." }
    ]
  },
  "fonctions": {
    definition: "Une fonction est un bloc de code réutilisable avec un contrat : un nom, des paramètres, un type de retour et éventuellement des effets.",
    model: "Le prototype est l’étiquette du service : il dit ce que l’appelant doit fournir et ce qui sera rendu. La définition contient le travail. En C, les arguments sont transmis par valeur.",
    syntax: { code: "void afficher_menu(void);\nchar initiale(void);\nint carre(int x);\nint total(int a, int b);\n\nint total(int a, int b) {\n    return a + b;\n}", notes: ["Le prototype annonce la signature et se termine par un point-virgule.", "Les exemples montrent zéro, un ou deux paramètres; le nombre et l’ordre doivent correspondre à l’appel.", "void comme type de retour signifie aucun résultat; char et int renvoient respectivement un caractère et un entier."] },
    questions: [
      { q: "Quel rôle joue un prototype placé avant un appel ?", options: ["Il annonce la signature au compilateur", "Il exécute la fonction", "Il réserve des arguments"], answer: 0, explanation: "Le prototype permet de vérifier le nom, les types de paramètres et le type de retour avant l’appel." },
      { q: "Quelle déclaration signifie explicitement zéro paramètre en C ?", options: ["void action();", "void action(void);", "int action(void);"], answer: 1, explanation: "Dans une liste de paramètres, (void) indique qu’aucun argument n’est attendu." }
    ]
  },
  "pointeurs": {
    definition: "Un pointeur est un objet dont la valeur désigne l’adresse d’un autre objet ou fonction d’un type compatible.",
    model: "Une variable est une boîte; un pointeur est un papier qui porte l’adresse de cette boîte. & obtient cette adresse; * suit le papier et accède à l’objet. Une adresse incorrecte reste une adresse risquée.",
    syntax: { code: "int score = 4;\nint *p = &score;\n*p = 5;\nint **pp = &p;", notes: ["int *p déclare un pointeur vers int; *p dans une expression désigne l’objet pointé.", "&score obtient l’adresse de score. p reçoit une copie de cette adresse.", "int **pp ajoute un niveau : *pp est p et **pp est score; chaque niveau doit viser un objet vivant."] },
    questions: [
      { q: "Que contient p après int *p = &score ?", options: ["La valeur 4 directement", "L’adresse de score", "Le texte score"], answer: 1, explanation: "&score produit l’adresse de l’objet; le pointeur p garde cette adresse." },
      { q: "Que désigne **pp si pp pointe vers p et p vers score ?", options: ["L’entier score", "L’adresse de p", "Le nom de la fonction main"], answer: 0, explanation: "Chaque * suit un niveau d’indirection; deux suivis atteignent l’entier score." }
    ]
  },
  "structures": {
    definition: "Une structure regroupe dans un même objet des champs nommés qui peuvent avoir des types différents.",
    model: "Une struct ressemble à une fiche avec des cases nommées : une palette possède son nom et son nombre de couleurs dans la même entité. typedef offre un alias plus court; il n’alloue pas de mémoire.",
    syntax: { code: "typedef struct {\n    char nom[20];\n    int couleurs;\n} Palette;\n\nPalette affiche = {\"Aurore\", 5};\nprintf(\"%s\", affiche.nom);", notes: ["La définition déclare les champs; le point-virgule final clôt la définition du type.", "typedef crée l’alias Palette pour ce type anonyme.", "Le point accède à un champ via un objet; avec un pointeur, on écrirait p->nom."] },
    questions: [
      { q: "Est-ce que typedef crée une variable ?", options: ["Oui, une variable globale", "Non, il crée un alias de type", "Oui, une zone malloc"], answer: 1, explanation: "typedef change le nom utilisé pour un type; une déclaration de variable séparée crée les objets." },
      { q: "Comment accéder à un champ via un pointeur p vers struct ?", options: ["p.nom", "p->nom", "p::nom"], answer: 1, explanation: "-> est la notation directe pour accéder à un champ à travers un pointeur." }
    ]
  },
  "allocation": {
    definition: "L’allocation dynamique demande à l’exécution une zone mémoire dont la durée de vie est contrôlée explicitement par le programme.",
    model: "malloc réserve une salle vide; calloc la réserve et met ses octets à zéro; realloc demande une salle d’une autre taille; free rend la salle. Le pointeur est le ticket qui permet de la retrouver.",
    syntax: { code: "int *p = calloc(n, sizeof *p);\nif (p == NULL) { return 1; }\nint *tmp = realloc(p, capacite * sizeof *p);\nif (tmp != NULL) p = tmp;\nfree(p);", notes: ["sizeof *p garde le calcul lié au type pointé; vérifie l’échec avant d’accéder aux éléments.", "malloc ne met pas le contenu à zéro; calloc le met à zéro octet par octet.", "Un pointeur temporaire protège l’ancienne adresse si realloc échoue; free s’appelle une seule fois après le dernier usage."] },
    questions: [
      { q: "Que reçoit le programme si malloc échoue ?", options: ["NULL", "Toujours un bloc vide", "La taille demandée"], answer: 0, explanation: "malloc renvoie NULL lorsqu’elle ne peut pas fournir la zone demandée." },
      { q: "Pourquoi recevoir realloc dans un pointeur temporaire ?", options: ["Pour garder l’adresse d’origine en cas d’échec", "Pour doubler automatiquement la capacité", "Pour éviter d’appeler free"], answer: 0, explanation: "Si realloc échoue, l’ancienne allocation demeure; un temporaire évite de perdre son adresse." }
    ]
  },
  "pointeurs-fonction": {
    definition: "Un pointeur de fonction désigne une fonction dont le type de retour et les paramètres correspondent à sa signature.",
    model: "Un pointeur unique est comme un raccourci vers une opération; un tableau de pointeurs est un menu de raccourcis. Les parenthèses déterminent si le nom désigne un pointeur ou une fonction.",
    syntax: { code: "int (*operation)(int, int) = addition;\nint (*menu[2])(int, int) = {addition, multiplier};\nint resultat = operation(3, 4);\nresultat = menu[1](3, 4);", notes: ["(*operation) entre parenthèses signifie que operation est un pointeur.", "menu[2] est un tableau de deux pointeurs vers fonctions ayant la même signature.", "Vérifie l’indice avant d’appeler une case du tableau; toutes les fonctions doivent avoir un prototype compatible."] },
    questions: [
      { q: "Que désigne int (*operation)(int, int) ?", options: ["Un pointeur vers une fonction", "Une fonction qui retourne un pointeur", "Un tableau d’entiers"], answer: 0, explanation: "Les parenthèses autour de *operation font du nom un pointeur vers une fonction." },
      { q: "Que représente int (*menu[2])(int, int) ?", options: ["Un pointeur vers un tableau", "Un tableau de deux pointeurs de fonction", "Deux fonctions sans paramètres"], answer: 1, explanation: "menu[2] est le tableau; chaque élément pointe vers une fonction compatible." }
    ]
  },
  "variadiques": {
    definition: "Une fonction variadique reçoit un nombre variable d’arguments après ses paramètres fixes, sans vérification complète de ces arguments supplémentaires par le compilateur.",
    model: "L’ellipse ... ouvre un sac sans étiquette. La fonction doit convenir avec l’appelant d’un compteur, d’un format ou d’une sentinelle pour savoir combien d’éléments lire et de quel type.",
    syntax: { code: "#include <stdarg.h>\nint somme(int nombre, ...) {\n    va_list args;\n    va_start(args, nombre);\n    int total = 0;\n    for (int i = 0; i < nombre; i++) {\n        total += va_arg(args, int);\n    }\n    va_end(args);\n    return total;\n}", notes: ["L’ellipse vient après au moins un paramètre nommé; nombre fournit ici le contrat du parcours.", "va_start prépare va_list; chaque va_arg lit un type exact et avance à l’argument suivant.", "va_end clôt le parcours. Les types étroits subissent des promotions d’arguments, à prendre en compte."] },
    questions: [
      { q: "L’ellipse ... indique-t-elle le nombre d’arguments ?", options: ["Oui, automatiquement", "Non, il faut un contrat séparé", "Seulement dans printf"], answer: 1, explanation: "La liste d’arguments ne fournit pas à la fonction variadique un compteur automatique." },
      { q: "Que faut-il appeler après avoir lu les arguments ?", options: ["va_end", "va_return", "va_free"], answer: 0, explanation: "va_end clôt le parcours commencé par va_start." }
    ]
  },
  "arguments": {
    definition: "argc indique combien de chaînes ont été transmises au programme; argv permet d’accéder à chacune de ces chaînes.",
    model: "La commande tapée devient une rangée de mots. argv[0] est le nom utilisé pour lancer le programme; les arguments utiles commencent généralement à argv[1]. Un nombre reçu reste du texte jusqu’à sa conversion.",
    syntax: { code: "int main(int argc, char *argv[]) {\n    if (argc < 2) {\n        return 1;\n    }\n    puts(argv[1]);\n    return 0;\n}", notes: ["argc est un compteur; argv est un tableau de chaînes accessible par indice.", "Vérifie argc avant d’accéder à argv[1]; argc vaut au moins 1 dans un lancement normal.", "Pour convertir un nombre, préfère strtol avec vérification de fin de chaîne et de débordement à atoi."] },
    questions: [
      { q: "Dans ./bonjour Ada, quel indice contient Ada ?", options: ["argv[0]", "argv[1]", "argv[2]"], answer: 1, explanation: "argv[0] correspond au nom de lancement; le premier argument fourni est argv[1]." },
      { q: "Quelle vérification protège l’accès à argv[1] ?", options: ["argc >= 2", "argc == 0", "argv[1] != 1"], answer: 0, explanation: "Il faut au moins le nom du programme et un premier argument, donc argc doit être supérieur ou égal à 2." }
    ]
  },
  "valgrind": {
    definition: "Valgrind Memcheck observe l’exécution d’un programme afin de signaler certains accès mémoire invalides, usages de valeurs non initialisées et pertes d’allocations.",
    model: "Imagine un inspecteur qui suit chaque lecture, écriture et allocation pendant une répétition de la pièce. Il ne voit que les scènes jouées; une exécution sans erreur observée ne prouve pas que toutes les scènes sont correctes.",
    syntax: { code: "gcc -g -O0 -Wall -Wextra app.c -o app\nvalgrind --leak-check=full --track-origins=yes ./app", notes: ["-g ajoute des informations utiles pour relier les adresses aux lignes source.", "Memcheck est l’outil Valgrind par défaut; ses rapports distinguent lecture/écriture invalide, valeur non initialisée et fuites.", "Répare d’abord le premier rapport pertinent, puis rejoue les scénarios qui traversent la zone mémoire concernée."] },
    questions: [
      { q: "Que signifie une exécution sans rapport Memcheck ?", options: ["Le programme ne contient aucune erreur mémoire", "Aucune erreur surveillée n’a été observée sur ce chemin", "Valgrind n’a pas lancé le programme"], answer: 1, explanation: "Memcheck ne peut rapporter que les chemins exécutés pendant cette exécution." },
      { q: "Que peut apporter --track-origins=yes ?", options: ["L’origine d’une valeur non initialisée", "Une correction automatique du code", "Plus de mémoire allouée au programme"], answer: 0, explanation: "Cette option aide à retrouver la provenance des valeurs non initialisées, avec une exécution plus lente." }
    ]
  },
  "gdb": {
    definition: "GDB est un débogueur interactif qui permet d’arrêter le programme et d’observer son état pendant son exécution.",
    model: "Un point d’arrêt met l’exécution en pause sur une scène précise. print inspecte les valeurs; next avance sans entrer dans l’appel; step entre dans la fonction appelée.",
    syntax: { code: "gcc -g -O0 app.c -o app\ngdb ./app\n(gdb) break main\n(gdb) run\n(gdb) next\n(gdb) print score", notes: ["Compile avec -g pour conserver les informations de débogage.", "break pose un arrêt; run lance le programme jusqu’à l’arrêt ou sa fin.", "next avance au niveau courant; step entre dans une fonction; print affiche une expression."] },
    questions: [
      { q: "Quelle commande avance sans entrer dans une fonction appelée ?", options: ["step", "next", "break"], answer: 1, explanation: "next passe à la ligne suivante du niveau d’appel courant sans s’arrêter à l’intérieur de l’appel." },
      { q: "Pourquoi compiler avec -g avant une session GDB ?", options: ["Pour associer le programme aux informations de débogage", "Pour rendre tout bug impossible", "Pour activer les tableaux"], answer: 0, explanation: "Les informations de débogage aident GDB à afficher lignes source et variables." }
    ]
  },
  "tableaux": {
    definition: "Un tableau est une séquence contiguë d’éléments de même type; un tableau multidimensionnel ajoute des indices pour représenter plusieurs axes.",
    model: "1D ressemble à une rangée, 2D à une grille, 3D à une pile de grilles. Chaque axe a sa taille; dans C, le dernier indice varie le plus rapidement en mémoire.",
    syntax: { code: "int mesures[4] = {18, 20, 19, 21};\nint grille[2][3] = {{1,2,3},{4,5,6}};\nint cube[2][2][3] = {0};\nmesures[0]; grille[1][2]; cube[1][0][2];", notes: ["Un tableau 1D utilise un indice; une grille en utilise deux; un cube en utilise trois.", "Chaque dimension commence à 0 et s’arrête juste avant sa taille.", "Une boucle imbriquée par dimension rend les bornes visibles et réduit les erreurs d’indice."] },
    questions: [
      { q: "Combien de cases possède int cube[2][2][3] ?", options: ["7", "12", "23"], answer: 1, explanation: "Le nombre total est le produit des dimensions : 2 × 2 × 3 = 12." },
      { q: "Quelle dimension varie le plus rapidement dans un tableau C multidimensionnel ?", options: ["La dernière dimension", "La première dimension", "Toutes toujours simultanément"], answer: 0, explanation: "Les éléments d’une rangée, correspondant au dernier indice, sont contigus." }
    ]
  },
  "listes": {
    definition: "Une liste chaînée est une suite de nœuds où chaque nœud contient une valeur et un lien vers un autre nœud.",
    model: "Un tableau donne un accès direct aux cases; une liste ressemble plutôt à une chasse au trésor où chaque maillon indique où aller ensuite. Une liste double ajoute un lien retour; une liste circulaire rejoint son départ.",
    syntax: { code: "typedef struct Noeud {\n    int valeur;\n    struct Noeud *suivant;\n} Noeud;\n\nfor (Noeud *p = tete; p != NULL; p = p->suivant) {\n    printf(\"%d \", p->valeur);\n}", notes: ["Chaque nœud contient une valeur et une adresse vers le suivant.", "tete est le point d’entrée; p est un pointeur de parcours qu’on peut avancer sans perdre la tête.", "NULL termine une liste simple; une liste circulaire demande un autre critère d’arrêt."] },
    questions: [
      { q: "Pourquoi garder un pointeur tete séparé du pointeur de parcours ?", options: ["Pour conserver l’accès au début de la liste", "Pour trier automatiquement", "Pour réserver le dernier nœud"], answer: 0, explanation: "Si on avance tete elle-même, on perd le point d’entrée de la liste." },
      { q: "Pourquoi un parcours circulaire ne s’arrête-t-il pas sur NULL ?", options: ["Le dernier lien revient au début", "Les nœuds ne contiennent pas de valeurs", "NULL devient une fonction"], answer: 0, explanation: "Une liste circulaire relie le dernier nœud à un nœud de départ au lieu de terminer sur NULL." }
    ]
  },
  "hash-tables": {
    definition: "Une table de hachage associe une clé à un compartiment calculé par une fonction de hachage pour accélérer la recherche moyenne.",
    model: "La fonction de hachage est comme une règle de classement qui choisit un tiroir. Deux clés peuvent arriver au même tiroir : il faut encore comparer les clés pour trouver la bonne entrée.",
    syntax: { code: "#include <stddef.h>\n#include <string.h>\n\nsize_t indice = hacher(cle) % capacite;\nwhile (table[indice].occupe) {\n    if (strcmp(table[indice].cle, cle) == 0) break;\n    indice = (indice + 1) % capacite;\n}", notes: ["size_t est un type adapté aux tailles; string.h déclare strcmp pour comparer des chaînes C.", "L’opération modulo ramène la valeur de hachage dans les indices disponibles.", "Une collision demande une stratégie de résolution; on compare les clés car l’indice seul ne prouve pas l’égalité."] },
    questions: [
      { q: "Que signifie collision dans une table de hachage ?", options: ["Deux clés choisissent un même compartiment", "Deux valeurs sont égales", "La table n’a aucune capacité"], answer: 0, explanation: "Une collision survient quand des clés distinctes produisent le même compartiment." },
      { q: "Faut-il comparer la clé stockée après le calcul du compartiment ?", options: ["Oui, pour confirmer la correspondance", "Non, l’indice prouve l’égalité", "Seulement si la table est vide"], answer: 0, explanation: "La fonction de hachage choisit un emplacement possible, mais la clé doit encore être vérifiée." }
    ]
  },
  "arbres": {
    definition: "Un arbre binaire de recherche organise les valeurs dans des nœuds avec jusqu’à deux liens; la règle d’ordre dirige les recherches.",
    model: "À chaque nœud, on pose une question : la cible est-elle plus petite ou plus grande ? On suit alors une seule branche. Un arbre équilibré garde les chemins courts; un arbre penché peut ressembler à une liste.",
    syntax: { code: "typedef struct Noeud {\n    int valeur;\n    struct Noeud *gauche;\n    struct Noeud *droite;\n} Noeud;\n\nif (cible < p->valeur) p = p->gauche;\nelse if (cible > p->valeur) p = p->droite;", notes: ["Chaque nœud possède une valeur, un lien gauche et un lien droit.", "La convention d’ordre doit être respectée par insertion et recherche.", "La recherche s’arrête si la valeur est trouvée ou si le lien choisi vaut NULL."] },
    questions: [
      { q: "Dans un arbre binaire de recherche, où va une valeur plus petite que le nœud courant ?", options: ["À gauche", "À droite", "Toujours à la racine"], answer: 0, explanation: "La règle de recherche dirige les valeurs plus petites vers le sous-arbre gauche." },
      { q: "Qu’indique un lien NULL pendant la recherche ?", options: ["La cible n’est pas présente sur cette branche", "La cible est à la racine", "L’arbre est forcément équilibré"], answer: 0, explanation: "Si la branche nécessaire est vide, la recherche a atteint un point d’arrêt sans trouver la cible." }
    ]
  },
  "tri": {
    definition: "Un algorithme de tri réorganise les éléments d’une séquence selon un ordre défini sans changer les valeurs elles-mêmes.",
    model: "Le tri à bulles compare des voisins et échange ceux qui sont dans le mauvais ordre; après un passage, une grande valeur a migré vers la fin. Le tri par insertion agrandit plutôt une zone déjà rangée.",
    syntax: { code: "for (int fin = n - 1; fin > 0; fin--) {\n    for (int i = 0; i < fin; i++) {\n        if (a[i] > a[i + 1]) {\n            int temp = a[i];\n            a[i] = a[i + 1];\n            a[i + 1] = temp;\n        }\n    }\n}", notes: ["La boucle extérieure réduit la partie qui reste à trier.", "La boucle intérieure compare chaque paire voisine active.", "temp conserve une valeur pendant l’échange; sans cette variable, une valeur serait écrasée."] },
    questions: [
      { q: "Pourquoi utiliser une variable temporaire pendant un échange ?", options: ["Pour conserver une valeur avant qu’elle soit écrasée", "Pour agrandir le tableau", "Pour inverser les indices"], answer: 0, explanation: "La variable temporaire permet de mémoriser un des deux éléments le temps de permuter les cases." },
      { q: "Après un passage du tri à bulles croissant, que se passe-t-il ?", options: ["La plus grande valeur active atteint la fin", "Tout le tableau est toujours trié", "La plus petite valeur disparaît"], answer: 0, explanation: "Les échanges voisins poussent la valeur la plus grande vers la dernière case active." }
    ]
  },
  "complexite": {
    definition: "La complexité décrit comment le temps ou l’espace nécessaire évolue lorsque la taille de l’entrée augmente.",
    model: "Mesure le rythme de croissance, pas le chronomètre d’un ordinateur précis. Une visite de chaque élément croît comme n; deux parcours imbriqués peuvent croître comme n².",
    syntax: { code: "for (int i = 0; i < n; i++) {       /* O(n) */\n    traiter(i);\n}\n\nfor (int i = 0; i < n; i++) {       /* O(n²) */\n    for (int j = 0; j < n; j++) {\n        comparer(i, j);\n    }\n}", notes: ["Une boucle qui parcourt n éléments effectue un nombre d’opérations proportionnel à n.", "Deux boucles imbriquées jusqu’à n peuvent faire environ n × n comparaisons.", "Big O garde le terme dominant et ignore les constantes; temps et mémoire s’analysent séparément."] },
    questions: [
      { q: "Quel ordre de croissance décrit une boucle simple sur n éléments ?", options: ["O(1)", "O(n)", "O(n²)"], answer: 1, explanation: "Le nombre de traitements augmente proportionnellement au nombre d’éléments." },
      { q: "Deux boucles imbriquées de n tours chacune donnent généralement quel ordre ?", options: ["O(log n)", "O(n)", "O(n²)"], answer: 2, explanation: "Les deux dimensions de parcours produisent jusqu’à n × n paires." }
    ]
  }
};
