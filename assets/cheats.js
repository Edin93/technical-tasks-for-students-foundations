(function () {
  var categories = window.CARD_SETS || [];
  var categoryRoot = document.getElementById("sheet-categories");
  var topicRoot = document.getElementById("sheet-topics");
  var cardRoot = document.getElementById("flashcard-root");
  if (!categoryRoot || !topicRoot || !cardRoot || !categories.length) return;

  var activeCategory = 0;
  var activeCard = 0;
  var flipped = false;
  var moreOpen = false;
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
  function currentSet() { return categories[activeCategory]; }
  function currentItem() { return currentSet().cards[activeCard]; }

  function renderCategories() {
    categoryRoot.innerHTML = "";
    categories.forEach(function (category, i) {
      var li = document.createElement("li");
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = category.label;
      button.setAttribute("aria-current", String(i === activeCategory));
      button.addEventListener("click", function () {
        activeCategory = i;
        activeCard = 0;
        flipped = false;
        moreOpen = false;
        render();
      });
      li.appendChild(button);
      categoryRoot.appendChild(li);
    });
  }

  function renderTopics() {
    topicRoot.innerHTML = "";
    currentSet().cards.forEach(function (card, i) {
      var li = document.createElement("li");
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = card.q;
      button.setAttribute("aria-current", String(i === activeCard));
      button.addEventListener("click", function () {
        activeCard = i;
        flipped = false;
        moreOpen = false;
        render();
      });
      li.appendChild(button);
      topicRoot.appendChild(li);
    });
  }

  function setFlipped(value) {
    flipped = value;
    var element = cardRoot.querySelector(".flashcard");
    if (element) {
      element.classList.toggle("is-flipped", flipped);
      var faces = element.querySelectorAll(".flashcard-face");
      faces[0].setAttribute("aria-hidden", String(flipped));
      faces[0].querySelector(".flip-action").tabIndex = flipped ? -1 : 0;
      faces[1].setAttribute("aria-hidden", String(!flipped));
      faces[1].querySelector(".flip-action").tabIndex = flipped ? 0 : -1;
    }
  }

  function renderCard() {
    var item = currentItem();
    var teaching = (window.COURSE_TEACHING || {})[item.lesson] || {};
    var total = currentSet().cards.length;
    var html = "";
    html += "<div class='flashcard" + (flipped ? " is-flipped" : "") + "'>";
    html += "<div class='flashcard-inner'>";
    html += "<div class='flashcard-face flashcard-front' aria-hidden='false'>";
    html += "<span class='flashcard-tag'>" + esc(currentSet().label) + "</span>";
    html += "<h2>" + esc(item.q) + "</h2><p>Essaie de répondre avant de retourner la carte.</p><span class='flip-hint'>Cliquer ou appuyer sur Entrée pour révéler</span><button type='button' class='flip-action'>Retourner la carte</button></div>";
    html += "<div class='flashcard-face flashcard-back' aria-hidden='true'>";
    html += "<span class='flashcard-tag'>À retenir</span><h2>" + esc(item.a) + "</h2><p>" + esc(item.detail) + "</p><span class='flip-hint'>Cliquer pour revenir à la question</span><button type='button' class='flip-action'>Revenir à la question</button></div>";
    html += "</div></div>";
    html += "<div class='card-controls'><button class='button button-outline' type='button' data-card='previous' aria-label='Carte précédente'>← Précédente</button>";
    html += "<span class='card-count'>" + (activeCard + 1) + " / " + total + "</span>";
    html += "<button class='button button-outline' type='button' data-card='next' aria-label='Carte suivante'>Suivante →</button></div>";
    html += "<div class='more-info'><button class='more-info-button' type='button' aria-expanded='" + String(moreOpen) + "'>Plus d’infos " + (moreOpen ? "−" : "+") + "</button>";
    html += "<div class='more-info-panel" + (moreOpen ? " is-open" : "") + "'>";
    html += "<h3>" + esc(item.q) + "</h3><p>" + esc(item.detail) + "</p>";
    if (teaching.definition) html += "<div class='card-definition'><strong>Notion liée</strong><p>" + esc(teaching.definition) + "</p><p class='card-model'>" + esc(teaching.model) + "</p></div>";
    if (item.code) html += "<pre><code>" + esc(codeText(item.code)) + "</code></pre>";
    if (teaching.syntax) {
      html += "<details class='card-syntax'><summary>Lire la syntaxe et ses repères</summary><pre><code>" + esc(codeText(teaching.syntax.code)) + "</code></pre><ul>";
      html += teaching.syntax.notes.map(function (note) { return "<li>" + esc(note) + "</li>"; }).join("") + "</ul></details>";
    }
    if (teaching.questions && window.CLabLearning) html += window.CLabLearning.checkHtml(teaching.questions[0], item.lesson + "-memo");
    html += "<section class='card-visual-section'><h4>Visualiser la notion</h4><div class='interactive-lab' data-lesson='" + esc(item.lesson) + "' data-compact='true'></div></section>";
    html += "<a class='button button-primary' href='cours.html?module=" + encodeURIComponent(item.lesson) + "'>Ouvrir le cours complet →</a>";
    html += "</div></div>";
    cardRoot.innerHTML = html;
    if (window.CLabLearning) window.CLabLearning.mount(cardRoot);
    setFlipped(flipped);

    var flashcard = cardRoot.querySelector(".flashcard");
    flashcard.querySelectorAll(".flashcard-face").forEach(function (face) {
      face.addEventListener("click", function () { setFlipped(!flipped); });
    });
    cardRoot.querySelector("[data-card='previous']").addEventListener("click", function () {
      activeCard = (activeCard - 1 + total) % total;
      flipped = false;
      moreOpen = false;
      render();
    });
    cardRoot.querySelector("[data-card='next']").addEventListener("click", function () {
      activeCard = (activeCard + 1) % total;
      flipped = false;
      moreOpen = false;
      render();
    });
    cardRoot.querySelector(".more-info-button").addEventListener("click", function () {
      moreOpen = !moreOpen;
      renderCard();
      cardRoot.querySelector(".more-info-button").focus();
    });
  }

  function render() {
    renderCategories();
    renderTopics();
    renderCard();
  }
  render();
}());







