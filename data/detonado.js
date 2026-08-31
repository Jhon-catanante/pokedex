/* ===== Conteúdo do Detonado (gerações 1, 2 e 3) =====
 * Texto resumido em pt-BR + UM vídeo fixo do YouTube por seção
 * (guia dedicado nos pontos difíceis; detonado completo de referência no resto).
 */

// vídeo "detonado completo" de referência, por jogo
var FULL_RBY = "https://www.youtube.com/watch?v=KKemTTCM1s8";   // Full Game Walkthrough - Pokémon Red/Blue (GB)
var FULL_GSC = "https://www.youtube.com/watch?v=iMzBYMWnXTU";   // Pokémon Crystal Full Game Walkthrough (No Commentary)
var FULL_RSE = "https://www.youtube.com/watch?v=rKrkICY0a4A";   // Pokémon Ruby - Full Game Walkthrough

function ref(url) { return { label: "Detonado completo (referência) — pule até este trecho", url: url }; }

window.DETONADO = [
  /* ------------------------------------------------------------------ */
  {
    id: "gen1",
    short: "Gen 1",
    name: "Pokémon Red / Blue / Yellow",
    region: "Kanto",
    color: "#dc0a2d",
    intro:
      "Detonado das versões Red, Blue e Yellow (Game Boy). Ordem dos 8 ginásios: " +
      "Brock, Misty, Lt. Surge, Erika, Koga, Sabrina, Blaine e Giovanni. " +
      "Depois de conseguir Surf e Fly dá para trocar a ordem de alguns.",
    links: [
      { label: "Playlist: detonado completo (YouTube)", url: "https://www.youtube.com/playlist?list=PLA116A379BAE68F81" },
      { label: "Guia escrito (Bulbapedia)", url: "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Red_and_Blue" }
    ],
    steps: [
      {
        tag: "Início", title: "Pallet Town → Viridian → Floresta de Viridian", lv: "Nv. 2-8",
        body:
          "Escolha seu inicial (Bulbasaur facilita os 2 primeiros ginásios; em Yellow você começa com Pikachu). " +
          "Pegue o pacote do Prof. Oak em Viridian e leve de volta para receber a Pokédex e 5 Poké Bolas. " +
          "Atravesse a Route 1 e 2 e entre na Viridian Forest — bom lugar para pegar Pikachu (raro) e Caterpie/Weedle e subir de nível para o Brock.",
        tips: ["Pegue um Pokémon do tipo Água ou Planta antes do 1º ginásio se você não escolheu Bulbasaur/Squirtle."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "Ginásio 1", title: "Pewter City — Brock (tipo Pedra)", lv: "Nv. 12-14",
        body:
          "Onix e Geodude são fracos contra Água e Planta. Bulbasaur/Squirtle resolvem sozinhos. " +
          "Sem eles, use Butterfree (Confusion, aprende no Nv. 12) ou Mankey (Low Kick). Vitória dá a Boulder Badge e o TM Bide.",
        tips: ["Butterfree com Confusion destrói esse ginásio."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "História", title: "Mt. Moon", lv: "Nv. 14-16",
        body:
          "Caverna com muitos Rockets e Zubat. No fim, escolha UM fóssil: Dome = Kabuto, Helix = Omanyte. Também dá para pegar Clefairy (raro). A saída leva à Route 4 e Cerulean City.",
        tips: ["Leve Antídotos e Repel — Zubat e Paras envenenam bastante."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "Ginásio 2", title: "Cerulean City — Misty (tipo Água) + Nugget Bridge", lv: "Nv. 18-21",
        body:
          "Antes do ginásio, encare o rival e a Nugget Bridge na Route 24 (5 treinadores em sequência + uma Nugget). " +
          "Misty tem Staryu e Starmie (Bubble Beam forte). Elétrico (Pikachu) ou Planta (Bulbasaur/Oddish/Bellsprout) vencem fácil. Prêmio: Cascade Badge e TM Bubble Beam.",
        tips: ["Se estiver difícil, suba 2-3 níveis batendo nos treinadores da Nugget Bridge antes."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "História", title: "S.S. Anne (HM01 Corte) + rival", lv: "Nv. 20-24",
        body:
          "O navio em Vermilion City. Lute com o rival no convés e ajude o capitão enjoado para ganhar o HM01 Cut. " +
          "Ensine Cut (Bulbasaur, Oddish, Bellsprout) para cortar o arbusto que bloqueia o Ginásio 3. O navio some depois que você sai.",
        tips: ["Pegue TODOS os itens do navio antes de sair — ele parte para sempre."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "Ginásio 3", title: "Vermilion City — Lt. Surge + puzzle das lixeiras", lv: "Nv. 24-28",
        body:
          "Para abrir a porta do líder é preciso achar 2 interruptores em latas de lixo. Ache o 1º; o 2º fica SEMPRE numa lata vizinha ao 1º. Errou? Os dois se embaralham de novo. " +
          "Surge tem Raichu. Use Terra — Diglett/Dugtrio (da Diglett's Cave ao lado) são imunes a Elétrico. Prêmio: Thunder Badge e TM Thunderbolt.",
        tips: ["Dugtrio da caverna ao lado do ginásio faz esse líder virar piada."],
        videos: [{ label: "Puzzle das lixeiras + Lt. Surge (guia dedicado)", url: "https://www.youtube.com/watch?v=dYdfZsvwvAo" }]
      },
      {
        tag: "História", title: "Rock Tunnel (precisa Flash) → Lavender Town", lv: "Nv. 26-30",
        body:
          "A Rock Tunnel é totalmente escura. Você precisa do HM05 Flash (dado na Route 2, casa perto da Viridian Forest, ao ter várias entradas na Pokédex) e ensiná-lo a um Pokémon. " +
          "A saída leva a Lavender Town e depois a Celadon City pela Route 8.",
        tips: ["Rattata, Pikachu, Sandshrew e Nidoran aprendem Flash por HM."],
        videos: [{ label: "Guia completo da Rock Tunnel", url: "https://www.youtube.com/watch?v=iKH7OgpPIyg" }]
      },
      {
        tag: "Ginásio 4", title: "Celadon City — Erika (tipo Planta) + Rocket Hideout", lv: "Nv. 29-33",
        body:
          "No Celadon, o Rocket Game Corner esconde a base da Team Rocket (aperte o pôster no fundo). Derrote o Giovanni lá e pegue o Silph Scope — necessário para a torre de Lavender. " +
          "O Ginásio da Erika fica atrás de arbustos (use Cut). Planta/Veneno cai para Fogo, Voador, Gelo, Psíquico. Prêmio: Rainbow Badge e TM Giga Drain.",
        tips: ["Bebidas da loja de departamentos (Fresh Water/Soda Pop) curam 50-60 e são baratas."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "História", title: "Pokémon Tower (Lavender) — o Marowak fantasma", lv: "Nv. 30-34",
        body:
          "Com o Silph Scope, volte à torre. Enfrente o rival, suba os andares cheios de Gastly/Haunter e Channelers e derrote o fantasma do Marowak. " +
          "Depois salve o Mr. Fuji dos Rockets — ele te dá a Poké Flute, que acorda os Snorlax das Routes 12 e 16.",
        tips: ["Traga Revive/Max Ether — os Channelers usam Confuse Ray sem parar."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "Ginásio 5", title: "Fuchsia City — Koga (tipo Venenoso) + Safari Zone", lv: "Nv. 37-43",
        body:
          "Na Safari Zone você pega o HM03 Surf (na Secret House, no fim) e os Gold Teeth para trocar por HM04 Strength com o guarda. Ambos são essenciais para terminar o jogo. " +
          "Koga usa Koffing, Weezing e Muk com Toxic. Psíquico (Kadabra, Drowzee) domina. Prêmio: Soul Badge e TM Toxic.",
        tips: ["Na Safari Zone é bola + isca/pedra, sem batalha. Salve antes de tentar Chansey/Scyther/Kangaskhan."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "Ginásio 6", title: "Saffron City — Silph Co. + Sabrina (tipo Psíquico)", lv: "Nv. 40-46",
        body:
          "A Team Rocket tomou Saffron. Na Silph Co., pegue a Card Key no 5º andar para abrir as portas, receba um Lapras de brinde e derrote Giovanni no topo. " +
          "Sabrina (Abra, Kadabra, Alakazam, Venomoth) é dura. Use Inseto (Pinsir/Scyther), Fantasma (Gengar com Hypnosis) ou força bruta com Snorlax. Prêmio: Marsh Badge e TM Psywave.",
        tips: ["Gengar (evolui por troca) pode dormir a Alakazam com Hypnosis."],
        videos: [{ label: "Silph Co. passo a passo (Card Key → Giovanni)", url: "https://www.youtube.com/watch?v=B37Q9tPjmLk" }]
      },
      {
        tag: "Ginásio 7", title: "Cinnabar Island — Pokémon Mansion + Blaine (tipo Fogo)", lv: "Nv. 43-50",
        body:
          "Chegue de Surf pela Route 21. A Secret Key (chave do ginásio) está na Pokémon Mansion — siga os interruptores escondidos em estátuas/lixeiras até o porão. " +
          "Blaine (Growlithe, Ponyta, Rapidash, Arcanine) cai para Água. Prêmio: Volcano Badge e TM Fire Blast. Aqui ficam também os fósseis revividos e o Old Amber (Aerodactyl).",
        tips: ["Um Gyarados ou Vaporeon com Surf/Hydro Pump varre o ginásio."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "Ginásio 8", title: "Viridian City — Giovanni (tipo Terra)", lv: "Nv. 45-52",
        body:
          "O ginásio de Viridian (fechado o jogo todo) é do Giovanni. Time: Rhyhorn, Dugtrio, Nidoqueen, Nidoking, Rhydon. " +
          "Use Água ou Planta (4x em Rhyhorn/Rhydon); Gelo pega os Nido. Prêmio: Earth Badge (todos obedecem) e TM Fissure. Depois, o rival aparece na saída para uma última luta.",
        tips: ["A Cerulean Cave (Mewtwo) só abre após virar Campeão, mas a Victory Road já libera."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "História", title: "Victory Road (precisa Strength) → Indigo Plateau", lv: "Nv. 50-55",
        body:
          "3 andares com puzzles de empurrar pedras com Strength sobre botões para abrir portas. Aqui aparece Moltres (Nv. 50) — salve antes de encostar. " +
          "Leve Surf, Strength e um Pokémon com Fly. Reabasteça tudo no último Poké Mart antes da Liga.",
        tips: ["Estoque: 20+ Hyper Potion, 5-10 Full Restore, 10 Revive, Full Heal, Max Repel."],
        videos: [ref(FULL_RBY)]
      },
      {
        tag: "Elite Four", title: "Elite Four + Campeão (o rival)", lv: "Nv. 53-65",
        body:
          "Lorelei (Gelo/Água — Elétrico e Planta), Bruno (Lutador/Pedra — Psíquico e Água), " +
          "Agatha (Fantasma/Veneno — Psíquico; ela abusa de Confuse Ray/Toxic), Lance (Dragão — Gelo e Elétrico; Dragonite cai para Blizzard/Ice Beam). " +
          "Por fim o rival com um time baseado no inicial dele. Não dá para curar entre as lutas: vá com itens.",
        tips: [
          "Um Pokémon rápido com Blizzard/Ice Beam ajuda em 3 das 5 lutas.",
          "Snorlax com Amnesia + Rest é uma parede quase imbatível aqui."
        ],
        videos: [{ label: "Melhor estratégia para a Liga (playthrough guiado)", url: "https://www.youtube.com/watch?v=j4Td8QYIXOQ" }]
      },
      {
        tag: "Pós-jogo", title: "Lendários: Mewtwo, aves e Snorlax", lv: "Nv. 50-70",
        body:
          "Articuno: Seafoam Islands (puzzle de Strength). Zapdos: Power Plant (perto da Rock Tunnel, chegue de Surf). Moltres: Victory Road. " +
          "Mewtwo: Cerulean Cave, liberada após virar Campeão — Nv. 70. Snorlax: 2 exemplares (Routes 12 e 16), só acordam com a Poké Flute.",
        tips: ["Ultra Ball + status (Sleep/Paralysis) e enfraqueça até a barra vermelha. Guarde a Master Ball para o Mewtwo."],
        videos: [ref(FULL_RBY)]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen2",
    short: "Gen 2",
    name: "Pokémon Gold / Silver / Crystal",
    region: "Johto (+ Kanto)",
    color: "#e6a817",
    intro:
      "Detonado de Johto. Ordem dos ginásios: Falkner, Bugsy, Whitney, Morty, Chuck, Jasmine, Pryce e Clair. " +
      "Depois da Liga, o jogo libera os 8 ginásios de Kanto e o confronto final com o Red no Mt. Silver.",
    links: [
      { label: "Playlist: detonado completo (YouTube)", url: "https://www.youtube.com/playlist?list=PLqXaz6SSuLR8TCmVhm5mcHT1mZBRXjalh" },
      { label: "Guia escrito (Bulbapedia)", url: "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Gold_and_Silver" }
    ],
    steps: [
      {
        tag: "Início", title: "New Bark Town → Mr. Pokémon → o rival rouba um inicial", lv: "Nv. 5-10",
        body:
          "Escolha entre Chikorita, Cyndaquil ou Totodile. Vá à casa do Mr. Pokémon (Route 30) pegar o Egg (Togepi); o Prof. Elm liga e você volta ao laboratório. " +
          "No caminho, o rival te desafia — ele roubou o inicial forte contra o seu. Anote o nome dele para o policial.",
        tips: ["Cyndaquil é o caminho mais fácil pelos 4 primeiros ginásios."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "Ginásio 1", title: "Violet City — Falkner (tipo Voador) + Sprout Tower", lv: "Nv. 8-12",
        body:
          "Visite a Sprout Tower (pilar que balança) para o TM Flash e treino contra os monges. " +
          "Falkner tem Pidgey e Pidgeotto. Use Elétrico, Pedra ou Gelo — um Geodude/Onix resolve. Prêmio: Zephyr Badge e TM Mud-Slap.",
        tips: ["Pegue um Mareep na Route 32 — ótimo Elétrico para os primeiros ginásios."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "Ginásio 2", title: "Azalea Town — Slowpoke Well + Bugsy (tipo Inseto)", lv: "Nv. 14-18",
        body:
          "A Team Rocket está cortando caudas de Slowpoke no poço. Desça, derrote os Rockets e o Proton. " +
          "Bugsy usa Metapod, Kakuna e Scyther (Fury Cutter fica forte a cada golpe). Fogo, Voador ou Pedra derrubam. Prêmio: Hive Badge e TM Fury Cutter.",
        tips: ["Traga um tipo Fogo/Voador só para o Scyther."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "História", title: "Ilex Forest (HM01 Cut) → Goldenrod City", lv: "Nv. 16-20",
        body:
          "Ajude o Farfetch'd fujão do carvoeiro (empurre-o pelos cantos) para ganhar o HM01 Cut. " +
          "Siga para Goldenrod: Radio Tower, Bike Shop (bike grátis), Game Corner e Name Rater.",
        tips: ["Pegue a Bike grátis na loja de Goldenrod — acelera muito o resto do jogo."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "Ginásio 3", title: "Goldenrod City — Whitney e o temido Miltank", lv: "Nv. 18-24",
        body:
          "O ginásio mais famoso pela dificuldade. O problema é o MILTANK: Rollout (dano dobra a cada acerto) + Milk Drink (cura) + Attract/Stomp. " +
          "Soluções: (1) tipo Lutador (Machop); (2) paralisar/dormir/queimar no 1º turno; (3) trocar de Pokémon quando Rollout errar para resetar o dano. " +
          "Prêmio: Plain Badge e TM Attract. Ela chora e só te dá o badge se você falar com ela de novo.",
        tips: [
          "Geodude/Graveler resiste a Normal e não sofre Attract se for macho contra o Miltank fêmea.",
          "Um único Sleep/Paralyze bem colocado no Miltank ganha a luta."
        ],
        videos: [{ label: "Top 5 estratégias para vencer a Whitney/Miltank", url: "https://www.youtube.com/watch?v=yE8gwh9KilE" }]
      },
      {
        tag: "História", title: "National Park, Ecruteak e a Burned Tower", lv: "Nv. 22-26",
        body:
          "Pela Route 35/36 chega-se ao National Park (às vezes tem o Bug-Catching Contest) e a Ecruteak City. " +
          "Na Burned Tower, desça ao porão: você desperta os 3 cães lendários (Raikou, Entei, Suicune). Encontra o rival lá também.",
        tips: ["Anote o HP dos cães quando fugirem — eles mantêm o dano. Mean Look + status ajuda a pegá-los depois."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "Ginásio 4", title: "Ecruteak City — Morty (tipo Fantasma)", lv: "Nv. 23-27",
        body:
          "Morty usa Gastly, 2 Haunter e Gengar, com Hypnosis + Dream Eater + Shadow Ball. Fantasma e Sombrio são super-efetivos; Psíquico também acerta. " +
          "Leve Awakenings. Prêmio: Fog Badge e TM Shadow Ball.",
        tips: ["Um tipo Sombrio (Houndour de Crystal, Route 7) domina."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "História", title: "Olivine City — o farol doente e a Secret Potion", lv: "Nv. 27-30",
        body:
          "A líder Jasmine não te enfrenta enquanto o Amphy (o Ampharos do farol) estiver doente. Suba o farol (com Surf), fale com a Jasmine e vá de barco a Cianwood buscar a Secret Potion.",
        tips: ["Compre Super Repel antes de nadar as Routes 40/41 — encontro de Tentacool é infinito."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "Ginásio 5", title: "Cianwood City — Chuck (tipo Lutador)", lv: "Nv. 28-32",
        body:
          "Chuck tem Primeape e Poliwrath (Água/Lutador, com Surf + DynamicPunch que confunde). Use Psíquico ou Voador — Xatu, Golbat, Kadabra vencem bem. " +
          "Prêmio: Storm Badge e TM DynamicPunch. Depois pegue o HM02 Fly com a esposa do Chuck, do lado de fora.",
        tips: ["Golbat com Wing Attack/Confuse Ray é um bom counter que você já deve ter da Union Cave."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "Ginásio 6", title: "Olivine City — Jasmine (tipo Aço)", lv: "Nv. 30-35",
        body:
          "Entregue a Secret Potion ao Amphy e a Jasmine volta ao ginásio. Time: 2 Magnemite e Steelix. Fogo/Terra pegam o Steelix (2x); Água e Lutador também. " +
          "Steelix tem defesa altíssima — golpes físicos fracos não arranham. Prêmio: Mineral Badge e TM Iron Tail.",
        tips: ["Quagsire/Marill com golpe de Terra ou Água resolve bem."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "História", title: "Mahogany Town — Lake of Rage + base da Team Rocket", lv: "Nv. 30-36",
        body:
          "No Lake of Rage há um Gyarados vermelho shiny no Nv. 30 (garantido) — pegue-o e pegue a Red Scale. " +
          "Depois desça na base sob a loja de Mahogany: resolva a sala de senhas (ouça os 2 Rockets em Mahogany), destrua os geradores de eletrodo e derrote os executivos para desligar o sinal.",
        tips: ["Salve antes de encostar no Gyarados vermelho — seu primeiro shiny fácil da série."],
        videos: [{ label: "Base da Team Rocket em Mahogany (walkthrough)", url: "https://www.youtube.com/watch?v=jXoHHtcZGNE" }]
      },
      {
        tag: "Ginásio 7", title: "Mahogany Town — Pryce (tipo Gelo)", lv: "Nv. 30-36",
        body:
          "Puzzle de patinar no gelo: deslize até bater nas pedras de neve para traçar o caminho. Pryce usa Seel, Dewgong e Piloswine. " +
          "Aço, Fogo, Lutador e Pedra são super-efetivos. Prêmio: Glacier Badge e TM Icy Wind.",
        tips: ["Qualquer tipo Fogo evoluído (Quilava/Typhlosion) ou Magcargo passa fácil."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "História", title: "Goldenrod Radio Tower — expulsar a Team Rocket", lv: "Nv. 34-38",
        body:
          "A Team Rocket tomou a Radio Tower fingindo ser o Radio Director. Pegue o Basement Key com o diretor falso, abra o depósito subterrâneo (segurança adormecido) e pegue a Card Key. " +
          "Suba a torre, derrote o Rocket Boss falso e salve o verdadeiro diretor.",
        tips: ["Os Rockets do 5º andar usam muito Dark — Lutador e Inseto vão melhor."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "Ginásio 8", title: "Blackthorn City — Clair (tipo Dragão) + Dragon's Den", lv: "Nv. 37-42",
        body:
          "Puzzle de empurrar pedras com Strength sobre lava. Clair usa 3 Dragonair e Kingdra. Gelo derruba os Dragonair (2x); Kingdra (Água/Dragão) só toma 2x de Dragão. " +
          "Depois de vencer, Clair não te dá o badge: vá à Dragon's Den, pegue o Dragon Fang e responda o quiz dos anciãos para ganhar a Rising Badge.",
        tips: ["Um Pokémon com Blizzard resolve o ginásio; cuidado com Smokescreen baixando precisão."],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "Elite Four", title: "Victory Road + Elite Four + Campeão Lance", lv: "Nv. 40-50",
        body:
          "Will (Psíquico — Sombrio/Inseto/Fantasma), Koga (Veneno/Inseto, muito Toxic + Explosão — Psíquico e Terra), " +
          "Bruno (Lutador/Pedra — Psíquico, Água, Voador), Karen (Sombrio — Lutador e Inseto; Houndoom e Umbreon), " +
          "e o Campeão Lance com Gyarados, Charizard, Aerodactyl e 3 Dragonite (todos com Hyper Beam). Gelo + Elétrico forte é essencial.",
        tips: [
          "Um Pokémon rápido com Blizzard/Ice Beam derruba 4 dos 6 do Lance.",
          "Leve 10+ Full Restore, Revives e Full Heal."
        ],
        videos: [ref(FULL_GSC)]
      },
      {
        tag: "Pós-jogo", title: "Kanto, o Red no Mt. Silver e os lendários", lv: "Nv. 40-81",
        body:
          "Depois da Liga você pega o S.S. Ticket e viaja a Kanto: refaça os 8 ginásios (Blue lidera Viridian) e conserte a usina de Kanto para liberar a Route 16. " +
          "Com as 16 insígnias, a Route 28 abre e você sobe o Mt. Silver para enfrentar o RED (Nv. 73-81) — a luta mais difícil dos jogos clássicos. " +
          "Ho-Oh na Tin/Bell Tower e Lugia nas Whirl Islands (com a asa correspondente).",
        tips: ["Para o Red: leve um muro (Snorlax/Blissey com Rest), status e MUITOS Full Restore. Paralisar o Pikachu dele é prioridade."],
        videos: [{ label: "A forma mais fácil de vencer o Red", url: "https://www.youtube.com/watch?v=urxpnkLY6-Y" }]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gen3",
    short: "Gen 3",
    name: "Pokémon Ruby / Sapphire / Emerald",
    region: "Hoenn",
    color: "#2a9d5c",
    intro:
      "Detonado de Hoenn. Ordem dos ginásios: Roxanne, Brawly, Wattson, Flannery, Norman, Winona, Tate & Liza e Wallace/Juan. " +
      "Team Magma quer expandir os continentes (Groudon); Team Aqua, os oceanos (Kyogre). No Emerald as duas equipes aparecem e entra o Rayquaza.",
    links: [
      { label: "Playlist: detonado completo (YouTube)", url: "https://www.youtube.com/playlist?list=PLqXaz6SSuLR_aMaZHZslRMBjXXrxf_fa3" },
      { label: "Guia escrito (Bulbapedia)", url: "https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Ruby_and_Sapphire" }
    ],
    steps: [
      {
        tag: "Início", title: "Littleroot Town → salvar o Prof. Birch", lv: "Nv. 5-10",
        body:
          "Ajuste o relógio, ache o Prof. Birch sendo atacado na Route 101 e escolha Treecko, Torchic ou Mudkip da bag dele. " +
          "Mudkip é o caminho mais tranquilo (Água/Terra cobre os 3 primeiros ginásios). Enfrente o rival na Route 103.",
        tips: ["Pegue um Zigzagoon na Route 101 — com Pickup ele acha itens de graça o jogo todo."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "Ginásio 1", title: "Rustboro City — Petalburg Woods + Roxanne (tipo Pedra)", lv: "Nv. 12-15",
        body:
          "Na Petalburg Woods você ajuda um pesquisador da Devon contra a Team Aqua/Magma. Roxanne usa Geodude, Nosepass (Rock Tomb) etc. " +
          "Água, Planta, Lutador e Terra derrubam. Prêmio: Stone Badge e TM Rock Tomb.",
        tips: ["Depois do ginásio, um ladrão rouba as Devon Goods — persiga-o pela Route 116 até a Rusturf Tunnel."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "História", title: "Devon Corp → Dewford Town → Granite Cave", lv: "Nv. 14-18",
        body:
          "Recupere as Devon Goods, fale com o presidente da Devon (te dá a Devon Scope e uma carta para o Steven) e vá de barco com o Sr. Briney a Dewford. " +
          "Na Granite Cave, ache o Steven no fundo (te dá o TM Steel Wing) e pegue o HM05 Flash mais para dentro.",
        tips: ["Pegue um Aron na Granite Cave — vira Aggron, um tanque Aço/Pedra ótimo para o resto do jogo."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "Ginásio 2", title: "Dewford Town — Brawly (tipo Lutador)", lv: "Nv. 16-20",
        body:
          "O ginásio é escuro — use Flash. Brawly tem Machop, Meditite e Makuhita (Bulk Up + Vital Throw). Voador ou Psíquico vencem. " +
          "Um Taillow com Wing Attack ou um Abra evoluído domina. Prêmio: Knuckle Badge e TM Bulk Up.",
        tips: ["Taillow evolui para Swellow no Nv. 22 e carrega boa parte do meio do jogo."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "História", title: "Slateport City — Oceanic Museum + Route 110", lv: "Nv. 18-22",
        body:
          "Entregue a Devon Parts ao Capt. Stern no Oceanic Museum e expulse a Team Aqua/Magma. Suba a Route 110 (Trick House opcional, Cycling Road) rumo a Mauville, enfrentando o rival.",
        tips: ["Electrike (Route 110) vira Manectric — bom tipo Elétrico para o próximo ginásio... o de Winona, na verdade."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "História", title: "Route 110/118 — Trick House e treinadores", lv: "Nv. 20-24",
        body:
          "A Trick House (Route 110) tem puzzles opcionais com bons prêmios (TMs, itens). Continue para Mauville pela Cycling Road.",
        tips: ["Cada sala da Trick House abre conforme você ganha insígnias — vale voltar depois."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "Ginásio 3", title: "Mauville City — Wattson (tipo Elétrico) + puzzle", lv: "Nv. 20-24",
        body:
          "Puzzle de interruptores que ligam/desligam as barreiras de força. Wattson usa Magnemite, Voltorb, Magneton e (no Emerald) Manectric. " +
          "Terra é a resposta perfeita — Marshtomp, Geodude, Sandshrew, Nincada são imunes a Elétrico e batem 2x. Prêmio: Dynamo Badge e TM Shock Wave.",
        tips: ["Qualquer golpe de Terra (Magnitude/Mud Shot) transforma esse líder em formalidade."],
        videos: [{ label: "Solução do puzzle do Ginásio de Mauville", url: "https://www.youtube.com/watch?v=osE4wxZ-gFI" }]
      },
      {
        tag: "História", title: "Route 111/112 — deserto, Mt. Chimney e a Team Magma/Aqua", lv: "Nv. 22-27",
        body:
          "Para andar na tempestade de areia da Route 111 você precisa das Go-Goggles (você contorna pela Route 112/Fiery Path primeiro). " +
          "Suba o Mt. Chimney pelo teleférico: a equipe vilã está usando o Meteorite para ativar o vulcão. Derrote o líder Maxie/Archie e o admin.",
        tips: ["A Fiery Path tem Numel, Torkoal e Machop — bons pegas para os ginásios de Fogo e Normal."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "Ginásio 4", title: "Lavaridge Town — Flannery (tipo Fogo)", lv: "Nv. 24-29",
        body:
          "Puzzle de buracos de fumaça (caia pelos certos). Flannery usa Slugma, Numel, Camerupt e Torkoal (Overheat + Sunny Day + Attract). " +
          "Água e Terra 2x; Camerupt (Fogo/Terra) toma 4x de Água. Prêmio: Heat Badge e TM Overheat.",
        tips: ["Deixe o Torkoal gastar o Overheat (baixa o Atq. Esp. dele) e revide."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "Ginásio 5", title: "Petalburg City — Norman, seu pai (tipo Normal)", lv: "Nv. 28-31",
        body:
          "Agora Norman aceita o desafio. O Slaking tem ataque brutal (Facade, Slack Off) mas fica parado 1 turno a cada 2 (habilidade Truant). " +
          "Plano: bata forte no turno em que ele descansa e cure/se prepare no turno em que ele ataca. Fantasma fica imune ao Normal. " +
          "Prêmio: Balance Badge e TM Facade. Depois pegue o HM03 Surf com o Wally e o pai dele em Petalburg.",
        tips: [
          "Truant = Slaking age só em turnos alternados. Sincronize seus golpes fortes com os turnos 'preguiçosos'.",
          "Machoke/Breloom com Bulk Up + golpe Lutador derruba o Slaking em 2 investidas."
        ],
        videos: [{ label: "Batalha vs Norman (Ginásio 5) — como vencer", url: "https://www.youtube.com/watch?v=zkjja-T7YyU" }]
      },
      {
        tag: "História", title: "Weather Institute + Route 119 → Fortree City", lv: "Nv. 30-34",
        body:
          "Com Surf, suba a Route 119 (chuva). No Weather Institute, expulse a Team Aqua/Magma e ganhe um Castform. " +
          "Enfrente o rival na ponte e siga para Fortree. Um Kecleon invisível bloqueia a passagem para o ginásio — use a Devon Scope para revelá-lo e batê-lo.",
        tips: ["Feebas está só em 6 tiles aleatórios da Route 119 — não é obrigatório para a história."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "Ginásio 6", title: "Fortree City — Winona (tipo Voador)", lv: "Nv. 31-35",
        body:
          "Winona usa Swablu/Altaria (Dragão/Voador), Pelipper, Skarmory e Tropius. Elétrico e Gelo são a chave — Altaria toma 4x de Gelo. " +
          "Prêmio: Feather Badge e TM Aerial Ace.",
        tips: ["Skarmory (Aço/Voador) não é fraco a Gelo — traga um golpe Elétrico para ele."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "História", title: "Route 121 → Mt. Pyre → Team Aqua/Magma pega a Orbe", lv: "Nv. 33-38",
        body:
          "Passe pela Safari Zone (Route 121) até Lilycove. Suba a Mt. Pyre: a equipe vilã rouba a Red/Blue Orb do topo. " +
          "Em Lilycove, siga a equipe até o esconderijo (Magma Hideout / Aqua Hideout). Resolva o puzzle de esteiras e derrote o líder — mas eles fogem de submarino com a orbe.",
        tips: ["Compre bastante em Lilycove (maior loja do jogo) antes do esconderijo."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "Ginásio 7", title: "Mossdeep City — Tate & Liza (tipo Psíquico, batalha dupla)", lv: "Nv. 40-44",
        body:
          "Único ginásio em batalha DUPLA obrigatória. Os gêmeos usam Solrock e Lunatone com Earthquake, Sunny Day, Calm Mind e Light Screen. " +
          "Traga 2 atacantes fortes: golpes de Sombrio, Fantasma, Inseto e Pedra pegam os dois. Cuidado — Earthquake acerta seu próprio parceiro. " +
          "Prêmio: Mind Badge e TM Calm Mind. Depois o Steven te dá a HM08 Dive.",
        tips: [
          "Crawdaunt/Mightyena (Sombrio) + um Pokémon com Rock Slide (acerta os dois, 2x nos dois).",
          "Um Pokémon com Levitate ou tipo Voador pode usar Earthquake sem medo."
        ],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "História", title: "Space Center + Seafloor Cavern → desperta Groudon/Kyogre", lv: "Nv. 40-45",
        body:
          "A Team Magma/Aqua invade o Mossdeep Space Center. Depois, use Dive na Route 128 para achar a Seafloor Cavern. " +
          "Atravesse os puzzles de Strength/Rock Smash até a câmara final: o líder desperta Groudon (Ruby) ou Kyogre (Sapphire) e perde o controle. O clima entra em colapso.",
        tips: ["Salve antes da câmara final. No Emerald a criatura foge para a Cave of Origin."],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "Ginásio 8", title: "Sootopolis City — Rayquaza + Wallace / Juan (tipo Água)", lv: "Nv. 40-46",
        body:
          "Sootopolis fica numa cratera — chegue de Dive. No Emerald, você acalma o Rayquaza (topo do Sky Pillar, Route 131, com o Mach Bike) e ele para a briga Groudon×Kyogre. " +
          "Ginásio (puzzle de pisos de gelo que quebram): Juan (Emerald)/Wallace (R/S) com Kingdra, Whiscash, Sealeo, Crawdaunt. Planta e Elétrico 2x; Kingdra só cai para Dragão/Gelo. Prêmio: Rain Badge e TM Water Pulse.",
        tips: ["Um Pokémon Planta rápido (Sceptile, Breloom) com Giga Drain resolve quase o ginásio todo."],
        videos: [{ label: "Sky Pillar & Rayquaza (guia dedicado)", url: "https://www.youtube.com/watch?v=Key31U2JnL4" }]
      },
      {
        tag: "Elite Four", title: "Victory Road + Elite Four + Campeão", lv: "Nv. 46-58",
        body:
          "Sidney (Sombrio — Lutador, Inseto), Phoebe (Fantasma — Sombrio/Fantasma; Dusclops com Confuse Ray + Curse), " +
          "Glacia (Gelo — Fogo, Lutador, Pedra, Aço; cuidado com Walrein), Drake (Dragão — Gelo e Dragão; 4 dragões com Dragon Claw/Earthquake). " +
          "Campeão: Steven em R/S (Aço/Pedra — Terra, Água, Lutador; Metagross e Aggron) ou Wallace em Emerald (Água — Planta/Elétrico; Milotic é a parede).",
        tips: [
          "Um bom golpe de Gelo cobre o Drake inteiro e metade da Glacia.",
          "Para o Steven: Terra/Lutador forte; para o Wallace: Elétrico rápido + algo que aguente Milotic."
        ],
        videos: [ref(FULL_RSE)]
      },
      {
        tag: "Pós-jogo", title: "Regis, Latias/Latios, Rayquaza e Battle Frontier", lv: "Nv. 40-70",
        body:
          "Latias (Ruby) / Latios (Sapphire) começam a andar pelo mapa após a Liga. " +
          "Regirock/Regice/Registeel: precisa de Relicanth (1º do time) e Wailord (último), ler braile na Sealed Chamber (Route 134, via Dive + Dig) e abrir cada Regi. " +
          "Rayquaza: topo do Sky Pillar (Nv. 70). No Emerald ainda tem a Battle Frontier e um inicial de Johto do Prof. Birch.",
        tips: [
          "Regis: Relicanth na PRIMEIRA posição e Wailord na ÚLTIMA para abrir a Sealed Chamber. Sem isso as portas não reagem.",
          "Salve antes de cada lendário; Ultra Ball + status. No Emerald guarde a Master Ball para o roaming Latias/Latios."
        ],
        videos: [{ label: "Como pegar Regirock, Regice e Registeel", url: "https://www.youtube.com/watch?v=i-nFZ1rbzqM" }]
      }
    ]
  }
];
