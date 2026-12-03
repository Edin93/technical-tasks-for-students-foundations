window.COURSE_FLOWCHARTS = {
  "gcc": {
    walkthrough: "GCC enchaîne plusieurs transformations. Une erreur de syntaxe apparaît avant la création de l’exécutable; une erreur d’édition de liens indique plutôt qu’une fonction ou bibliothèque attendue n’a pas été trouvée. Une compilation réussie produit un fichier que l’on doit ensuite lancer séparément.",
    diagram: `flowchart TD
      start([Fichier source C]) --> prep[Développer les inclusions]
      prep --> compile[Compiler le code C]
      compile --> asm[Assembler le code objet]
      asm --> link[Relier les fichiers et bibliothèques]
      link --> ok{Construction réussie ?}
      ok -- Non --> error[/Lire le message et corriger le code/]
      error --> compile
      ok -- Oui --> exe([Exécutable créé])
      exe --> run[/Lancer le programme/]
      run --> stop([Fin])`
  },
  "langage-c": {
    walkthrough: "Le code source est d’abord vérifié et transformé par le compilateur. Seul un programme construit sans erreur peut être lancé; il démarre alors à main. Ce schéma aide à séparer ce qui se passe avant l’exécution de ce qui se passe pendant l’exécution.",
    diagram: `flowchart TD
      start([Écrire le code C]) --> syntax[Décrire les données et les instructions]
      syntax --> compile[Compiler pour la plateforme]
      compile --> valid{Le code compile ?}
      valid -- Non --> fix[/Lire les diagnostics puis corriger/]
      fix --> compile
      valid -- Oui --> exe([Exécutable produit])
      exe --> main[Exécution à partir de main]
      main --> result[/Afficher ou enregistrer un résultat/]
      result --> stop([Fin])`
  },
  "variables": {
    walkthrough: "Une variable garde un état qui peut évoluer. Le programme lit d’abord les valeurs initiales, calcule une nouvelle valeur, puis l’affectation remplace l’ancien contenu. Dans l’exemple du partage, le calcul et la mise à jour sont deux opérations distinctes.",
    diagram: `flowchart TD
      start([Début]) --> init[Initialiser les variables]
      init --> read[/Lire les valeurs nommées/]
      read --> calc[Calculer la part à distribuer]
      calc --> assign[Mettre à jour la quantité restante]
      assign --> output[/Afficher les deux résultats/]
      output --> stop([Fin])`
  },
  "constantes": {
    walkthrough: "La décision porte sur le rôle de la valeur. Si elle doit être protégée dans le programme, on choisit un objet qualifié const; si le nom sert à une substitution connue avant la compilation, une macro peut convenir. Ce sont deux mécanismes différents, même si les deux donnent un nom à une valeur.",
    diagram: `flowchart TD
      start([Besoin de nommer une valeur]) --> choice{À quel moment et comment l’utiliser ?}
      choice -- Valeur typée protégée --> object[Initialiser un objet const]
      choice -- Substitution de compilation --> macro[Définir une macro sans point-virgule]
      object --> use[Lire la valeur sans la réaffecter]
      macro --> expand[Le préprocesseur remplace le nom]
      use --> stop([Suite du programme])
      expand --> stop`
  },
  "types-tableaux": {
    walkthrough: "On choisit d’abord le type qui décrit une valeur seule, puis une collection si plusieurs valeurs de même nature sont nécessaires. Dans un tableau, les indices commencent à zéro. Un tableau à deux dimensions ajoute un indice de rangée et un indice de colonne; chaque accès doit rester sous la taille déclarée.",
    diagram: `flowchart TD
      start([Décrire une donnée]) --> one{Une seule valeur ?}
      one -- Oui --> scalar{Entier ou caractère ?}
      scalar -- Entier --> integer[Choisir int]
      scalar -- Caractère --> character[Choisir char]
      one -- Non --> collection{Collection de même type ?}
      collection -- Oui --> dimension{Combien d’axes ?}
      dimension -- Un --> array1[Déclarer un tableau 1D]
      dimension -- Deux --> array2[Déclarer rangées et colonnes]
      array1 --> index[Utiliser un indice de 0 à taille moins 1]
      array2 --> bounds[Vérifier les deux indices]
      integer --> stop([Accéder à la valeur])
      character --> stop
      index --> stop
      bounds --> stop`
  },
  "boucles": {
    walkthrough: "for, while et do while répètent un bloc, mais n’organisent pas le test au même endroit. for rassemble initialisation, condition et mise à jour dans son en-tête; while teste avant chaque tour; do while exécute d’abord le corps, donc celui-ci arrive au moins une fois. Dans les deux boucles pré-testées, une condition fausse dès le départ signifie zéro tour.",
    diagram: `flowchart TD
      start([Choisir une répétition]) --> once{Le corps doit-il tourner au moins une fois ?}
      once -- Oui, do while --> doBody[Exécuter le corps]
      doBody --> doTest{Condition do while vraie ?}
      doTest -- Oui --> doBody
      doTest -- Non --> stop([Continuer après la boucle])
      once -- Non --> known{Le nombre de tours est-il connu ?}
      known -- Oui, for --> init[Initialiser le compteur]
      init --> forTest{Condition for vraie ?}
      forTest -- Oui --> forBody[Exécuter le corps]
      forBody --> increment[Mettre à jour le compteur]
      increment --> forTest
      forTest -- Non --> stop
      known -- Non, while --> whileTest{Condition while vraie ?}
      whileTest -- Oui --> whileBody[Exécuter le corps]
      whileBody --> update[Mettre à jour l’état]
      update --> whileTest
      whileTest -- Non --> stop`
  },
  "conditions": {
    walkthrough: "Une chaîne if / else if / else choisit au plus une branche : dès qu’un test réussit, les tests suivants sont ignorés. Avec plusieurs if indépendants, chacun est évalué et plusieurs blocs peuvent donc s’exécuter pendant le même passage.",
    diagram: `flowchart TD
      start([Évaluer l’état du rover]) --> battery{Batterie inférieure à 20 ?}
      battery -- Oui --> recharge[/Afficher le rappel de recharge/]
      battery -- Non --> weather{Est-ce qu’il pleut ?}
      recharge --> weather
      weather -- Oui --> umbrella[/Déployer le parapluie/]
      weather -- Non --> folded[/Garder le parapluie plié/]
      umbrella --> stop([Fin])
      folded --> stop`
  },
  "switch": {
    walkthrough: "switch évalue son expression une fois, puis commence au case correspondant. Chaque case est une étiquette à l’intérieur du même bloc; sans break, l’exécution peut continuer dans le case suivant. Le chemin default reçoit toute valeur qui n’a pas de case correspondant.",
    diagram: `flowchart TD
      start([Recevoir le choix du menu]) --> eval[Évaluer l’expression une fois]
      eval --> match{Quel case correspond ?}
      match -- case 1 --> one[/Afficher la carte/]
      match -- case 2 --> two[/Afficher la boussole/]
      match -- Aucun --> fallback[/Afficher une aide par défaut/]
      one --> break1{Le case 1 contient break ?}
      break1 -- Oui --> stop([Continuer après le switch])
      break1 -- Non, fall-through --> two
      two --> leave[break quitte le switch]
      fallback --> leave
      leave --> stop`
  },
  "ruptures": {
    walkthrough: "Dans la boucle, continue ignore le traitement restant pour la mesure courante, puis reprend au prochain tour. break quitte immédiatement la boucle englobante. Dans un switch placé dans une boucle, break ne quitte que le switch : le programme reprend après le switch et la boucle continue. Le schéma distingue ces deux cibles.",
    diagram: `flowchart TD
      start([Début du tour de boucle]) --> missing{Mesure égale à la sentinelle ?}
      missing -- Oui --> next[continue saute au prochain tour]
      missing -- Non --> menu[Évaluer le code dans switch]
      menu -- Code information --> info[/Afficher le détail/]
      info --> leaveSwitch[break quitte seulement le switch]
      leaveSwitch --> afterSwitch[Reprendre après le switch dans la boucle]
      afterSwitch --> next
      menu -- Code normal --> process[Traiter la mesure]
      process --> danger{Mesure au dessus du seuil ?}
      danger -- Non --> next
      danger -- Oui --> alert[/Afficher une alerte/]
      alert --> leaveLoop[break quitte la boucle englobante]
      next --> start
      leaveLoop --> stop([Suite après la boucle])`
  },
  "fonctions": {
    walkthrough: "Le prototype annonce à l’avance le contrat de la fonction : nom, paramètres et type de retour. À l’appel, les arguments sont évalués et transmis par valeur. La fonction réalise son travail, puis renvoie une valeur avec return ou termine sans résultat si son type est void.",
    diagram: `flowchart TD
      start([Programme appelant]) --> proto[Compiler avec le prototype visible]
      proto --> call[/Appeler avec des arguments/]
      call --> copy[Copier les arguments dans les paramètres]
      copy --> body[Exécuter le corps de la fonction]
      body --> result{La fonction renvoie une valeur ?}
      result -- Oui --> return[return transmet le résultat]
      result -- Non, fonction void --> done[Terminer sans résultat]
      return --> resume[Reprendre après l’appel]
      done --> resume
      resume --> stop([Continuer le programme])`
  },
  "pointeurs": {
    walkthrough: "L’adresse et la valeur sont distinctes : p contient l’adresse de score, tandis que *p désigne l’entier à cette adresse. Pour modifier une variable de l’appelant, une fonction reçoit son adresse dans un paramètre pointeur. Le programme doit vérifier que le pointeur n’est pas NULL et respecter le contrat qui garantit que l’objet pointé existe encore; C ne détecte pas automatiquement un pointeur pendant.",
    diagram: `flowchart TD
      start([Créer un entier score]) --> address[Obtenir son adresse avec &]
      address --> pointer[Stocker cette adresse dans int pointeur]
      pointer --> valid{Pointeur non NULL et objet encore vivant ?}
      valid -- Non --> stop([Ne pas déréférencer])
      valid -- Oui --> deref[Utiliser *pointeur pour atteindre score]
      deref --> change[Lire ou modifier l’entier visé]
      change --> stop2([Poursuivre le programme])`
  },
  "structures": {
    walkthrough: "La définition de struct décrit une fiche, mais ne crée pas encore de fiche particulière. La déclaration d’une variable crée ensuite une instance avec ses propres champs. On utilise le point avec une variable et la flèche avec un pointeur vers une structure.",
    diagram: `flowchart TD
      start([Décrire une entité]) --> define[Définir struct avec des champs typés]
      define --> alias{Créer un alias typedef ?}
      alias -- Oui --> typedef[Nommer le type plus simplement]
      alias -- Non --> declare[Déclarer une variable struct]
      typedef --> declare
      declare --> access{Quel type de référence ?}
      access -- Variable --> dot[Accéder au champ avec le point]
      access -- Pointeur --> arrow[Accéder au champ avec la flèche]
      dot --> stop([Lire ou modifier le champ])
      arrow --> stop`
  },
  "allocation": {
    walkthrough: "Une allocation réussie renvoie une adresse; un échec renvoie NULL. Après realloc, l’ancienne adresse ne doit être remplacée qu’une fois la réussite confirmée dans un pointeur temporaire. Chaque zone obtenue doit être libérée exactement une fois après son dernier usage.",
    diagram: `flowchart TD
      start([Calculer le nombre d’octets]) --> allocate{malloc ou calloc réussit ?}
      allocate -- Non --> fail[/Gérer l’échec NULL/]
      allocate -- Oui --> init[Initialiser les éléments nécessaires]
      init --> use[/Utiliser seulement les indices valides/]
      use --> grow{Faut-il changer la taille ?}
      grow -- Oui --> temp[Recevoir realloc dans un pointeur temporaire]
      temp --> resized{Nouvelle allocation réussie ?}
      resized -- Non --> keep[Garder l’ancienne adresse]
      resized -- Oui --> adopt[Adopter la nouvelle adresse]
      keep --> free[Libérer la zone une seule fois]
      adopt --> free
      grow -- Non --> free
      fail --> stop([Fin avec traitement de l’échec])
      free --> stop2([Ne plus utiliser la zone])`
  },
  "pointeurs-fonction": {
    walkthrough: "Un pointeur de fonction contient l’adresse d’une fonction compatible avec sa signature; il peut ensuite être appelé comme une fonction. Un tableau de pointeurs ajoute un choix par indice. Il faut vérifier que l’indice est dans les limites avant d’appeler l’entrée correspondante.",
    diagram: `flowchart TD
      start([Choisir une opération]) --> kind{Combien de fonctions ?}
      kind -- Une --> single[Vérifier la signature du pointeur]
      single --> callone[/Appeler le pointeur avec les arguments/]
      kind -- Plusieurs --> index[Choisir un indice du tableau]
      index --> valid{Indice valide ?}
      valid -- Non --> error[/Signaler un choix invalide/]
      valid -- Oui --> calltable[/Appeler le pointeur du tableau/]
      callone --> stop([Recevoir le résultat])
      error --> stop2([Ne pas appeler])
      calltable --> stop`
  },
  "variadiques": {
    walkthrough: "L’ellipse ne dit pas combien d’arguments suivent ni quels sont leurs types. Le contrat de cette fonction utilise un compteur fixe. La boucle lit exactement ce nombre de valeurs avec va_arg, puis va_end termine toujours le parcours.",
    diagram: `flowchart TD
      start([Appeler avec un compteur]) --> setup[Initialiser va_list avec va_start]
      setup --> test{Des valeurs restent à lire ?}
      test -- Oui --> read[Lire un argument avec le type convenu]
      read --> total[Ajouter la valeur et décrémenter le compteur]
      total --> test
      test -- Non --> close[Appeler va_end]
      close --> output[/Renvoyer le total/]
      output --> stop([Fin de la fonction])`
  },
  "arguments": {
    walkthrough: "argc inclut argv[0], le nom du programme; les arguments fournis par la personne commencent à argv[1]. Avant de lire un indice, compare-le à argc. Les arguments restent du texte : une conversion numérique doit aussi vérifier que toute la chaîne représente un nombre valide.",
    diagram: `flowchart TD
      start([Lancer le programme]) --> receive[/Recevoir argc et argv/]
      receive --> enough{argc contient-il l’argument requis ?}
      enough -- Non --> usage[/Afficher le mode d’emploi/]
      enough -- Oui --> read[Lire le texte dans argv]
      read --> numeric{Le texte doit-il devenir un nombre ?}
      numeric -- Non --> use[Utiliser le texte comme chaîne]
      numeric -- Oui --> convert[Convertir avec strtol]
      convert --> valid{Conversion complète et valide ?}
      valid -- Non --> error[/Afficher une erreur d’argument/]
      valid -- Oui --> use
      usage --> stop([Fin])
      error --> stop
      use --> stop`
  },
  "valgrind": {
    walkthrough: "Memcheck observe les accès qui se produisent pendant une exécution choisie. On suit d’abord le premier accès invalide, car une seule écriture hors limites peut produire plusieurs symptômes. Une exécution sans rapport d’erreur ne prouve pas que tous les chemins du programme sont sûrs.",
    diagram: `flowchart TD
      start([Compiler avec les informations -g]) --> run[/Exécuter des scénarios sous Valgrind/]
      run --> report{Un rapport apparaît ?}
      report -- Lecture ou écriture invalide --> bounds[Corriger l’indice ou la durée de vie]
      report -- Valeur non initialisée --> init[Suivre la valeur jusqu’à son initialisation]
      report -- Mémoire perdue --> leak[Relier allocation et libération]
      bounds --> fix[Corriger puis recompiler]
      init --> fix
      leak --> fix
      fix --> run
      report -- Aucun rapport observé --> limit[Rejouer les autres chemins pertinents]
      limit --> stop([Poursuivre l’analyse])`
  },
  "gdb": {
    walkthrough: "Un point d’arrêt fige le programme avant la ligne suspecte. print observe l’état à cet instant; next avance sans entrer dans l’appel et step y entre. Quand l’état ne correspond pas à l’hypothèse, on remonte la pile avec backtrace pour retrouver le chemin d’appel.",
    diagram: `flowchart TD
      start([Reproduire le problème]) --> compile[Compiler avec -g et -O0]
      compile --> breakpoint[Poser un point d’arrêt avant la zone suspecte]
      breakpoint --> run[/Lancer le programme dans GDB/]
      run --> inspect[Observer les variables avec print]
      inspect --> cause{La cause est-elle comprise ?}
      cause -- Non --> step[Avancer avec next ou entrer avec step]
      step --> stack[Examiner backtrace si nécessaire]
      stack --> inspect
      cause -- Oui --> fix[Corriger le code]
      fix --> rerun[/Rejouer le même scénario/]
      rerun --> stop([Vérifier le résultat])`
  },
  "tableaux": {
    walkthrough: "Les boucles suivent les dimensions de gauche à droite : couche, rangée, colonne. La boucle la plus intérieure fait varier la dernière dimension. Le test doit comparer chaque indice à sa propre taille; ainsi, un tableau tab[2][3][4] possède 2 × 3 × 4 cases et aucun indice valide n’atteint sa taille.",
    diagram: `flowchart TD
      start([Déterminer les dimensions]) --> dimension{Combien d’axes ?}
      dimension -- Un --> one[Choisir un indice i]
      dimension -- Deux --> two[Choisir rangée puis colonne]
      dimension -- Trois --> three[Choisir couche puis rangée puis colonne]
      one --> bound1{i inférieur à la longueur ?}
      bound1 -- Oui --> access1[/Lire ou écrire tab i/]
      bound1 -- Non --> end1([Fin du parcours])
      two --> bound2[Vérifier rangée et colonne]
      three --> bound3[Vérifier couche, rangée et colonne]
      bound2 --> loops2[Avancer les deux boucles imbriquées]
      bound3 --> loops3[Avancer les trois boucles imbriquées]
      access1 --> end1
      loops2 --> end1
      loops3 --> end1`
  },
  "listes": {
    walkthrough: "On commence à la tête puis on suit un maillon à la fois. Dans une liste simplement chaînée, NULL marque naturellement la fin; dans une liste circulaire, le parcours doit s’arrêter quand il revient au point de départ. Le pointeur vers le maillon suivant doit être sauvegardé avant de libérer un maillon.",
    diagram: `flowchart TD
      start([Commencer à la tête]) --> empty{Le pointeur courant est-il valide ?}
      empty -- Non --> stop([Liste vide ou fin atteinte])
      empty -- Oui --> visit[/Lire la valeur du maillon/]
      visit --> save[Conserver le lien suivant]
      save --> circular{La liste est-elle circulaire ?}
      circular -- Non --> next[Avancer vers le lien suivant]
      circular -- Oui --> origin{Retour au maillon de départ ?}
      origin -- Oui --> stop
      origin -- Non --> next
      next --> empty`
  },
  "hash-tables": {
    walkthrough: "La fonction de hachage transforme une clé en indice de compartiment. Plusieurs clés peuvent tomber dans le même compartiment : on compare donc la clé recherchée aux clés réellement stockées. Une correspondance exacte est nécessaire avant de renvoyer une valeur.",
    diagram: `flowchart TD
      start([Recevoir une clé]) --> hash[Calculer son indice de hachage]
      hash --> bucket[Accéder au compartiment correspondant]
      bucket --> candidate{Une entrée correspond exactement à la clé ?}
      candidate -- Oui --> found[/Renvoyer la valeur associée/]
      candidate -- Non, collision --> next[Examiner l’entrée suivante]
      next --> candidate
      candidate -- Aucune entrée restante --> insert[Insérer ou signaler une clé absente]
      found --> stop([Fin])
      insert --> stop`
  },
  "arbres": {
    walkthrough: "Dans un arbre binaire de recherche, chaque comparaison décide si la recherche continue à gauche ou à droite. Elle s’arrête quand la valeur est trouvée ou quand le lien choisi vaut NULL. Cette logique suppose que les valeurs ont été rangées selon la même règle lors des insertions.",
    diagram: `flowchart TD
      start([Commencer à la racine]) --> empty{Le nœud courant existe ?}
      empty -- Non --> missing[/Valeur absente/]
      empty -- Oui --> compare{Valeur égale à la cible ?}
      compare -- Oui --> found[/Valeur trouvée/]
      compare -- Non, cible plus petite --> left[Suivre le lien gauche]
      compare -- Non, cible plus grande --> right[Suivre le lien droit]
      left --> empty
      right --> empty
      missing --> stop([Fin])
      found --> stop`
  },
  "tri": {
    walkthrough: "Le tri à bulles compare des voisins. Si deux valeurs sont dans le mauvais ordre, on les échange; sinon on les garde. Après un passage complet, la plus grande valeur examinée a rejoint la fin. On recommence en réduisant la zone à vérifier, jusqu’à ce qu’aucun échange ne soit nécessaire.",
    diagram: `flowchart TD
      start([Commencer le tri]) --> pass[Commencer un passage sur la zone active]
      pass --> pair[Comparer deux cases voisines]
      pair --> order{Sont-elles dans le bon ordre ?}
      order -- Non --> swap[Échanger les deux valeurs]
      order -- Oui --> advance[Passer à la paire suivante]
      swap --> advance
      advance --> more{D’autres paires restent ?}
      more -- Oui --> pair
      more -- Non --> changed{Un échange a eu lieu ?}
      changed -- Oui --> shrink[Réduire la zone active]
      shrink --> pass
      changed -- Non --> stop([Tableau trié])`
  },
  "complexite": {
    walkthrough: "On observe combien de fois le travail élémentaire se répète quand la taille n grandit. Une boucle simple parcourt généralement n éléments; deux boucles imbriquées peuvent visiter environ n × n couples. Une division répétée de la zone par deux croît plus lentement. Big O décrit cet ordre de croissance, pas le nombre exact de secondes sur une machine donnée.",
    diagram: `flowchart TD
      start([Décrire la taille d’entrée n]) --> count[Compter les opérations dominantes]
      count --> pattern{Quelle répétition observe-t-on ?}
      pattern -- Aucune, nombre fixe --> constant[Ordre constant O 1]
      pattern -- Une visite complète --> linear[Ordre linéaire O n]
      pattern -- Boucles imbriquées --> square[Ordre quadratique O n au carré]
      pattern -- Réduction par deux --> log[Ordre logarithmique O log n]
      constant --> compare[Comparer la croissance quand n augmente]
      linear --> compare
      square --> compare
      log --> compare
      compare --> stop([Estimer le coût dominant])`
  }
};
