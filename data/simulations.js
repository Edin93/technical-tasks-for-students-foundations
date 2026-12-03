window.COURSE_LABS = (function () {
  function frame(line, phase, label, detail, state, result, visual) {
    return { line: line, phase: phase, label: label, detail: detail, state: state, result: result || "", visual: visual || null };
  }
  function demo(title, context, code, steps) { return { title: title, context: context, code: code, language: String(code).indexOf("gcc ") === 0 ? "terminal" : "c", steps: steps }; }
  function fields(title, pairs, active) { return { type: "fields", title: title, items: pairs, highlight: active == null ? 0 : active }; }
  function cells(title, values, active, labels) {
    return { type: "cells", title: title, items: values.map(function (v) { return String(v); }), labels: labels || values.map(function (_v, i) { return "case " + i; }), highlight: active == null ? 0 : active };
  }
  function branches(title, pairs, active) { return { type: "branches", title: title, items: pairs, highlight: active == null ? 0 : active }; }
  function loopDemo(kind) {
    var code = kind === "for"
      ? "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 10; i++) {\n        printf(\"%d \", i);\n    }\n    putchar('\\n');\n    return 0;\n}"
      : kind === "while"
        ? "#include <stdio.h>\n\nint main(void) {\n    int i = 1;\n    while (i <= 10) {\n        printf(\"%d \", i);\n        i++;\n    }\n    putchar('\\n');\n    return 0;\n}"
        : "#include <stdio.h>\n\nint main(void) {\n    int i = 1;\n    do {\n        printf(\"%d \", i);\n        i++;\n    } while (i <= 10);\n    putchar('\\n');\n    return 0;\n}";
    var initLine = kind === "for" ? 4 : 4;
    var testLine = kind === "for" ? 4 : kind === "while" ? 5 : 8;
    var bodyLine = kind === "for" ? 5 : kind === "while" ? 6 : 6;
    var incLine = kind === "for" ? 4 : kind === "while" ? 7 : 7;
    var outputLine = kind === "for" ? 7 : 9;
    var returnLine = kind === "for" ? 8 : 10;
    var steps = [];
    var printed = [];
    function visual(i) { return cells("Les dix valeurs de la boucle", [1,2,3,4,5,6,7,8,9,10], i - 1, ["tour 1","tour 2","tour 3","tour 4","tour 5","tour 6","tour 7","tour 8","tour 9","tour 10"]); }
    if (kind !== "for") steps.push(frame(initLine, "Initialiser", "Initialisation", "La variable i reçoit sa première valeur avant le premier test.", "i = 1", "Aucune valeur affichée.", visual(1)));
    else steps.push(frame(initLine, "Initialiser", "Initialisation de for", "La première partie de for s’exécute une fois : i reçoit 1.", "i = 1", "Aucune valeur affichée.", visual(1)));
    for (var i = 1; i <= 10; i++) {
      steps.push(frame(testLine, "Tester", "Test du tour " + i, "Le programme vérifie i <= 10. Pour i = " + i + ", la réponse est vraie; le corps va s’exécuter.", "i = " + i + " · condition vraie", printed.length ? "Sortie : " + printed.join(" ") : "Aucune valeur affichée.", visual(i)));
      printed.push(i);
      steps.push(frame(bodyLine, "Exécuter le corps", "Afficher " + i, "printf écrit la valeur actuelle de i. La boucle ne passe pas encore au tour suivant.", "i = " + i + " · " + printed.length + " valeur(s) affichée(s)", "Sortie : " + printed.join(" "), visual(i)));
      if (i < 10) steps.push(frame(incLine, "Mettre à jour", "Préparer le tour suivant", kind === "for" ? "La troisième partie de for augmente i après le corps." : "i++ augmente i; le test sera refait ensuite.", "i passe de " + i + " à " + (i + 1), "Sortie : " + printed.join(" "), visual(i)));
      else steps.push(frame(incLine, "Mettre à jour", "Dernière mise à jour", kind === "for" ? "Après l’affichage de 10, i est quand même augmenté avant le test final." : "Après l’affichage de 10, i est augmenté avant le dernier test.", "i passe de 10 à 11", "Sortie : " + printed.join(" "), visual(i)));
    }
    steps.push(frame(testLine, "Tester", "Test final", "Le programme teste encore i <= 10. Avec i = 11, la réponse est fausse : aucun nouveau tour ne commence.", "i = 11 · condition fausse", "Sortie : " + printed.join(" "), visual(10)));
    steps.push(frame(outputLine, "Terminer", "Fin de ligne", "putchar ajoute le retour à la ligne après les dix nombres.", "La boucle est terminée.", "Sortie complète :\n" + printed.join(" "), visual(10)));
    steps.push(frame(returnLine, "Terminer", "Retour de main", "main retourne 0 au système pour signaler une fin normale.", "Le programme est terminé.", "Sortie complète :\n" + printed.join(" "), visual(10)));
    return demo("Boucle " + kind + " : afficher de 1 à 10", "Nous voulons afficher les dix nombres dans l’ordre. Avance instruction par instruction : chaque test, affichage et mise à jour possède sa propre étape, y compris le test final qui arrête la boucle.", code, steps);
  }
  function arrayTrace(values, code, title, context, valueLine, outputPrefix) {
    var steps = [];
    var output = [];
    var n = values.length;
    steps.push(frame(3, "Préparer", "Créer le tableau", "Les valeurs sont rangées dans des cases numérotées à partir de zéro.", "tableau de " + n + " entiers · indice valide : 0 à " + (n - 1), "Aucune valeur affichée.", cells("Cases du tableau", values, 0)));
    steps.push(frame(5, "Initialiser", "Commencer à l’indice 0", "i reçoit 0 : la première case est tableau[0].", "i = 0", "Aucune valeur affichée.", cells("Cases du tableau", values, 0)));
    for (var i = 0; i < n; i++) {
      steps.push(frame(5, "Tester", "Vérifier l’indice " + i, "On vérifie i < " + n + ". La condition est vraie, donc tableau[i] est dans les limites.", "i = " + i + " · condition vraie", output.length ? outputPrefix + output.join(" ") : "Aucune valeur affichée.", cells("Cases du tableau", values, i)));
      output.push(String(values[i]));
      steps.push(frame(valueLine - 1, "Lire et afficher", "Lire tableau[" + i + "]", "L’expression tableau[i] lit la case d’indice " + i + ", puis printf l’ajoute à la sortie.", "i = " + i + " · valeur lue = " + values[i], outputPrefix + output.join(" "), cells("Cases du tableau", values, i)));
      steps.push(frame(5, "Avancer", "Passer à l’indice suivant", "i++ prépare la case suivante sans modifier les valeurs du tableau.", "i passe à " + (i + 1), outputPrefix + output.join(" "), cells("Cases du tableau", values, Math.min(i + 1, n - 1))));
    }
    steps.push(frame(5, "Tester", "Vérification finale", "i vaut " + n + ". La condition i < " + n + " est fausse; le programme n’essaie jamais de lire tableau[" + n + "].", "i = " + n + " · condition fausse · sortie de boucle", outputPrefix + output.join(" "), cells("Dernière case valide", values, n - 1)));
    steps.push(frame(8, "Terminer", "Afficher le résultat", "La boucle est finie. Le retour à la ligne ferme proprement la sortie.", "Tous les éléments ont été visités une fois.", outputPrefix + output.join(" "), cells("Parcours terminé", values, n - 1)));
    return demo(title, context, code, steps);
  }
  function twoDimTrace() {
    var rows = [[2,4,6],[1,3,5]], steps = [], output = [], index = 0;
    var code = "#include <stdio.h>\n\nint main(void) {\n    int grille[2][3] = {{2, 4, 6}, {1, 3, 5}};\n    for (int ligne = 0; ligne < 2; ligne++) {\n        for (int colonne = 0; colonne < 3; colonne++) {\n            printf(\"%d \", grille[ligne][colonne]);\n        }\n        putchar('\\n');\n    }\n    return 0;\n}";
    steps.push(frame(4,"Préparer","Construire la grille","Deux rangées de trois colonnes sont initialisées.","2 rangées · 3 colonnes · lignes et colonnes commencent à 0","Aucune sortie.",{type:"matrix",title:"Grille 2 × 3",rows:rows,rowLabels:["ligne 0","ligne 1"],highlight:0}));
    for (var r = 0; r < 2; r++) {
      steps.push(frame(5,"Choisir une rangée","ligne = " + r,"La boucle extérieure choisit la rangée " + r + ". La boucle intérieure va parcourir ses colonnes.","ligne = " + r + " · colonne = 0",output.length ? "Sortie :\n" + output.map(function(a){return a.join(" ");}).join("\n") : "Aucune sortie.",{type:"matrix",title:"Cellule courante",rows:rows,rowLabels:["ligne 0","ligne 1"],highlight:r*3}));
      output[r] = [];
      for (var c = 0; c < 3; c++) {
        steps.push(frame(6,"Tester la colonne","colonne < 3 ?","colonne = " + c + " est dans les limites de la rangée " + r + ".","ligne = " + r + " · colonne = " + c + " · vrai",output.length ? "Sortie partielle :\n" + output.map(function(a){return a.join(" ");}).join("\n") : "Aucune sortie.",{type:"matrix",title:"La case lue est mise en évidence",rows:rows,rowLabels:["ligne 0","ligne 1"],highlight:index}));
        output[r].push(rows[r][c]);
        steps.push(frame(7,"Lire et afficher","grille["+r+"]["+c+"]","L’expression avec deux indices désigne une seule cellule : rangée " + r + ", colonne " + c + ".","valeur lue = " + rows[r][c],"Sortie partielle :\n" + output.map(function(a){return a.join(" ");}).join("\n"),{type:"matrix",title:"Cellule lue",rows:rows,rowLabels:["ligne 0","ligne 1"],highlight:index}));
        index++;
        steps.push(frame(6,"Avancer","colonne suivante","colonne augmente de 1. La rangée reste la même tant qu’il reste des colonnes.","ligne = " + r + " · prochaine colonne = " + c,"Sortie partielle :\n" + output.map(function(a){return a.join(" ");}).join("\n"),{type:"matrix",title:"Parcours de gauche à droite",rows:rows,rowLabels:["ligne 0","ligne 1"],highlight:Math.min(index,5)}));
      }
      steps.push(frame(8,"Fin de rangée","Passer à la ligne suivante","Après la dernière colonne, la boucle intérieure s’arrête et un retour à la ligne est affiché.","ligne " + r + " terminée", "Sortie :\n" + output.map(function(a){return a.join(" ");}).join("\n"),{type:"matrix",title:"Rangée terminée",rows:rows,rowLabels:["ligne 0","ligne 1"],highlight:Math.min(index-1,5)}));
    }
    steps.push(frame(10,"Terminer","Grille affichée","Les deux rangées ont été parcourues; aucune case n’a été lue hors limites.","2 rangées · 6 cellules traitées","Sortie complète :\n2 4 6\n1 3 5",{type:"matrix",title:"Grille terminée",rows:rows,rowLabels:["ligne 0","ligne 1"],highlight:5}));
    return demo("Lire une grille 2D", "Une petite carte contient deux rangées et trois colonnes. Observe les deux indices : la boucle extérieure garde la rangée courante, tandis que la boucle intérieure fait avancer la colonne.", code, steps);
  }
  function stringTrace() {
    var chars = ["M","A","R","S"], output = "", steps = [];
    var code = "#include <stdio.h>\n\nint main(void) {\n    char planete[] = \"MARS\";\n    int i = 0;\n    while (planete[i] != '\\0') {\n        putchar(planete[i]);\n        i++;\n    }\n    putchar('\\n');\n    return 0;\n}";
    steps.push(frame(4,"Créer","Initialiser le tableau","Le texte contient quatre lettres et un caractère nul final.","planete = {'M','A','R','S','\\0'}","Aucune sortie.",cells("Cases de la chaîne",["'M'","'A'","'R'","'S'","'\\0'"],0)));
    steps.push(frame(5,"Initialiser","Commencer à zéro","i désigne la première lettre.","i = 0","Aucune sortie.",cells("Indice courant",chars,0)));
    chars.forEach(function (ch,index) {
      steps.push(frame(6,"Tester","Caractère " + index,"planete[" + index + "] vaut '" + ch + "', donc ce n’est pas le terminateur.","i = " + index + " · condition vraie",output || "Aucune lettre affichée.",cells("Caractères visités",chars,index)));
      output += ch;
      steps.push(frame(7,"Afficher","Écrire la lettre " + ch,"putchar ajoute seulement le caractère courant à la sortie.","planete[" + index + "] = '" + ch + "'","Sortie : " + output,cells("Caractère affiché",chars,index)));
      steps.push(frame(8,"Avancer","Passer à l’indice " + (index+1),"i++ prépare le prochain test de la boucle.","i = " + (index+1),"Sortie : " + output,cells("Indice suivant",chars,Math.min(index+1,3))));
    });
    steps.push(frame(6,"Tester","Rencontrer le terminateur","planete[4] vaut '\\0'; le test est faux, et la boucle s’arrête sans afficher ce caractère.","i = 4 · fin de chaîne","Sortie : " + output,cells("Terminateur non affiché",["'M'","'A'","'R'","'S'","'\\0'"],4)));
    steps.push(frame(10,"Terminer","Ajouter le retour à la ligne","Le programme ferme la ligne après le parcours.","4 lettres traitées","Sortie complète :\nMARS",cells("Parcours terminé",chars,3)));
    return demo("Parcourir une chaîne jusqu’à '\\0'","La boucle examine chaque lettre du mot MARS. Une étape montre chaque test, affichage et incrément, puis le test qui rencontre le terminateur.",code,steps);
  }
  function threeDimTrace() {
    var cube = [[[18,20],[17,19]],[[22,23],[21,24]]], flat = [18,20,17,19,22,23,21,24], output = [], steps = [], cellIndex = 0;
    var labels = ["B0-E0-S0","B0-E0-S1","B0-E1-S0","B0-E1-S1","B1-E0-S0","B1-E0-S1","B1-E1-S0","B1-E1-S1"];
    var code = "#include <stdio.h>\nint main(void) {\n    int temperature[2][2][2] = {{{18,20},{17,19}},{{22,23},{21,24}}};\n    for (int bat = 0; bat < 2; bat++) {\n        for (int etage = 0; etage < 2; etage++) {\n            for (int salle = 0; salle < 2; salle++) {\n                printf(\"%d \", temperature[bat][etage][salle]);\n            }\n        }\n    }\n    return 0;\n}";
    steps.push(frame(3,"Préparer","Créer le volume","Le tableau possède deux bâtiments, deux étages par bâtiment et deux salles par étage.","dimensions = 2 × 2 × 2 · total = 8 cases","Aucune sortie.",cells("Volume 3D",flat,0,labels)));
    for (var b=0;b<2;b++) {
      steps.push(frame(4,"Choisir un bâtiment","bat = " + b,"La boucle extérieure sélectionne le bâtiment " + b + ".","bat = " + b,"Sortie : " + output.join(" "),cells("Températures",flat,Math.min(cellIndex,7),labels)));
      for (var e=0;e<2;e++) {
        steps.push(frame(5,"Choisir un étage","etage = " + e,"Dans ce bâtiment, la boucle suivante sélectionne l’étage " + e + ".","bat = " + b + " · etage = " + e,"Sortie : " + output.join(" "),cells("Températures",flat,Math.min(cellIndex,7),labels)));
        for (var s=0;s<2;s++) {
          var value=cube[b][e][s];
          steps.push(frame(6,"Tester la salle","salle < 2 ?","La salle " + s + " est dans les limites de l’étage courant.","bat="+b+" · etage="+e+" · salle="+s+" · vrai",output.length?"Sortie : "+output.join(" "):"Aucune valeur affichée.",cells("Case sélectionnée",flat,cellIndex,labels)));
          output.push(value);
          steps.push(frame(7,"Lire et afficher","Afficher temperature["+b+"]["+e+"]["+s+"]","Les trois indices désignent une seule case; printf ajoute sa température à la sortie.","valeur lue = "+value,"Sortie : "+output.join(" "),cells("Valeur lue",flat,cellIndex,labels)));
          cellIndex++;
          steps.push(frame(6,"Avancer","Passer à la salle suivante","La boucle intérieure prépare la salle suivante avant de refaire son test.","prochaine salle = "+(s+1),"Sortie : "+output.join(" "),cells("Parcours du volume",flat,Math.min(cellIndex,7),labels)));
        }
        steps.push(frame(6,"Terminer l’étage","Test de salle faux","salle vaut 2; la condition est fausse. L’étage courant est complet.","bat="+b+" · etage="+e+" · fin des salles","Sortie : "+output.join(" "),cells("Étage terminé",flat,Math.max(0,cellIndex-1),labels)));
      }
      steps.push(frame(5,"Terminer le bâtiment","Test d’étage faux","Les deux étages du bâtiment ont été parcourus; la boucle passe au prochain bâtiment ou s’arrête.","bat="+b+" · deux étages terminés","Sortie : "+output.join(" "),cells("Bâtiment terminé",flat,Math.max(0,cellIndex-1),labels)));
    }
    steps.push(frame(4,"Terminer","Test final de bâtiment","bat vaut 2 et la condition bat < 2 est fausse; les huit cases ont été visitées.","8 cellules parcourues · aucune lecture hors limites","Sortie complète : "+output.join(" "),cells("Volume parcouru",flat,7,labels)));
    return demo("Parcourir un volume 2 × 2 × 2","Pour comprendre les trois indices, imaginons deux bâtiments, deux étages et deux salles. La trace suit chacune des huit températures, les tests des boucles et leurs arrêts.",code,steps);
  }
  function linearComplexityTrace() {
    var steps=[], count=0, code="int operations = 0;\nfor (int i = 0; i < 4; i++) {\n    operations++;\n}";
    steps.push(frame(1,"Initialiser","Poser le compteur à zéro","Aucun élément n’a encore été traité.","operations = 0","0 opérations effectuées.",fields("Compteur",[["operations","0"],["i","pas encore initialisé"]],0)));
    steps.push(frame(2,"Initialiser","Début de for","La boucle initialise i à zéro avant son premier test.","i = 0 · n = 4","0 opérations effectuées.",cells("Quatre éléments",[1,2,3,4],0)));
    for (var i=0;i<4;i++) {
      steps.push(frame(2,"Tester","Test pour i = "+i,"i < 4 est vrai; une opération de travail va être comptée.","i = "+i+" · condition vraie","Opérations : "+count,cells("Éléments traités",[1,2,3,4],i)));
      count++;
      steps.push(frame(3,"Travailler","Traiter l’élément "+i,"Le corps s’exécute une fois et augmente operations.","operations = "+count,"Opérations : "+count,cells("Une opération par élément",[1,2,3,4],i)));
      steps.push(frame(2,"Avancer","Incrémenter i","Le compteur avance d’une position avant le test suivant.","i = "+(i+1),"Opérations : "+count,cells("Indice suivant",[1,2,3,4],Math.min(i+1,3))));
    }
    steps.push(frame(2,"Tester","Arrêter à i = 4","4 < 4 est faux; le corps ne s’exécute pas une cinquième fois.","i = 4 · condition fausse","4 opérations au total.",cells("Tous les éléments",[1,2,3,4],3)));
    return demo("Une boucle : quatre éléments, quatre opérations","Compter l’appel du corps donne une mesure simple du travail. Le visualisateur montre les quatre passages et le test qui arrête la boucle.",code,steps);
  }
  function quadraticComplexityTrace() {
    var steps=[], count=0, code="int operations = 0;\nfor (int ligne = 0; ligne < 4; ligne++) {\n    for (int colonne = 0; colonne < 4; colonne++) {\n        operations++;\n    }\n}";
    var cells16=Array.from({length:16},function(_v,i){return i+1;});
    steps.push(frame(1,"Initialiser","Poser le compteur à zéro","On compte une opération pour chaque paire (ligne, colonne).","operations = 0","0 opérations effectuées.",cells("Grille 4 × 4",cells16,0)));
    for (var r=0;r<4;r++) {
      steps.push(frame(2,"Choisir une ligne","ligne = "+r,"La boucle extérieure choisit une rangée; la boucle intérieure repart de colonne = 0.","ligne = "+r+" · operations = "+count,"Opérations : "+count,cells("Paires visitées",cells16,Math.min(count,15))));
      for (var c=0;c<4;c++) {
        var index=r*4+c;
        steps.push(frame(3,"Tester une colonne","colonne < 4 ?","colonne = "+c+" est dans les limites de cette ligne.","ligne = "+r+" · colonne = "+c+" · vrai","Opérations : "+count,cells("Paire courante",cells16,index)));
        count++;
        steps.push(frame(4,"Travailler","Traiter la paire ("+r+", "+c+")","Le corps intérieur s’exécute pour cette combinaison précise de deux indices.","operations = "+count,"Opérations : "+count,cells("Paires traitées",cells16,index)));
      }
      steps.push(frame(3,"Terminer une ligne","colonne vaut 4","La condition de la boucle intérieure est fausse; la boucle extérieure choisit ensuite une autre ligne.","ligne = "+r+" terminée · operations = "+count,"Opérations : "+count,cells("Fin de la ligne",cells16,Math.max(0,count-1))));
    }
    steps.push(frame(2,"Terminer","Toutes les lignes traitées","ligne vaut 4 et la condition extérieure est fausse.","4 lignes × 4 colonnes","16 opérations : 4 × 4.",cells("Grille complète",cells16,15)));
    return demo("Deux boucles : seize paires pour n = 4","Pour chaque ligne, la boucle intérieure visite les quatre colonnes. La trace marque chacune des 16 opérations sans les regrouper.",code,steps);
  }
  function variadicTrace() {
    var values=[4,7,2], total=0, steps=[];
    var code="#include <stdarg.h>\nint somme(int nombre, ...) {\n    va_list args;\n    va_start(args, nombre);\n    int total = 0;\n    for (int i = 0; i < nombre; i++) {\n        total += va_arg(args, int);\n    }\n    va_end(args);\n    return total;\n}\nint resultat = somme(3, 4, 7, 2);";
    steps.push(frame(12,"Appeler","Appeler somme(3, 4, 7, 2)","Le premier argument fixe annonce trois valeurs supplémentaires.","nombre = 3 · arguments : 4, 7, 2","Aucun résultat retourné.",cells("Arguments",values,0,["1","2","3"])));
    steps.push(frame(2,"Entrer","Recevoir nombre","Le paramètre fixe nombre vaut 3.","nombre = 3","Aucun résultat retourné.",fields("Paramètre fixe",[["nombre","3"]],0)));
    steps.push(frame(3,"Préparer","Déclarer va_list","args servira de curseur sur les arguments supplémentaires.","args déclaré","Aucune valeur consommée.",cells("Arguments en attente",values,0)));
    steps.push(frame(4,"Initialiser","Appeler va_start","Le curseur est placé sur le premier argument après nombre.","prochain argument = 4","Aucune valeur consommée.",cells("Curseur",values,0)));
    steps.push(frame(5,"Initialiser","Mettre total à zéro","La somme commence à zéro avant la boucle.","total = 0 · i = 0","Total : 0",fields("Accumulation",[["total","0"],["i","0"]],0)));
    values.forEach(function(value,index){
      steps.push(frame(6,"Tester","i < nombre ?","i = "+index+" est inférieur à 3; un argument doit être lu.","i = "+index+" · condition vraie","Total : "+total,cells("Prochain argument",values,index,["arg 1","arg 2","arg 3"])));
      steps.push(frame(7,"Lire","Consommer l’argument "+(index+1),"va_arg(args, int) lit un int et avance le curseur.","valeur lue = "+value,"Total avant addition : "+total,cells("Argument consommé",values,index,["lu","à venir","à venir"])));
      total+=value;
      steps.push(frame(7,"Additionner","Ajouter "+value,"La valeur lue est ajoutée au total courant.","total = "+total,"Total : "+total,fields("Somme partielle",[["total",String(total)],["arguments restants",values.slice(index+1).join(", ")||"aucun"]],0)));
      steps.push(frame(6,"Avancer","Incrémenter i","i augmente pour consommer l’argument suivant.","i = "+(index+1),"Total : "+total,cells("Arguments",values,Math.min(index+1,2))));
    });
    steps.push(frame(6,"Tester","Fin des arguments","i vaut 3; la condition i < nombre est fausse.","3 valeurs consommées","Total : 13",fields("Fin de boucle",[["i","3"],["nombre","3"]],0)));
    steps.push(frame(9,"Nettoyer","Appeler va_end","Le parcours de la liste d’arguments est terminé.","va_end exécuté","Aucun résultat retourné.",fields("Liste d’arguments",[["état","terminée"]],0)));
    steps.push(frame(10,"Retourner","Renvoyer le total","somme retourne 13 au code appelant.","return 13","Résultat : 13",fields("Valeur retournée",[["somme(...) ","13"]],0)));
    return demo("Consommer les trois arguments","Une fonction variadique reçoit 4, 7 et 2. La trace fait apparaître chaque lecture va_arg, chaque addition et le test final.",code,steps);
  }
  function sortTrace() {
    var steps=[], code="int v[3] = {4, 2, 3};\nfor (int fin = 2; fin > 0; fin--) {\n    for (int i = 0; i < fin; i++) {\n        if (v[i] > v[i + 1]) {\n            int temp = v[i];\n            v[i] = v[i + 1];\n            v[i + 1] = temp;\n        }\n    }\n}";
    steps.push(frame(1,"Créer","État initial","Le tableau de trois valeurs est à trier.","v = [4, 2, 3]","Aucun échange.",cells("Tableau",[4,2,3],0)));
    steps.push(frame(2,"Début du passage","fin = 2","Le premier passage compare les paires 0/1 et 1/2.","fin = 2","Aucun échange.",cells("Zone à parcourir",[4,2,3],0)));
    steps.push(frame(4,"Comparer","Comparer 4 et 2","4 > 2 est vrai; les deux valeurs doivent être échangées.","i = 0 · condition vraie","[4, 2, 3]",cells("Paire courante",[4,2,3],0)));
    steps.push(frame(5,"Sauvegarder","temp = v[0]","La valeur 4 est mise de côté avant que v[0] soit remplacée.","temp = 4","[4, 2, 3]",fields("Échange",[["temp","4"],["v","[4, 2, 3]"]],0)));
    steps.push(frame(6,"Déplacer","v[0] = v[1]","La valeur 2 passe dans la case de gauche.","v = [2, 2, 3]","[2, 2, 3]",cells("Échange en cours",[2,2,3],0)));
    steps.push(frame(7,"Terminer l’échange","v[1] = temp","La valeur sauvegardée 4 prend la case de droite.","v = [2, 4, 3]","[2, 4, 3]",cells("Après échange",[2,4,3],1)));
    steps.push(frame(4,"Comparer","Comparer 4 et 3","4 > 3 est vrai; une deuxième permutation est nécessaire.","i = 1 · condition vraie","[2, 4, 3]",cells("Deuxième paire",[2,4,3],1)));
    steps.push(frame(5,"Sauvegarder","temp = 4","La valeur de gauche est conservée pendant l’échange.","temp = 4","[2, 4, 3]",fields("Échange",[["temp","4"],["v","[2, 4, 3]"]],0)));
    steps.push(frame(6,"Déplacer","Placer 3 à gauche","La case de gauche reçoit 3.","v = [2, 3, 3]","[2, 3, 3]",cells("Échange en cours",[2,3,3],1)));
    steps.push(frame(7,"Terminer l’échange","Placer 4 à droite","temp revient dans la case suivante.","v = [2, 3, 4]","[2, 3, 4]",cells("Après le passage",[2,3,4],2)));
    steps.push(frame(3,"Passage suivant","Comparer 2 et 3","Dans le passage suivant, 2 > 3 est faux; le tableau garde cet ordre.","aucun échange","[2, 3, 4]",cells("Paire déjà ordonnée",[2,3,4],0)));
    steps.push(frame(2,"Terminer","Fin = 0","Aucun passage supplémentaire n’est requis; le tableau est ordonné.","v = [2, 3, 4]","Résultat : 2 3 4",cells("Tableau trié",[2,3,4],2)));
    return demo("Trier [4, 2, 3] pas à pas","La trace expose les deux comparaisons vraies et les trois affectations nécessaires à chaque échange.",code,steps);
  }
  function continueTrace() {
    var values=[14,-999,18], output=[], steps=[];
    var code="int mesures[] = {14, -999, 18};\nfor (int i = 0; i < 3; i++) {\n    if (mesures[i] == -999) continue;\n    printf(\"%d \", mesures[i]);\n}";
    steps.push(frame(1,"Préparer","Créer les mesures","-999 représente une mesure absente.","tableau de 3 valeurs","Aucune sortie.",cells("Mesures",values,0)));
    values.forEach(function(value,i){
      steps.push(frame(2,"Tester","Tour "+i,"i < 3 est vrai; la boucle entre dans le corps.","i = "+i,"Sortie : "+output.join(" "),cells("Mesures",values,i)));
      steps.push(frame(3,"Décider","Mesure = -999 ?","On compare la valeur courante à la sentinelle.","mesures["+i+"] = "+value,"Sortie : "+output.join(" "),cells("Décision sur la valeur",values,i)));
      if(value===-999) steps.push(frame(3,"Sauter","Exécuter continue","La sentinelle n’est pas affichée; continue saute printf et reprend à la mise à jour de la boucle.","tour "+i+" ignoré","Sortie : "+output.join(" "),cells("Mesure ignorée",values,i)));
      else { output.push(String(value)); steps.push(frame(4,"Afficher","Écrire "+value,"La mesure est disponible; printf l’ajoute à la sortie.","tour "+i+" terminé","Sortie : "+output.join(" "),cells("Mesure affichée",values,i))); }
      steps.push(frame(2,"Avancer","Incrémenter i","Le for met i à jour avant le prochain test.","i = "+(i+1),"Sortie : "+output.join(" "),cells("Indice suivant",values,Math.min(i+1,2))));
    });
    steps.push(frame(2,"Terminer","Test final faux","i vaut 3; la condition i < 3 est fausse.","toutes les mesures ont été examinées","Sortie complète : 14 18",cells("Parcours terminé",values,2)));
    steps.push(frame(2,"Terminer","Test final faux","i vaut 3; i < 3 est faux et le parcours s’arrête.","3 valeurs examinées","Sortie complète : 14 18",cells("Parcours terminé",values,2)));
    return demo("Ignorer une mesure avec continue","Le tableau contient trois mesures. La trace examine chacune, montre le saut de -999, puis affiche le test final de la boucle.",code,steps);
  }
  function breakTrace() {
    var values=[18,24,33,22], output=[], steps=[];
    var code="int t[] = {18, 24, 33, 22};\nfor (int i = 0; i < 4; i++) {\n    if (t[i] > 30) break;\n    printf(\"%d \", t[i]);\n}";
    steps.push(frame(1,"Préparer","Créer les températures","Le programme s’arrêtera à la première valeur strictement supérieure à 30.","4 mesures · seuil = 30","Aucune sortie.",cells("Températures",values,0)));
    for(var i=0;i<values.length;i++){
      var value=values[i];
      steps.push(frame(2,"Tester","Tour "+i,"i < 4 est vrai; la mesure courante peut être examinée.","i = "+i,"Sortie : "+output.join(" "),cells("Mesure courante",values,i)));
      steps.push(frame(3,"Décider","Comparer "+value+" au seuil","Le test t[i] > 30 indique si break doit interrompre la boucle.","t["+i+"] = "+value,"Sortie : "+output.join(" "),cells("Test du seuil",values,i)));
      if(value>30){steps.push(frame(3,"Sortir","Exécuter break","La valeur dépasse le seuil; la boucle se termine immédiatement. Ni 33 ni 22 ne sont affichés.","break quitte la boucle · i = "+i,"Sortie : "+output.join(" "),cells("Arrêt à la première valeur trop grande",values,i)));break;}
      output.push(String(value));
      steps.push(frame(4,"Afficher","Écrire "+value,"Le seuil n’est pas dépassé; la température est affichée.","tour "+i+" terminé","Sortie : "+output.join(" "),cells("Mesure affichée",values,i)));
      steps.push(frame(2,"Avancer","Incrémenter i","La boucle passe à la mesure suivante.","i = "+(i+1),"Sortie : "+output.join(" "),cells("Indice suivant",values,Math.min(i+1,3))));
    }
    steps.push(frame(3,"Terminer","Fin du parcours","La première valeur supérieure à 30 a déclenché break.","mesures restantes non consultées","Sortie complète : "+output.join(" "),cells("Arrêt confirmé",values,2)));
    return demo("Arrêter avant la première mesure supérieure à 30","Observe les mesures 18, 24 puis 33. La condition est testée avant l’affichage : 33 déclenche break et la boucle s’arrête.",code,steps);
  }
  function nestedBreakTrace() {
    var steps=[], output=[], code="for (int etage = 0; etage < 2; etage++) {\n    for (int piece = 0; piece < 3; piece++) {\n        if (piece == 1) break;\n        printf(\"E%d-P%d \", etage, piece);\n    }\n}";
    for(var etage=0;etage<2;etage++){
      steps.push(frame(1,"Boucle extérieure","Choisir étage "+etage,"La boucle extérieure sélectionne un étage.","etage = "+etage,"Sortie : "+output.join(" "),cells("Pièces des étages",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],etage*3)));
      steps.push(frame(2,"Boucle intérieure","Commencer les pièces","La boucle intérieure repart à piece = 0 pour ce nouvel étage.","etage = "+etage+" · piece = 0","Sortie : "+output.join(" "),cells("Étage courant",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],etage*3)));
      steps.push(frame(3,"Tester","piece == 1 ?","Pour la pièce 0, la condition est fausse.","piece = 0 · condition fausse","Sortie : "+output.join(" "),cells("Test de pièce manquante",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],etage*3)));
      output.push("E"+etage+"-P0");
      steps.push(frame(4,"Afficher","Construire P0","La première pièce de l’étage est affichée.","pièce disponible","Sortie : "+output.join(" "),cells("Première pièce",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],etage*3)));
      steps.push(frame(3,"Tester","piece == 1 ?","Après l’incrément, la pièce 1 est marquée comme manquante.","piece = 1 · condition vraie","Sortie : "+output.join(" "),cells("Pièce manquante",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],etage*3+1)));
      steps.push(frame(3,"Sortir de la boucle intérieure","break","break quitte la boucle sur piece; le parcours de l’étage extérieur peut continuer.","boucle intérieure terminée · étage extérieur toujours actif","Sortie : "+output.join(" "),cells("break ne quitte qu’un niveau",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],etage*3+1)));
    }
    steps.push(frame(1,"Terminer","Fin de la boucle extérieure","Après les deux étages, la boucle extérieure s’arrête à son tour.","2 étages traités","Sortie complète : E0-P0 E1-P0",cells("Un break par étage",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],3)));
    return demo("break dans deux boucles imbriquées","La fusée possède deux étages et chaque étage a une pièce manquante. Suis deux tours extérieurs pour voir qu’un break intérieur n’arrête pas la boucle extérieure.",code,steps);
  }
  function valgrindTrace() {
    var values=[4,7,9,"hors limites"], output=[], steps=[];
    var code="#include <stdio.h>\nint main(void) {\n    int samples[3] = {4, 7, 9};\n    for (int i = 0; i <= 3; i++) {\n        printf(\"%d\\n\", samples[i]);\n    }\n    return 0;\n}";
    steps.push(frame(3,"Préparer","Créer trois cases","Les indices valides sont 0, 1 et 2.","samples contient 3 int · indices valides 0..2","Aucune sortie.",cells("Limite du tableau",values,0,["0 valide","1 valide","2 valide","3 invalide"])));
    for(var i=0;i<4;i++){
      steps.push(frame(4,"Tester","Test avec i = "+i,"La condition i <= 3 est vraie pour les quatre premières valeurs de i.","i = "+i+" · condition vraie",output.length?"Sortie valide :\n"+output.join("\n"):"Aucune sortie.",cells("Indice consulté",values,i,["0 valide","1 valide","2 valide","3 invalide"])));
      if(i<3){
        output.push(String([4,7,9][i]));
        steps.push(frame(5,"Lire","Lire samples["+i+"]","L’indice "+i+" est dans les limites; cette lecture est définie.","adresse valide · valeur = "+[4,7,9][i],"Sortie :\n"+output.join("\n"),cells("Lecture valide",values,i,["0 valide","1 valide","2 valide","3 invalide"])));
        steps.push(frame(4,"Avancer","Incrémenter i","Après une lecture valide, le for augmente i avant le test suivant.","i = "+(i+1),"Sortie :\n"+output.join("\n"),cells("Prochain indice",values,i+1,["0 valide","1 valide","2 valide","3 invalide"])));
      } else {
        steps.push(frame(5,"Détecter","Lire samples[3]","L’indice 3 sort du tableau. Le comportement est indéfini; aucune valeur fiable ne peut être annoncée.","lecture mémoire invalide","Les trois premières lignes sont connues; la valeur de samples[3] est imprévisible.",cells("Adresse hors limites",values,3,["0 valide","1 valide","2 valide","3 invalide"])));
        steps.push(frame(5,"Observer","Lire le rapport Valgrind","Valgrind peut signaler une lecture invalide et indiquer la ligne de source concernée. Le programme peut s’arrêter ici.","ne rien déduire sur une valeur hors limites","Diagnostic possible : Invalid read · ligne de printf · corriger <= en <",fields("Diagnostic",[["erreur","Invalid read"],["cause","indice 3"],["correction","i < 3"]],1)));
        break;
      }
    }
    return demo("Repérer une lecture hors limites","Le programme tente de lire samples[0] à samples[3]. Avance à chaque indice; la quatrième lecture est indéfinie et Valgrind peut la signaler.",code,steps);
  }
  function singlyListTrace() {
    var steps=[], output=[], values=[4,7,9];
    var code="struct Noeud { int valeur; struct Noeud *suivant; };\nstruct Noeud c = {9, NULL};\nstruct Noeud b = {7, &c};\nstruct Noeud a = {4, &b};\nfor (struct Noeud *courant = &a; courant != NULL;\n     courant = courant->suivant) {\n    printf(\"%d \", courant->valeur);\n}";
    steps.push(frame(2,"Créer","Créer le dernier maillon","c contient 9; son lien suivant est NULL.","c → NULL","Aucune sortie.",{type:"list",title:"Débuter par le dernier maillon",items:["4","7","9"],highlight:2}));
    steps.push(frame(3,"Relier","Créer le maillon 7","b contient 7 et son suivant pointe vers c.","b → c → NULL","Aucune sortie.",{type:"list",title:"Relier b à c",items:["4","7","9"],highlight:1}));
    steps.push(frame(4,"Relier","Créer le maillon 4","a devient la tête; suivre suivant depuis a mène à tous les maillons.","a → b → c → NULL","Aucune sortie.",{type:"list",title:"Liste complète",items:["4","7","9"],highlight:0}));
    steps.push(frame(5,"Initialiser","Placer courant sur a","Le premier test de boucle se fera depuis la tête.","courant = a · valeur 4","Aucune sortie.",{type:"list",title:"Pointeur de parcours",items:["4","7","9"],highlight:0}));
    values.forEach(function(value,index){
      steps.push(frame(5,"Tester","courant != NULL ?","Le pointeur désigne le maillon contenant "+value+"; il n’est pas nul.","courant vise le maillon "+(index+1),output.length?"Sortie : "+output.join(" "):"Aucune sortie.",{type:"list",title:"Nœud courant",items:["4","7","9"],highlight:index}));
      output.push(String(value));
      steps.push(frame(7,"Afficher","Lire courant->valeur","La flèche -> accède au champ valeur du maillon courant.","valeur lue = "+value,"Sortie : "+output.join(" "),{type:"list",title:"Valeur affichée",items:["4","7","9"],highlight:index}));
      steps.push(frame(6,"Avancer","Suivre suivant","courant reçoit le pointeur du maillon suivant.",index<2?"courant avance vers "+values[index+1]:"courant reçoit NULL","Sortie : "+output.join(" "),{type:"list",title:"Liens parcourus",items:["4","7","9"],highlight:Math.min(index+1,2)}));
    });
    steps.push(frame(5,"Terminer","courant vaut NULL","Le test est faux; la boucle n’essaie pas de lire un champ depuis NULL.","fin de liste atteinte","Sortie complète : 4 7 9",{type:"list",title:"Fin de la liste",items:["4","7","9"],highlight:2}));
    return demo("Suivre chaque maillon jusqu’à NULL","Trois nœuds sont reliés. La trace distingue la valeur du pointeur courant, l’affichage du champ et le passage au pointeur suivant.",code,steps);
  }

  var data = {
    "gcc": { title:"Du fichier source au programme", intro:"Chaque étape de fabrication laisse une trace distincte.", examples:[demo("Compiler puis lancer un fichier C","Le fichier jeu.c contient main et affiche une phrase. La compilation construit un exécutable; elle ne le lance pas automatiquement.","gcc -std=c11 -Wall -Wextra -Wpedantic jeu.c -o jeu\n./jeu",[
      frame(1,"Lire la commande","Choisir le compilateur","gcc demande au compilateur GNU de traiter un fichier C.","source : jeu.c","Aucun exécutable créé.",{type:"pipeline",title:"Chaîne de fabrication",items:["jeu.c","préprocesseur","compilateur","assembleur","éditeur de liens","jeu"]}),
      frame(1,"Prétraiter","Développer les inclusions","#include <stdio.h> est développé pour rendre disponibles les déclarations de printf.","le texte préparé contient les déclarations nécessaires","La compilation continue.",{type:"pipeline",title:"Prétraitement",items:["jeu.c","inclusions développées","compilateur","assembleur","éditeur de liens","jeu"],highlight:1}),
      frame(1,"Compiler","Vérifier le C","GCC analyse la syntaxe et les types. -Wall -Wextra activent des avertissements utiles.","erreur ? non · avertissements ? aucun dans cet exemple","Un fichier objet peut être produit.",{type:"pipeline",title:"Compilation",items:["jeu.c","prétraité","code objet","assembleur","éditeur de liens","jeu"],highlight:2}),
      frame(1,"Assembler","Produire du code objet","Le code C traduit est converti en instructions pour la machine cible.","unité objet : jeu.o","Le programme n’est pas encore lancé.",{type:"pipeline",title:"Assemblage",items:["jeu.c","prétraité","compilé","jeu.o","éditeur de liens","jeu"],highlight:3}),
      frame(1,"Lier","Rassembler les pièces","L’éditeur de liens associe le code objet aux fonctions de bibliothèque utilisées.","les références à printf sont résolues","L’exécutable jeu est créé.",{type:"pipeline",title:"Édition de liens",items:["jeu.c","prétraité","compilé","jeu.o","bibliothèques","jeu"],highlight:4}),
      frame(2,"Lancer","Exécuter ./jeu","La seconde ligne est une commande distincte : le système démarre l’exécutable.","main commence à s’exécuter","Sortie : Bonjour !",{type:"pipeline",title:"Du fichier au résultat",items:["jeu.c","compilation","exécutable jeu","./jeu","Sortie visible"],highlight:4})])]},
    "langage-c": { title:"Le trajet d’un programme C", intro:"Observe chaque instruction du petit programme, puis le passage à l’exécution.", examples:[demo("Afficher un message","Un programme très court montre le rôle de l’en-tête, de main, d’une fonction d’affichage et du code de retour.","#include <stdio.h>\n\nint main(void) {\n    puts(\"Bonjour, atelier C !\");\n    return 0;\n}",[
      frame(1,"Préparer","Inclure la bibliothèque","stdio.h déclare puts, la fonction de sortie utilisée plus bas.","source préparé · aucune instruction exécutée","Aucune sortie.",{type:"pipeline",title:"Texte source → exécution",items:["source .c","stdio.h","compilation","main","sortie"]}),
      frame(3,"Entrer dans main","Commencer le programme","Pour cet exécutable, l’exécution commence dans main.","main actif","Aucune sortie.",{type:"stack",title:"Pile d’exécution",items:[["main","fonction active"],["puts","pas encore appelée"]],highlight:0}),
      frame(4,"Appeler puts","Afficher le message","puts reçoit l’adresse du texte et écrit les caractères suivis d’une nouvelle ligne.","appel en cours : puts(...) ","Bonjour, atelier C !",{type:"stack",title:"Appel de fonction",items:[["main","reprendra après puts"],["puts","écrit le texte"]],highlight:1}),
      frame(5,"Retourner","Signaler une fin normale","return 0 termine main et communique le code de réussite au système.","main retourne 0","Bonjour, atelier C !\nProgramme terminé.",{type:"pipeline",title:"Fin du programme",items:["main","puts","return 0","fin"],highlight:3})])]},
    "variables": { title:"Partager des autocollants", intro:"Suis chaque déclaration, calcul et mise à jour de la valeur.", examples:[demo("Partager 12 autocollants","Trois amis reçoivent chacun un autocollant. Le programme calcule une part égale, puis met à jour la quantité restante.","#include <stdio.h>\n\nint main(void) {\n    int autocollants = 12;\n    int amis = 3;\n    int chacun = autocollants / amis;\n    autocollants = autocollants - amis;\n    printf(\"%d chacun; il en reste %d.\\n\", chacun, autocollants);\n    return 0;\n}",[
      frame(4,"Initialiser","Créer autocollants","La déclaration réserve une variable int et lui donne immédiatement la valeur 12.","autocollants = 12","Aucune sortie.",fields("Variables en mémoire",[["autocollants","12"],["amis","pas encore déclaré"],["chacun","pas encore déclaré"]],0)),
      frame(5,"Initialiser","Créer amis","Une deuxième variable garde le nombre de personnes qui partagent les autocollants.","autocollants = 12 · amis = 3","Aucune sortie.",fields("Variables en mémoire",[["autocollants","12"],["amis","3"],["chacun","pas encore déclaré"]],1)),
      frame(6,"Calculer","Calculer la part","12 divisé par 3 vaut 4. Le résultat de droite est rangé dans chacun.","autocollants = 12 · amis = 3 · chacun = 4","Aucune sortie.",fields("Résultats nommés",[["autocollants","12"],["amis","3"],["chacun","4"]],2)),
      frame(7,"Mettre à jour","Calculer ce qui reste","À droite du signe =, 12 - 3 est calculé d’abord; le résultat 9 remplace l’ancienne valeur d’autocollants.","autocollants : 12 → 9 · amis = 3 · chacun = 4","Aucune sortie.",fields("Une affectation remplace la valeur",[["autocollants","9 (était 12)"],["amis","3"],["chacun","4"]],0)),
      frame(8,"Afficher","Construire la sortie","Chaque %d reçoit un int correspondant. La séquence \\n demande un retour à la ligne.","les deux variables utilisées ont été initialisées","4 chacun; il en reste 9.",{type:"fields",title:"Valeurs envoyées à printf",items:[["%d · chacun","4"],["%d · autocollants","9"]],highlight:0})])]},
    "constantes": { title:"Préparer le budget d’un mini-festival", intro:"Distingue un objet C constant et une substitution du préprocesseur.", examples:[demo("Calculer un tarif sans modifier les règles","Le festival dure trois jours; le tarif unitaire est fixé pour ce calcul et quatre entrées sont vendues.","#include <stdio.h>\n#define JOURS_DU_FESTIVAL 3\n\nint main(void) {\n    const double prix_entree = 8.50;\n    int entrees = 4;\n    double total = prix_entree * entrees;\n    printf(\"%d jours; total : %.2f euros\\n\",\n           JOURS_DU_FESTIVAL, total);\n    return 0;\n}",[
      frame(2,"Prétraiter","Lire la macro","Avant la compilation, le préprocesseur remplace JOURS_DU_FESTIVAL par 3.","JOURS_DU_FESTIVAL → 3 · la macro n’est pas une variable","Aucune sortie.",fields("Deux formes de constante",[["#define JOURS_DU_FESTIVAL","substitution : 3"],["const double prix_entree","objet typé"]],0)),
      frame(5,"Initialiser","Fixer le prix","prix_entree est un double const initialisé à 8.50; une affectation ultérieure serait rejetée.","prix_entree = 8.50 · non modifiable dans ce code","Aucune sortie.",fields("Valeur typée",[["prix_entree","8.50 euros"],["JOURS_DU_FESTIVAL","3 jours"]],0)),
      frame(6,"Initialiser","Lire les entrées","Le nombre d’entrées est une donnée ordinaire : il vaut 4 et pourrait être modifié.","entrees = 4","Aucune sortie.",fields("Constante et variable",[["prix_entree","8.50 · const"],["entrees","4 · variable"]],1)),
      frame(7,"Calculer","Multiplier les valeurs","Le produit 8.50 × 4 vaut 34.00. Le calcul utilise un double.","total = 34.00","Aucune sortie.",fields("Calcul du total",[["8.50 × 4","34.00 euros"]],0)),
      frame(8,"Afficher","Préparer le texte","%d reçoit la macro devenue int; %.2f reçoit total et conserve deux décimales.","tous les arguments correspondent aux spécificateurs","3 jours; total : 34.00 euros",fields("Format de sortie",[["%d","3 jours"],["%.2f","34.00 euros"]],1))])]},
    "types-tableaux": { title:"Types et premiers tableaux", intro:"Les exemples montrent une valeur par caractère, les indices d’un tableau et les deux coordonnées d’une grille.", examples:[
      demo("Ranger et lire des entiers","Un rover conserve trois mesures dans un tableau int et lit une case précise.","int etoiles[3] = {4, 2, 5};\nint repere = etoiles[1];\nprintf(\"%d\\n\", repere);",[
        frame(1,"Créer","Déclarer int etoiles[3]","Trois cases du même type sont réservées; les indices valides vont de 0 à 2.","etoiles[0..2] contiennent 4, 2, 5","Aucune sortie.",cells("Tableau int",[4,2,5],0)),
        frame(2,"Lire","Accéder à etoiles[1]","L’indice 1 désigne la deuxième case, dont la valeur est 2.","repere = 2","Aucune sortie.",cells("L’indice 1 sélectionne la deuxième case",[4,2,5],1)),
        frame(3,"Afficher","Envoyer repere à printf","%d est adapté à la valeur int repere.","repere = 2","2",fields("Variable lue",[["repere","2"]],0))]),
      demo("Terminer une chaîne de caractères","Le mot MARS contient quatre lettres et un caractère nul final qui marque la fin de la chaîne.","char planete[] = \"MARS\";\nsize_t i = 0;\nwhile (planete[i] != '\\0') {\n    putchar(planete[i]);\n    i++;\n}",[
        frame(1,"Créer","Réserver les caractères","Le tableau contient les lettres M, A, R, S et le terminateur '\\0'.","5 cases · la dernière contient le caractère nul","Aucune sortie.",cells("Tableau de caractères",["'M'","'A'","'R'","'S'","'\\0'"],0)),
        frame(3,"Tester","Regarder la première case","planete[0] vaut M et n’est pas le terminateur : la boucle entre.","i = 0 · condition vraie","Aucune sortie.",cells("Parcours de la chaîne",["'M'","'A'","'R'","'S'","'\\0'"],0)),
        frame(4,"Afficher","Écrire M","putchar affiche le caractère courant sans chercher à afficher tout le tableau.","i = 0 · caractère = M","M",cells("La première lettre est lue",["'M'","'A'","'R'","'S'","'\\0'"],0)),
        frame(5,"Avancer","Passer à la lettre suivante","i++ fait pointer la lecture vers la case suivante.","i = 1","M",cells("La lecture continue",["'M'","'A'","'R'","'S'","'\\0'"],1)),
        frame(3,"Tester","Détecter la fin","Après les quatre lettres, planete[4] vaut '\\0'; le test est faux et le terminateur n’est pas affiché.","i = 4 · condition fausse","MARS",cells("Fin du texte",["'M'","'A'","'R'","'S'","'\\0'"],4))]),
      twoDimTrace()]},
    "boucles": { title:"Compter jusqu’à dix", intro:"La même tâche est tracée avec for, while et do while. Chaque test, tour et incrément est visible.", examples:[loopDemo("for"),loopDemo("while"),loopDemo("do while")]},
    "conditions": { title:"Choisir une appréciation", intro:"Compare une chaîne exclusive de choix à plusieurs if indépendants.", examples:[
      demo("Une seule appréciation pour une note","La note 14 ne doit recevoir qu’une appréciation, donc les tests forment une seule chaîne if / else if / else.","int note = 14;\nif (note < 0 || note > 20) {\n    puts(\"Note invalide\");\n} else if (note < 10) {\n    puts(\"À retravailler\");\n} else if (note < 14) {\n    puts(\"Assez bien\");\n} else {\n    puts(\"Bien ou très bien\");\n}",[
        frame(1,"Lire","Fixer la note","La note vaut 14; le programme va tester les branches dans l’ordre.","note = 14","Aucune sortie.",fields("Valeur étudiée",[["note","14"]],0)),
        frame(2,"Tester","Vérifier les limites","14 < 0 est faux et 14 > 20 est faux. La note est valide.","test invalide · faux","Aucune sortie.",branches("Une seule branche sera choisie",[["note hors de 0..20","invalide"],["note < 10","à retravailler"],["note < 14","assez bien"],["sinon","bien ou très bien"]],0)),
        frame(4,"Tester","Vérifier note < 10","14 < 10 est faux; la branche suivante est essayée.","note = 14 · deuxième test faux","Aucune sortie.",branches("Chaîne else if",[["invalide","non"],["< 10","non"],["< 14","prochain test"],["sinon","en attente"]],1)),
        frame(6,"Tester","Vérifier note < 14","14 < 14 est faux; ce test utilise une borne stricte.","note = 14 · troisième test faux","Aucune sortie.",branches("Chaîne else if",[["invalide","non"],["< 10","non"],["< 14","non"],["sinon","sera choisi"]],2)),
        frame(8,"Exécuter","Entrer dans else","Puisqu’aucun test précédent n’est vrai, le bloc else fournit l’appréciation.","la branche else est la seule exécutée","Bien ou très bien",branches("Résultat choisi",[["note = 14","Bien ou très bien"]],0))]),
      demo("Deux if indépendants peuvent agir","Un élève peut avoir une batterie faible et être sous la pluie à la fois. Les deux messages doivent donc pouvoir s’afficher.","int batterie = 15;\nint pluie = 1;\nif (batterie < 20) {\n    puts(\"Recharger\");\n}\nif (pluie) {\n    puts(\"Prendre un parapluie\");\n}",[
        frame(1,"Lire","Connaître l’état","La batterie vaut 15 et pluie vaut 1 (vrai en C).","batterie = 15 · pluie = 1","Aucune sortie.",fields("Deux faits distincts",[["batterie","15 %"],["pluie","vrai"]],0)),
        frame(3,"Tester","Batterie faible ?","15 < 20 est vrai : le premier bloc if s’exécute.","condition 1 · vraie","Aucune sortie.",branches("Deux if séparés",[["batterie < 20","vrai → recharger"],["pluie","à tester ensuite"]],0)),
        frame(4,"Afficher","Demander une recharge","Le premier message est écrit; aucun else ne bloque l’examen du second if.","batterie faible","Recharger",branches("Premier résultat",[["batterie < 20","Recharger"]],0)),
        frame(6,"Tester","Pluie ?","Le deuxième if est évalué indépendamment : pluie vaut 1, donc vrai.","condition 2 · vraie","Recharger",branches("Deuxième condition évaluée",[["pluie","vrai → parapluie"]],0)),
        frame(7,"Afficher","Ajouter le deuxième conseil","Le second bloc s’exécute aussi; les deux actions sont pertinentes.","deux blocs if ont été exécutés","Recharger\nPrendre un parapluie",fields("Deux décisions indépendantes",[["batterie faible","Recharger"],["pluie","Prendre un parapluie"]],1))])]},
    "switch": { title:"Choisir une commande", intro:"Un seul case correspond à la valeur du menu; break sort du switch.", examples:[demo("Sélectionner la commande pause","La lettre p correspond à l’option Pause. Le break évite de continuer dans le case suivant.","char commande = 'p';\nswitch (commande) {\n    case 'l': puts(\"Lecture\"); break;\n    case 'p': puts(\"Pause\"); break;\n    default: puts(\"Aide\");\n}",[
      frame(1,"Évaluer","Lire commande","L’expression de switch est évaluée une fois.","commande = 'p'","Aucune sortie.",branches("Cases disponibles",[["'l'","Lecture"],["'p'","Pause"],["default","Aide"]],0)),
      frame(2,"Choisir","Comparer aux cases","La valeur 'p' ne correspond pas à case 'l'; ce bloc est ignoré.","case 'l' · non correspondant","Aucune sortie.",branches("Recherche du case",[["'l'","non"],["'p'","à comparer"],["default","si aucun ne correspond"]],1)),
      frame(4,"Entrer dans case","Correspondance trouvée","case 'p' correspond exactement à commande.","case 'p' sélectionné","Aucune sortie.",branches("Case choisi",[["'p'","Pause"]],0)),
      frame(4,"Afficher","Afficher Pause","L’instruction du case choisi écrit le libellé.","case 'p' actif","Pause",branches("Action du case",[["commande 'p'","Pause"]],0)),
      frame(4,"Sortir","Exécuter break","break quitte le switch immédiatement; default n’est pas exécuté.","switch terminé","Pause",branches("Chemin terminé",[["case 'p'","Pause puis break"],["default","non exécuté"]],0))])]},
    "ruptures": { title:"Sauter, arrêter et imbriquer", intro:"Chaque petit exemple montre exactement quelle boucle ou quel switch est concerné.", examples:[
      demo("Ignorer une mesure manquante avec continue","Le tableau utilise -999 pour indiquer une mesure absente. continue saute le reste de ce tour et rejoint le test de boucle suivant.","int mesures[] = {14, -999, 18};\nfor (int i = 0; i < 3; i++) {\n    if (mesures[i] == -999) continue;\n    printf(\"%d \", mesures[i]);\n}",[
        frame(2,"Lire","Débuter le tour 0","La première mesure vaut 14, elle est disponible.","i = 0 · mesure = 14","Aucune sortie.",cells("Mesures",[14,-999,18],0)),
        frame(3,"Tester","Chercher la sentinelle","14 n’est pas -999; le continue n’est pas atteint.","i = 0 · condition fausse","Aucune sortie.",cells("La valeur est conservée",[14,-999,18],0)),
        frame(4,"Afficher","Écrire 14","La valeur disponible est affichée.","i = 0 terminé","14",cells("Sortie du tableau",[14,-999,18],0)),
        frame(3,"Tester","Tour 1 : trouver -999","La valeur courante est la sentinelle qui représente une donnée absente.","i = 1 · condition vraie","14",cells("Sentinelle repérée",[14,-999,18],1)),
        frame(3,"Sauter le reste du tour","Exécuter continue","continue saute printf et reprend au tour suivant de la boucle.","i = 1 ignoré · la boucle continue","14",cells("Aucune sortie pour -999",[14,-999,18],1)),
        frame(2,"Reprendre","Tour 2","Le prochain tour lit 18; l’indice a progressé malgré continue.","i = 2 · mesure = 18","14 18",cells("Le parcours reprend",[14,-999,18],2))]),
      demo("Arrêter à la première valeur trop grande","On affiche les mesures jusqu’à la première valeur supérieure à 30, puis break sort de cette boucle.","int t[] = {18, 24, 33, 22};\nfor (int i = 0; i < 4; i++) {\n    if (t[i] > 30) break;\n    printf(\"%d \", t[i]);\n}",[
        frame(2,"Lire","Tour 0 · lire 18","La valeur 18 est la première mesure.","i = 0 · t[i] = 18","Aucune sortie.",cells("Températures",[18,24,33,22],0)),
        frame(3,"Tester","Comparer à 30","18 > 30 est faux; le programme continue dans le corps.","condition fausse","Aucune sortie.",cells("Le seuil n’est pas dépassé",[18,24,33,22],0)),
        frame(4,"Afficher","Écrire 18","La mesure n’a pas déclenché break, donc elle est affichée.","i = 0 terminé","18",cells("Valeurs affichées",[18,24,33,22],0)),
        frame(2,"Lire","Tour 2 · lire 33","La valeur 33 est la première qui dépasse 30.","i = 2 · t[i] = 33","18 24",cells("Seuil dépassé",[18,24,33,22],2)),
        frame(3,"Tester","Déclencher break","33 > 30 est vrai; break quitte immédiatement la boucle.","la boucle est terminée · 22 ne sera pas lu","18 24",cells("Arrêt avant les mesures suivantes",[18,24,33,22],2))]),
      demo("break dans deux boucles imbriquées","La fusée possède des étages et des pièces. Quand une pièce manquante est trouvée, break quitte seulement la boucle intérieure.","for (int etage = 0; etage < 2; etage++) {\n    for (int piece = 0; piece < 3; piece++) {\n        if (piece == 1) break;\n        printf(\"E%d-P%d \", etage, piece);\n    }\n}",[
        frame(1,"Boucle extérieure","Choisir étage 0","La boucle extérieure fixe l’étage courant.","etage = 0","Aucune sortie.",cells("Pièces de deux étages",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],0)),
        frame(2,"Boucle intérieure","Choisir pièce 0","La boucle intérieure commence à la première pièce de l’étage.","etage = 0 · piece = 0","Aucune sortie.",cells("Pièce courante",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],0)),
        frame(4,"Tester","Pièce 0 disponible","piece == 1 est faux; la pièce est affichée.","piece = 0 · test faux","E0-P0",cells("Première pièce construite",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],0)),
        frame(2,"Boucle intérieure","Choisir pièce 1","La boucle interne avance d’une case.","etage = 0 · piece = 1","E0-P0",cells("Pièce manquante",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],1)),
        frame(4,"Sortir de la boucle intérieure","break s’exécute","Seule la boucle sur piece est interrompue. La boucle sur etage peut passer à l’étage 1.","boucle pièce terminée · boucle étage active","E0-P0",cells("L’étage 0 s’arrête ici",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],1)),
        frame(1,"Reprendre la boucle extérieure","Passer à l’étage 1","La suite du programme est après la boucle intérieure, puis l’étage augmente.","etage = 1 · la boucle extérieure continue","E0-P0 E1-P0",cells("Le second étage commence",["E0-P0","E0-P1","E0-P2","E1-P0","E1-P1","E1-P2"],3))])]},
    "fonctions": { title:"Calculer une durée de trajet", intro:"Un prototype annonce une fonction; l’appel place ses paramètres, puis return renvoie une valeur.", examples:[demo("Convertir une heure en minutes","La fonction minutes_total reçoit deux int et rend le nombre total de minutes. L’appel et le retour sont suivis séparément.","int minutes_total(int heures, int minutes);\n\nint main(void) {\n    int total = minutes_total(1, 25);\n    printf(\"%d minutes\\n\", total);\n    return 0;\n}\n\nint minutes_total(int heures, int minutes) {\n    return heures * 60 + minutes;\n}",[
      frame(1,"Déclarer","Lire le prototype","Le prototype indique le nom, les types des deux paramètres et le type int du résultat.","signature : int minutes_total(int, int)","Aucune sortie.",fields("Contrat de la fonction",[["retour","int"],["paramètre 1","int heures"],["paramètre 2","int minutes"]],0)),
      frame(4,"Appeler","Préparer les arguments","Les expressions 1 et 25 sont transmises dans l’ordre aux paramètres heures et minutes.","heures = 1 · minutes = 25","Aucune sortie.",{type:"stack",title:"Pile d’appels",items:[["main","attend total"],["minutes_total","heures=1 · minutes=25"]],highlight:1}),
      frame(10,"Calculer","Convertir les heures","heures * 60 vaut 60.","heures * 60 = 60","Aucune sortie.",{type:"stack",title:"Calcul local",items:[["heures","1"],["minutes","25"],["heures * 60","60"]],highlight:2}),
      frame(10,"Calculer","Ajouter les minutes","60 + 25 vaut 85.","résultat calculé = 85","Aucune sortie.",{type:"stack",title:"Résultat préparé",items:[["1 heure","60 minutes"],["25 minutes","25 minutes"],["total","85 minutes"]],highlight:2}),
      frame(11,"Retourner","Exécuter return","La valeur 85 quitte minutes_total et devient le résultat de l’appel.","minutes_total retourne 85","Aucune sortie.",{type:"stack",title:"Retour de fonction",items:[["minutes_total","return 85"],["main · total","85"]],highlight:1}),
      frame(5,"Afficher","Utiliser total","main reprend après l’appel et printf affiche l’int.","total = 85","85 minutes",fields("Valeur retournée",[["total","85"]],0))])]},
    "pointeurs": { title:"Modifier une valeur par son adresse", intro:"Suis la relation entre une variable, son adresse et un pointeur; puis observe le passage par adresse.", examples:[
      demo("Un pointeur vers int","p contient l’adresse de score. L’opérateur * lit ou modifie l’objet situé à cette adresse.","int score = 4;\nint *p = &score;\n*p = 9;\nprintf(\"%d\\n\", score);",[
        frame(1,"Créer","Déclarer score","score est un objet int qui contient 4.","score = 4 à l’adresse symbolique A","Aucune sortie.",fields("Mémoire",[["score · A","4"],["p","pas encore déclaré"]],0)),
        frame(2,"Prendre l’adresse","Évaluer &score","&score produit l’adresse de la variable score; cette adresse est rangée dans p.","p = A · p pointe vers score","Aucune sortie.",{type:"pointers",title:"Adresse et pointeur",items:[["score","valeur 4","adresse A"],["p","contient A","pointe vers score"]],highlight:1}),
        frame(3,"Déréférencer","Écrire *p = 9","L’étoile unaire signifie ici « accéder à l’objet pointé ». C’est score qui reçoit 9.","score = 9 · p contient toujours A","Aucune sortie.",{type:"pointers",title:"*p modifie la cible",items:[["score","valeur 9","adresse A"],["p","contient A","pointe vers score"]],highlight:0}),
        frame(4,"Afficher","Lire score","Le pointeur n’a pas copié la valeur; la variable d’origine contient maintenant 9.","score = 9","9",fields("Valeur observée",[["score","9"],["p","adresse de score"]],0))]),
      demo("Deux niveaux de pointeurs","pp est un pointeur vers p; en déréférençant deux fois, on retrouve la valeur de score.","int score = 7;\nint *p = &score;\nint **pp = &p;\nprintf(\"%d\\n\", **pp);",[
        frame(1,"Créer","score = 7","La valeur est l’objet de départ.","score = 7","Aucune sortie.",fields("Chaîne d’adresses",[["score","7"]],0)),
        frame(2,"Prendre une adresse","p pointe vers score","p garde l’adresse de l’entier score.","p → score","Aucune sortie.",{type:"pointers",title:"Premier niveau",items:[["score","7","entier"],["p","adresse de score","int *"]],highlight:1}),
        frame(3,"Prendre une adresse de plus","pp pointe vers p","pp contient l’adresse du pointeur p; son type est int **.","pp → p → score","Aucune sortie.",{type:"pointers",title:"Deux niveaux",items:[["score","7","int"],["p","adresse de score","int *"],["pp","adresse de p","int **"]],highlight:2}),
        frame(4,"Déréférencer","Évaluer **pp","*pp donne p; **pp donne ensuite l’entier visé par p.","**pp = 7","7",{type:"pointers",title:"Suivre deux liens",items:[["pp","→ p","1er déréférencement"],["p","→ score","2e déréférencement"],["score","7","valeur lue"]],highlight:2})])]},
    "structures": { title:"Créer une fiche de personnage", intro:"typedef donne un alias au type struct; chaque champ reste accessible par son nom.", examples:[demo("Remplir les champs d’une structure","Une fiche regroupe un nom et un nombre de points sous un seul objet personnage.","#include <stdio.h>\n\ntypedef struct {\n    char nom[16];\n    int points;\n} Joueur;\n\nint main(void) {\n    Joueur joueur = {\"Lina\", 0};\n    joueur.points = joueur.points + 5;\n    printf(\"%s : %d\\n\", joueur.nom, joueur.points);\n    return 0;\n}",[
      frame(3,"Définir un type","Ouvrir struct","Les accolades décrivent les champs qui appartiennent à chaque Joueur.","Joueur possède nom et points","Aucune sortie.",fields("Forme du type",[["nom","tableau de char"],["points","int"]],0)),
      frame(6,"Nommer le type","Finir typedef","Joueur devient un alias lisible pour ce type struct anonyme.","le nom Joueur est disponible","Aucune sortie.",fields("Alias déclaré",[["Joueur","type réutilisable"]],0)),
      frame(9,"Créer un objet","Initialiser joueur","L’initialisateur remplit le tableau nom et le champ points.","joueur.nom = Lina · joueur.points = 0","Aucune sortie.",fields("Objet joueur",[["joueur.nom","Lina"],["joueur.points","0"]],0)),
      frame(10,"Modifier un champ","Ajouter cinq points","Le point sélectionne le champ points de joueur; la nouvelle valeur est 5.","joueur.points : 0 → 5","Aucune sortie.",fields("Champ modifié",[["joueur.nom","Lina"],["joueur.points","5"]],1)),
      frame(11,"Afficher","Lire les deux champs","%s reçoit le tableau de caractères et %d le champ entier.","joueur est une structure complète","Lina : 5",fields("Données affichées",[["nom","Lina"],["points","5"]],1))])]},
    "allocation": { title:"Réserver et libérer des cases", intro:"Chaque réservation a une vérification; chaque zone réussie doit être libérée une seule fois.", examples:[demo("Agrandir une liste de scores","Le programme réserve deux entiers, les remplit, demande trois cases puis libère la zone. Le pointeur temporaire protège l’adresse originale si realloc échoue.","#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *scores = malloc(2 * sizeof *scores);\n    if (scores == NULL) return 1;\n    scores[0] = 8; scores[1] = 10;\n    int *plus_grand = realloc(scores, 3 * sizeof *scores);\n    if (plus_grand == NULL) { free(scores); return 1; }\n    scores = plus_grand;\n    scores[2] = 12;\n    printf(\"%d scores\\n\", 3);\n    free(scores);\n    scores = NULL;\n    return 0;\n}",[
      frame(5,"Réserver","Appeler malloc","malloc demande assez d’octets pour deux int; la mémoire n’est pas initialisée.","scores = adresse allouée · capacité = 2 int","Aucune sortie.",cells("Tas : deux cases",["8 ?","10 ?"],0,["scores[0]","scores[1]"])),
      frame(6,"Vérifier","Tester NULL","Si malloc n’a pas trouvé de mémoire, le programme quitte avant tout accès à scores.","scores != NULL · la réservation a réussi","Aucune sortie.",fields("Contrôle de l’adresse",[["scores","non NULL"],["capacité","2 int"]],0)),
      frame(7,"Écrire","Remplir les premières cases","Les deux affectations donnent des valeurs définies aux cases réservées.","scores[0] = 8 · scores[1] = 10","Aucune sortie.",cells("Zone remplie",[8,10],1,["scores[0]","scores[1]"])),
      frame(8,"Agrandir","Appeler realloc","Le résultat va dans plus_grand. scores reste valide tant que le succès n’est pas confirmé.","demande : 3 int · scores conserve encore l’adresse connue","Aucune sortie.",cells("Agrandissement en cours",[8,10,"nouvelle case"],2,["0","1","2"])),
      frame(9,"Vérifier","Contrôler le nouveau pointeur","Si realloc échoue, l’ancien bloc scores existe toujours et peut être libéré.","plus_grand != NULL · agrandissement réussi","Aucune sortie.",cells("Zone agrandie",[8,10,"libre"],2,["0","1","2"])),
      frame(10,"Mettre à jour","Remplacer scores","Après le succès, scores reçoit l’adresse de la zone agrandie.","scores = plus_grand · capacité = 3 int","Aucune sortie.",fields("Pointeur vers la zone actuelle",[["scores","adresse valide"],["capacité","3 int"]],0)),
      frame(11,"Écrire","Remplir la nouvelle case","scores[2] est maintenant dans les limites du bloc agrandi.","scores = {8, 10, 12}","Aucune sortie.",cells("Trois scores",[8,10,12],2)),
      frame(13,"Libérer","Appeler free","free rend au système la zone renvoyée par malloc/realloc. On ne doit plus utiliser ses cases.","zone libérée · ancien pointeur à ne plus déréférencer","3 scores",fields("Durée de vie",[["avant free","zone valide"],["après free","zone libérée"]],1)),
      frame(14,"Sécuriser","Mettre scores à NULL","NULL rend visible que scores ne désigne plus une zone utilisable.","scores = NULL · aucune fuite dans ce parcours","3 scores\nMémoire libérée.",fields("Fin propre",[["scores","NULL"],["zone dynamique","libérée"]],1))])]},
    "pointeurs-fonction": { title:"Choisir une opération", intro:"Une fonction et un tableau de pointeurs de fonction sont deux façons différentes d’organiser des opérations.", examples:[
      demo("Appeler une fonction via un pointeur","operation reçoit l’adresse de addition; l’appel avec deux arguments exécute cette fonction.","int addition(int a, int b) { return a + b; }\nint multiplication(int a, int b) { return a * b; }\n\nint (*operation)(int, int) = addition;\nint resultat = operation(3, 4);",[
        frame(1,"Déclarer","Définir addition","La fonction addition accepte deux int et renvoie un int.","addition(3, 4) peut calculer 7","Aucune sortie.",branches("Fonctions compatibles",[["addition","int(int,int)"],["multiplication","int(int,int)"]],0)),
        frame(4,"Choisir","Affecter addition","Le pointeur operation désigne une fonction ayant la signature attendue.","operation → addition","Aucune sortie.",fields("Pointeur de fonction",[["operation","adresse de addition"],["signature","int(int, int)"]],0)),
        frame(5,"Appeler","Exécuter operation(3, 4)","L’appel indirect utilise la fonction désignée par operation.","arguments : 3 et 4","Aucune sortie.",branches("Cible de l’appel",[["operation","addition"],["arguments","3, 4"]],0)),
        frame(5,"Recevoir","Ranger le résultat","addition renvoie 7; la variable resultat le reçoit.","resultat = 7","7",fields("Résultat",[["resultat","7"]],0))]),
      demo("Parcourir un tableau de fonctions","Un tableau contient plusieurs pointeurs; un indice permet de choisir l’opération à appeler.","int (*operations[2])(int, int) = {addition, multiplication};\nint resultat = operations[1](3, 4);",[
        frame(1,"Construire","Créer le tableau","Chaque case contient un pointeur de fonction compatible; ce n’est pas une fonction unique.","operations contient deux adresses de fonction","Aucune sortie.",cells("Tableau de pointeurs",["addition","multiplication"],0,["operations[0]","operations[1]"])),
        frame(2,"Choisir","Prendre operations[1]","L’indice 1 sélectionne le deuxième pointeur, qui désigne multiplication.","fonction choisie = multiplication","Aucune sortie.",cells("Case sélectionnée",["addition","multiplication"],1,["operations[0]","operations[1]"])),
        frame(2,"Appeler","Calculer 3 × 4","L’appel passe par la fonction de la case choisie; son résultat est 12.","resultat = 12","12",fields("Résultat de l’appel",[["operations[1]","multiplication"],["resultat","12"]],1))])]},
    "variadiques": { title:"Additionner un nombre variable de valeurs", intro:"Une fonction variadique lit le nombre d’arguments puis consomme chaque argument avec va_list.", examples:[demo("Sommer trois entiers","Le premier paramètre annonce combien d’entiers supplémentaires seront lus. Chaque va_arg doit utiliser le bon type.","#include <stdarg.h>\nint somme(int nombre, ...) {\n    va_list args;\n    va_start(args, nombre);\n    int total = 0;\n    for (int i = 0; i < nombre; i++) {\n        total += va_arg(args, int);\n    }\n    va_end(args);\n    return total;\n}\nint resultat = somme(3, 4, 7, 2);",[
      frame(2,"Entrer","Recevoir nombre = 3","Le paramètre fixe nombre dit combien d’arguments variables suivent.","nombre = 3 · valeurs suivantes : 4, 7, 2","Aucune sortie.",fields("Appel variadique",[["nombre","3"],["arguments variables","4, 7, 2"]],0)),
      frame(3,"Préparer","Déclarer va_list","args est le curseur qui permettra de parcourir les arguments supplémentaires.","args prêt à être initialisé","Aucune sortie.",fields("Parcours des arguments",[["va_list args","déclaré"],["total","pas encore calculé"]],0)),
      frame(4,"Initialiser","Appeler va_start","va_start place le curseur au premier argument après nombre.","argument courant = 4","Aucune sortie.",cells("Arguments disponibles",[4,7,2],0,["argument 1","argument 2","argument 3"])),
      frame(5,"Initialiser","Mettre total à zéro","La somme commence à zéro avant toute addition.","total = 0 · i = 0","Aucune sortie.",fields("Accumulation",[["total","0"],["i","0"]],0)),
      frame(6,"Lire","Consommer le premier int","va_arg(args, int) lit 4 et avance le curseur.","i = 0 · valeur = 4","Aucune sortie.",cells("Curseur va_arg",[4,7,2],0,["lu","suivant","suivant"])),
      frame(7,"Additionner","Ajouter 4","total reçoit 0 + 4.","total = 4","Aucune sortie.",fields("Somme partielle",[["total","4"],["reste à lire","7, 2"]],0)),
      frame(6,"Lire et additionner","Consommer 7 puis 2","La boucle recommence pour chacun des deux arguments restants; le total passe de 4 à 11 puis 13.","i = 3 · total = 13 · tous les arguments lus","Aucune sortie.",fields("Somme finale",[["4 + 7 + 2","13"],["arguments restants","aucun"]],0)),
      frame(9,"Nettoyer","Appeler va_end","va_end termine correctement l’utilisation de la liste d’arguments.","liste d’arguments terminée","resultat = 13",fields("Retour",[["somme(...) retourne","13"]],0))])]},
    "arguments": { title:"Lire les arguments de la commande", intro:"argc compte les mots reçus; argv contient les textes et se termine par un pointeur nul.", examples:[demo("Saluer chaque argument","Lancement supposé : ./saluer Ada Lyon. argc vaut 3 car le nom du programme est aussi argv[0].","#include <stdio.h>\nint main(int argc, char *argv[]) {\n    printf(\"Nombre d’arguments : %d\\n\", argc);\n    for (int i = 1; i < argc; i++) {\n        printf(\"Bonjour %s\\n\", argv[i]);\n    }\n    return 0;\n}",[
      frame(2,"Recevoir","Créer argc et argv","Le système remet le nombre d’arguments et un tableau de chaînes.","argc = 3","Aucune sortie.",cells("Tableau argv",["./saluer","Ada","Lyon","NULL"],0,["argv[0]","argv[1]","argv[2]","fin"])),
      frame(3,"Afficher","Afficher le nombre","Le spécificateur %d correspond à argc, de type int.","argc = 3","Nombre d’arguments : 3",fields("Valeur reçue",[["argc","3"]],0)),
      frame(4,"Initialiser","Commencer i à 1","La boucle ignore argv[0], qui est le nom du programme.","i = 1 · argv[1] = Ada","Nombre d’arguments : 3",cells("Arguments utilisateur",["./saluer","Ada","Lyon","NULL"],1,["programme","premier mot","deuxième mot","fin"])),
      frame(5,"Afficher","Saluer Ada","argv[1] pointe vers le texte Ada; %s affiche une chaîne C.","i = 1","Nombre d’arguments : 3\nBonjour Ada",cells("Argument courant",["./saluer","Ada","Lyon","NULL"],1)),
      frame(4,"Avancer","Passer à argv[2]","La boucle augmente i pour traiter le deuxième mot utilisateur.","i = 2 · argv[2] = Lyon","Nombre d’arguments : 3\nBonjour Ada",cells("Argument suivant",["./saluer","Ada","Lyon","NULL"],2)),
      frame(5,"Afficher","Saluer Lyon","Le deuxième texte est affiché; le prochain indice sera 3.","i = 2","Nombre d’arguments : 3\nBonjour Ada\nBonjour Lyon",cells("Dernier argument traité",["./saluer","Ada","Lyon","NULL"],2)),
      frame(4,"Tester","Arrêter à i == argc","i vaut 3, donc i < argc est faux. argv[argc] est NULL et n’est pas affiché.","i = 3 · fin de boucle","Nombre d’arguments : 3\nBonjour Ada\nBonjour Lyon",cells("Fin du tableau",["./saluer","Ada","Lyon","NULL"],3))])]},
    "valgrind": { title:"Repérer une lecture hors limites", intro:"Le programme contient une erreur volontaire; Valgrind observe l’accès invalide sans rendre sa valeur prévisible.", examples:[demo("Diagnostiquer un indice incorrect","samples a trois cases (indices 0, 1, 2). L’accès samples[3] est hors limites; la valeur imprimée ne peut pas être prédite.","#include <stdio.h>\nint main(void) {\n    int samples[3] = {4, 7, 9};\n    for (int i = 0; i <= 3; i++) {\n        printf(\"%d\\n\", samples[i]);\n    }\n    return 0;\n}\n\n/* Compiler puis lancer sous Valgrind :\n   gcc -g -O0 -Wall -Wextra erreur.c -o erreur\n   valgrind --track-origins=yes ./erreur\n*/",[
      frame(3,"Réserver","Créer trois cases","Les indices permis sont 0, 1 et 2; l’indice 3 n’appartient pas au tableau.","samples : 3 entiers","Aucune sortie.",cells("Limite de la mémoire",[4,7,9,"hors limites"],0,["0 valide","1 valide","2 valide","3 invalide"])),
      frame(4,"Tester","Autoriser i <= 3","La condition autorise quatre tours, alors qu’il n’existe que trois cases.","i = 0 · condition vraie","Aucune erreur pour l’indice 0",cells("Indices parcourus",[4,7,9,"hors limites"],0)),
      frame(5,"Lire","Lire samples[0]","Cette première lecture est dans les limites.","adresse valide","4",cells("Lecture valide",[4,7,9,"hors limites"],0)),
      frame(4,"Répéter","Lire les indices 1 et 2","Ces deux lectures restent dans le tableau.","i = 1 puis 2 · adresses valides","4\n7\n9",cells("Trois lectures valides",[4,7,9,"hors limites"],2)),
      frame(5,"Détecter","Lire samples[3]","La quatrième lecture dépasse le tableau. En C, le comportement est indéfini; aucune valeur fiable ne peut être annoncée.","accès mémoire invalide","La valeur de samples[3] est imprévisible.",cells("Adresse hors limites",[4,7,9,"hors limites"],3)),
      frame(1,"Observer","Lire le rapport Valgrind","Valgrind peut signaler une lecture invalide et donner la ligne où elle survient.","erreur à corriger : condition i < 3","Rapport : Invalid read · ligne de printf · corriger <= en <",fields("Diagnostic à retenir",[["symptôme","Invalid read"],["cause","indice 3"],["correction","i < 3"]],1))])]},
    "gdb": { title:"Suivre un calcul dans GDB", intro:"Arrêter le programme permet d’examiner les valeurs avant et après une ligne.", examples:[demo("Trouver une moyenne entière inattendue","Le total 7 divisé par 2 avec deux int donne 3. GDB montre la valeur juste avant et après l’expression.","#include <stdio.h>\nint main(void) {\n    int total = 7;\n    int nombre = 2;\n    double moyenne = total / nombre;\n    printf(\"%.1f\\n\", moyenne);\n    return 0;\n}\n\n/* gcc -g moyenne.c -o moyenne\n   gdb ./moyenne\n   (gdb) break main\n   (gdb) run\n   (gdb) next\n   (gdb) print total / nombre */",[
      frame(1,"Compiler","Garder les symboles","-g ajoute des informations utiles pour faire correspondre le programme et le code source.","exécutable moyenne prêt pour GDB","Aucune sortie.",fields("Outils",[["gcc -g","symboles de débogage"],["gdb","inspecter l’exécution"]],0)),
      frame(12,"Placer un arrêt","break main","GDB s’arrêtera à l’entrée de main au lancement.","point d’arrêt posé","Aucune sortie.",fields("Session GDB",[["break main","actif"],["programme","pas encore lancé"]],0)),
      frame(13,"Lancer","run","run démarre le programme et s’arrête au point d’arrêt.","main commence","Aucune sortie.",fields("Exécution suspendue",[["position","début de main"],["raison","point d’arrêt"]],0)),
      frame(14,"Avancer","next jusqu’au calcul","next exécute les déclarations suivantes et s’arrête à proximité du calcul.","total = 7 · nombre = 2","Aucune sortie.",fields("Variables locales",[["total","7"],["nombre","2"],["moyenne","pas encore calculée"]],1)),
      frame(15,"Inspecter","print total / nombre","GDB évalue l’expression avec ses types C : deux int produisent une division entière, donc 3.","total / nombre = 3","Aucune sortie.",fields("Expression observée",[["type de total","int"],["type de nombre","int"],["division","3"]],2)),
      frame(15,"Corriger","Convertir avant la division","Pour obtenir 3.5, convertir au moins un opérande avant la division, par exemple (double)total / nombre.","moyenne reçoit 3.5 après correction","Sortie après correction : 3.5",fields("Avant et après",[["7 / 2","3"],["(double)7 / 2","3.5"]],1))])]},
    "tableaux": { title:"Parcourir des tableaux de différentes dimensions", intro:"Un indice choisit une case 1D; deux ou trois indices ajoutent rangée, étage ou salle.", examples:[
      arrayTrace([18,21,17,24],"#include <stdio.h>\nint main(void) {\n    int valeurs[] = {18, 21, 17, 24};\n    int n = (int)(sizeof valeurs / sizeof valeurs[0]);\n    for (int i = 0; i < n; i++) {\n        printf(\"%d \", valeurs[i]);\n    }\n    putchar('\\n');\n    return 0;\n}","Parcourir un tableau 1D","Quatre relevés sont affichés dans l’ordre. La condition i < n garantit que l’indice 4 ne sera jamais utilisé.",7,"Sortie : "),
      twoDimTrace(),
      demo("Parcourir un petit volume 3D","Un bâtiment, deux étages et deux salles donnent huit cellules. Trois indices nomment une température précise.","int temperature[2][2][2] = {{{18,20},{17,19}},{{22,23},{21,24}}};\nfor (int bat = 0; bat < 2; bat++) {\n  for (int etage = 0; etage < 2; etage++) {\n    for (int salle = 0; salle < 2; salle++) {\n      printf(\"%d \", temperature[bat][etage][salle]);\n    }\n  }\n}",[
        frame(1,"Créer","Initialiser huit cases","Les trois dimensions correspondent à bâtiment, étage et salle.","dimensions = 2 × 2 × 2","Aucune sortie.",cells("Huit températures",[18,20,17,19,22,23,21,24],0,["B0-E0-S0","B0-E0-S1","B0-E1-S0","B0-E1-S1","B1-E0-S0","B1-E0-S1","B1-E1-S0","B1-E1-S1"])),
        frame(2,"Choisir","Bâtiment 0","La boucle extérieure choisit le bâtiment; les deux boucles intérieures vont parcourir ses étages et ses salles.","bat = 0","Aucune sortie.",cells("Cellule 3D courante",[18,20,17,19,22,23,21,24],0)),
        frame(3,"Choisir","Étage 0","À l’intérieur du bâtiment 0, la boucle suivante choisit l’étage 0.","bat = 0 · etage = 0","Aucune sortie.",cells("Cellule 3D courante",[18,20,17,19,22,23,21,24],0)),
        frame(4,"Choisir","Salle 0","La dernière boucle choisit une salle dans cet étage.","bat=0 · etage=0 · salle=0","Aucune sortie.",cells("Indices",[18,20,17,19,22,23,21,24],0)),
        frame(5,"Lire","Afficher 18","temperature[0][0][0] désigne le premier élément du volume.","une cellule lue sur huit","Sortie : 18",cells("Parcours du volume",[18,20,17,19,22,23,21,24],0)),
        frame(4,"Avancer","Salle suivante","La salle passe à 1; le bâtiment et l’étage restent inchangés.","bat=0 · etage=0 · salle=1","Sortie : 18 20",cells("Parcours du volume",[18,20,17,19,22,23,21,24],1)),
        frame(5,"Lire","Terminer le premier étage","La température 20 est lue. La boucle des salles est maintenant terminée.","2 cellules traitées sur 8","Sortie : 18 20",cells("Premier étage traité",[18,20,17,19,22,23,21,24],1)),
        frame(3,"Avancer","Changer d’étage","La boucle des salles repart à zéro sur l’étage 1.","bat=0 · etage=1 · salle=0","Sortie partielle : 18 20 17",cells("Étage suivant",[18,20,17,19,22,23,21,24],2)),
        frame(2,"Terminer","Finir les deux bâtiments","Les trois indices ont chacun respecté leur borne; les huit températures ont été visitées.","2 bâtiments · 2 étages · 2 salles","Sortie complète : 18 20 17 19 22 23 21 24",cells("Parcours terminé",[18,20,17,19,22,23,21,24],7))])]},
    "listes": { title:"Relier des maillons", intro:"Chaque lien est une adresse. Les trois exemples font évoluer les liens réellement utiles.", examples:[
      demo("Parcourir une liste simplement chaînée","Trois nœuds contiennent 4, 7 et 9. On suit le pointeur suivant jusqu’à NULL.","struct Noeud { int valeur; struct Noeud *suivant; };\nstruct Noeud c = {9, NULL};\nstruct Noeud b = {7, &c};\nstruct Noeud a = {4, &b};\nfor (struct Noeud *courant = &a; courant != NULL;\n     courant = courant->suivant) {\n    printf(\"%d \", courant->valeur);\n}",[
        frame(2,"Créer","Créer le dernier maillon","c contient 9 et son lien suivant vaut NULL, qui marque la fin.","c → NULL","Aucune sortie.",{type:"list",title:"Maillons",items:["4","7","9"],highlight:2}),
        frame(3,"Relier","Faire pointer b vers c","b contient 7 et garde l’adresse du nœud c.","b → c → NULL","Aucune sortie.",{type:"list",title:"La chaîne s’allonge",items:["4","7","9"],highlight:1}),
        frame(4,"Relier","Faire pointer a vers b","a devient la tête de la liste; il donne accès aux autres nœuds.","tête a → b → c → NULL","Aucune sortie.",{type:"list",title:"Liste complète",items:["4","7","9"],highlight:0}),
        frame(5,"Parcourir","Visiter 4 puis 7","courant->valeur est lu; courant = courant->suivant avance d’un maillon.","courant se déplace de a vers b","Sortie : 4 7",{type:"list",title:"Le pointeur courant avance",items:["4","7","9"],highlight:1}),
        frame(5,"Terminer","Atteindre NULL","Après 9, suivant vaut NULL; le test arrête la boucle avant tout déréférencement invalide.","courant = NULL · fin de parcours","Sortie : 4 7 9",{type:"list",title:"Fin de liste",items:["4","7","9"],highlight:2})]),
      demo("Ajouter un lien précédent","Une liste doublement chaînée garde un lien vers le précédent et le suivant; l’insertion doit mettre à jour les deux côtés.","nouveau->precedent = courant;\nnouveau->suivant = courant->suivant;\ncourant->suivant->precedent = nouveau;\ncourant->suivant = nouveau;",[
        frame(1,"Préparer","Placer le nouveau nœud","Le nouveau maillon doit être inséré entre 4 et 9.","4 ↔ nouveau ↔ 9 à construire", "Aucune sortie.",{type:"list",title:"Avant insertion",items:["4","9"],highlight:0}),
        frame(1,"Relier","Définir precedent","nouveau->precedent reçoit l’adresse de courant (le nœud 4).","nouveau précédent → 4","Aucune sortie.",{type:"list",title:"Lien précédent prêt",items:["4","nouveau","9"],highlight:1}),
        frame(2,"Relier","Définir suivant","nouveau->suivant garde l’ancien successeur, le nœud 9.","nouveau suivant → 9","Aucune sortie.",{type:"list",title:"Le nouveau nœud est raccordé",items:["4","nouveau","9"],highlight:1}),
        frame(3,"Réparer","Modifier le précédent de 9","L’ancien successeur doit maintenant pointer en arrière vers nouveau.","9->precedent → nouveau","Aucune sortie.",{type:"list",title:"Lien retour mis à jour",items:["4","nouveau","9"],highlight:2}),
        frame(4,"Terminer","Modifier le suivant de 4","courant->suivant pointe finalement vers nouveau; les deux directions sont cohérentes.","4 ↔ nouveau ↔ 9","Insertion terminée.",{type:"list",title:"Liste doublement chaînée",items:["4","nouveau","9"],highlight:1})]),
      demo("Boucler dans une liste circulaire","Dans une liste circulaire, le dernier maillon revient vers la tête; on s’arrête après avoir retrouvé la tête.","struct Noeud *courant = tete;\ndo {\n    printf(\"%d \", courant->valeur);\n    courant = courant->suivant;\n} while (courant != tete);",[
        frame(1,"Initialiser","Placer courant sur la tête","La tête est le premier maillon; on commencera par l’afficher.","courant = tête (4)","Aucune sortie.",{type:"list",title:"Retour vers la tête",items:["4","7","9"],highlight:0}),
        frame(3,"Visiter","Afficher 4 puis avancer","Le pointeur suit suivant vers le maillon 7.","courant = 7","4",{type:"list",title:"Parcours circulaire",items:["4","7","9"],highlight:1}),
        frame(3,"Visiter","Afficher 7 puis avancer","Le pointeur suit suivant vers 9.","courant = 9","4 7",{type:"list",title:"Parcours circulaire",items:["4","7","9"],highlight:2}),
        frame(3,"Visiter","Afficher 9 puis revenir","Le suivant du dernier nœud est la tête; le pointeur revient sur 4.","courant = tête","4 7 9",{type:"list",title:"Le lien revient au début",items:["4","7","9"],highlight:0}),
        frame(5,"Arrêter","Reconnaître le retour à tête","Le test est maintenant faux; on s’arrête sans afficher 4 une deuxième fois.","courant == tête","4 7 9",{type:"list",title:"Un tour complet",items:["4","7","9"],highlight:0})])]},
    "hash-tables": { title:"Ranger une clé dans une table", intro:"Le hachage propose une case; une collision impose de suivre la stratégie choisie.", examples:[demo("Insérer puis retrouver la clé 14","Avec h(k) = k modulo 4, les clés 10 et 14 entrent en collision à l’indice 2. On utilise le sondage linéaire.","int indice = cle % 4;\nwhile (table[indice] != VIDE) {\n    indice = (indice + 1) % 4;\n}\ntable[indice] = cle;",[
      frame(1,"Hacher","Calculer h(10)","10 modulo 4 vaut 2; la première clé occupe la case 2.","table[2] = 10","Table : [·, ·, 10, ·]",{type:"buckets",title:"Table de hachage",items:[["0","vide"],["1","vide"],["2","10"],["3","vide"]],highlight:2}),
      frame(1,"Hacher","Calculer h(14)","14 modulo 4 vaut aussi 2; la case proposée est déjà occupée.","h(14) = 2 · collision avec 10","Table : [·, ·, 10, ·]",{type:"buckets",title:"Collision à l’indice 2",items:[["0","vide"],["1","vide"],["2","10"],["3","vide"]],highlight:2}),
      frame(2,"Tester","Inspecter la case 2","La case contient déjà 10, alors qu’on cherche une case libre pour 14.","table[2] occupée","La clé 14 n’est pas encore rangée.",{type:"buckets",title:"Case proposée occupée",items:[["0","vide"],["1","vide"],["2","10"],["3","vide"]],highlight:2}),
      frame(3,"Sonder","Passer à l’indice 3","Le sondage linéaire essaie la case suivante; elle est libre.","indice = 3 · case libre","La clé 14 est prête à être rangée.",{type:"buckets",title:"Case suivante libre",items:[["0","vide"],["1","vide"],["2","10"],["3","vide"]],highlight:3}),
      frame(4,"Insérer","Ranger 14","La clé occupe la case 3. Une recherche de 14 devra suivre la même règle de sondage.","table[2] = 10 · table[3] = 14","Table finale : [·, ·, 10, 14]",{type:"buckets",title:"Après résolution de collision",items:[["0","vide"],["1","vide"],["2","10"],["3","14"]],highlight:3})])]},
    "arbres": { title:"Chercher une valeur dans un arbre", intro:"Dans un arbre binaire de recherche, chaque comparaison choisit le sous-arbre gauche ou droit.", examples:[demo("Chercher 7 dans un arbre binaire","La racine vaut 8. Les valeurs plus petites sont à gauche, celles plus grandes à droite.","struct Noeud *courant = racine;\nwhile (courant != NULL && courant->valeur != cible) {\n    if (cible < courant->valeur) {\n        courant = courant->gauche;\n    } else {\n        courant = courant->droite;\n    }\n}\n/* cible = 7 */",[
      frame(1,"Commencer","Se placer sur la racine","La recherche démarre à la racine de l’arbre.","cible = 7 · courant = 8","Pas encore trouvé.",{type:"tree",title:"Arbre de recherche",nodes:[["8"],["3","10"],["1","7","—","14"]],highlight:[0]}),
      frame(2,"Comparer","Comparer 7 à 8","7 est différent de 8 et plus petit; on suit le lien gauche.","courant = 3","Pas encore trouvé.",{type:"tree",title:"Suivre le lien gauche",nodes:[["8"],["3","10"],["1","7","—","14"]],highlight:[0,1]}),
      frame(3,"Choisir","Descendre vers 3","La valeur cherchée est dans le sous-arbre gauche de 8.","courant = 3","Pas encore trouvé.",{type:"tree",title:"Sous-arbre gauche",nodes:[["8"],["3","10"],["1","7","—","14"]],highlight:[0,1]}),
      frame(2,"Comparer","Comparer 7 à 3","7 est différent de 3 et supérieur; on suit le lien droit.","courant = 7","Pas encore trouvé.",{type:"tree",title:"Suivre le lien droit",nodes:[["8"],["3","10"],["1","7","—","14"]],highlight:[0,1,3]}),
      frame(2,"Terminer","Trouver 7","La valeur du nœud courant est la cible; la recherche s’arrête.","cible trouvée à la profondeur 2","Résultat : 7 est présent.",{type:"tree",title:"Nœud trouvé",nodes:[["8"],["3","10"],["1","7","—","14"]],highlight:[3]})])]},
    "tri": { title:"Trier trois nombres par échanges", intro:"Le tri à bulles compare des voisins et ne les échange que s’ils sont dans le mauvais ordre.", examples:[demo("Trier [4, 2, 3]","Chaque comparaison porte sur deux cases voisines. Un échange modifie le tableau avant la comparaison suivante.","int v[] = {4, 2, 3};\nfor (int fin = 2; fin > 0; fin--) {\n    for (int i = 0; i < fin; i++) {\n        if (v[i] > v[i + 1]) {\n            int temp = v[i];\n            v[i] = v[i + 1];\n            v[i + 1] = temp;\n        }\n    }\n}",[
      frame(1,"Créer","État initial","Le tableau contient trois nombres dans le désordre.","v = [4, 2, 3]","Aucun échange.",cells("Tableau",[4,2,3],0)),
      frame(4,"Comparer","Comparer 4 et 2","4 > 2 est vrai; ces voisins doivent être échangés.","i = 0 · comparaison vraie","Aucun échange encore.",cells("Paire comparée",[4,2,3],0)),
      frame(5,"Échanger","Garder 4 dans temp","La valeur 4 est copiée temporairement pour ne pas la perdre.","temp = 4 · v = [4,2,3]","Aucun échange terminé.",fields("Variables de l’échange",[["temp","4"],["v","[4, 2, 3]"]],0)),
      frame(6,"Échanger","Déplacer 2 à gauche","La case de gauche reçoit 2.","v[0] = 2","Tableau : [2, 2, 3]",cells("Échange en cours",[2,2,3],0)),
      frame(7,"Échanger","Déplacer temp à droite","La case suivante reçoit la valeur sauvegardée 4.","v = [2, 4, 3]","Tableau : [2, 4, 3]",cells("Après le premier échange",[2,4,3],1)),
      frame(4,"Comparer","Comparer 4 et 3","4 > 3 est vrai, donc les deux voisins sont échangés.","i = 1 · comparaison vraie","Tableau : [2, 4, 3]",cells("Deuxième paire",[2,4,3],1)),
      frame(7,"Terminer","État trié","Après l’échange, les valeurs sont en ordre croissant.","v = [2, 3, 4]","Résultat : 2 3 4",cells("Tableau trié",[2,3,4],2))])]},
    "complexite": { title:"Compter le travail avant de mesurer le temps", intro:"Une boucle simple visite n éléments; deux boucles imbriquées peuvent visiter n × n paires.", examples:[
      demo("Une visite par élément : croissance linéaire","Pour n = 4, la boucle exécute son corps quatre fois. Quand n double, le nombre de visites double aussi.","for (int i = 0; i < n; i++) {\n    traiter(valeurs[i]);\n}",[
        frame(1,"Initialiser","Poser n = 4","L’exemple compte les opérations du corps, indépendamment de la vitesse de l’ordinateur.","n = 4 · i = 0","0 opérations effectuées.",fields("Compteur d’opérations",[["n","4"],["traiter","0 appels"]],0)),
        frame(1,"Tester et traiter","Visiter chaque indice","Les indices 0, 1, 2 et 3 entraînent chacun un appel à traiter.","4 indices parcourus · 4 appels","Nombre d’opérations : 4",cells("Une opération par case",[0,1,2,3],3)),
        frame(1,"Généraliser","Exprimer le travail","Pour n éléments, le corps s’exécute n fois : la croissance est proportionnelle à n.","T(n) = n","Ordre de croissance : O(n)",[{type:"bars",title:"Croissance",items:[["O(1)",1],["O(log n)",2],["O(n)",4],["O(n²)",16]],highlight:2}][0])]),
      demo("Deux parcours imbriqués : croissance quadratique","Avec n = 4 lignes et n = 4 colonnes, l’opération intérieure se répète 4 × 4 = 16 fois.","for (int ligne = 0; ligne < n; ligne++) {\n    for (int colonne = 0; colonne < n; colonne++) {\n        traiter(ligne, colonne);\n    }\n}",[
        frame(1,"Initialiser","Poser n = 4","Chaque ligne lance un nouveau parcours complet des colonnes.","n = 4 · compteur = 0","0 opérations effectuées.",cells("16 paires possibles",Array.from({length:16},function(_v,i){return i+1;}),0)),
        frame(2,"Parcourir une ligne","Quatre colonnes","Pour la première ligne, traiter est appelé une fois pour chaque colonne.","ligne = 0 · 4 appels","4 opérations effectuées.",cells("Paires visitées",Array.from({length:16},function(_v,i){return i+1;}),3)),
        frame(1,"Répéter","Refaire le parcours des colonnes","La boucle extérieure recommence pour chacune des quatre lignes.","4 lignes × 4 colonnes","16 opérations effectuées.",cells("Toutes les paires",Array.from({length:16},function(_v,i){return i+1;}),15)),
        frame(1,"Généraliser","Comparer n et n²","Quand n double, n² est multiplié par quatre; l’ordre de croissance est quadratique.","T(n) = n × n","Ordre de croissance : O(n²)",[{type:"bars",title:"Croissance",items:[["O(1)",1],["O(log n)",2],["O(n)",4],["O(n²)",16]],highlight:3}][0])])]},
  };
  data["types-tableaux"].examples[1] = stringTrace();
  data.ruptures.examples[0] = continueTrace();
  data.ruptures.examples[1] = breakTrace();
  data.ruptures.examples[2] = nestedBreakTrace();
  data.valgrind.examples[0] = valgrindTrace();
  data.listes.examples[0] = singlyListTrace();
  data.tableaux.examples[2] = threeDimTrace();
  data.variadiques.examples[0] = variadicTrace();
  data.tri.examples[0] = sortTrace();
  data.complexite.examples[0] = linearComplexityTrace();
  data.complexite.examples[1] = quadraticComplexityTrace();
  return data;
})();
