window.COURSE_GUIDES = {
 "gcc":{
  prerequisites:"Aucun prérequis. Il suffit de reconnaître un fichier texte et d’ouvrir un terminal dans son dossier.",
  deep:[
   "Un fichier .c est le plan de fabrication; le programme exécutable est le produit fini. GCC coordonne plusieurs outils qui transforment ce plan. Cette séparation explique pourquoi modifier le source ne modifie pas automatiquement l’exécutable déjà compilé.",
   "Le préprocesseur traite les lignes qui commencent par #, par exemple #include. Le compilateur vérifie le langage et produit une représentation intermédiaire ou assembleur; l’assembleur crée du code objet; l’éditeur de liens rassemble les objets et les fonctions des bibliothèques. Certaines commandes arrêtent la chaîne à une étape précise, mais au début on demande généralement à GCC de tout faire."
  ],
  steps:["1. Ouvre un terminal dans le dossier contenant lampe.c; le nom du dossier courant détermine où GCC cherche le fichier.","2. Lis la commande de gauche à droite : le compilateur, les options, le fichier source, puis le nom de sortie donné après -o.","3. Si GCC affiche une erreur, corrige d’abord la première erreur et recompile. Le reste de la sortie peut découler de cette faute.","4. Quand la commande rend la main sans erreur, lance séparément l’exécutable. Compiler et exécuter sont deux actions distinctes."],
  flow:"lampe.c\\n  │\\n  ▼\\nPrétraiter #include et macros\\n  │\\n  ▼\\nCompiler le C\\n  │\\n  ▼\\nAssembler le code objet\\n  │\\n  ▼\\nLier bibliothèques + objets\\n  │\\n  ▼\\nexécutable lampe → lancer → résultat",
  expected:"Une compilation réussie peut ne rien afficher dans le terminal. Elle crée le fichier de sortie demandé; les printf et puts du programme s’affichent seulement quand tu l’exécutes.",
  check:{q:"Dans quel ordre faut-il chercher un bug : compilation ou comportement?",a:"Commence par obtenir une compilation sans erreur, puis exécute le programme avec une entrée qui met en évidence le comportement à examiner."}
 },
 "langage-c":{
  prerequisites:"Aucune expérience du C n’est nécessaire. Il est utile de savoir qu’un ordinateur exécute une suite d’instructions.",
  deep:[
   "Le C a été créé au début des années 1970 par Dennis Ritchie aux Bell Labs et a contribué à réécrire Unix dans un langage portable pour l’époque. Son influence reste forte dans les systèmes, bibliothèques, compilateurs et logiciels embarqués. Son histoire explique son équilibre particulier : une syntaxe relativement compacte et un accès explicite aux objets et ressources.",
   "Dire que C est compilé et typé ne veut pas dire que le compilateur trouve toutes les erreurs. Le type int précise la catégorie de valeur attendue et permet de détecter certains mélanges; les limites d’un tableau ou la validité d’une adresse restent en partie sous la responsabilité du programmeur. Un binaire dépend aussi de la plateforme et de l’environnement pour lesquels il a été construit."
  ],
  steps:["1. Le préprocesseur rend disponibles les déclarations importées par #include.","2. Le compilateur vérifie que les expressions et appels respectent les règles de C.","3. Le système démarre le programme et appelle main; les instructions s’exécutent ensuite dans leur ordre, sauf lorsqu’une condition, une boucle ou un appel de fonction dévie le parcours.","4. return 0 transmet au système un statut de réussite; une valeur non nulle signale souvent un échec."],
  flow:"source C (portable) → compilation pour une plateforme → exécutable de cette plateforme → processus lancé par le système → main(void)",
  expected:"Le programme de bienvenue affiche : Bonjour, atelier C ! puis termine avec un code de retour égal à zéro.",
  check:{q:"Le fait qu’un programme compile garantit-il qu’il ne contient aucun bug?",a:"Non. La compilation vérifie de nombreuses règles, mais le programme doit encore être exécuté et raisonné pour ses résultats, ses limites et sa mémoire."}
 },
 "variables":{
  prerequisites:"Tu dois savoir distinguer un nombre entier d’un texte et lire une expression arithmétique simple.",
  deep:[
   "On peut imaginer une variable comme une case étiquetée. Le type décrit les valeurs que cette case peut contenir; son nom permet de retrouver son rôle dans le code. En C, l’image de la case aide à comprendre l’affectation, mais une variable est un objet avec une durée de vie et un emplacement que le compilateur peut optimiser.",
   "Une affectation calcule d’abord l’expression de droite, puis remplace la valeur de l’objet à gauche. Ainsi, compteur = compteur + 1 lit l’ancienne valeur avant d’écrire la nouvelle. L’opérateur == sert à comparer deux valeurs et ne modifie pas la variable. Une variable locale non initialisée ne contient pas une valeur prévisible."
  ],
  steps:["1. Déclare un type adapté à la grandeur : int pour un compte entier, par exemple.","2. Donne une première valeur dès la déclaration afin qu’aucun chemin ne lise une donnée indéterminée.","3. Sépare les valeurs qui ont des responsabilités différentes : nombre total, nombre de personnes et résultat du partage ne sont pas la même donnée.","4. Vérifie le type des opérations : avec deux int, la division retire une éventuelle partie décimale."],
  flow:"déclarer le type et le nom\\n       │\\n       ▼\\ninitialiser la valeur\\n       │\\n       ▼\\nlire la valeur → calculer une expression\\n       │\\n       ▼\\naffecter le nouveau résultat à la variable",
  expected:"Pour l’exemple des autocollants, chacun reçoit 4 et il reste 9 dans la boîte après la distribution décrite.",
  check:{q:"Que vaut x après int x = 5; puis x = x + 2; ?",a:"x vaut 7 : l’expression de droite utilise l’ancienne valeur 5, ajoute 2, puis le résultat est rangé dans x."}
 },
 "constantes":{
  prerequisites:"Comprendre une déclaration de variable et une affectation suffit.",
  deep:[
   "Une valeur nommée explique une règle du programme mieux qu’un nombre isolé. Le nom JOURS_DU_FESTIVAL révèle pourquoi le 3 intervient. Si la durée change, une seule déclaration est à mettre à jour et les boucles ou calculs qui l’utilisent restent cohérents.",
   "const est un qualificateur de type appliqué à un objet : le compilateur rejette les affectations interdites à travers ce nom. #define est une directive exécutée par le préprocesseur, avant que le compilateur connaisse les types. Il effectue une substitution textuelle; il ne crée pas une variable, n’a pas de portée de bloc ordinaire et peut produire des surprises si l’expression n’est pas parenthésée."
  ],
  steps:["1. Demande-toi si la valeur décrit une règle connue à la compilation ou une donnée qui peut changer pendant l’exécution.","2. Pour une donnée typée, initialisée à un endroit précis et non modifiable, choisis const.","3. Pour un paramètre de compilation ou un fragment symbolique, une macro #define peut convenir.","4. N’ajoute pas de point-virgule à la fin d’une définition #define; vérifie les parenthèses quand la macro représente une expression."],
  flow:"Besoin d’une valeur nommée ?\\n       ├─ objet typé, valeur non modifiable → const type nom = valeur;\\n       └─ substitution avant compilation → #define NOM valeur",
  expected:"Le calcul du festival affiche 3 jours et un total de 34.00 euros pour les quatre entrées.",
  check:{q:"Une constante créée avec const est-elle identique à une macro #define ?",a:"Non. const qualifie un objet typé; #define remplace du texte avant la compilation. Le compilateur et la portée ne les traitent pas de la même façon."}
 },
 "types-tableaux":{
  prerequisites:"Tu dois comprendre une déclaration, un indice et la différence entre un caractère et un mot.",
  deep:[
   "Le type encadre les opérations et la représentation attendues. int convient aux comptes dans une plage limitée; char sert au stockage d’une unité de caractère C. Un tableau regroupe plusieurs objets de même type côte à côte. Sa taille fait partie de sa déclaration dans ces exemples, et le langage ne vérifie pas automatiquement que l’indice reste valide.",
   "Une chaîne C n’est pas un type séparé : c’est un tableau de char dont la fin est signalée par le caractère nul '\\0'. Le tableau qui stocke quatre lettres doit donc avoir cinq cases pour stocker aussi ce marqueur. Un tableau 2D est un tableau dont chaque élément est lui-même une rangée; le premier indice choisit la rangée, le second la colonne."
  ],
  steps:["1. Lis les crochets de la déclaration : int etoiles[3] réserve trois int, dont les indices sont 0, 1 et 2.","2. Pour char planete[] = \"Mars\", le compilateur réserve aussi la place du caractère nul final.","3. Dans altitude[2][3], le premier indice choisit l’une des deux rangées et le second une colonne parmi trois.","4. Avant chaque accès, compare chaque indice à sa dimension; une lecture hors limites n’est pas une façon valide de découvrir ce qui suit."],
  flow:"tableau 1D : indice → élément\\n                      0   1   2\\n                      [A] [B] [C]\\n\\ntableau 2D : rangée puis colonne\\n               [0][0] [0][1] [0][2]\\n               [1][0] [1][1] [1][2]",
  expected:"Le rover annonce Mars, lit la première mesure 2 et trouve 2 étoiles dans la deuxième case du tableau.",
  check:{q:"Pour int grille[2][3], quel est le plus grand indice de rangée et de colonne ?",a:"Les rangées vont de 0 à 1 et les colonnes de 0 à 2. La taille n’est pas elle-même un indice valide."}
 },
 "boucles":{
  prerequisites:"Savoir lire une comparaison comme i < limite et une mise à jour comme i++.",
  deep:[
   "Une boucle est un test répété autour d’un bloc. Le point essentiel n’est pas seulement son en-tête : il faut identifier la condition qui permet d’entrer, la modification de l’état et le moment où cette modification rendra le test faux. Écrire ces trois éléments avant de coder aide à éviter les boucles infinies et les dépassements.",
   "for, while et do while peuvent exprimer des répétitions semblables, mais la position de l’initialisation, du test et de la mise à jour rend certains choix plus clairs. for réunit le cycle d’un compteur; while convient à une attente pilotée par l’état; do while garantit un premier passage, utile par exemple pour afficher un menu avant de demander un choix."
  ],
  steps:["for — exécute l’initialisation une fois; teste la condition; si elle est vraie, exécute le corps, effectue la mise à jour et revient au test.","while — teste d’abord; si la condition est fausse, le corps ne s’exécute jamais. Après le corps, l’état doit évoluer avant le test suivant.","do while — exécute le corps une première fois, teste ensuite et ne recommence que si la condition reste vraie.","Trace le compteur à la main avec de petites valeurs; regarde la dernière valeur qui passe le test et la première qui provoque la sortie."],
  flow:"FOR\\ninitialiser → tester ? ── non → sortie\\n                │ oui\\n                ▼\\n              corps → mise à jour ──┐\\n                ▲                   │\\n                └──── retour test ──┘\\n\\nWHILE : tester → vrai → corps → mise à jour → retour au test\\n                  └ faux → sortie\\n\\nDO WHILE : corps (au moins une fois) → tester → vrai : retour / faux : sortie",
  expected:"Le carrousel affiche son message trois fois. Après le troisième passage, tours vaut zéro et le test tours > 0 devient faux.",
  check:{q:"Quelle boucle garantit qu’un bloc s’exécute au moins une fois?",a:"do while, parce que le premier passage du corps arrive avant le premier test de la condition."}
 },
 "conditions":{
  prerequisites:"Savoir comparer des int avec <, >, == et comprendre vrai/faux.",
  deep:[
   "if ne choisit pas forcément une branche parmi plusieurs; il décide si son bloc s’exécute. Deux if séparés représentent deux questions autonomes. Si la première réponse est oui, le programme exécute son bloc puis évalue quand même le second test. C’est utile lorsque deux faits peuvent être vrais ensemble, comme « batterie faible » et « pluie ».",
   "Une chaîne if / else if / else représente une décision exclusive : le premier test vrai gagne, puis les autres branches de cette chaîne sont ignorées. L’ordre compte. Mets en premier les situations spécifiques qui risqueraient d’être capturées par un test plus large. Les opérateurs && et || combinent des conditions et évaluent de gauche à droite avec court-circuit."
  ],
  steps:["1. Écris en mots les cas possibles et demande-toi s’ils peuvent être vrais simultanément.","2. Si plusieurs actions indépendantes peuvent s’appliquer, écris plusieurs if séparés.","3. Si une seule catégorie doit être choisie, relie les branches avec else if et donne un cas final avec else.","4. Ajoute des accolades; teste les valeurs exactement sur les frontières et vérifie que les intervalles ne se chevauchent pas."],
  flow:"                    ┌─ vrai ─→ bloc A ─┐\\nDébut → condition A ?                  ├→ suite\\n                    └─ faux ─→ bloc B ─┘\\n\\nChaîne exclusive : A vrai ? → A; sinon B vrai ? → B; sinon → défaut.\\nDeux if séparés : tester A → agir si vrai → tester B aussi.",
  expected:"La batterie faible déclenche son rappel et la pluie déclenche aussi le conseil du parapluie; ces deux actions peuvent avoir lieu ensemble.",
  check:{q:"Tu dois signaler à la fois un réservoir presque vide et une température trop élevée. Deux if ou un if / else if ?",a:"Deux if séparés : les deux conditions peuvent être vraies au même moment et les deux alertes doivent alors apparaître."}
 },
 "switch":{
  prerequisites:"Savoir comparer une valeur à plusieurs options et connaître le rôle d’un bloc entre accolades.",
  deep:[
   "switch est un aiguillage pour une expression dont les valeurs sont discrètes. Il ressemble à une chaîne de if / else if qui teste la même expression contre plusieurs constantes, mais sa syntaxe rend les choix exacts visibles et le compilateur peut appliquer des règles spécifiques aux case.",
   "Le contrôle saute au libellé case correspondant puis poursuit les instructions suivantes dans le source. Ce comportement est appelé fall-through. break est donc généralement nécessaire à la fin d’un case. On peut toutefois laisser volontairement plusieurs étiquettes partager le même bloc; dans ce cas, un commentaire explique cette intention. default décrit le comportement d’une valeur non listée."
  ],
  steps:["1. Évalue mentalement l’expression de switch une fois et compare son résultat aux valeurs case.","2. Le premier case égal devient le point de départ; le programme exécute alors les instructions en ordre.","3. break quitte le switch. Sans lui, l’exécution peut continuer dans le case suivant.","4. Si aucune valeur ne correspond, default est utilisé lorsqu’il existe. Utilise if / else if pour des plages ou des conditions composées."],
  flow:"expression de commande\\n       │\\n       ▼\\ncase 'p' ? ─ oui → action pause → break ─┐\\n       │ non                              │\\n       ▼                                  │\\ncase 'l' ? ─ oui → action lecture → break ├→ suite\\n       │ non                              │\\n       ▼                                  │\\ndefault → commande inconnue ─ break ─────┘",
  expected:"Avec bouton égal à 'p', le lecteur affiche « Lecture en pause », puis break le fait sortir du switch.",
  check:{q:"Quel est le risque si un case ne contient pas break ?",a:"L’exécution continue dans les instructions des cases qui suivent, même si leurs valeurs ne correspondaient pas. C’est un fall-through."}
 }

,
 "ruptures":{
  prerequisites:"Tu dois pouvoir repérer une boucle ou un switch qui contient un if.",
  deep:[
   "break et continue sont des sauts locaux dans le flot du programme. Ils ne sont pas attachés au if qui les contient : ils agissent sur la structure englobante la plus proche qui accepte cette instruction. Cette règle devient décisive quand les boucles sont imbriquées.",
   "break sort du switch ou de la boucle la plus proche. continue ne s’applique qu’à une boucle et passe à son tour suivant. Si un switch se trouve dans une boucle, break quitte le switch tandis que continue rejoint le cycle de la boucle. Un if seul ne crée pas de boucle ni de switch; break dans un simple if est donc illégal."
  ],
  steps:["1. Localise les accolades pour savoir si l’instruction se trouve dans une boucle, dans un switch ou dans les deux.","2. Pour break, pars du point d’écriture et remonte jusqu’au premier switch ou à la première boucle englobante : c’est cette structure qui se termine.","3. Pour continue, remonte jusqu’à la boucle englobante la plus proche; ignore les switch rencontrés en chemin.","4. Dans deux boucles, une instruction non étiquetée ne sort ou ne continue que la boucle intérieure. Si plusieurs niveaux doivent s’arrêter, nomme cet état avec un drapeau ou extrais une fonction."],
  flow:"mesure courante\n ├─ -999 → annoncer absence → continue → prochaine mesure\n ├─ > 30 → alerte → break → sortie de la boucle\n └─ sinon → afficher la mesure → prochaine mesure",
  expected:"Les valeurs 18, 19 et 21 sont affichées. -999 déclenche le message de mesure manquante; 31 déclenche une alerte et arrête la boucle. La valeur 22 reste hors du parcours.",
  check:{q:"Dans une boucle qui contient un switch, que quitte break placé dans un case ?",a:"Le switch seulement. La boucle englobante reprend après le switch, à moins qu’une autre instruction ne la quitte."}
 },
 "fonctions":{
  prerequisites:"Avoir vu les déclarations de variables, les types et les accolades.",
  deep:[
   "Une fonction nomme une action ou un calcul afin que le programme puisse le réutiliser sans recopier son implémentation. Son contrat répond à trois questions : que reçoit-elle, que renvoie-t-elle et quel effet produit-elle? Le prototype expose ce contrat au compilateur et aux autres parties du programme; la définition décrit les étapes internes.",
   "En C, tout argument est passé par valeur. Un int reçu par une fonction est une copie de l’entier; un tableau de caractères reçu comme paramètre est ajusté en pointeur vers son premier élément, ce qui explique pourquoi il faut transmettre séparément sa longueur quand la fonction doit la connaître. void signifie que la fonction ne renvoie pas de valeur; écrire (void) dans la liste de paramètres indique explicitement qu’elle n’en reçoit aucune."
  ],
  steps:["1. Choisis le résultat attendu : void pour une action sans résultat, int pour un compte ou un statut, char pour un caractère.","2. Énumère les données nécessaires et leur type; zéro paramètre s’écrit f(void), un paramètre f(int x), deux f(int x, char c), etc.","3. Écris le prototype avant le premier appel. Le type et l’ordre des paramètres doivent correspondre à la définition.","4. Dans la définition, calcule le résultat puis renvoie-le avec return, ou réalise l’action et termine une fonction void.","5. À l’appel, distingue la déclaration de la fonction, la définition de son corps et les arguments réels fournis."],
  flow:"appel fonction(a, b)\\n      │\\n      ▼\\ncopier les arguments dans les paramètres\\n      │\\n      ▼\\nexécuter le corps de la fonction\\n      │\\n      ├─ return valeur → reprendre l’appel et utiliser la valeur\\n      └─ void / fin du corps → reprendre l’appel sans résultat",
  expected:"Le guichet affiche son message, puis la fonction calcule 85 minutes pour 1 heure et 25 minutes. L’initiale de Milo est M.",
  check:{q:"Un paramètre int x modifié dans la fonction change-t-il directement la variable int envoyée par l’appelant ?",a:"Non, x est une copie. Pour modifier l’objet de l’appelant, la fonction doit recevoir son adresse via un paramètre pointeur."}
 },
 "pointeurs":{
  prerequisites:"Comprendre une variable, son type et l’idée qu’un objet occupe une place en mémoire.",
  deep:[
   "Un pointeur conserve une adresse; il ne contient pas automatiquement l’objet lui-même. L’opérateur & demande l’adresse d’un objet et l’opérateur * accède à l’objet qui se trouve à cette adresse. Le type du pointeur indique comment interpréter la mémoire visée : int * s’emploie pour un int, char * pour un char.",
   "Chaque niveau ajoute une étape. int **pp pointe vers un objet int *; int ***ppp pointe vers un int **. La même règle vaut pour char ** et char ***. Une analogie d’adresse aide à visualiser les niveaux, mais une adresse n’est sûre que si elle désigne un objet vivant, correctement aligné et du type attendu.",
   "Le C ne possède pas un vrai mode de passage par référence comme certains langages : le pointeur est lui-même copié à l’appel. Comme sa copie désigne le même objet, la fonction peut modifier cet objet en déréférençant le pointeur."
  ],
  steps:["1. Déclare l’objet avant le pointeur : int score = 4; crée l’entier.","2. &score produit l’adresse de cet entier; int *p = &score range cette adresse dans p.","3. *p lit ou modifie score. Le pointeur p et la valeur *p sont des choses différentes.","4. int **pp = &p ajoute un niveau; **pp atteint score. Un troisième niveau int ***ppp se parcourt avec ***ppp.","5. Pour passer une variable à modifier, appelle une fonction avec son adresse et reçois-la dans un paramètre pointeur."],
  flow:"score (int) ← *p_score\\n                  ↑\\np_score (int *) ← *pp_score\\n                  ↑\\npp_score (int **) ← *ppp_score\\n                  ↑\\nppp_score (int ***)\\n\\n& : obtenir l’adresse     * : suivre une adresse jusqu’à l’objet",
  expected:"La fonction ajouter_un reçoit une copie de l’adresse de lanternes, incrémente l’objet visé; main affiche ensuite 5.",
  check:{q:"Que représente **pp lorsque pp pointe vers p et p pointe vers un int x ?",a:"**pp désigne la valeur de x après avoir suivi deux liens de pointeur; pp est une adresse de pointeur, tandis que **pp est l’entier final."}
 },
 "structures":{
  prerequisites:"Savoir déclarer des variables de type int et char et accéder à un tableau.",
  deep:[
   "Une structure est une fiche dont chaque champ porte un nom et un type. Elle évite les ensembles parallèles où plusieurs tableaux séparés doivent rester synchronisés. Une variable struct contient tous ses champs, même si le compilateur peut ajouter du remplissage entre eux pour respecter l’alignement.",
   "Pour une variable structure, le point sélectionne un champ : palette.couleurs. Pour un pointeur vers une structure, -> fait l’équivalent de (*p).couleurs. typedef permet d’abréger un nom de type, ce qui améliore souvent la lisibilité; il ne crée ni objet ni allocation mémoire."
  ],
  steps:["1. Liste les informations qui décrivent un seul concept et choisis le type de chaque champ.","2. Déclare le type struct en donnant les champs et termine la définition par un point-virgule.","3. Crée une ou plusieurs variables de ce type; chaque variable possède ses propres valeurs de champs.","4. Utilise . avec une variable, -> avec un pointeur. Si tu ajoutes typedef, explique par convention ce que désigne le nouvel alias."],
  flow:"définition du type Palette\\n     ├─ champ nom : char[]\\n     └─ champ couleurs : int\\n             │\\n             ▼\\nvariable affiche → affiche.nom / affiche.couleurs",
  expected:"Le programme décrit la palette Aurore avec 5 couleurs et affiche ces deux champs ensemble.",
  check:{q:"Quelle expression accède au champ valeur si p est un pointeur vers une structure Noeud ?",a:"p->valeur. C’est une écriture abrégée de (*p).valeur."}
 },
 "allocation":{
  prerequisites:"Comprendre les pointeurs et les tableaux; connaître NULL et le rôle de sizeof.",
  deep:[
   "Une variable locale ordinaire a une durée de vie liée à son bloc. malloc et calloc demandent une zone dont la durée de vie est contrôlée par le programme, souvent pour contenir une collection dont la taille n’était pas connue au départ. Le pointeur retourné est la seule piste vers cette zone; perdre sa dernière copie empêche de la libérer et provoque une fuite.",
   "malloc donne une zone non initialisée; calloc met ses octets à zéro. realloc peut déplacer la zone et conserve l’ancienne allocation si la demande échoue pour une taille non nulle. Il faut d’abord recevoir son résultat dans un pointeur temporaire. free rend la zone; après, toutes les copies qui la désignent deviennent pendantes."
  ],
  steps:["1. Calcule le nombre d’octets avec le nombre d’éléments et sizeof *p; évite de répéter le type dans le calcul.","2. Vérifie NULL avant tout accès : l’allocation peut échouer.","3. N’accède qu’aux indices réservés et initialise les éléments dont le programme a besoin.","4. Pour grandir, appelle realloc dans un pointeur temporaire; remplace l’adresse d’origine seulement après réussite.","5. Libère la zone une seule fois après le dernier usage et ne la réutilise plus."],
  flow:"malloc / calloc\\n    │\\n    ├─ NULL → gérer l’échec\\n    └─ adresse → initialiser → utiliser dans les limites\\n                           │\\n                    realloc temporaire ?\\n                    ├─ échec : garder l’ancienne zone\\n                    └─ succès : adopter la nouvelle adresse\\n                           │\\n                           ▼\\n                        free une fois",
  expected:"La capacité passe de 2 à 4 billets; l’exemple affiche Dernier billet : 27 puis libère la zone.",
  check:{q:"Pourquoi ne pas écrire directement p = realloc(p, nouvelle_taille) ?",a:"Si realloc échoue, elle renvoie NULL et l’ancienne zone demeure allouée. L’affectation directe perdrait son adresse; un pointeur temporaire permet de traiter l’échec."}
 },
 "pointeurs-fonction":{
  prerequisites:"Connaître les fonctions, leur signature, et la syntaxe des pointeurs.",
  deep:[
   "Le pointeur de fonction ne contient pas un résultat; il désigne un point d’entrée pouvant être appelé avec une signature compatible. La déclaration se lit depuis le nom vers l’extérieur : dans int (*operation)(int, int), operation est un pointeur; il pointe vers une fonction qui reçoit deux int et renvoie int.",
   "Les parenthèses autour de *operation sont cruciales. Sans elles, int *operation(int, int) déclarerait une fonction nommée operation qui renvoie un int *. Dans int (*menu[2])(int, int), menu est un tableau de deux pointeurs vers fonctions. Le tableau ne transforme pas les fonctions en fonctions différentes; il offre des cases pour choisir laquelle appeler."
  ],
  steps:["1. Écris le type de retour, puis le nom entre parenthèses avec son étoile.","2. Écris ensuite la liste de paramètres après le nom; elle définit les fonctions compatibles.","3. Assigne au pointeur une fonction de signature identique et appelle-le avec des arguments correspondants.","4. Pour plusieurs options, place plusieurs pointeurs dans un tableau et sélectionne l’entrée avec un indice valide."],
  flow:"choisir un calcul\\n     ├─ pointeur unique operation → operation(a, b)\\n     └─ tableau menu[i] → vérifier i → menu[i](a, b)\\n                                  │\\n                                  ▼\\n                           fonction compatible",
  expected:"Le pointeur unique additionne 3 et 4, puis menu[1] appelle multiplier et renvoie 12.",
  check:{q:"Quelle est la différence entre int *ops[3] et int (*ops)[3] ?",a:"int *ops[3] est un tableau de trois pointeurs vers int. int (*ops)[3] est un pointeur vers un tableau de trois int. Ni l’un ni l’autre n’est un tableau de fonctions."}
 }

,
 "variadiques":{
  prerequisites:"Connaître les fonctions, les types, les boucles et les inclusions de bibliothèques.",
  deep:[
   "Une fonction ordinaire annonce exactement le type de chaque paramètre. L’ellipse ... indique qu’un nombre variable d’arguments suit les paramètres fixes. Le compilateur ne peut alors vérifier complètement ni le nombre ni le type de ces arguments supplémentaires.",
   "va_list tient l’état du parcours. va_start l’initialise à partir du dernier paramètre nommé, va_arg lit un argument du type demandé et avance, puis va_end ferme le parcours. La fonction doit posséder un contrat externe : un compteur de valeurs, un marqueur sentinelle ou une chaîne de format. Les petits types entiers sont promus avant passage; par exemple un char transmis dans ... est généralement accessible comme int."
  ],
  steps:["1. Garde au moins un paramètre nommé avant l’ellipse; ici nombre annonce le nombre d’entiers.","2. Déclare un va_list et appelle va_start(args, nombre) avant de lire les valeurs.","3. Lis exactement nombre arguments, en demandant à va_arg le type réellement promu.","4. Appelle va_end avant de quitter la fonction; garde des contrats simples que l’appelant peut respecter."],
  flow:"appel total_points(3, 4, 7, 2)\\n        │\\n        ▼\\nva_start → lire un int → lire un int → lire un int\\n        │                                  │\\n        └──────── compter 3 valeurs ───────┘\\n                           │\\n                           ▼\\n                       va_end → résultat",
  expected:"Pour trois scores 4, 7 et 2, le total calculé est 13. Le code de la leçon définit la fonction; il ne l’appelle pas encore.",
  check:{q:"Comment une fonction variadique sait-elle combien de fois appeler va_arg ?",a:"Elle doit le savoir grâce à une règle convenue, par exemple un paramètre compteur. L’ellipse seule ne révèle pas le nombre d’arguments."}
 },
 "arguments":{
  prerequisites:"Savoir lancer un programme depuis un terminal et reconnaître une chaîne entre guillemets.",
  deep:[
   "Le système fournit au processus une liste de mots tapés dans la commande. argc compte ces mots, y compris le nom du programme; argv permet de lire chacun comme une chaîne. argv[0] correspond usuellement au nom d’invocation, argv[1] au premier argument, et argv[argc] vaut un pointeur nul qui marque la fin.",
   "Un argument reçu est du texte même s’il représente le nombre 42. Avant un accès, vérifie que l’argument existe; avant une conversion numérique, vérifie aussi que le texte contient un nombre complet et que ce nombre tient dans le type cible. strtol donne plus de contrôle que atoi, qui ne distingue pas proprement plusieurs entrées invalides."
  ],
  steps:["1. Lance par exemple ./accueil Ada; le shell sépare la commande en mots.","2. argc compte ./accueil et Ada, donc vaut 2; argv[1] désigne le texte Ada.","3. Si argc < 2, affiche une aide sur stderr puis quitte avant de lire argv[1].","4. Pour une valeur numérique, appelle strtol avec une fin de lecture et vérifie que la conversion a réussi sans dépassement."],
  flow:"commande tapée → shell découpe les mots → argc compte\\n                                   │\\n                                   ▼\\n                         argc suffisant ?\\n                          ├─ non → afficher usage\\n                          └─ oui → lire argv[i]\\n                                      │\\n                            convertir + valider si nombre",
  expected:"Lancement : ./accueil Ada. Le programme affiche Bonjour, Ada !; sans argument, il affiche la ligne d’usage et retourne 1.",
  check:{q:"Que vaut argc dans ./accueil Ada ?",a:"2 : le nom du programme compte comme argv[0], et Ada comme argv[1]."}
 },
 "valgrind":{
  prerequisites:"Savoir compiler et lancer un programme C et comprendre la durée de vie d’une allocation.",
  deep:[
   "Une corruption mémoire ne se produit pas toujours à l’endroit où elle devient visible. Une écriture hors limites peut endommager une autre donnée, puis provoquer un résultat étrange beaucoup plus tard. Il faut donc repérer d’abord l’accès fautif, pas seulement la dernière ligne affichée.",
   "Memcheck exécute le programme sous instrumentation et surveille les accès à la mémoire. Il peut signaler des lectures/écritures invalides, des valeurs non initialisées et des allocations perdues. Ce n’est pas une preuve d’absence d’erreur : seuls les chemins parcourus durant cette exécution sont observés, et certaines erreurs logiques ou de concurrence demandent d’autres outils."
  ],
  steps:["1. Compile avec -g pour associer les adresses aux lignes source; -O0 facilite la lecture pendant l’apprentissage.","2. Lance le programme sous Valgrind avec les options de rapport utiles.","3. Lis le premier rapport invalid read/write avant les messages suivants; une corruption précoce entraîne souvent des erreurs en cascade.","4. Répare la source, recompile puis rejoue les scénarios qui traversent l’allocation, l’accès et la libération."],
  flow:"compiler avec -g\\n      │\\n      ▼\\nexécuter les scénarios sous Memcheck\\n      │\\n      ├─ rapport invalid read/write → corriger l’accès\\n      ├─ valeur non initialisée → trouver son origine\\n      └─ perte mémoire → suivre allocation jusqu’à free\\n      │\\n      ▼\\nrecompiler et rejouer le même scénario",
  expected:"Le tableau de trois mesures est initialisé puis libéré. Sur le chemin normal de cet exemple, Memcheck ne devrait pas signaler de lecture ou écriture invalide ni de fuite.",
  check:{q:"Que signifie un rapport Valgrind sans erreur ?",a:"Aucune erreur surveillée n’a été observée sur cette exécution particulière; des chemins non exécutés peuvent encore contenir des bugs."}
 },
 "gdb":{
  prerequisites:"Avoir un programme C compilable et savoir reproduire le comportement qui semble incorrect.",
  deep:[
   "Déboguer consiste à confronter une hypothèse à l’état réel du programme. Plutôt que d’ajouter des affichages partout, choisis un point d’arrêt avant la ligne suspecte, reproduis le scénario puis observe comment les variables évoluent.",
   "GDB doit recevoir les informations de débogage générées avec -g. next avance à la ligne suivante sans entrer dans un appel; step entre dans la fonction. print observe une expression à l’instant courant, tandis que backtrace montre les appels actifs. Un point d’arrêt conditionnel ou une commande watch peut aider quand la valeur fautive change trop tôt."
  ],
  steps:["1. Compile sans optimisation agressive, par exemple avec -g -O0, puis lance gdb ./cabine.","2. Pose break sur une fonction ou une ligne avant la zone à examiner; run reproduit le cas.","3. Utilise next ou step et demande print pour suivre les entrées, calculs et retours.","4. Si l’arrêt survient après un appel inattendu, lis backtrace pour retrouver la chaîne de fonctions.","5. Corrige l’hypothèse fausse, relance le même scénario puis vérifie aussi les cas voisins."],
  flow:"reproduire le bug → break avant la zone suspecte → run\\n                       │\\n                       ▼\\n               observer les variables\\n                 ├─ next : rester ici\\n                 └─ step : entrer dans l’appel\\n                       │\\n                       ▼\\n              confirmer une cause → corriger → rejouer",
  expected:"La session interactive affiche les valeurs dans GDB, pas par le programme lui-même. print billets doit montrer le nombre réellement utilisé au point d’arrêt.",
  check:{q:"Quel est le rôle de backtrace ?",a:"Afficher la pile des appels actifs : elle montre quelles fonctions ont conduit à la ligne courante."}
 },
 "tableaux":{
  prerequisites:"Comprendre l’indexation qui commence à zéro et savoir écrire une boucle bornée.",
  deep:[
   "Une dimension représente un axe. Une liste de mesures est 1D; une grille de rangées et de colonnes est 2D; plusieurs grilles empilées forment un volume 3D. Chaque dimension a sa propre limite et son propre indice. Nommer les indices selon leur rôle évite d’échanger accidentellement bâtiment, étage et heure.",
   "Les éléments d’un tableau multidimensionnel C sont disposés en ordre de rangée : les cellules de la dernière dimension sont contiguës et varient en premier. Ainsi temperature[0][0][0], temperature[0][0][1] et temperature[0][0][2] sont voisines dans le parcours. Cette disposition explique l’ordre naturel des boucles, mais ne rend jamais valide un indice hors limites."
  ],
  steps:["1. Écris les dimensions avec des noms et des unités : [batiments][etages][heures].","2. Pour accéder à une mesure, fournis un indice dans chaque dimension; chaque indice commence à zéro.","3. Utilise une boucle imbriquée par dimension, en gardant la limite de chaque dimension dans son propre test.","4. Pour un parcours efficace en C, fais varier la dimension la plus à droite dans la boucle la plus intérieure."],
  flow:"1D : choisir l’indice → lire une valeur\\n2D : choisir rangée → choisir colonne → lire cellule\\n3D : choisir couche → rangée → colonne → lire cellule\\n\\nPour chaque dimension : indice initial → indice < taille → avancer",
  expected:"Le premier bâtiment, premier étage, première heure vaut 18. Le parcours du programme affiche les mesures par rangée et passe aux bâtiments dans l’ordre.",
  check:{q:"Dans un tableau tab[2][3][4], combien de valeurs existe-t-il ?",a:"2 × 3 × 4, soit 24 valeurs, réparties en deux couches, trois rangées par couche et quatre colonnes par rangée."}
 },
 "listes":{
  prerequisites:"Comprendre les structures, les adresses et la valeur sentinelle NULL.",
  deep:[
   "Chaque maillon d’une liste contient une valeur et un lien vers un autre maillon. La tête est le point d’entrée. Ajouter un maillon ne signifie pas que les éléments occupent des cases côte à côte comme dans un tableau; le parcours doit suivre les liens successifs.",
   "La liste simple économise un lien et avance dans une seule direction. La liste double permet de revenir en arrière, mais chaque insertion ou suppression doit préserver les deux relations. La liste circulaire relie le dernier élément au premier, ce qui facilite certaines rondes répétées mais supprime NULL comme condition naturelle d’arrêt. Pour supprimer un élément, on doit d’abord garder le lien suivant et relier le précédent au successeur."
  ],
  steps:["1. Commence par tester si la tête vaut NULL; c’est le cas d’une liste vide.","2. Dans un parcours, garde la tête intacte et utilise un pointeur courant qui avance avec courant->suivant.","3. Pour ajouter en tête, relie le nouveau maillon à l’ancienne tête puis remplace la tête.","4. Pour supprimer, répare les liens avant de libérer le maillon; traite séparément la suppression de la tête.","5. Pour une liste circulaire, arrête-toi quand tu reviens au nœud de départ plutôt qu’en attendant NULL."],
  flow:"tête → [12 | suivant] → [18 | suivant] → [25 | NULL]\\n              ↑                         │\\n              └── liste double : lien retour vers précédent\\n\\ncirculaire : le lien du dernier revient à tête; arrêt au retour à tête",
  expected:"La fonction compter part de la tête, visite chaque maillon non nul et renvoie le nombre de visiteurs; une liste vide renvoie zéro.",
  check:{q:"Pourquoi ne faut-il pas écraser le pointeur de tête pendant un parcours ?",a:"La tête est le seul point d’entrée vers la liste. Si on la déplace sans en garder une copie, on perd l’accès aux premiers maillons."}
 },
 "hash-tables":{
  prerequisites:"Comprendre les tableaux, les clés de comparaison et la recherche d’un élément.",
  deep:[
   "Une table de hachage cherche par clé plutôt que par position séquentielle. Elle calcule un indice à partir de la clé pour sélectionner un compartiment, puis vérifie que la clé exacte s’y trouve. La fonction de hachage n’a pas besoin de produire une valeur unique; une collision est inévitable dès que plusieurs clés partagent un espace plus grand que le nombre de compartiments.",
   "Le chaînage permet à chaque compartiment de contenir plusieurs entrées. L’adressage ouvert garde les entrées dans le tableau et sonde d’autres emplacements. Lorsque la table se remplit, on agrandit souvent la capacité et on recalcule les positions. Un hachage de table rapide n’est pas un mécanisme cryptographique pour protéger des secrets."
  ],
  steps:["1. Choisis une clé stable, par exemple le nom normalisé d’une fiche.","2. Calcule un hachage déterministe : une même clé doit conduire au même nombre pendant l’usage de la table.","3. Réduis ce nombre à un compartiment valide en fonction de la capacité.","4. Résous une collision avec la stratégie choisie, puis compare les clés pour confirmer la bonne entrée.","5. Surveille le facteur de charge et agrandis la table quand les compartiments deviennent trop encombrés."],
  flow:"clé → fonction de hachage → indice de compartiment\\n                              │\\n                              ▼\\n                    compartiment occupé ?\\n                     ├─ non → insérer / absent\\n                     └─ oui → comparer clés\\n                               ├─ égale → entrée trouvée\\n                               └─ différente → résoudre collision",
  expected:"La fonction hacher_texte produit un nombre pour le nom; la capacité et la stratégie de collision déterminent ensuite l’emplacement exact.",
  check:{q:"Deux noms différents donnent-ils nécessairement deux compartiments différents ?",a:"Non. Une collision peut envoyer deux clés distinctes au même compartiment; il faut comparer les clés pour retrouver la bonne entrée."}
 },
 "arbres":{
  prerequisites:"Comprendre une structure qui contient des pointeurs vers d’autres structures et savoir comparer des valeurs.",
  deep:[
   "Un arbre décrit une hiérarchie. Dans un arbre binaire, chaque nœud a au maximum deux enfants. Un arbre de recherche binaire impose une règle d’ordre : les petites valeurs sont à gauche et les grandes à droite. Cette règle transforme chaque comparaison en choix d’un seul sous-arbre.",
   "La hauteur, et non seulement le nombre de nœuds, détermine le coût d’une recherche. Si l’arbre reste équilibré, sa hauteur croît comme log n; si chaque insertion ajoute toujours un enfant du même côté, il devient une chaîne et la recherche se rapproche d’un parcours linéaire. Les versions autoéquilibrées ajoutent des rotations et des invariants."
  ],
  steps:["1. Pars de la racine; si elle est NULL, l’arbre est vide.","2. Compare la cible à la valeur du nœud courant.","3. Si elles sont égales, la recherche a réussi; sinon suis gauche ou droite selon la règle d’ordre.","4. Répète jusqu’à trouver la valeur ou atteindre NULL.","5. Quand l’arbre n’est plus utilisé, libère les sous-arbres en respectant leur durée de vie."],
  flow:"racine → comparer cible et valeur\\n          ├─ égale → trouvée\\n          ├─ plus petite → enfant gauche → comparer à nouveau\\n          ├─ plus grande → enfant droit → comparer à nouveau\\n          └─ enfant NULL → absente",
  expected:"Pour la cible 18, la recherche compare à la racine 15, suit à droite, puis trouve 18 dans le sous-arbre.",
  check:{q:"Un arbre avec un seul enfant à chaque niveau garantit-il une recherche en O(log n) ?",a:"Non. S’il est dégénéré en chaîne, sa hauteur est proportionnelle au nombre de nœuds et la recherche peut coûter O(n)."}
 }

,
 "tri":{
  prerequisites:"Connaître les tableaux, les indices et les comparaisons entre deux valeurs.",
  deep:[
   "Trier signifie réorganiser des éléments selon un ordre déterminé, sans perdre ni dupliquer les valeurs. Il faut aussi décider comment traiter les éléments égaux : un tri stable garde leur ordre d’origine, ce qui compte quand on trie des fiches selon un champ tout en conservant un classement secondaire.",
   "Le tri par insertion conserve un préfixe déjà ordonné. Pour chaque nouvel élément, il décale les valeurs plus grandes vers la droite puis insère l’élément dans le trou. Il effectue O(n²) comparaisons dans le pire cas, mais fonctionne très bien sur de petits tableaux et devient rapide si les données sont presque triées. Fusion et quicksort gèrent généralement mieux les grandes entrées, avec leurs propres compromis de mémoire et de pire cas."
  ],
  steps:["1. Considère le premier élément comme une zone triée d’un seul élément.","2. Prends la valeur suivante dans une variable temporaire pour ne pas la perdre lors des décalages.","3. Décale à droite chaque élément de la zone triée qui est plus grand que la valeur retenue.","4. Insère la valeur dans la première case libre; le préfixe est maintenant un élément plus long et reste trié.","5. Recommence jusqu’à la fin du tableau; vérifie ensuite ordre, longueur et conservation des valeurs."],
  flow:"préfixe trié | valeur à insérer\\n        │             │\\n        ▼             ▼\\ncomparer de droite à gauche\\n        │\\n        ├─ précédent plus grand → décaler → comparer le précédent\\n        └─ précédent ≤ valeur → insérer dans la case libre\\n                              │\\n                              ▼\\n                    préfixe trié agrandi",
  expected:"Avec la séquence illustrée [3, 8, 12, 6, 10], l’insertion de 6 décale 12 puis 8 et donne [3, 6, 8, 12, 10].",
  check:{q:"Pourquoi conserver la valeur courante dans une variable avant de décaler les cases ?",a:"Les décalages écrivent par-dessus des cases. La copie temporaire préserve la valeur que l’on doit insérer ensuite."}
 },
 "complexite":{
  prerequisites:"Savoir lire des boucles simples et compter le nombre d’éléments d’une entrée.",
  deep:[
   "Big O décrit une famille de croissance quand la taille n augmente; ce n’est ni le nombre exact d’instructions ni une durée en secondes. On supprime les constantes et les termes moins importants : 3n + 10 devient O(n), tandis que n² + n devient O(n²). Cette abstraction aide à repérer une approche qui deviendrait trop coûteuse pour une grande entrée.",
   "Il faut préciser ce que l’on compte. La complexité temporelle mesure le travail; la complexité spatiale mesure la mémoire supplémentaire. On peut aussi distinguer meilleur cas, cas moyen et pire cas. Une opération O(1) répétée dans une boucle de n tours devient O(n); deux boucles imbriquées ne donnent O(n²) que si chacune peut réellement effectuer n tours."
  ],
  steps:["1. Définis la taille d’entrée n : nombre de notes, de nœuds, ou longueur d’un tableau.","2. Identifie l’opération dominante : comparaison, accès, copie, appel récursif ou allocation.","3. Compte combien de fois elle se répète quand n grandit; sépare les boucles séquentielles des boucles imbriquées.","4. Garde le terme dominant et retire les constantes pour obtenir la classe Big O.","5. Décris aussi la mémoire supplémentaire et précise le cas analysé lorsque le comportement varie selon les données."],
  flow:"taille d’entrée n\\n      │\\n      ▼\\ncompter l’opération dominante\\n      │\\n      ├─ nombre fixe de fois → O(1)\\n      ├─ moitié restante à chaque étape → O(log n)\\n      ├─ une visite par élément → O(n)\\n      ├─ niveaux × visite complète → O(n log n)\\n      └─ chaque élément comparé à chaque autre → O(n²)",
  expected:"La fonction premier prend un accès direct O(1); somme parcourt n valeurs O(n); comparer_tous examine toutes les paires et effectue O(n²) comparaisons.",
  check:{q:"Une boucle externe de n tours contient une boucle interne de 3 tours fixes. Quelle est la croissance ?",a:"O(n), pas O(n²) : le travail intérieur est borné par 3, donc le total est environ 3n et la constante disparaît."}
 }
};

