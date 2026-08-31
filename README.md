# PeoKedex

Site com uma **Pokédex das gerações 1, 2 e 3** (Kanto, Johto e Hoenn — 386 Pokémon)
e um **detonado escrito** de Red/Blue, Gold/Silver e Ruby/Sapphire, com links de
vídeo do YouTube nos pontos que costumam travar o jogador.

## Front-end

Design atualizado (2025): header de vidro com blur, cartões com brilho na cor do
tipo, tema **claro/escuro** (botão no header, lembra a escolha), fonte Inter +
Outfit, animações suaves e ficha em modal com barras de status animadas.
Link direto para um Pokémon: `index.html#025` já abre a ficha do Pikachu.

- **Grito do Pokémon:** clicar no card (ou no sprite dentro da ficha) toca o
  cry do jogo — versão *legacy* (GB/GBC) para Gen 1-2, *latest* para Gen 3.
- **Animação:** os sprites ficam com um balanço leve contínuo e dão uma
  "sacudida" ao serem clicados (respeita `prefers-reduced-motion`).
- **Golpes & set (por jogo):** cada ficha tem abas Yellow / Crystal / Emerald com
  os golpes por nível (tipo, poder, PP), a lista de MT/MH e um **set sugerido**
  gerado do learnset (melhor STAB + cobertura) + link para a análise da
  comunidade no **Smogon**. Categoria físico/especial segue a regra por tipo das
  gerações 1-3.
- **Detonado:** cada seção tem **um vídeo fixo** do YouTube (guia dedicado nos
  pontos difíceis; detonado completo de referência no resto).

## Como abrir

**Opção 1 — clique duplo:** abra `index.html` no navegador. Os dados vêm de
`data/pokemon.js`, então funciona sem servidor (só os sprites precisam de internet).

**Opção 2 — servidor local (recomendado):**

```bash
# Python
python -m http.server 8777
# ou Node
npx serve .
```

Depois acesse http://localhost:8777

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | Pokédex: busca, filtro por tipo, abas por geração, modal com status/evolução |
| `detonado.html` | Detonado dos 3 jogos, por seções, com vídeos |
| `data/pokemon.json` / `data/pokemon.js` | Dados dos 386 Pokémon: stats, evolução, cry, learnset por jogo (gerado da PokéAPI) |
| `data/moves.json` / `data/moves.js` | Dicionário de golpes: tipo, poder, PP, precisão |
| `data/detonado.js` | Texto do detonado + 1 vídeo fixo por seção |
| `scripts/fetch-pokemon.js` | Regera os dados da Pokédex |

## Atualizar os dados da Pokédex

```bash
node scripts/fetch-pokemon.js
```

Baixa tudo da [PokéAPI](https://pokeapi.co) e regrava `data/pokemon.json` e `data/pokemon.js`.

## Publicar de graça

É um site estático — dá para hospedar em GitHub Pages, Netlify, Cloudflare Pages
ou Vercel arrastando a pasta.

## Créditos

Dados: PokéAPI · Sprites: repositório PokeAPI/sprites ·
Pokémon © Nintendo / Game Freak / The Pokémon Company. Projeto pessoal, sem fins lucrativos.
