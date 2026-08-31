/* ===== PeoKedex — lógica da Pokédex ===== */
(function () {
  "use strict";

  var ALL = Array.isArray(window.POKEMON) ? window.POKEMON.slice() : [];
  var MOVES = window.MOVES || {};

  var TYPES_PT = {
    normal: "Normal", fire: "Fogo", water: "Água", electric: "Elétrico",
    grass: "Planta", ice: "Gelo", fighting: "Lutador", poison: "Venenoso",
    ground: "Terra", flying: "Voador", psychic: "Psíquico", bug: "Inseto",
    rock: "Pedra", ghost: "Fantasma", dragon: "Dragão", dark: "Sombrio",
    steel: "Aço", fairy: "Fada"
  };
  var STAT_PT = { hp: "PS", atk: "Ataque", def: "Defesa", spa: "Atq. Esp.", spd: "Def. Esp.", spe: "Velocidade" };

  var TYPE_HEX = {
    normal: "#9099a1", fire: "#ff9d55", water: "#4d90d5", electric: "#f2c94c",
    grass: "#58bd58", ice: "#5fc9c0", fighting: "#d0455f", poison: "#ab6ac8",
    ground: "#d97845", flying: "#8fa8dd", psychic: "#f76a75", bug: "#90c12c",
    rock: "#c7b155", ghost: "#6a5cc0", dragon: "#0f6dc2", dark: "#595265",
    steel: "#5a92a8", fairy: "#ec8fe6"
  };
  function hexOf(t) { return TYPE_HEX[t] || "#9099a1"; }

  // categoria física/especial das gerações 1-3 é definida pelo TIPO do golpe
  var PHYS_TYPES = ["normal", "fighting", "poison", "ground", "flying", "bug", "rock", "ghost", "steel"];
  function catOf(mv) {
    if (!mv) return "status";
    if (mv.cat === "status" || mv.power == null) return "status";
    return PHYS_TYPES.indexOf(mv.type) !== -1 ? "physical" : "special";
  }
  var CAT_PT = { physical: "Físico", special: "Especial", status: "Status" };

  var GAMES = [
    { key: "yellow", label: "Yellow", smogon: "rb" },
    { key: "crystal", label: "Crystal", smogon: "gs" },
    { key: "emerald", label: "Emerald", smogon: "rs" }
  ];

  // golpes de utilidade priorizados no "set sugerido"
  var UTILITY = [
    "swords-dance", "dragon-dance", "calm-mind", "nasty-plot", "bulk-up", "agility",
    "recover", "soft-boiled", "milk-drink", "moonlight", "morning-sun", "synthesis", "rest",
    "spore", "sleep-powder", "hypnosis", "sing", "thunder-wave", "will-o-wisp", "toxic",
    "leech-seed", "substitute", "spikes", "curse", "baton-pass", "roar", "haze"
  ];

  var grid = document.getElementById("grid");
  var emptyMsg = document.getElementById("empty");
  var countEl = document.getElementById("count");
  var searchEl = document.getElementById("search");
  var typeEl = document.getElementById("typeFilter");
  var sortEl = document.getElementById("sortBy");
  var genTabs = document.getElementById("genTabs");
  var modal = document.getElementById("modal");
  var sheet = document.getElementById("sheet");

  var state = { gen: "all", q: "", type: "", sort: "id" };

  /* ---------- áudio (grito do Pokémon) ---------- */
  var audio = new Audio();
  audio.volume = 0.4;
  function playCry(p) {
    if (!p.cry) return;
    var url = (p.gen <= 2 && p.cry.legacy) ? p.cry.legacy : p.cry.latest;
    try {
      audio.pause();
      audio.src = url;
      audio.currentTime = 0;
      var pr = audio.play();
      if (pr && pr.catch) pr.catch(function () {
        if (url !== p.cry.latest) { audio.src = p.cry.latest; audio.play().catch(function () {}); }
      });
    } catch (e) {}
  }

  Object.keys(TYPES_PT).forEach(function (t) {
    if (ALL.some(function (p) { return p.types.indexOf(t) !== -1; })) {
      var o = document.createElement("option");
      o.value = t; o.textContent = TYPES_PT[t];
      typeEl.appendChild(o);
    }
  });

  function byId(id) { return ALL.find(function (p) { return p.id === id; }); }
  function byName(name) { return ALL.find(function (p) { return p.name === name; }); }
  function displayName(p) {
    var n = p.name.replace(/-(normal|standard|incarnate)$/, "");
    return n.charAt(0).toUpperCase() + n.slice(1);
  }
  function moveLabel(key) { return (MOVES[key] && MOVES[key].name) || key.replace(/-/g, " "); }
  function typeBadge(t) { return '<span class="type t-' + t + '">' + (TYPES_PT[t] || t) + "</span>"; }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---------- filtro + ordenação ---------- */
  function apply() {
    var q = state.q.trim().toLowerCase();
    var list = ALL.filter(function (p) {
      if (state.gen !== "all" && String(p.gen) !== state.gen) return false;
      if (state.type && p.types.indexOf(state.type) === -1) return false;
      if (q) {
        var num = String(p.id), padded = num.padStart(3, "0");
        if (p.name.indexOf(q) === -1 && num !== q && padded !== q) return false;
      }
      return true;
    });
    list.sort(function (a, b) {
      if (state.sort === "name") return a.name.localeCompare(b.name);
      if (state.sort === "total") return b.total - a.total;
      return a.id - b.id;
    });
    render(list);
  }

  function render(list) {
    grid.innerHTML = "";
    emptyMsg.hidden = list.length > 0;
    countEl.textContent = list.length + " de " + ALL.length + " Pokémon";

    var frag = document.createDocumentFragment();
    list.forEach(function (p, i) {
      var card = document.createElement("div");
      card.className = "card";
      card.tabIndex = 0;
      card.style.setProperty("--type", hexOf(p.types[0]));
      card.style.setProperty("--type2", hexOf(p.types[1] || p.types[0]));
      card.style.setProperty("--i", Math.min(i, 28));
      card.style.setProperty("--sway", (-(i % 11) * 0.27).toFixed(2) + "s");
      card.innerHTML =
        '<div class="dexno">Nº ' + String(p.id).padStart(3, "0") + "</div>" +
        '<div class="sprite"><img loading="lazy" alt="' + displayName(p) + '" src="' + (p.sprite || p.artwork) + '" ' +
        'onerror="this.onerror=null;this.src=\'' + p.artwork + "'\" /></div>" +
        '<div class="cname">' + displayName(p) + "</div>" +
        '<div class="types">' + p.types.map(typeBadge).join("") + "</div>";

      function activate() {
        playCry(p);
        card.classList.remove("cry");
        void card.offsetWidth;      // reinicia a animação
        card.classList.add("cry");
        setTimeout(function () { card.classList.remove("cry"); }, 620);
        openSheet(p);
      }
      card.addEventListener("click", activate);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); }
      });
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  /* ---------- ficha ---------- */
  function statRow(key, val) {
    var pct = Math.min(100, Math.round((val / 200) * 100));
    return '<div class="stat-row"><span>' + STAT_PT[key] + "</span><b>" + val +
      '</b><span class="bar"><i style="width:' + pct + '%"></i></span></div>';
  }

  function evoHtml(stages) {
    if (!stages || stages.length < 2) return "";
    var parts = [];
    stages.forEach(function (stage, i) {
      if (i > 0) parts.push('<span class="arrow">&rarr;</span>');
      parts.push(stage.map(function (nm) {
        var sp = byName(nm), img = sp ? (sp.sprite || sp.artwork) : "";
        var label = nm.charAt(0).toUpperCase() + nm.slice(1);
        return '<span class="stage">' + (img ? '<img alt="" src="' + img + '" />' : "") + label + "</span>";
      }).join(""));
    });
    return '<h4>Evolução</h4><div class="evo">' + parts.join("") + "</div>";
  }

  function moveChip(key) {
    var mv = MOVES[key];
    var t = mv ? mv.type : "normal";
    var pw = mv && mv.power != null ? mv.power : "—";
    return '<span class="mv t-' + t + '" title="' + esc(TYPES_PT[t] || t) +
      (mv ? " · " + CAT_PT[catOf(mv)] + (mv.power != null ? " · Poder " + mv.power : "") + " · PP " + mv.pp : "") +
      '">' + esc(moveLabel(key)) + '<b>' + pw + '</b></span>';
  }

  /* set sugerido: melhor STAB + cobertura + utilidade, a partir do learnset do jogo */
  function suggestSet(p, gameKey) {
    var ls = p.learn[gameKey];
    if (!ls) return null;
    var pool = {};
    ls.lv.forEach(function (e) { pool[e[1]] = true; });
    ls.tm.forEach(function (k) { pool[k] = true; });
    var keys = Object.keys(pool);

    var dmg = keys.filter(function (k) {
      var m = MOVES[k]; return m && m.power != null && catOf(m) !== "status";
    }).map(function (k) {
      var m = MOVES[k];
      var stab = p.types.indexOf(m.type) !== -1;
      return { k: k, t: m.type, pw: m.power, score: m.power * (stab ? 1.5 : 1) + (m.acc == null || m.acc >= 95 ? 5 : 0) };
    }).sort(function (a, b) { return b.score - a.score; });

    var chosen = [], usedTypes = {};
    function take(entry) { if (entry && chosen.indexOf(entry.k) === -1) { chosen.push(entry.k); usedTypes[entry.t] = true; } }

    take(dmg[0]);                                            // melhor golpe (quase sempre STAB)
    take(dmg.find(function (d) { return !usedTypes[d.t]; })); // cobertura de outro tipo
    take(dmg.find(function (d) { return chosen.indexOf(d.k) === -1; })); // 3º melhor dano

    var util = UTILITY.find(function (u) { return pool[u]; });
    if (util && chosen.length < 4) chosen.push(util);
    for (var i = 0; chosen.length < 4 && i < dmg.length; i++) {
      if (chosen.indexOf(dmg[i].k) === -1) chosen.push(dmg[i].k);
    }
    return chosen.slice(0, 4);
  }

  function learnBlock(p) {
    var games = GAMES.filter(function (g) { return p.learn[g.key]; });
    if (!games.length) return "";

    var tabs = games.map(function (g, i) {
      return '<button class="lbtn' + (i === 0 ? " active" : "") + '" data-game="' + g.key + '">' + g.label + "</button>";
    }).join("");

    var panels = games.map(function (g, i) {
      var ls = p.learn[g.key];
      var set = suggestSet(p, g.key) || [];
      var smog = "https://www.smogon.com/dex/" + g.smogon + "/pokemon/" +
        p.name.replace(/-(normal|standard|incarnate)$/, "") + "/";

      var lvRows = ls.lv.map(function (e) {
        return '<div class="lv-row"><span class="lvl">' + (e[0] > 1 ? "Nv. " + e[0] : "Início") +
          "</span>" + moveChip(e[1]) + "</div>";
      }).join("");

      var tmChips = ls.tm.length
        ? ls.tm.map(moveChip).join("")
        : '<span class="muted">— sem MT/MH neste jogo —</span>';

      return '<div class="lpanel' + (i === 0 ? " active" : "") + '" data-game="' + g.key + '">' +
        '<div class="set-card">' +
          '<div class="set-head"><h5>Set sugerido</h5>' +
            '<a href="' + smog + '" target="_blank" rel="noopener">Análise da comunidade (Smogon) &nearr;</a></div>' +
          '<div class="set-moves">' + (set.length ? set.map(moveChip).join("") : '<span class="muted">learnset insuficiente</span>') + "</div>" +
          '<p class="set-note">Gerado automaticamente do learnset (melhor STAB + cobertura). Para o set oficial da comunidade, veja o Smogon.</p>' +
        "</div>" +
        '<h5>Golpes por nível</h5><div class="lv-list">' + lvRows + "</div>" +
        '<details class="tm-wrap"><summary>MT / MH (' + ls.tm.length + ")</summary>" +
          '<div class="mv-grid">' + tmChips + "</div></details>" +
      "</div>";
    }).join("");

    return '<h4>Golpes &amp; set — por jogo</h4>' +
      '<div class="learn"><div class="ltabs">' + tabs + "</div>" + panels + "</div>";
  }

  function openSheet(p) {
    var hc = hexOf(p.types[0]), hc2 = hexOf(p.types[1] || p.types[0]);
    var legendTag = p.legendary ? '<span class="badge-legend">Lendário</span>'
      : p.mythical ? '<span class="badge-legend">Mítico</span>' : "";

    sheet.innerHTML =
      '<div class="sheet-head" style="--hc:' + hc + ';--hc2:' + hc2 + '">' +
        '<div class="row1">' +
          '<span class="dexno">Nº ' + String(p.id).padStart(3, "0") + "</span>" +
          "<div><h2>" + displayName(p) + " " + legendTag + "</h2>" +
          '<div class="genus">' + esc(p.genus || "") + " · Geração " + p.gen + "</div></div>" +
          '<button class="close-x" aria-label="Fechar">&times;</button>' +
        "</div>" +
      "</div>" +
      '<div class="sheet-hero"><img class="cry-btn" alt="' + displayName(p) + '" src="' + p.artwork + '" ' +
        'onerror="this.onerror=null;this.src=\'' + (p.sprite || "") + "'\" title=\"Tocar o grito\" /></div>" +
      '<div class="sheet-body">' +
        '<p class="flavor">' + esc(p.flavor || "") + "</p>" +
        '<div class="types">' + p.types.map(typeBadge).join("") + "</div>" +
        '<div class="facts">' +
          "<div><span>Altura</span>" + p.height.toFixed(1) + " m</div>" +
          "<div><span>Peso</span>" + p.weight.toFixed(1) + " kg</div>" +
          "<div><span>Taxa de captura</span>" + p.captureRate + "</div>" +
          "<div><span>Felicidade base</span>" + p.baseHappiness + "</div>" +
        "</div>" +
        "<h4>Status base (total " + p.total + ")</h4>" +
        statRow("hp", p.stats.hp) + statRow("atk", p.stats.atk) + statRow("def", p.stats.def) +
        statRow("spa", p.stats.spa) + statRow("spd", p.stats.spd) + statRow("spe", p.stats.spe) +
        evoHtml(p.evolution) +
        learnBlock(p) +
      "</div>";

    sheet.querySelector(".close-x").addEventListener("click", closeSheet);
    var cryBtn = sheet.querySelector(".cry-btn");
    if (cryBtn) cryBtn.addEventListener("click", function () {
      playCry(p);
      cryBtn.classList.remove("shake"); void cryBtn.offsetWidth; cryBtn.classList.add("shake");
      setTimeout(function () { cryBtn.classList.remove("shake"); }, 620);
    });

    var learn = sheet.querySelector(".learn");
    if (learn) learn.addEventListener("click", function (e) {
      var b = e.target.closest(".lbtn");
      if (!b) return;
      var g = b.dataset.game;
      learn.querySelectorAll(".lbtn").forEach(function (x) { x.classList.toggle("active", x === b); });
      learn.querySelectorAll(".lpanel").forEach(function (x) { x.classList.toggle("active", x.dataset.game === g); });
    });

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    if (history.replaceState) history.replaceState(null, "", "#" + String(p.id).padStart(3, "0"));
  }

  function closeSheet() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
  }

  modal.addEventListener("click", function (e) { if (e.target === modal) closeSheet(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });

  genTabs.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    genTabs.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    state.gen = btn.dataset.gen;
    apply();
  });
  searchEl.addEventListener("input", function () { state.q = searchEl.value; apply(); });
  typeEl.addEventListener("change", function () { state.type = typeEl.value; apply(); });
  sortEl.addEventListener("change", function () { state.sort = sortEl.value; apply(); });

  if (!ALL.length) {
    grid.innerHTML =
      '<p class="empty">Não consegui carregar os dados (data/pokemon.js). ' +
      "Rode <code>node scripts/fetch-pokemon.js</code> para gerar o arquivo.</p>";
  } else {
    apply();
    var hash = (location.hash || "").replace(/[^0-9]/g, "");
    if (hash) { var t = byId(parseInt(hash, 10)); if (t) openSheet(t); }
  }
})();
