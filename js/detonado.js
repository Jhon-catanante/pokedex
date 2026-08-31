/* ===== PeoKedex - render do Detonado ===== */
(function () {
  "use strict";

  var GAMES = Array.isArray(window.DETONADO) ? window.DETONADO : [];
  var picker = document.getElementById("gamePicker");
  var content = document.getElementById("gameContent");

  if (!GAMES.length) {
    content.innerHTML = '<p class="empty">Não consegui carregar data/detonado.js.</p>';
    return;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function renderGame(game) {
    var html = "";

    html +=
      '<div class="game-head" style="border-top:4px solid ' + game.color + '">' +
        "<h2>" + esc(game.name) + "</h2>" +
        "<p>Região: <strong>" + esc(game.region) + "</strong></p>" +
        "<p>" + esc(game.intro) + "</p>" +
        '<div class="links">' +
          game.links
            .map(function (l) {
              return '<a href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.label) + " &nearr;</a>";
            })
            .join("") +
        "</div>" +
      "</div>";

    game.steps.forEach(function (step, i) {
      var tips = (step.tips || [])
        .map(function (t) {
          return '<div class="tip"><strong>Dica:</strong> ' + esc(t) + "</div>";
        })
        .join("");

      var videos = (step.videos || [])
        .map(function (v) {
          return '<a class="yt" href="' + v.url + '" target="_blank" rel="noopener">' + esc(v.label) + "</a>";
        })
        .join("");

      html +=
        '<details class="step"' + (i === 0 ? " open" : "") + ">" +
          "<summary>" +
            '<span class="tag">' + esc(step.tag) + "</span>" +
            "<span>" + esc(step.title) + "</span>" +
            (step.lv ? '<span class="lv">' + esc(step.lv) + "</span>" : "") +
          "</summary>" +
          '<div class="step-body">' +
            "<p>" + esc(step.body) + "</p>" +
            tips +
            videos +
          "</div>" +
        "</details>";
    });

    content.innerHTML = html;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  GAMES.forEach(function (game, idx) {
    var btn = document.createElement("button");
    btn.innerHTML = esc(game.short) + "<small>" + esc(game.region) + "</small>";
    if (idx === 0) btn.classList.add("active");
    btn.addEventListener("click", function () {
      picker.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderGame(game);
    });
    picker.appendChild(btn);
  });

  renderGame(GAMES[0]);
})();
