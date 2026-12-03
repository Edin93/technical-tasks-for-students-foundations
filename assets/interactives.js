(function () {
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
    });
  }
  function lineText(value) {
    return String(value == null ? "" : value).replace(/\\n/g, "\n");
  }
  function checkHtml(question, key) {
    if (!question) return "";
    var html = "<fieldset class='learning-check' data-correct='" + Number(question.answer) + "' data-explanation='" + esc(question.explanation) + "'>";
    html += "<legend><span class='check-kicker'>À toi de vérifier</span>" + esc(question.q) + "</legend><div class='check-options'>";
    html += (question.options || []).map(function (option, index) {
      return "<button type='button' class='check-option' data-answer='" + index + "'>" + esc(option) + "</button>";
    }).join("");
    html += "</div><p class='check-feedback' role='status' aria-live='polite'></p></fieldset>";
    return html;
  }

  function addSvg(parent, name, attributes) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attributes).forEach(function (key) { el.setAttribute(key, attributes[key]); });
    parent.appendChild(el);
    return el;
  }
  function wrapLabel(text, limit) {
    var words = String(text || "").split(/\s+/);
    var rows = [];
    var row = "";
    words.forEach(function (word) {
      var candidate = row ? row + " " + word : word;
      if (candidate.length > limit && row) {
        rows.push(row);
        row = word;
      } else row = candidate;
    });
    if (row) rows.push(row);
    return rows.slice(0, 3);
  }
  function drawDiagram(svg, steps, active) {
    var ns = "http://www.w3.org/2000/svg";
    var width = Math.max(540, steps.length * 164);
    svg.setAttribute("viewBox", "0 0 " + width + " 132");
    svg.setAttribute("width", width);
    svg.setAttribute("height", "132");
    svg.replaceChildren();
    var defs = addSvg(svg, "defs", {});
    var marker = addSvg(defs, "marker", {id:"lab-arrow-" + Math.random().toString(36).slice(2), viewBox:"0 0 10 10", refX:"8", refY:"5", markerWidth:"6", markerHeight:"6", orient:"auto-start-reverse"});
    addSvg(marker, "path", {d:"M 0 0 L 10 5 L 0 10 z", fill:"#8190ad"});
    var markerId = marker.getAttribute("id");
    steps.forEach(function (_step, index) {
      if (index < steps.length - 1) {
        var x1 = 36 + index * 164 + 116;
        var x2 = 36 + (index + 1) * 164 - 4;
        addSvg(svg, "line", {x1:x1, y1:64, x2:x2, y2:64, class:"lab-connector", "marker-end":"url(#" + markerId + ")"});
      }
    });
    steps.forEach(function (step, index) {
      var x = 36 + index * 164;
      var group = addSvg(svg, "g", {class:"lab-node " + (index === active ? "is-active" : index < active ? "is-past" : "is-future")});
      var shape = step.shape || "process";
      if (shape === "start" || shape === "end") addSvg(group, "rect", {x:x, y:"38", width:"116", height:"52", rx:"26", class:"lab-node-shape"});
      else if (shape === "decision") addSvg(group, "polygon", {points:(x+58)+",32 "+(x+118)+",64 "+(x+58)+",96 "+(x-2)+",64", class:"lab-node-shape"});
      else if (shape === "output") addSvg(group, "polygon", {points:(x+10)+",38 "+(x+116)+",38 "+(x+106)+",90 "+x+",90", class:"lab-node-shape"});
      else addSvg(group, "rect", {x:x, y:"38", width:"116", height:"52", rx:"8", class:"lab-node-shape"});
      var lines = wrapLabel(step.label, 14);
      var text = addSvg(group, "text", {x:x+58, y:64 - ((lines.length - 1) * 8), "text-anchor":"middle", class:"lab-node-label"});
      lines.forEach(function (line, lineIndex) {
        var tspan = addSvg(text, "tspan", {x:x+58, dy:lineIndex === 0 ? "0" : "16"});
        tspan.textContent = line;
      });
      var number = addSvg(group, "text", {x:x+58, y:"116", "text-anchor":"middle", class:"lab-node-number"});
      number.textContent = String(index + 1);
    });
  }
  function treeSvg(container, visual, active) {
    var levels = visual.nodes || [];
    var width = 460;
    var height = 60 + levels.length * 68;
    var svg = addSvg(container, "svg", {viewBox:"0 0 " + width + " " + height, role:"img", "aria-label":"Schéma d’un arbre binaire"});
    var points = [];
    levels.forEach(function (level, depth) {
      points[depth] = level.map(function (value, index) {
        return {x:(index + 0.5) * (width / level.length), y:38 + depth * 68, value:value};
      });
    });
    for (var depth = 0; depth < points.length - 1; depth++) {
      points[depth].forEach(function (point, index) {
        [index * 2, index * 2 + 1].forEach(function (childIndex) {
          var child = points[depth + 1][childIndex];
          if (child && child.value !== "—") addSvg(svg, "line", {x1:point.x, y1:point.y+18, x2:child.x, y2:child.y-18, class:"lab-tree-edge"});
        });
      });
    }
    var flatIndex = 0;
    points.forEach(function (level) {
      level.forEach(function (point) {
        if (point.value !== "—") {
          var cls = flatIndex === active ? "lab-tree-node is-active" : "lab-tree-node";
          addSvg(svg, "circle", {cx:point.x, cy:point.y, r:"18", class:cls});
          var label = addSvg(svg, "text", {x:point.x, y:point.y+5, "text-anchor":"middle", class:"lab-tree-label"});
          label.textContent = point.value;
        }
        flatIndex += 1;
      });
    });
  }
  function renderObjectView(container, id, current, stepVisual) {
    if (!container) return;
    var preset = (window.COURSE_VISUALS || {})[id];
    if (!stepVisual && !preset) { container.innerHTML = ""; container.hidden = true; return; }
    var visual = stepVisual || Object.assign({}, preset, preset.frames && preset.frames[current % preset.frames.length] ? preset.frames[current % preset.frames.length] : {});
    container.hidden = false;
    var html = "<strong class='lab-object-title'>" + esc(visual.title) + "</strong>";
    var active = visual.highlight != null ? Number(Array.isArray(visual.highlight) ? visual.highlight[current % visual.highlight.length] : visual.highlight) : current;
    var items;
    if (visual.type === "pipeline") {
      items = visual.items || [];
      if (visual.highlight == null) active = current % Math.max(1, items.length);
      html += "<div class='lab-pipeline'>" + items.map(function (item, index) {
        return "<span class='lab-pipeline-node" + (index === active ? " is-active" : index < active ? " is-past" : "") + "'>" + esc(item) + "</span>" + (index < items.length - 1 ? "<span class='lab-object-arrow' aria-hidden='true'>→</span>" : "");
      }).join("") + "</div>";
    } else if (visual.type === "cells") {
      items = visual.items || [];
      if (visual.highlight == null) active = current % Math.max(1, items.length);
      html += "<div class='lab-cells'>" + items.map(function (item, index) {
        var label = visual.labels && visual.labels[index] != null ? visual.labels[index] : String(index);
        return "<div class='lab-cell" + (index === active ? " is-active" : "") + "'><small>" + esc(label) + "</small><strong>" + esc(item) + "</strong></div>";
      }).join("") + "</div>";
    } else if (visual.type === "matrix") {
      html += "<div class='lab-matrix-wrap'><table class='lab-matrix'><thead><tr><th></th>" + (visual.rows[0] || []).map(function (_cell, index) { return "<th>col " + index + "</th>"; }).join("") + "</tr></thead><tbody>";
      html += (visual.rows || []).map(function (row, rowIndex) {
        return "<tr><th>" + esc((visual.rowLabels || [])[rowIndex] || "rangée " + rowIndex) + "</th>" + row.map(function (cell, colIndex) {
          var isActive = (visual.highlight != null ? Number(visual.highlight) : current % (row.length * visual.rows.length)) === rowIndex * row.length + colIndex;
          return "<td class='" + (isActive ? "is-active" : "") + "'>" + esc(cell) + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>";
    } else if (visual.type === "fields" || visual.type === "pointers" || visual.type === "stack") {
      items = visual.items || [];
      if (visual.highlight == null) active = current % Math.max(1, items.length);
      html += "<div class='lab-fields" + (visual.type === "stack" ? " is-stack" : "") + "'>" + items.map(function (item, index) {
        return "<div class='lab-field" + (index === active ? " is-active" : "") + "'><span>" + esc(item[0]) + "</span><strong>" + esc(item[1]) + "</strong>" + (item[2] ? "<small>" + esc(item[2]) + "</small>" : "") + "</div>";
      }).join("") + "</div>";
    } else if (visual.type === "branches") {
      items = visual.items || [];
      if (visual.highlight == null) active = current % Math.max(1, items.length);
      html += "<div class='lab-branches'>" + items.map(function (item, index) {
        return "<div class='lab-branch" + (index === active ? " is-active" : "") + "'><span class='lab-branch-question'>" + esc(item[0]) + "</span><span class='lab-object-arrow' aria-hidden='true'>→</span><strong>" + esc(item[1]) + "</strong></div>";
      }).join("") + "</div>";
    } else if (visual.type === "list") {
      items = visual.items || [];
      if (visual.highlight == null) active = current % Math.max(1, items.length);
      html += "<div class='lab-linked-list'>" + items.map(function (item, index) {
        return "<span class='lab-list-node" + (index === active ? " is-active" : "") + "'>" + esc(item) + "</span>" + (index < items.length - 1 ? "<span class='lab-object-arrow' aria-hidden='true'>→</span>" : "<span class='lab-list-null'>NULL</span>");
      }).join("") + "</div>";
    } else if (visual.type === "buckets") {
      items = visual.items || [];
      if (visual.highlight == null) active = current % Math.max(1, items.length);
      html += "<div class='lab-buckets'>" + items.map(function (item, index) {
        return "<div class='lab-bucket" + (index === active ? " is-active" : "") + "'><small>case " + esc(item[0]) + "</small><strong>" + esc(item[1]) + "</strong></div>";
      }).join("") + "</div>";
    } else if (visual.type === "tree") {
      html += "<div class='lab-tree-wrap'></div>";
    } else if (visual.type === "bars") {
      items = visual.items || [];
      if (visual.highlight == null) active = current % Math.max(1, items.length);
      var max = Math.max.apply(null, items.map(function (item) { return item[1]; }));
      html += "<div class='lab-bars'>" + items.map(function (item, index) {
        return "<div class='lab-bar-row" + (index === active ? " is-active" : "") + "'><span>" + esc(item[0]) + "</span><i><b style='width:" + Math.max(6, item[1] / max * 100) + "%'></b></i><strong>" + esc(item[1]) + "</strong></div>";
      }).join("") + "</div>";
    }
    container.innerHTML = html;
    if (visual.type === "tree") treeSvg(container.querySelector(".lab-tree-wrap"), visual, active);
  }
  function renderLab(root) {
    var id = root.getAttribute("data-lesson");
    var lab = (window.COURSE_LABS || {})[id];
    if (!lab) return;
    var examples = lab.examples && lab.examples.length ? lab.examples : [lab];
    var exampleIndex = Math.max(0, Math.min(examples.length - 1, Number(root.getAttribute("data-lab-example") || 0)));
    var example = examples[exampleIndex];
    if (!example || !example.steps || !example.steps.length) return;
    root.setAttribute("data-mounted", "true");
    var current = 0;
    var phases = [], seenPhases = {};
    example.steps.forEach(function (step) {
      var phase = step.phase || step.label;
      if (!seenPhases[phase]) { seenPhases[phase] = true; phases.push({ label: phase, phase: phase }); }
    });
    var html = "<div class='lab-heading'><span class='lab-eyebrow'>Trace C · exemple " + (exampleIndex + 1) + " sur " + examples.length + "</span><h3>" + esc(example.title || lab.title) + "</h3></div>";
    html += "<p class='lab-intro'>" + esc(example.context || lab.intro || "Suis les instructions du programme une par une.") + "</p>";
    html += "<div class='lab-code-wrap'><span class='code-label'>" + esc(example.language === "terminal" ? "Commande GCC" : "Code C") + " · ligne active mise en évidence</span><pre class='lab-code' tabindex='0'><code>" + String(example.code || "").split(/\r?\n/).map(function (line, index) { return "<span class='lab-code-line' data-line='" + (index + 1) + "'><i aria-hidden='true'>" + (index + 1) + "</i><b>" + esc(line || " ") + "</b></span>"; }).join("") + "</code></pre></div>";
    html += "<div class='lab-diagram-scroll' tabindex='0' aria-label='Étapes générales du parcours'><svg class='lab-visual-svg' role='img' aria-label='Phases générales du scénario; l’étape active change avec la trace'></svg></div><div class='lab-object-view'></div>";
    html += "<div class='lab-controls'><button type='button' class='lab-button' data-lab-action='previous' aria-label='Étape précédente'>← Précédente</button>";
    html += "<label class='lab-progress-label'>Instruction <span class='lab-progress-current'>1</span> sur " + example.steps.length + "<input class='lab-progress' type='range' min='0' max='" + (example.steps.length - 1) + "' value='0' aria-label='Choisir une instruction de la trace'></label>";
    html += "<button type='button' class='lab-button lab-button-next' data-lab-action='next'>Suivante →</button><button type='button' class='lab-button lab-button-reset' data-lab-action='reset'>Recommencer</button></div>";
    html += "<div class='lab-explanation' aria-live='polite'><span class='lab-current-title'></span><p class='lab-current-detail'></p><div class='lab-state-row'><span>État du programme maintenant</span><strong class='lab-state'></strong></div><div class='lab-result'><span>Sortie produite jusque-là</span><pre class='lab-result-text'></pre></div></div>";
    html += "<p class='lab-note'>La trace suit le code d’exemple instruction par instruction. Elle illustre le déroulement et ne lance pas un compilateur dans le navigateur.</p>";
    root.innerHTML = html;
    var svg = root.querySelector(".lab-visual-svg");
    var progress = root.querySelector(".lab-progress");
    var prev = root.querySelector("[data-lab-action='previous']");
    var next = root.querySelector("[data-lab-action='next']");
    var currentLabel = root.querySelector(".lab-progress-current");
    var title = root.querySelector(".lab-current-title");
    var detail = root.querySelector(".lab-current-detail");
    var state = root.querySelector(".lab-state");
    var result = root.querySelector(".lab-result-text");
    var codeLines = root.querySelectorAll(".lab-code-line");
    function showStep(index) {
      current = Math.max(0, Math.min(example.steps.length - 1, index));
      var step = example.steps[current];
      progress.value = String(current);
      currentLabel.textContent = String(current + 1);
      title.textContent = step.label;
      detail.textContent = step.detail || "Suis cette étape, puis avance pour observer l’état suivant.";
      state.textContent = step.state;
      result.textContent = lineText(step.result || "Aucune sortie visible à ce stade.");
      prev.disabled = current === 0;
      next.disabled = current === example.steps.length - 1;
      var activeLine = Number(step.line || 0);
      Array.prototype.forEach.call(codeLines, function (line) {
        var active = Number(line.getAttribute("data-line")) === activeLine;
        line.classList.toggle("is-current", active);
        if (active && current > 0) line.setAttribute("aria-current", "step"); else line.removeAttribute("aria-current");
      });
      var phaseIndex = Math.max(0, phases.findIndex(function (phase) { return phase.phase === (step.phase || step.label); }));
      drawDiagram(svg, phases, phaseIndex);
      renderObjectView(root.querySelector(".lab-object-view"), id, current, step.visual);
    }
    prev.addEventListener("click", function () { showStep(current - 1); });
    next.addEventListener("click", function () { showStep(current + 1); });
    root.querySelector("[data-lab-action='reset']").addEventListener("click", function () { showStep(0); });
    progress.addEventListener("input", function () { showStep(Number(progress.value)); });
    root.addEventListener("keydown", function (event) {
      if (event.altKey && event.key === "ArrowRight") { event.preventDefault(); showStep(current + 1); }
      if (event.altKey && event.key === "ArrowLeft") { event.preventDefault(); showStep(current - 1); }
    });
    showStep(0);
  }

  function mount(root) {
    var scope = root || document;
    scope.querySelectorAll(".learning-check:not([data-mounted])").forEach(function (check) {
      check.setAttribute("data-mounted", "true");
      var buttons = Array.prototype.slice.call(check.querySelectorAll(".check-option"));
      var feedback = check.querySelector(".check-feedback");
      buttons.forEach(function (button) {
        button.addEventListener("click", function () {
          var correct = Number(button.getAttribute("data-answer")) === Number(check.getAttribute("data-correct"));
          buttons.forEach(function (option) {
            option.classList.remove("is-correct", "is-wrong");
            option.removeAttribute("aria-pressed");
          });
          button.classList.add(correct ? "is-correct" : "is-wrong");
          button.setAttribute("aria-pressed", "true");
          feedback.classList.toggle("is-correct", correct);
          feedback.classList.toggle("is-wrong", !correct);
          feedback.textContent = (correct ? "Bonne réponse. " : "Pas tout à fait. ") + check.getAttribute("data-explanation");
        });
      });
    });
    scope.querySelectorAll(".interactive-lab:not([data-mounted])").forEach(renderLab);
  }

  window.CLabLearning = { checkHtml: checkHtml, mount: mount };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { mount(document); });
  else mount(document);
}());
