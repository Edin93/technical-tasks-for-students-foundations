(function () {
  var main = document.querySelector("main.exercise-page");
  if (!main) return;
  var bodyContent = main.querySelector(":scope > .markdown-body") || main;
  var prefix = main.getAttribute("data-challenge-prefix") || document.body.getAttribute("data-challenge-prefix") ||
    location.pathname.split("/").pop().replace(/\.html?$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  var existingNav = bodyContent.querySelector("nav[aria-label='Sommaire des défis'], nav#parcours, nav.challenge-index");
  var challengeElements = Array.prototype.slice.call(bodyContent.querySelectorAll(".exercise-card[id], h2[id^='defi-']"));
  if (!challengeElements.length) return;

  function makeGeneralInstructions() {
    if (Array.prototype.some.call(bodyContent.querySelectorAll("h2"), function (heading) { return /consignes générales/i.test(heading.textContent); })) return null;
    var general = document.createElement("section");
    general.className = "challenge-general";
    var title = document.createElement("h2");
    title.textContent = "Consignes générales";
    var intro = document.createElement("p");
    intro.textContent = "Chaque défi est un petit programme indépendant. Enregistre le code dans le fichier indiqué, compile-le, puis lance l’exécutable obtenu.";
    var list = document.createElement("ul");
    [
      "Crée un dossier de travail nommé « " + prefix + " » et place-y un fichier .c distinct pour chaque défi.",
      "Chaque programme doit inclure les en-têtes nécessaires et définir sa fonction main.",
      "Compile depuis le dossier du fichier avec GCC et lis les avertissements avant de passer au défi suivant.",
      "Sous Linux ou macOS, lance l’exécutable avec ./nom-du-programme; dans PowerShell, utilise .\\nom-du-programme.exe.",
      "Compare les espaces et les retours à la ligne avec la sortie attendue."
    ].forEach(function (text) { var li = document.createElement("li"); li.textContent = text; list.appendChild(li); });
    general.append(title, intro, list);
    return general;
  }

  function commandBlock(item, number) {
    if (item.querySelector(".challenge-commands") || /fichier\s*(à coder|source|:)/i.test(item.textContent)) return;
    var file = item.getAttribute("data-source") || (prefix + "-defi-" + String(number).padStart(2, "0") + ".c");
    var program = item.getAttribute("data-program") || file.replace(/\.c$/i, "");
    var block = document.createElement("div");
    block.className = "challenge-commands";
    var list = document.createElement("ul");
    [
      ["Fichier source", file],
      ["Compilation", "gcc -std=c11 -Wall -Wextra -Wpedantic " + file + " -o " + program],
      ["Exécution · Linux/macOS", "./" + program],
      ["Exécution · PowerShell", ".\\" + program + ".exe"]
    ].forEach(function (pair) {
      var li = document.createElement("li");
      var label = document.createElement("strong");
      label.textContent = pair[0] + " : ";
      var code = document.createElement("code");
      code.textContent = pair[1];
      li.append(label, code);
      list.appendChild(li);
    });
    block.appendChild(list);
    var heading = item.matches("h2") ? item : item.querySelector("h2");
    var insertionPoint = item.querySelector("h3");
    if (item.matches("h2")) heading.insertAdjacentElement("afterend", block);
    else if (insertionPoint) insertionPoint.before(block);
    else item.appendChild(block);
  }

  var cards = Array.prototype.slice.call(bodyContent.querySelectorAll(".exercise-card[id]"));
  cards.forEach(function (card, index) { commandBlock(card, index + 1); });

  var general = makeGeneralInstructions();
  if (general) {
    var firstChallenge = bodyContent.querySelector(".challenge-stage") || cards[0] || bodyContent.querySelector("h2[id^='defi-']");
    if (firstChallenge) firstChallenge.before(general);
  }

  var sidebar = document.createElement("aside");
  sidebar.className = "challenge-sidebar";
  var details = document.createElement("details");
  if (window.matchMedia("(min-width: 901px)").matches) details.open = true;
  var summary = document.createElement("summary");
  summary.textContent = "Défis de ce cahier";
  var nav;
  if (existingNav) {
    nav = existingNav;
    nav.setAttribute("aria-label", "Navigation entre les défis de ce cahier");
    var oldHeading = nav.querySelector("h2");
    if (oldHeading) oldHeading.remove();
    nav.classList.add("challenge-side-nav");
  } else {
    nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Navigation entre les défis de ce cahier");
    var list = document.createElement("ol");
    list.className = "challenge-index";
    challengeElements.forEach(function (element) {
      var target = element.matches(".exercise-card") ? element : element;
      var title = element.matches("h2") ? element.textContent : (element.querySelector("h2") || element).textContent;
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + target.id;
      a.textContent = title.replace(/^Défi\s*\d+\s*[—–-]\s*/i, "").trim();
      li.appendChild(a);
      list.appendChild(li);
    });
    nav.appendChild(list);
  }
  details.append(summary, nav);
  sidebar.appendChild(details);

  var backLink = Array.prototype.find.call(main.children, function (child) { return child.classList && child.classList.contains("back-link"); });
  var layout = document.createElement("div");
  layout.className = "challenge-layout";
  var content = document.createElement("div");
  content.className = "challenge-content";
  var moving = bodyContent === main
    ? Array.prototype.filter.call(main.childNodes, function (node) { return node !== backLink; })
    : [bodyContent];
  moving.forEach(function (node) { content.appendChild(node); });
  layout.append(sidebar, content);
  main.appendChild(layout);

  var links = sidebar.querySelectorAll("a[href^='#']");
  var targets = [];
  Array.prototype.forEach.call(links, function (link) {
    var target = document.getElementById(decodeURIComponent(link.getAttribute("href").slice(1)));
    if (target) targets.push({ link: link, target: target });
  });
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        targets.forEach(function (item) { item.link.removeAttribute("aria-current"); });
        var current = targets.find(function (item) { return item.target === entry.target; });
        if (current) current.link.setAttribute("aria-current", "location");
      });
    }, { rootMargin: "-12% 0px -72% 0px", threshold: 0 });
    targets.forEach(function (item) { observer.observe(item.target); });
  }
})();
