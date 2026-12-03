(function () {
  var header = document.querySelector(".site-header");
  if (!header) return;
  var brand = header.querySelector(".site-name");
  if (brand) {
    brand.textContent = "C·Lab";
    brand.href = "index.html";
    brand.setAttribute("aria-label", "C·Lab — accueil");
  }
  if (header.querySelector(".primary-nav")) return;

  var button = document.createElement("button");
  button.className = "nav-toggle";
  button.type = "button";
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-label", "Ouvrir le menu");
  button.textContent = "Menu ☰";

  var nav = document.createElement("nav");
  nav.className = "primary-nav";
  nav.setAttribute("aria-label", "Navigation principale");
  var links = [
    ["index.html", "Accueil", "home"],
    ["cours.html", "Cours", "courses"],
    ["defis.html", "Défis", "challenges"],
    ["cheat-sheets.html", "Mémos", "sheets"],
    ["support-pedagogique.html", "Support pédagogique", "support"]
  ];
  var path = location.pathname.toLowerCase();
  var hash = location.hash;
  var current = path.indexOf("cours.html") !== -1 ? "courses" :
    path.indexOf("cheat-sheets.html") !== -1 ? "sheets" :
    path.indexOf("support-pedagogique.html") !== -1 ? "support" :
    path.indexOf("defis") !== -1 || path.indexOf("c-defis-") !== -1 || hash === "#defis" ? "challenges" :
    "home";

  links.forEach(function (item) {
    var a = document.createElement("a");
    a.href = item[0];
    a.textContent = item[1];
    if (item[2] === current) a.setAttribute("aria-current", "page");
    nav.appendChild(a);
  });
  header.appendChild(button);
  header.appendChild(nav);
  button.addEventListener("click", function () {
    var open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    button.textContent = open ? "Fermer ✕" : "Menu ☰";
    nav.classList.toggle("is-open", open);
  });
  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      nav.classList.remove("is-open");
      button.setAttribute("aria-expanded", "false");
      button.textContent = "Menu ☰";
    }
  });
}());
