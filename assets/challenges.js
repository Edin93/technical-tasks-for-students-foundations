(function () {
  var input = document.getElementById("challenge-search");
  var cards = Array.prototype.slice.call(document.querySelectorAll(".challenge-catalog-card"));
  var filters = Array.prototype.slice.call(document.querySelectorAll(".challenge-filter"));
  var count = document.getElementById("challenge-results");
  var empty = document.getElementById("challenge-empty");
  if (!input || !cards.length || !count || !empty) return;

  var activeFilter = "all";
  function update() {
    var query = input.value.trim().toLocaleLowerCase("fr");
    var visible = 0;
    cards.forEach(function (card) {
      var matchesFilter = activeFilter === "all" || card.getAttribute("data-category") === activeFilter;
      var matchesText = !query || (card.textContent + " " + card.getAttribute("data-search")).toLocaleLowerCase("fr").indexOf(query) !== -1;
      var show = matchesFilter && matchesText;
      card.hidden = !show;
      if (show) visible += 1;
    });
    count.textContent = visible + (visible === 1 ? " cahier" : " cahiers");
    empty.hidden = visible !== 0;
  }

  input.addEventListener("input", update);
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.getAttribute("data-filter");
      filters.forEach(function (item) { item.setAttribute("aria-pressed", String(item === button)); });
      update();
    });
  });
  update();
}());
