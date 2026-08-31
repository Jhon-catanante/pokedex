/*
 * Baixa dados das 3 primeiras geracoes (1-386) da PokeAPI e gera:
 *   data/pokemon.json / data/pokemon.js  -> lista de Pokemon (com learnset e cry)
 *   data/moves.json    / data/moves.js   -> dicionario de golpes (tipo, poder, PP...)
 *
 * Uso:  node scripts/fetch-pokemon.js
 * Requer Node 18+ (fetch global). Testado no Node 24.
 */

const fs = require("fs");
const path = require("path");

const DATA = path.join(__dirname, "..", "data");
const MAX_ID = 386; // fim da 3a geracao (Deoxys)
const CONCURRENCY = 16;

const GEN_RANGES = [
  { gen: 1, start: 1, end: 151 },
  { gen: 2, start: 152, end: 251 },
  { gen: 3, start: 252, end: 386 },
];

// jogo de referencia por geracao (e fallback quando o Pokemon nao esta nele)
const GAMES = [
  { key: "yellow", vgs: ["yellow", "red-blue"], label: "Gen 1 · Yellow" },
  { key: "crystal", vgs: ["crystal", "gold-silver"], label: "Gen 2 · Crystal" },
  { key: "emerald", vgs: ["emerald", "ruby-sapphire", "firered-leafgreen"], label: "Gen 3 · Emerald" },
];

function genOf(id) {
  return GEN_RANGES.find((r) => id >= r.start && id <= r.end).gen;
}

async function getJSON(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status} em ${url}`);
      return await res.json();
    } catch (err) {
      if (i === tries - 1) throw err;
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await fn(items[idx], idx);
      if (idx % 20 === 0) process.stdout.write(`  ${idx}/${items.length}\r`);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

// prefere a descricao dos jogos das 3 primeiras geracoes (evita texto do SwSh etc.)
const GEN123_VERSIONS = [
  "red", "blue", "yellow", "gold", "silver", "crystal",
  "ruby", "sapphire", "emerald", "firered", "leafgreen",
];
function pickFlavor(entries) {
  const en = entries.filter((e) => e.language.name === "en");
  if (!en.length) return "";
  const era =
    en.find((e) => GEN123_VERSIONS.includes(e.version?.name)) || en[en.length - 1];
  return (era.flavor_text || "").replace(/\s+/g, " ").trim();
}

function flattenChain(chain) {
  const stages = [];
  let level = [chain];
  while (level.length) {
    stages.push(level.map((n) => n.species.name));
    level = level.flatMap((n) => n.evolves_to || []);
  }
  return stages;
}

/* extrai o learnset de UM jogo (primeiro version-group da lista que tiver dados) */
function learnsetFor(pokeMoves, vgs) {
  for (const vg of vgs) {
    const lv = [];
    const tm = [];
    for (const m of pokeMoves) {
      const d = m.version_group_details.find((x) => x.version_group.name === vg);
      if (!d) continue;
      const key = m.move.name;
      if (d.move_learn_method.name === "level-up") lv.push([d.level_learned_at, key]);
      else if (d.move_learn_method.name === "machine") tm.push(key);
    }
    if (lv.length || tm.length) {
      lv.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1]));
      tm.sort();
      return { lv, tm };
    }
  }
  return null;
}

async function main() {
  const ids = Array.from({ length: MAX_ID }, (_, i) => i + 1);

  console.log(`Baixando ${MAX_ID} pokemon + especies da PokeAPI...`);
  const raw = await mapLimit(ids, CONCURRENCY, async (id) => {
    const [p, s] = await Promise.all([
      getJSON(`https://pokeapi.co/api/v2/pokemon/${id}`),
      getJSON(`https://pokeapi.co/api/v2/pokemon-species/${id}`),
    ]);
    return { id, p, s };
  });

  console.log("\nBaixando cadeias de evolucao...");
  const chainUrls = [...new Set(raw.map((r) => r.s.evolution_chain?.url).filter(Boolean))];
  const chainMap = new Map();
  const chains = await mapLimit(chainUrls, CONCURRENCY, (url) => getJSON(url));
  chains.forEach((c) => chainMap.set(c.id, flattenChain(c.chain)));

  const statKey = {
    hp: "hp", attack: "atk", defense: "def",
    "special-attack": "spa", "special-defense": "spd", speed: "spe",
  };

  const usedMoves = new Set();

  const pokemon = raw.map(({ id, p, s }) => {
    const stats = {};
    p.stats.forEach((st) => (stats[statKey[st.stat.name]] = st.base_stat));
    const total = Object.values(stats).reduce((a, b) => a + b, 0);
    const genus = (s.genera.find((g) => g.language.name === "en") || {}).genus || "";
    const chainId = Number((s.evolution_chain?.url || "").match(/\/(\d+)\/?$/)?.[1]);

    const learn = {};
    for (const g of GAMES) {
      const ls = learnsetFor(p.moves, g.vgs);
      if (ls) {
        learn[g.key] = ls;
        ls.lv.forEach(([, k]) => usedMoves.add(k));
        ls.tm.forEach((k) => usedMoves.add(k));
      }
    }

    return {
      id,
      name: p.name,
      gen: genOf(id),
      types: p.types.sort((a, b) => a.slot - b.slot).map((t) => t.type.name),
      stats,
      total,
      height: p.height / 10,
      weight: p.weight / 10,
      genus,
      flavor: pickFlavor(s.flavor_text_entries),
      color: s.color?.name || "",
      legendary: s.is_legendary,
      mythical: s.is_mythical,
      baseHappiness: s.base_happiness,
      captureRate: s.capture_rate,
      evolution: chainMap.get(chainId) || [[p.name]],
      learn,
      cry: {
        latest: p.cries?.latest || `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`,
        legacy: p.cries?.legacy || null,
      },
      sprite: p.sprites.front_default,
      shiny: p.sprites.front_shiny,
      artwork:
        p.sprites.other?.["official-artwork"]?.front_default ||
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };
  });

  console.log(`\nBaixando ${usedMoves.size} golpes (tipo, poder, PP)...`);
  const moveList = [...usedMoves];
  const moveData = await mapLimit(moveList, CONCURRENCY, (key) =>
    getJSON(`https://pokeapi.co/api/v2/move/${key}`)
  );
  const moves = {};
  moveData.forEach((m) => {
    const en = (m.names || []).find((n) => n.language.name === "en");
    moves[m.name] = {
      name: en ? en.name : m.name.replace(/-/g, " "),
      type: m.type.name,
      power: m.power,        // null = status/variavel
      pp: m.pp,
      acc: m.accuracy,       // null = nunca erra
      cat: m.damage_class ? m.damage_class.name : "status", // physical|special|status (moderno)
    };
  });

  const pj = JSON.stringify(pokemon);
  const mj = JSON.stringify(moves);
  fs.writeFileSync(path.join(DATA, "pokemon.json"), pj);
  fs.writeFileSync(path.join(DATA, "pokemon.js"), `window.POKEMON = ${pj};`);
  fs.writeFileSync(path.join(DATA, "moves.json"), mj);
  fs.writeFileSync(path.join(DATA, "moves.js"), `window.MOVES = ${mj};`);

  const kb = (n) => (fs.statSync(path.join(DATA, n)).size / 1024).toFixed(0);
  console.log(
    `OK -> pokemon.js (${kb("pokemon.js")} KB, ${pokemon.length} pokemon) + ` +
    `moves.js (${kb("moves.js")} KB, ${Object.keys(moves).length} golpes)`
  );
}

main().catch((e) => {
  console.error("Falhou:", e);
  process.exit(1);
});
