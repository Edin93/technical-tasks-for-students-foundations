(function () {
  var content = document.getElementById("lesson-content");
  var list = document.getElementById("lesson-list");
  if (!content || !list || !window.COURSES) return;

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
    });
  }
  function codeText(value) {
    var marker = "\u0001";
    return String(value == null ? "" : value)
      .replace(/\\\\n/g, marker)
      .replace(/\\n/g, "\n")
      .replace(/\u0001/g, "\\n");
  }
  function lineText(value) {
    return String(value == null ? "" : value).replace(/\\n/g, "\n");
  }
  function ul(items) {
    return "<ul>" + (items || []).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul>";
  }
  function ol(items) {
    return "<ol class='lesson-steps'>" + (items || []).map(function (item, index) {
      var text = String(item == null ? "" : item).replace(/^\s*\d+[.)]\s*/, "");
      return "<li><span class='lesson-step-number' aria-hidden='true'>" + (index + 1) + "</span><span class='lesson-step-copy'>" + esc(text) + "</span></li>";
    }).join("") + "</ol>";
  }
  function paragraphs(items) {
    return (items || []).map(function (item) { return "<p>" + esc(item) + "</p>"; }).join("");
  }

  var selected = new URLSearchParams(location.search).get("module") || "gcc";
  var course = window.COURSES.find(function (item) { return item.id === selected; }) || window.COURSES[0];
  var guide = (window.COURSE_GUIDES || {})[course.id] || {};
  var flowchart = (window.COURSE_FLOWCHARTS || {})[course.id] || null;
  window.COURSES.forEach(function (item) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "cours.html?module=" + encodeURIComponent(item.id);
    a.innerHTML = "<small>" + esc(item.group) + "</small>" + esc(item.title);
    if (item.id === course.id) a.setAttribute("aria-current", "page");
    li.appendChild(a);
    list.appendChild(li);
  });

  var search = document.getElementById("course-search");
  if (search) search.addEventListener("input", function () {
    var query = search.value.trim().toLocaleLowerCase("fr");
    Array.prototype.forEach.call(list.children, function (li, i) {
      var item = window.COURSES[i];
      li.hidden = query && (item.title + " " + item.group + " " + item.lead).toLocaleLowerCase("fr").indexOf(query) === -1;
    });
  });

  var links = {
    variables:["defis.html","Parcourir les défis"],
    constantes:["c-defis-boucles-conditions-formes-a-dessiner.html#defi-11","Pratiquer avec des constantes"],
    "types-tableaux":["defis-tableaux.html#parcours","Commencer les défis sur les tableaux"],
    boucles:["defis-c-bases-1.html#defi-01","Pratiquer les boucles"],
    conditions:["defis-c-bases-1.html#defi-04","Classer une note avec des conditions"],
    ruptures:["c-defis-boucles-conditions-formes-a-dessiner.html#defi-01","Pratiquer break et continue"],
    fonctions:["defis-c-bases-1.html#defi-11","Découvrir un défi de fonction"],
    tableaux:["defis-tableaux.html#tableau-2d","Parcourir une grille"]
  };
  var index = window.COURSES.indexOf(course);
  var previous = window.COURSES[(index - 1 + window.COURSES.length) % window.COURSES.length];
  var next = window.COURSES[(index + 1) % window.COURSES.length];
  var codeLabel = course.id === "gcc" ? "Terminal · GCC" : course.id === "gdb" ? "Commandes GDB" : "C · C11";
  var html = "";
  html += "<div class='lesson-topline'><p class='lesson-kicker'>" + esc(course.group) + "</p><span>Leçon " + (index + 1) + " / " + window.COURSES.length + "</span></div>";
  html += "<h1>" + esc(course.title) + "</h1>";
  html += "<p class='lesson-lead'>" + esc(course.lead) + "</p>";
  html += "<div class='objective-box'><strong>Objectif du cours</strong>" + esc(course.outcome) + "</div>";
  if (guide.prerequisites) html += "<section class='prereq-box'><strong>Avant de commencer</strong><p>" + esc(guide.prerequisites) + "</p></section>";
  html += "<section class='lesson-section'><h2>1. Comprendre la notion</h2>" + paragraphs(guide.deep) + "<p>" + esc(course.concept) + "</p>";
  if (course.diagram) html += "<h3>Le modèle en un coup d’œil</h3><pre class='diagram'>" + esc(lineText(course.diagram)) + "</pre>";
  html += "</section>";
  if (guide.steps && guide.steps.length) {
    html += "<section class='lesson-section'><h2>2. Suivre le raisonnement, étape par étape</h2>";
    html += "<p>Lis ces étapes comme le trajet que le programme va réellement suivre. Pour les boucles et les choix, une seule branche ou un seul tour à la fois est exécuté.</p>";
    html += ol(guide.steps) + "</section>";
  }
  if (flowchart) {
    html += "<section class='lesson-section'><h2>3. Organigramme : le chemin du programme</h2>";
    html += "<p class='flowchart-intro'>Suis les flèches depuis le début. Un losange pose une question et chaque sortie indique le choix effectué. Une flèche qui revient à une étape précédente représente une répétition.</p>";
    html += "<div class='flowchart-frame'><pre class='mermaid course-flowchart' role='img' aria-label='Organigramme pédagogique : " + esc(course.title) + "'>" + esc(lineText(flowchart.diagram)) + "</pre></div>";
    html += "<ul class='flowchart-legend' aria-label='Légende des symboles'><li><span class='legend-shape legend-terminal'></span>Début ou fin</li><li><span class='legend-shape legend-process'></span>Action</li><li><span class='legend-shape legend-decision'></span>Question</li><li><span class='legend-shape legend-io'></span>Entrée ou sortie</li></ul>";
    html += "<div class='flowchart-walkthrough'><strong>Comment lire ce parcours</strong><p>" + esc(flowchart.walkthrough) + "</p></div></section>";
  }
  html += "<section class='lesson-section'><h2>4. Syntaxe : lire les marqueurs</h2><p class='syntax-brief'>" + esc(lineText(course.syntax)) + "</p>";
  html += "<p>Repère les parenthèses qui portent les conditions ou les paramètres, les accolades qui délimitent un bloc et les points-virgules qui terminent les instructions. Le rôle exact dépend de la construction; les exemples ci-dessous le rendent visible.</p></section>";
  html += "<section class='lesson-section'><h2>5. Exemple travaillé : " + esc(course.exampleTitle) + "</h2><div class='example-note'><strong>La situation</strong><p>" + esc(course.example) + "</p></div>";
  html += "<p class='code-label'>" + esc(codeLabel) + "</p><pre class='code-block' tabindex='0'><code>" + esc(codeText(course.code)) + "</code></pre>";
  if (guide.expected) html += "<div class='expected-box'><strong>Résultat ou observation attendue</strong><pre>" + esc(lineText(guide.expected)) + "</pre></div>";
  html += "<h3>Comment lire l’exemple</h3>" + ul(course.explanation) + "</section>";
  html += "<section class='lesson-section'><h2>6. Bonnes pratiques</h2>" + ul(course.good) + "</section>";
  html += "<section class='lesson-section'><h2>7. Pièges fréquents</h2>" + ul(course.mistakes) + "</section>";
  if (guide.check) {
    html += "<section class='lesson-section checkpoint'><h2>8. Vérifier sa compréhension</h2><p><strong>" + esc(guide.check.q) + "</strong></p>";
    html += "<details><summary>Afficher une réponse expliquée</summary><p>" + esc(guide.check.a) + "</p></details></section>";
  }
  html += "<nav class='lesson-bottom' aria-label='Continuer le parcours'><a class='button button-outline' href='cours.html?module=" + encodeURIComponent(previous.id) + "'>← Leçon précédente</a>";
  if (links[course.id]) html += "<a class='button button-primary' href='" + links[course.id][0] + "'>" + esc(links[course.id][1]) + " →</a>";
  else html += "<a class='button button-primary' href='cheat-sheets.html'>Réviser ces notions →</a>";
  html += "<a class='button button-outline' href='cours.html?module=" + encodeURIComponent(next.id) + "'>Leçon suivante →</a></nav>";
  content.innerHTML = html;
  document.title = course.title + " | C·Lab";
}());
