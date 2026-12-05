# PeoKedex

Pokédex das gerações 1, 2 e 3 (Kanto, Johto e Hoenn, 386 Pokémon) com detonado escrito de
Red/Blue, Gold/Silver e Ruby/Sapphire.

**Acesse:** https://jhon-catanante.github.io/pokedex/

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-script_de_dados-339933?logo=nodedotjs&logoColor=white)

## Sobre

Fiz este projeto para reunir em um só lugar o que eu consultava em vários sites enquanto jogava as
três primeiras gerações: status, evolução, golpes por jogo e um detonado que aponta exatamente os
trechos em que o jogador costuma travar.

Foi também o projeto em que pratiquei consumo de API e geração de dados estáticos: em vez de chamar
a PokéAPI a cada acesso, escrevi um script em Node.js que baixa e normaliza os dados uma vez, e o
site passa a funcionar sem servidor.

## Funcionalidades

- **Pokédex:** busca, filtro por tipo, abas por geração e ficha em modal com status animados e
  cadeia de evolução. Link direto para um Pokémon pela URL (`#025` abre a ficha do Pikachu).
- **Golpes por jogo:** abas Yellow, Crystal e Emerald com golpes por nível (tipo, poder e PP),
  lista de MT/MH e um set sugerido calculado a partir do learnset (melhor STAB e cobertura).
  A categoria física/especial segue a regra por tipo das gerações 1 a 3.
- **Grito do Pokémon:** clique no card ou no sprite para ouvir o cry, na versão de cada geração.
- **Detonado:** texto dividido por seções, cada uma com um vídeo de apoio nos pontos difíceis.
- **Tema claro e escuro:** com preferência salva e animações que respeitam `prefers-reduced-motion`.

## Decisões técnicas

| Decisão | Motivo |
|---|---|
| Dados pré-gerados em `data/` | O site abre instantaneamente e funciona sem backend. O script `scripts/fetch-pokemon.js` regera tudo a partir da PokéAPI quando necessário. |
| Dados expostos também como `.js` | Permite abrir o `index.html` direto do disco, sem servidor, já que `fetch` de arquivo local é bloqueado pelos navegadores. |
| Set sugerido calculado no cliente | A partir do learnset, priorizo golpes STAB de maior poder e completo com cobertura de tipos. |
| JavaScript sem framework | Escopo de conteúdo com pouco estado; o projeto continua leve e fácil de hospedar. |

## Estrutura

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Pokédex |
| `detonado.html` | Detonado dos três jogos |
| `data/pokemon.json` · `data/pokemon.js` | 386 Pokémon: status, evolução, cry e learnset por jogo |
| `data/moves.json` · `data/moves.js` | Dicionário de golpes |
| `data/detonado.js` | Texto do detonado e vídeos por seção |
| `scripts/fetch-pokemon.js` | Regeração dos dados a partir da PokéAPI |

Para executar localmente, sirvo a pasta com `npx serve .` ou `python -m http.server`.

## Créditos

Dados: [PokéAPI](https://pokeapi.co). Sprites carregados do repositório PokeAPI/sprites.
Pokémon © Nintendo, Game Freak e The Pokémon Company. Projeto de fã, sem fins lucrativos.

## Autor

**João Victor Catanante**: [GitHub](https://github.com/Jhon-catanante)
