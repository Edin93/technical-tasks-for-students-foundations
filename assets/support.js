(function () {
  var nav = document.getElementById("support-navigation");
  var content = document.getElementById("support-content");
  if (!nav || !content || !window.COURSES) return;
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
    });
  }
  function codeText(value) {
    var marker = "\u0001";
    return String(value == null ? "" : value).replace(/\\\\n/g, marker).replace(/\\n/g, "\n").replace(/\u0001/g, "\\n");
  }
  function list(items) {
    return "<ul>" + (items || []).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul>";
  }
  var selected = new URLSearchParams(location.search).get("module") || "gcc";
  var course = window.COURSES.find(function (item) { return item.id === selected; }) || window.COURSES[0];
  var guide = (window.COURSE_SUPPORTS || {})[course.id] || {};
  var lesson = (window.COURSE_TEACHING || {})[course.id] || {};
  var trace = (window.COURSE_LABS || {})[course.id] || {};
  var labExamples = trace.examples || [trace];

  var groups = [];
  window.COURSES.forEach(function (item) {
    var group = groups.find(function (candidate) { return candidate.name === item.group; });
    if (!group) { group = { name: item.group, items: [] }; groups.push(group); }
    group.items.push(item);
  });
  nav.innerHTML = groups.map(function (group) {
    return "<section><h2>" + esc(group.name) + "</h2>" + group.items.map(function (item) {
      return "<a href='support-pedagogique.html?module=" + encodeURIComponent(item.id) + "'" + (item.id === course.id ? " aria-current='page'" : "") + ">" + esc(item.title) + "</a>";
    }).join("") + "</section>";
  }).join("");

  var html = "<div class='support-title-row'><div><p class='eyebrow'>" + esc(course.group) + " · Fiche enseignant</p><h2>" + esc(course.title) + "</h2><p class='support-lead'>" + esc(course.lead) + "</p></div><button class='button button-outline' type='button' id='support-project'>Mode projection</button></div>";
  html += "<section class='support-objective'><h2>Objectif de séance · " + esc(guide.duration || "35 min") + "</h2><p>" + esc(course.outcome) + "</p><p><strong>Préparation :</strong> " + esc((window.COURSE_GUIDES || {})[course.id]?.prerequisites || "Afficher la fiche, lire l’exemple et préparer une trace au tableau.") + "</p></section>";
  html += "<section class='support-launch'><h2>Question d’ouverture</h2><p class='support-launch-question'>" + esc(guide.launch || "Quelle situation concrète cette notion permet-elle de représenter en C ?") + "</p><p class='support-teacher-note'>Laisser quelques réponses avant d’introduire les mots-clés du cours.</p></section>";
  html += "<section class='support-board'><h2>À garder visible au tableau</h2>" + list(guide.board || [lesson.definition || course.concept]) + "</section>";
  html += "<section class='support-board'><h2>Rappel de la notion</h2><div class='definition-card'><strong>Définition</strong><p>" + esc(lesson.definition || course.concept) + "</p></div><div class='mental-model'><strong>Image mentale</strong><p>" + esc(lesson.model || course.concept) + "</p></div>";
  if (lesson.syntax) html += "<details class='support-syntax'><summary>Afficher la syntaxe et les repères</summary><pre class='syntax-code'><code>" + esc(codeText(lesson.syntax.code)) + "</code></pre>" + list(lesson.syntax.notes) + "</details>";
  html += "</section>";
  html += "<section class='support-sequence-wrap'><div class='support-sequence-top'><div><h2>Déroulé guidé</h2><p class='support-progress' id='support-progress' aria-live='polite'></p></div><button class='button button-outline' type='button' id='support-reset'>Réinitialiser la préparation</button></div><div class='support-sequence'>";
  (guide.stages || []).forEach(function (stage, index) {
    html += "<article class='support-stage' data-stage='" + index + "'><div class='support-stage-heading'><input type='checkbox' data-stage-check='" + index + "' aria-label='Marquer comme terminé : " + esc(stage.title) + "'><strong>" + (index + 1) + ". " + esc(stage.title) + "</strong><time>" + esc(stage.time) + "</time></div><p>" + esc(stage.action) + "</p><p class='teacher-prompt'>À demander : " + esc(stage.prompt) + "</p><details><summary>Repère pour la réponse</summary><p>" + esc(stage.answer) + "</p></details></article>";
  });
  html += "</div></section>";
  html += "<section class='support-misconception'><h2>Point de vigilance</h2><p>" + esc(guide.misconception || "Faire expliciter la différence entre le code écrit et l’état réellement atteint par le programme.") + "</p><h3>Petite activité de classe</h3><p>" + esc(guide.activity || "Demander une prédiction avant chaque étape du visualisateur, puis comparer la réponse à la trace.") + "</p></section>";
  html += "<section class='support-live-lab'><div class='support-sequence-top'><div><h2>Démonstration projetable</h2><p>Le code est mis en évidence à chaque instruction; la mémoire et la sortie évoluent avec les étapes.</p></div>";
  if (labExamples.length > 1) {
    html += "<label class='support-example-select'>Exemple <select id='support-example'>" + labExamples.map(function (item, index) { return "<option value='" + index + "'>" + esc(item.title) + "</option>"; }).join("") + "</select></label>";
  }
  html += "</div><div class='interactive-lab' id='support-lab' data-lesson='" + esc(course.id) + "' data-lab-example='0'></div></section>";
  var question = (lesson.questions || [])[0];
  html += "<section class='support-exit'><h2>Vérification rapide</h2>";
  if (question) {
    html += "<p class='support-check-question'>" + esc(question.q) + "</p><div class='support-check-options'>" + question.options.map(function (option, index) {
      return "<button class='support-check-option' type='button' data-support-answer='" + index + "'>" + esc(option) + "</button>";
    }).join("") + "</div><p class='support-check-feedback' id='support-check-feedback' role='status' aria-live='polite'></p><p class='support-answer-note' hidden>" + esc(question.explanation) + "</p>";
  } else html += "<p>Demander à un étudiant d’expliquer la notion en une phrase, puis de prédire une étape du code.</p>";
  html += "</section>";
  html += "<nav class='lesson-bottom' aria-label='Naviguer entre les fiches'><a class='button button-outline' href='cours.html?module=" + encodeURIComponent(course.id) + "'>Ouvrir le cours associé</a><a class='button button-primary' href='cours.html?module=" + encodeURIComponent((window.COURSES[(window.COURSES.indexOf(course) + 1) % window.COURSES.length]).id) + "'>Cours suivant →</a></nav>";
  content.innerHTML = html;
  document.title = "Support : " + course.title + " | C·Lab";

  var storageKey = "clab-support-" + course.id;
  var checks = Array.prototype.slice.call(content.querySelectorAll("[data-stage-check]"));
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch (_error) { return []; }
  }
  function updateProgress() {
    var done = checks.filter(function (check) { return check.checked; }).length;
    var label = content.querySelector("#support-progress");
    if (label) label.textContent = done + " étape(s) préparée(s) sur " + checks.length;
    checks.forEach(function (check) { check.closest(".support-stage").setAttribute("data-done", String(check.checked)); });
    try { localStorage.setItem(storageKey, JSON.stringify(checks.map(function (check) { return check.checked; }))); } catch (_error) {}
  }
  var saved = loadProgress();
  checks.forEach(function (check, index) {
    check.checked = Boolean(saved[index]);
    check.addEventListener("change", updateProgress);
  });
  updateProgress();
  content.querySelector("#support-reset").addEventListener("click", function () {
    checks.forEach(function (check) { check.checked = false; });
    updateProgress();
  });
  var projectButton = content.querySelector("#support-project");
  projectButton.addEventListener("click", function () {
    document.body.classList.toggle("support-projection");
    projectButton.textContent = document.body.classList.contains("support-projection") ? "Quitter la projection" : "Mode projection";
  });
  var exampleSelect = content.querySelector("#support-example");
  if (exampleSelect) exampleSelect.addEventListener("change", function () {
    var lab = content.querySelector("#support-lab");
    lab.removeAttribute("data-mounted");
    lab.setAttribute("data-lab-example", exampleSelect.value);
    window.CLabLearning.mount(content);
  });
  var optionButtons = Array.prototype.slice.call(content.querySelectorAll("[data-support-answer]"));
  optionButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var isCorrect = Number(button.getAttribute("data-support-answer")) === Number(question.answer);
      optionButtons.forEach(function (option) {
        option.disabled = true;
        if (Number(option.getAttribute("data-support-answer")) === Number(question.answer)) option.classList.add("is-correct");
      });
      if (!isCorrect) button.classList.add("is-wrong");
      content.querySelector("#support-check-feedback").textContent = (isCorrect ? "Bonne réponse. " : "Réponse à reprendre avec la classe. ") + question.explanation;
    });
  });
  if (window.CLabLearning) window.CLabLearning.mount(content);
})();
