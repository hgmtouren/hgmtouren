/* =========================================================
   HGM Touren – all data på ett ställe.
   Uppdatera här så ändras hela sajten.
   ========================================================= */
window.HGM = {
  founded: 2021,
  tagline: "Sveriges hetaste privata golftour",
  contact: "info@hgmtouren.se",

  courses: ["Forsgårdens GK", "Vinbergs GK", "Araslöv"],

  /* Alla som spelat i touren. Lag och poäng ligger per säsong nedan. */
  players: [
    { id: "lufsen",      nick: "Lufsen",      name: "Niclas Magnusson",      img: "Lufsen" },
    { id: "frallan",     nick: "Frallan",     name: "Pelle Frank",           img: "Frallan" },
    { id: "ossa",        nick: "Ossa",        name: "Peter Olsson",          img: "Ossa" },
    { id: "eb",          nick: "EB",          name: "Anders Engelbrektsson", img: "EB" },
    { id: "oversten",    nick: "Översten",    name: "Mikael Ehrenborg",      img: "Oversten" },
    { id: "lillegubben", nick: "Lillegubben", name: "Lars Ambratt",          img: "Lillegubben" },
    { id: "27an",        nick: "27an",        name: "Jesper Demén",          img: "27an" },
    { id: "spikrak",     nick: "Spikrak",     name: "Hasse Wahlberg",        img: "Spikrak" },
    { id: "kaka",        nick: "Kaka",        name: "Staffan Fritiofsson",   img: "Kaka" },
    { id: "mike",        nick: "Mike",        name: "Mike Strömbäck",        img: "Mike" },
    { id: "tamo",        nick: "Tämo",        name: "Fabian Dahl",           img: "Tamo" },
    { id: "sillen",      nick: "Sillen",      name: "Robert Sidlo",          img: "Sillen" },
    { id: "svagern",     nick: "Svågern",     name: "Jonas Ahlberg",         img: "Svagern" },
    { id: "elof",        nick: "Elof",        name: "Andreas Elofsson",      img: "Elof" },
    { id: "idioten",     nick: "Idioten",     name: "Mats Söderström",       img: "Idioten" }
  ],

  /* =======================================================
     SÄSONGER
     status: "klar" | "pågår" | "kommande"
     teams: lag-id → { name, nick, color (g|h|b), captain, members }
     points: grundspelets poäng (bästa 6 av 8)
     rounds: per spelare [netto, poäng, lilla rundan, puttar, placering], null = ej spelat
     ======================================================= */
  defaultSeason: 2026,
  seasons: {
    2027: {
      status: "kommande",
      note: "Kaptener: Frallan och Översten. Övriga spelare är ett förslag, beräknat för att lagen ska bli så jämna som möjligt utifrån poäng 2025–2026, snittnetto 2026 och handicap.",
      teams: {
        G: { name: "Lag G", nick: "GAY",   color: "g", captain: "frallan",  members: ["frallan", "ossa", "mike", "lillegubben", "kaka", "tamo", "elof"] },
        H: { name: "Lag H", nick: "HETRO", color: "h", captain: "oversten", members: ["oversten", "lufsen", "eb", "27an", "spikrak", "sillen", "svagern"] }
      },
      points: {}, rounds: {}, roundWinners: [], side: { lilla: {}, putt: {}, nh: {}, ld: {} }
    },
    2026: {
      status: "klar",
      grundWinner: "lufsen",
      teams: {
        G: { name: "Lag G", nick: "GAY",   color: "g", captain: "lufsen",   members: ["lufsen", "frallan", "ossa", "eb", "kaka", "tamo", "sillen"] },
        H: { name: "Lag H", nick: "HETRO", color: "h", captain: "oversten", members: ["oversten", "lillegubben", "27an", "spikrak", "mike", "svagern", "elof"] }
      },
      teamResult: { grund: { G: 431, H: 354 }, final: { G: 176.65, H: 143.65 }, winner: "G",
        text: "Lag G vann grundspelet 431–354 och alla tre finalerna i Araslöv." },
      points: {"lufsen": 1180, "frallan": 1065, "ossa": 955, "eb": 945, "oversten": 798, "lillegubben": 725, "27an": 630, "spikrak": 628, "kaka": 605, "mike": 600, "tamo": 503, "sillen": 335, "svagern": 305, "elof": 195},
      rounds: {
      lufsen:      [[77,70,9,37,9],[72,225,13,32,1],[67,250,13,27,1],[69,250,14,33,1],[77,160,12,32,3],[83,70,7,35,9],[83,70,9,36,9],[72,225,13,32,1]],
      frallan:     [[65,250,13,31,1],[72,225,15,31,1],[76,80,10,33,8],[81,45,12,32,11],[75,250,9,29,1],[79,100,13,30,5],[75,160,8,34,3],[83,65,8,35,9]],
      ossa:        [[75,90,14,34,7],[75,145,14,32,3],[79,60,7,33,9],[76,95,10,32,6],[82,95,11,33,5],[77,145,10,29,3],[67,250,10,29,1],[72,225,12,30,1]],
      eb:          [[69,200,15,30,2],[76,105,14,34,5],[71,180,12,29,2],[78,75,8,35,8],[81,130,9,32,4],[88,50,6,29,11],[72,200,12,33,2],[76,130,12,32,4]],
      oversten:    [[76,80,14,33,8],[80,70,12,34,9],[72,113,11,27,4],[73,175,10,31,3],[87,70,7,34,9],[71,250,12,25,1],[77,110,12,31,5],[83,65,8,32,9]],
      lillegubben: [[74,105,10,31,5],[78,85,15,30,7],[71,180,12,31,2],[76,95,10,29,6],[88,60,9,27,10],[79,100,11,30,5],[80,85,9,37,7],[74,160,12,30,3]],
      "27an":      [null,null,[79,60,12,36,9],[74,110,8,34,5],[82,95,9,25,5],[77,145,9,31,3],[76,130,11,31,4],[80,90,10,32,6]],
      spikrak:     [[73,145,13,32,3],[78,85,12,31,7],[72,113,13,27,4],[81,45,7,31,11],[82,95,8,32,5],null,[78,100,9,34,6],[80,90,7,35,6]],
      kaka:        [[86,40,7,36,12],[75,145,10,32,3],[74,90,14,31,7],[78,75,9,32,8],null,[79,100,9,29,5],[80,85,5,31,7],[77,110,13,30,5]],
      mike:        [null,null,null,[72,200,10,27,2],[76,200,10,33,2],[72,200,12,25,2],null,null],
      tamo:        [[82,50,15,35,11],[76,105,14,26,5],[72,113,13,31,4],[73,175,12,31,3],null,[85,60,6,30,10],null,null],
      sillen:      [[73,145,11,31,3],[87,50,5,34,10],null,null,null,[81,80,6,32,8],[97,60,7,35,10],null],
      svagern:     [[80,60,10,42,10],null,null,[80,60,10,39,10],[82,95,10,34,5],null,null,[80,90,15,46,6]],
      elof:        [[74,105,10,32,5],null,[79,60,12,33,9],[97,30,5,46,13],null,null,null,null]
  },
      side: {
    lilla:  { lufsen: 74, eb: 74, frallan: 72, ossa: 71, oversten: 71, lillegubben: 70, spikrak: 62, kaka: 62, tamo: 62, "27an": 59, svagern: 48, mike: 38, sillen: 33, elof: 32 },
    putt:   { lillegubben: 178, oversten: 181, frallan: 186, spikrak: 187, eb: 187, ossa: 189, kaka: 191, tamo: 192, lufsen: 195, "27an": 196, mike: 207, sillen: 212, elof: 225, svagern: 235 },
    nh:     { spikrak: 6, lufsen: 4, oversten: 4, "27an": 3, ossa: 3, kaka: 3, eb: 2, lillegubben: 2, frallan: 2, tamo: 1 },
    ld:     { "27an": 6, lufsen: 4, spikrak: 2, kaka: 1, ossa: 1, mike: 1, tamo: 1 }
  },
      /* Bana och datum per omgång */
      roundInfo: [
        { course: "Forsgårdens GK, Slottsbanan", date: "3 maj" },
        { course: "Forsgårdens GK, Slottsbanan", date: "16 maj", note: "Blandad tee" },
        { course: "Forsgårdens GK, Slottsbanan", date: "31 maj" },
        { course: "Gräppås GK", date: "28 juni" },
        { course: "Forsgårdens GK, Slottsbanan", date: "2 juli", note: "3 klubbor & putter" },
        { course: "Vinbergs GK", date: "9 augusti" },
        { course: "Göteborgs Golfklubb", date: "15 augusti" },
        { course: "Forsgårdens GK, Slottsbanan", date: "30 augusti", note: "Röd tee" }
      ],
      /* Närmast hål och längsta drive per omgång (från matchrapporterna). [spelare, hål] – hål null = okänt */
      roundSide: [
        { nh: [["kaka", 5], ["frallan", 10], ["spikrak", 13]], nhNone: [2], ld: [["lufsen", null], ["tamo", null]] },
        { nh: [["lufsen", 5], ["kaka", 10], ["tamo", 13]], nhNone: [2], ld: [["lufsen", 7], ["spikrak", 11]] },
        { nh: [["ossa", 5], ["spikrak", 10], ["lillegubben", 13]], nhNone: [2], ld: [["27an", 8], ["27an", 11]] },
        { nh: [["eb", 1], ["lufsen", 4], ["oversten", 8], ["eb", 10], ["27an", 16]], ld: [["lufsen", 7], ["27an", 17]] },
        { nh: [["oversten", 2], ["lufsen", 5], ["spikrak", 10]], nhNone: [13], note: "Översten var först i år att träffa green på hål 2.", ld: [["ossa", 11], ["mike", 17]] },
        { nh: [["ossa", 7], ["oversten", 13], ["oversten", 16]], ld: [["27an", 4], ["lufsen", 11]] },
        { nh: [["kaka", 1], ["ossa", 4], ["spikrak", 7], ["spikrak", 13], ["lillegubben", 17]], ld: [["spikrak", 5], ["27an", 10]] },
        { nh: [["27an", 2], ["spikrak", 5], ["frallan", 10], ["27an", 13]], ld: [["27an", 7], ["kaka", 11]] }
      ],
      roundWinners: [["frallan"], ["frallan", "lufsen"], ["lufsen"], ["lufsen"], ["frallan"], ["oversten"], ["ossa"], ["lufsen", "ossa"]],
      /* Slutspelet: netto per finalrunda, brutto per finalrunda, puttar och Lilla Rundan totalt.
         start = startslag (vinnaren av grundspelet startar på −1) */
      final: {
        oversten:    { netto: [73,71,77], brutto: [83,81,87], putt: 91,  lilla: 34, nh: 1 },
        eb:          { netto: [75,78,73], brutto: [83,85,81], putt: 88,  lilla: 32, nh: 3 },
        frallan:     { netto: [74,78,75], brutto: [85,89,86], putt: 92,  lilla: 36 },
        lufsen:      { netto: [78,77,74], brutto: [84,83,80], putt: 100, lilla: 30, start: -1, nh: 1, ld: 1 },
        ossa:        { netto: [81,75,73], brutto: [83,77,75], putt: 90,  lilla: 31, nh: 2, ld: 2 },
        lillegubben: { netto: [77,78,74], brutto: [86,87,83], putt: 89,  lilla: 33 },
        spikrak:     { netto: [77,74,82], brutto: [82,79,87], putt: 87,  lilla: 33, nh: 1 },
        mike:        { netto: [74,81,78], brutto: [82,89,86], putt: 96,  lilla: 29, nh: 1 },
        tamo:        { netto: [77,76,80], brutto: [85,84,88], putt: 97,  lilla: 27, nh: 1 },
        kaka:        { netto: [74,80,80], brutto: [83,88,89], putt: 97,  lilla: 31, nh: 1, ld: 1 }
      },
      /* Lika slag i finalen delas inte – lägst HCP avgör. Ordning enligt resultatlistan. */
      finalOrder: ["oversten", "eb", "frallan", "lufsen", "ossa", "lillegubben", "spikrak", "mike", "tamo", "kaka"],
      finalInfo: {
        venue: "Araslövs GK", dates: "11–13 september 2026", holes: 54,
        teamPoints: { G: [64.33, 57.66, 54.66], H: [43.33, 48.66, 51.66] },
        /* Lagmatcher per final: [Lag H, Lag G, vinnare G|H|D (delad)] */
        matches: [
          [["spikrak", "frallan", "G"], ["oversten", "kaka", "D"], ["mike", "tamo", "D"], ["lillegubben", "ossa", "G"]],
          [["spikrak", "eb", "H"], ["oversten", "ossa", "D"], ["lillegubben", "tamo", "G"], ["mike", "lufsen", "G"]],
          [["oversten", "frallan", "H"], ["spikrak", "eb", "G"], ["mike", "ossa", "G"], ["lillegubben", "tamo", "H"]]
        ]
      }
    },
    2025: {
      status: "klar",
      grundWinner: "oversten",
      teams: {
        MONGO: { name: "MONGO", nick: "MONGO", color: "b", members: ["frallan", "kaka", "idioten", "oversten", "svagern"] },
        HETRO: { name: "HETRO", nick: "HETRO", color: "h", members: ["spikrak", "sillen", "ossa", "eb", "lufsen"] },
        GAY:   { name: "GAY",   nick: "GAY",   color: "g", members: ["mike", "tamo", "lillegubben", "27an", "elof"] }
      },
      teamResult: { grund: { MONGO: 1046.4, HETRO: 1045.0, GAY: 987.1 }, winner: "MONGO",
        text: "Tre lag 2025. MONGO vann lagtävlingen i grundspelet." },
      points: {"spikrak": 593, "sillen": 533, "ossa": 1028, "eb": 540, "lufsen": 643, "mike": 748, "tamo": 560, "lillegubben": 525, "27an": 713, "elof": 230, "frallan": 390, "kaka": 618, "idioten": 623, "oversten": 1213, "svagern": 200},
      rounds: {
      "spikrak": [[71,113,11,27,4],[81,75,9,30,8],[70,160,11,29,3],[75,145,11,30,3],[78,100,10,32,6],null,null,[77,60,11,30,10]],
      "sillen": [[70,203,12,32,1],[80,95,9,34,6],null,null,[86,40,7,40,12],[79,75,8,35,8],[68,120,13,35,4],null],
      "ossa": [[71,113,12,31,4],[76,130,11,30,4],[69,200,10,28,2],[70,250,16,31,1],[79,85,11,40,7],[71,130,13,30,4],[68,120,12,29,4],[74,105,11,31,5]],
      "eb": [[73,70,11,34,9],[82,60,9,31,10],[81,70,9,35,9],[79,95,12,30,6],[75,120,11,36,4],[85,50,9,31,11],[73,75,13,37,8],[67,250,13,28,1]],
      "lufsen": [[71,113,13,33,4],null,[83,60,10,35,10],[75,145,14,32,3],[74,160,12,34,3],[76,90,12,32,7],[73,75,11,29,8],[75,90,10,30,7]],
      "mike": [[77,40,13,31,11],[74,203,12,30,1],null,null,[71,225,12,35,1],[73,100,13,32,6],[67,180,15,32,2],[71,180,10,30,2]],
      "tamo": [[77,40,10,32,11],null,[75,100,11,30,6],[82,80,11,33,8],null,[64,250,16,31,1],[71,90,10,33,7],[73,130,12,36,4]],
      "lillegubben": [[77,40,11,24,11],null,[79,80,9,36,8],[77,110,12,31,5],[79,85,11,32,7],[68,160,14,30,3],[76,50,10,33,11],[76,75,12,31,8]],
      "27an": [[70,203,11,31,1],[83,50,9,36,11],[76,90,12,34,7],null,[75,120,9,34,4],null,[65,250,12,25,1],[79,50,8,25,11]],
      "elof": [[72,85,13,29,7],[81,75,6,34,8],null,null,[81,70,9,36,9],null,null,null],
      "frallan": [null,[78,110,10,32,5],[72,110,11,32,5],null,null,[72,110,11,33,5],[74,60,11,28,10],[71,180,16,33,2]],
      "kaka": [[72,85,12,31,7],[74,203,14,30,1],null,[79,95,11,33,6],[82,60,9,34,10],[79,75,13,35,8],[70,100,11,33,6],[74,105,11,32,5]],
      "idioten": [[74,60,12,32,10],[74,203,13,32,1],[71,130,11,32,4],null,[85,50,8,33,11],null,[67,180,14,33,2],[76,75,12,30,8]],
      "oversten": [[70,203,9,29,1],[80,95,12,33,6],[68,250,14,31,1],[74,200,12,27,2],[71,225,10,33,1],[67,200,13,30,2],[79,40,8,33,12],[81,40,11,32,12]],
      "svagern": [[85,20,11,41,14],null,[84,50,9,45,11],[91,70,8,39,9],null,[82,60,10,39,10],null,null]
    },
      side: {"lilla": {"spikrak": 69, "sillen": 59, "ossa": 96, "eb": 87, "lufsen": 83, "mike": 82, "tamo": 73, "lillegubben": 80, "27an": 67, "elof": 44, "frallan": 68, "kaka": 85, "idioten": 76, "oversten": 89, "svagern": 47}, "putt": {"spikrak": 262, "sillen": 310, "ossa": 250, "eb": 262, "lufsen": 266, "mike": 283, "tamo": 281, "lillegubben": 258, "27an": 273, "elof": 317, "frallan": 293, "kaka": 277, "idioten": 280, "oversten": 248, "svagern": 331}, "nh": {"spikrak": 3, "ossa": 8, "eb": 1, "lufsen": 1, "mike": 1, "tamo": 2, "lillegubben": 1, "27an": 5, "elof": 2, "kaka": 1, "idioten": 3, "oversten": 3}, "ld": {"spikrak": 4, "ossa": 5, "eb": 1, "lufsen": 1, "mike": 1, "tamo": 2, "27an": 1, "kaka": 1}},
      placSum: {"spikrak": 66, "sillen": 79, "ossa": 31, "eb": 58, "lufsen": 58, "mike": 55, "tamo": 69, "lillegubben": 69, "27an": 67, "elof": 104, "frallan": 75, "kaka": 59, "idioten": 68, "oversten": 37, "svagern": 108},
      /* Slutspelet 2025 på Landskrona GK (från HGM stats new.xlsx). Vinnaren av grundspelet startar på −1.
         Lika slag delas inte – lägst handicap avgör. Placering 2–3 enligt nyhetssidan (Lufsen tvåa). */
      final: {
        oversten: { netto: [75, 78, 72], brutto: [87, 88, 84], putt: 98, lilla: 33, start: -1 },
        lufsen: { netto: [81, 72, 72], brutto: [87, 77, 78], putt: 89, lilla: 33 },
        lillegubben: { netto: [77, 75, 73], brutto: [88, 84, 84], putt: 102, lilla: 35 },
        frallan: { netto: [78, 78, 70], brutto: [93, 91, 85], putt: 102, lilla: 26 },
        idioten: { netto: [74, 77, 75], brutto: [84, 85, 85], putt: 96, lilla: 34 },
        mike: { netto: [77, 72, 77], brutto: [86, 79, 85], putt: 98, lilla: 29 },
        eb: { netto: [73, 78, 78], brutto: [80, 84, 85], putt: 99, lilla: 30 },
        kaka: { netto: [75, 81, 75], brutto: [82, 86, 82], putt: 105, lilla: 32 },
        spikrak: { netto: [78, 75, 78], brutto: [84, 80, 84], putt: 88, lilla: 25 },
        "27an": { netto: [74, 81, 79], brutto: [76, 82, 81], putt: 101, lilla: 31 },
        ossa: { netto: [76, 79, 82], brutto: [78, 79, 84], putt: 103, lilla: 31 },
        sillen: { netto: [80, 85, 86], brutto: [94, 97, 100], putt: 100, lilla: 23 }
      },
      finalOrder: ["oversten", "lufsen", "lillegubben", "frallan", "idioten", "mike", "eb", "kaka", "spikrak", "27an", "ossa", "sillen"],
      finalPos: {"oversten": 1, "lufsen": 2, "lillegubben": 3, "frallan": 4, "idioten": 4, "mike": 4, "eb": 7, "kaka": 8, "spikrak": 8, "27an": 10, "ossa": 11, "sillen": 12},
      finalInfo: { venue: "Landskrona GK", holes: 54 },
      roundWinners: [["sillen", "27an", "oversten"], ["mike", "kaka", "idioten"], ["oversten"], ["ossa"], ["mike", "oversten"], ["tamo"], ["27an"], ["eb"]]
    },
    2024: {
      status: "klar",
      /* 2024 vann den med lägst placeringssumma (summan av placeringarna i alla 8 omgångar) */
      scoring: "plac",
      grundWinner: "spikrak",
      teams: {
        HETRO: { name: "HETRO", nick: "HETRO", color: "h", members: ["spikrak", "idioten", "kaka", "27an", "svagern"] },
        GAY:   { name: "GAY",   nick: "GAY",   color: "g", members: ["oversten", "mike", "eb", "ossa", "elof"] },
        MONGO: { name: "MONGO", nick: "MONGO", color: "b", members: ["frallan", "tamo", "lufsen", "sillen", "lillegubben"] }
      },
      teamResult: { grund: { HETRO: 283.8, GAY: 282.3, MONGO: 256.5 }, winner: "HETRO",
        text: "Tre lag 2024. HETRO vann lagtävlingen i grundspelet, 1,5 poäng före GAY." },
      /* points = placeringssumma (lägst vinner) */
      points: {"spikrak": 35, "idioten": 44, "kaka": 57, "27an": 63, "svagern": 92, "oversten": 38, "mike": 61, "eb": 65, "ossa": 67, "elof": 50, "frallan": 86, "tamo": 98, "lufsen": 57, "sillen": 89, "lillegubben": 65},
      /* rounds: [netto, poängbogey, lilla rundan, puttar, placering] */
      rounds: {
        "spikrak": [[74,34,10,34,2],[74,34,12,33,5],[76,32,8,34,4],[78,30,12,33,11],[70,38,12,31,1],[76,33,11,32,7],[70,38,12,27,1],[75,33,12,34,4]],
        "idioten": [[82,27,7,31,11],[76,32,13,34,8],[72,36,11,30,1],[70,38,16,32,2],[75,34,14,28,4],[76,33,12,32,7],[78,30,11,31,7],[75,32,10,25,4]],
        "kaka": [[84,25,8,37,13],[72,36,11,34,3],null,[72,37,16,32,4],[74,34,11,34,2],[68,40,16,28,1],[83,28,9,33,10],[80,32,13,33,9]],
        "27an": [[76,32,10,33,4],[73,35,14,28,4],null,[75,33,14,29,7],null,null,[72,36,14,26,2],[72,35,13,29,1]],
        "svagern": [[77,31,10,44,6],[71,37,15,34,1],null,null,null,[79,31,13,36,10],null,null],
        "oversten": [[74,35,9,34,2],[71,37,13,34,1],[77,33,8,33,5],[73,35,15,32,5],[74,37,8,32,2],[73,35,13,29,5],[82,26,7,32,8],[81,29,9,38,10]],
        "mike": [[77,31,9,31,6],[79,31,9,31,11],[83,26,8,26,8],[69,39,17,28,1],[77,32,12,31,6],null,[77,31,10,33,6],[79,28,12,35,8]],
        "eb": [[80,29,9,32,9],[74,34,13,31,5],[77,31,10,36,5],[75,33,13,33,7],null,[77,34,11,31,9],[75,33,8,27,3],[85,26,6,40,12]],
        "ossa": [[68,40,13,27,1],[80,28,11,35,13],[73,35,13,33,2],[78,31,10,33,11],[78,30,8,28,7],null,null,[74,34,11,33,3]],
        "elof": [[83,25,5,33,12],[77,32,12,31,9],[80,28,10,31,7],[70,39,16,30,2],[86,25,10,39,11],[72,39,10,27,2],[75,35,10,30,3],[75,32,14,37,4]],
        "frallan": [[91,20,8,36,15],[84,26,11,30,14],null,[78,31,13,31,11],[75,33,11,30,4],[72,36,13,34,2],null,[81,30,11,40,10]],
        "tamo": [[79,29,9,31,8],null,[86,25,4,32,9],null,[81,30,10,28,9],[85,26,8,34,12],null,null],
        "lufsen": [[76,33,12,28,4],[75,33,13,29,7],[74,34,9,29,3],[74,34,13,33,6],[81,28,12,33,9],[73,35,10,31,5],[82,27,10,33,8],null],
        "sillen": [[85,24,7,32,14],[79,32,11,30,11],null,[77,33,13,37,9],[80,28,10,27,8],[79,30,11,30,10],null,[76,32,10,33,7]],
        "lillegubben": [[81,28,9,32,10],[77,31,11,31,9],null,[77,34,14,30,9],null,[72,36,11,31,2],[75,33,11,29,3],[73,34,13,35,2]]
      },
      side: {"lilla": {"spikrak": 89, "idioten": 94, "kaka": 83, "27an": 70, "svagern": 48, "oversten": 82, "mike": 80, "eb": 73, "ossa": 71, "elof": 87, "frallan": 68, "tamo": 43, "lufsen": 80, "sillen": 63, "lillegubben": 71}, "putt": {"spikrak": 258, "idioten": 243, "kaka": 272, "27an": 271, "svagern": 324, "oversten": 264, "mike": 256, "eb": 274, "ossa": 268, "elof": 258, "frallan": 280, "tamo": 290, "lufsen": 261, "sillen": 268, "lillegubben": 273}, "nh": {"spikrak": 14, "idioten": 15, "kaka": 8, "27an": 9, "svagern": 3, "oversten": 10, "mike": 6, "eb": 10, "ossa": 5, "elof": 4, "frallan": 8, "tamo": 4, "lufsen": 5, "sillen": 5, "lillegubben": 6}, "ld": {"idioten": 1, "kaka": 1, "27an": 6, "oversten": 1, "mike": 1, "eb": 1, "ossa": 2, "frallan": 1, "lufsen": 1}},
      sideInfo: { lilla: "Poäng, alla 8 omgångar", putt: "Puttar, alla 8 omgångar · lägst vinner", nh: ["Greenträffar", "Antal, alla 8 omgångar"], ld: "Antal vinster, alla 8 omgångar" },
      roundWinners: [["ossa"], ["svagern", "oversten"], ["idioten"], ["mike"], ["spikrak"], ["kaka"], ["spikrak"], ["27an"]]
    },
    2023: {
      status: "klar",
      /* 2023: nio omgångar, lägst placeringssumma på de bästa 7 vann */
      scoring: "plac", roundCount: 9, scoringNote: "Lägst placeringssumma på de bästa 7 av 9 omgångar vinner.",
      grundWinner: "oversten",
      teams: {
        MONGO: { name: "MONGO", nick: "MONGO", color: "b", members: ["kaka", "frallan", "oversten", "ossa", "mike"] },
        HETRO: { name: "HETRO", nick: "HETRO", color: "h", members: ["eb", "idioten", "27an", "elof", "tamo"] },
        GAY:   { name: "GAY",   nick: "GAY",   color: "g", members: ["spikrak", "lufsen", "lillegubben", "svagern", "sillen"] }
      },
      teamResult: { grund: { MONGO: 309.3, HETRO: 293.0, GAY: 284.7 }, winner: "MONGO",
        text: "Tre lag 2023. MONGO vann lagtävlingen i grundspelet." },
      /* points = placeringssumma bästa 7 av 9 (lägst vinner); placAll = alla 9 */
      points: {"eb": 29, "frallan": 29, "idioten": 41, "kaka": 39, "lillegubben": 36, "lufsen": 30, "mike": 46, "elof": 51, "ossa": 36, "sillen": 96, "27an": 55, "spikrak": 49, "svagern": 69, "tamo": 62, "oversten": 24},
      placAll: {"eb": 56, "frallan": 53, "idioten": 67, "kaka": 58, "lillegubben": 61, "lufsen": 56, "mike": 70, "elof": 79, "ossa": 58, "sillen": 126, "27an": 85, "spikrak": 79, "svagern": 99, "tamo": 92, "oversten": 39},
      rounds: {
        "eb": [[80,29,10,32,12],[76,32,10,33,5],[73,35,10,28,2],[79,29,10,33,12],[70,38,12,30,1],null,[74,34,14,27,3],[73,35,11,32,5],[67,41,14,29,1]],
        "frallan": [null,[71,37,14,35,1],[80,29,10,35,9],[73,33,11,35,6],[75,34,12,33,6],[73,35,9,34,4],[79,29,7,29,7],[69,39,13,37,3],[69,39,17,30,2]],
        "idioten": [[79,29,13,33,11],[81,29,10,36,11],[76,34,14,25,6],null,[73,35,12,28,3],[77,31,9,30,7],[79,30,11,36,7],[67,41,15,31,1],[73,36,13,29,6]],
        "kaka": [[77,32,11,31,8],[78,30,7,35,8],[70,39,13,32,1],[69,37,12,26,1],[75,33,11,32,6],[78,30,11,29,8],[83,25,8,35,9],[74,34,11,33,7],[79,29,7,33,10]],
        "lillegubben": [[73,35,11,31,5],[78,30,9,32,8],null,[77,29,9,28,10],[72,36,12,31,2],[72,36,13,31,2],[72,36,14,29,1],[76,32,9,34,10],[77,31,14,32,8]],
        "lufsen": [[70,38,14,32,2],[78,31,12,34,8],null,[74,33,12,32,9],[84,26,7,31,11],[74,34,12,31,6],[72,36,14,29,1],[68,40,15,32,2],[69,39,15,33,2]],
        "mike": [[74,34,13,30,7],[77,31,8,32,7],[80,29,8,34,9],[73,33,8,32,6],[74,34,12,28,4],[79,30,7,33,9],[78,30,10,33,6],null,[74,36,14,28,7]],
        "elof": [[73,35,13,30,5],[74,34,13,34,2],[73,36,11,30,2],[79,28,6,32,12],[104,17,6,48,12],null,[86,23,7,35,10],[75,34,14,30,8],[85,29,12,37,13]],
        "ossa": [[78,30,9,34,10],[76,32,13,29,5],[78,31,10,31,7],[73,33,11,32,6],[78,31,11,31,9],[72,36,12,29,2],[74,35,10,32,3],[78,32,12,32,12],[71,37,12,28,4]],
        "sillen": [[77,31,10,32,8],null,[84,25,8,29,13],null,null,null,null,null,null],
        "27an": [[84,24,11,36,13],null,[80,28,10,31,9],[71,35,11,33,4],null,[68,40,15,27,1],null,[73,35,10,30,5],[77,31,13,31,8]],
        "spikrak": [[71,37,13,29,4],null,[74,34,11,31,4],[77,31,10,28,10],[77,31,10,29,8],[80,28,9,32,10],null,[75,33,9,33,8],[71,36,11,26,5]],
        "svagern": [[68,40,15,30,1],[82,28,9,40,12],[79,31,9,41,8],[70,37,11,37,3],null,null,null,null,null],
        "tamo": [null,[74,34,14,34,2],[83,29,10,29,12],[69,37,13,29,1],[78,30,11,31,9],null,null,[77,32,6,28,11],[83,25,7,32,12]],
        "oversten": [[70,38,11,30,2],[75,33,12,33,4],[74,35,9,33,4],[72,34,14,32,5],[74,34,12,27,4],[73,35,12,32,4],[74,34,11,30,3],[69,39,14,31,3],[79,29,13,31,10]]
      },
      side: {"lilla": {"eb": 93, "frallan": 97, "idioten": 98, "kaka": 91, "lillegubben": 94, "lufsen": 104, "mike": 81, "elof": 84, "ossa": 100, "sillen": 29, "27an": 75, "spikrak": 77, "svagern": 52, "tamo": 69, "oversten": 108}, "putt": {"eb": 283, "frallan": 309, "idioten": 290, "kaka": 286, "lillegubben": 294, "lufsen": 300, "mike": 292, "elof": 315, "ossa": 278, "sillen": 365, "27an": 327, "spikrak": 294, "svagern": 365, "tamo": 304, "oversten": 279}, "nh": {"eb": 13, "frallan": 14, "idioten": 12, "kaka": 9, "lillegubben": 14, "lufsen": 10, "mike": 11, "elof": 6, "ossa": 14, "sillen": 1, "27an": 12, "spikrak": 15, "svagern": 1, "tamo": 5, "oversten": 8}, "ld": {"lufsen": 5, "mike": 4, "ossa": 5, "27an": 2, "spikrak": 1, "tamo": 1}},
      sideInfo: { lilla: "Poäng, alla 9 omgångar", putt: "Puttar, alla 9 omgångar · lägst vinner", nh: ["Greenträffar", "Antal, alla 9 omgångar"], ld: "Antal vinster, alla 9 omgångar" },
      roundWinners: [["svagern"], ["frallan"], ["kaka"], ["kaka", "tamo"], ["eb"], ["27an"], ["lillegubben", "lufsen"], ["idioten"], ["eb"]]
    },
    2022: {
      status: "klar",
      /* 2022: lägst placeringssumma över alla 8 omgångar vann */
      scoring: "plac", scoringNote: "Lägst placeringssumma över alla 8 omgångar vinner.",
      grundWinner: "oversten",
      teams: {
        GAY:   { name: "GAY",   nick: "GAY",   color: "g", members: ["oversten", "idioten", "lufsen", "eb"] },
        MONGO: { name: "MONGO", nick: "MONGO", color: "b", members: ["elof", "spikrak", "ossa", "kaka", "sillen"] },
        HETRO: { name: "HETRO", nick: "HETRO", color: "h", members: ["lillegubben", "frallan", "svagern", "27an"] }
      },
      teamResult: { grund: { GAY: 388.5, MONGO: 373.0, HETRO: 353.8 }, winner: "GAY",
        text: "Tre lag 2022. GAY vann lagtävlingen i grundspelet." },
      points: {"eb": 44, "frallan": 57, "idioten": 46, "kaka": 43, "lillegubben": 51, "lufsen": 58, "elof": 59, "ossa": 53, "sillen": 98, "27an": 68, "spikrak": 51, "svagern": 80, "oversten": 27},
      rounds: {
        "eb": [[73,35,14,31,5],[76,32,13,31,3],[77,31,7,31,6],[80,28,10,31,6],null,[76,32,11,31,2],[80,29,11,32,6],[71,37,11,31,3]],
        "frallan": [[71,38,15,31,2],[78,31,11,35,6],[76,32,11,33,4],[71,37,11,33,2],[79,29,10,36,4],null,null,null],
        "idioten": [[78,30,12,34,6],[79,30,10,32,7],[79,30,10,31,7],[68,40,12,27,1],[71,35,11,29,1],[77,31,10,30,4],null,[74,34,12,30,7]],
        "kaka": [[72,36,14,36,3],[75,33,10,31,2],null,[85,27,11,40,10],[77,30,10,32,3],[79,29,7,31,7],[71,37,15,32,1],[72,36,12,31,4]],
        "lillegubben": [[78,30,12,34,6],[83,27,10,32,11],[75,35,11,33,2],[74,34,14,28,4],[80,28,6,31,7],null,[71,37,12,34,1],[74,34,12,32,7]],
        "lufsen": [[81,27,9,35,11],[82,29,9,40,10],[76,32,11,32,4],[83,25,12,35,9],[74,33,14,35,2],[77,31,11,35,4],null,[73,35,11,30,5]],
        "elof": [[79,32,14,32,9],[76,32,8,30,3],[75,34,11,34,3],[80,28,7,26,6],[81,27,9,34,8],[94,22,2,48,9],null,null],
        "ossa": [[81,28,8,35,11],[76,32,9,32,3],[71,37,9,29,1],[81,29,7,27,8],[78,29,7,33,4],[83,26,10,31,8],null,[73,35,13,35,5]],
        "sillen": [[80,29,10,34,10],[85,25,8,35,13],[87,22,8,29,11],[88,25,11,33,12],null,null,null,null],
        "27an": [[78,30,11,37,6],[81,28,8,28,9],null,null,null,[75,33,10,27,1],[74,34,14,30,4],[78,30,11,35,9]],
        "spikrak": [[67,41,15,30,1],[79,29,10,34,7],[81,29,9,33,8],[73,35,12,32,3],null,null,[74,34,10,31,4],[69,39,11,27,2]],
        "svagern": [[84,25,8,36,13],[83,31,11,39,11],[87,24,6,35,10],[87,22,6,42,11],[87,24,8,45,9],[78,32,15,40,6],[85,27,14,37,7],null],
        "oversten": [[72,38,10,32,3],[74,34,10,33,1],[79,29,9,33,8],[79,30,12,30,5],[78,29,8,34,4],[76,33,9,28,2],[72,36,15,32,3],[68,41,14,28,1]]
      },
      side: {"lilla": {"eb": 119, "frallan": 98, "idioten": 109, "kaka": 115, "lillegubben": 110, "lufsen": 113, "elof": 62, "ossa": 97, "sillen": 50, "27an": 57, "spikrak": 100, "svagern": 96, "oversten": 117}, "putt": {"eb": 360, "frallan": 401, "idioten": 356, "kaka": 380, "lillegubben": 367, "lufsen": 384, "elof": 417, "ossa": 361, "sillen": 444, "27an": 425, "spikrak": 380, "svagern": 431, "oversten": 350}, "nh": {"eb": 19, "frallan": 5, "idioten": 18, "kaka": 11, "lillegubben": 12, "lufsen": 14, "elof": 5, "ossa": 17, "sillen": 3, "27an": 13, "spikrak": 25, "svagern": 5, "oversten": 9}, "ld": {"frallan": 3, "idioten": 2, "kaka": 3, "ossa": 6, "sillen": 1, "27an": 2, "spikrak": 4}},
      sideInfo: { lilla: "Poäng, 8 omgångar + 3 finalrundor", putt: "Puttar, 8 omgångar + 3 finalrundor · lägst vinner", nh: ["Greenträffar", "Antal, inkl. finalrundor"], ld: "Antal vinster, inkl. finalrundor" },
      roundWinners: [["spikrak"], ["oversten"], ["ossa"], ["idioten"], ["idioten"], ["27an"], ["kaka", "lillegubben"], ["oversten"]]
    }
  },

  champions: [
    { year: 2026, photo: "mastare/2026.jpg", player: "oversten", venue: "Araslövs GK", note: "221 slag netto i finalen",
      awards: [["Bästa puttaren", "spikrak"], ["Lilla Rundan", "frallan"]] },
    { year: 2025, photo: "mastare/2025.jpg", player: "oversten", venue: "Landskrona GK", note: "224 slag netto, ett slag före Lufsen" },
    { year: 2024, photo: "mastare/2024.jpg", player: "spikrak", venue: "Landskrona GK" },
    { year: 2023, photo: "mastare/2023.jpg", player: "oversten", venue: "Torrevieja", note: "ett slag före Spikrak" },
    { year: 2022, photo: "mastare/2022.jpg", player: "kaka", venue: "Torrevieja", note: "avgjort på sista hålet" },
    { year: 2021, photo: "mastare/2021.jpg", player: "lillegubben", venue: "Skogaby" }
  ],

  /* Vinnare av grundomgångarna (poängställningen) */
  /* Vinnare av grundomgångarna. 2021–2024: lägst placeringssumma vann. 2025–: flest poäng (250-skalan). */
  grundWinners: {
    2021: { p: "oversten", value: "29", unit: "i placeringssumma" },
    2022: { p: "oversten", value: "27", unit: "i placeringssumma", note: "rekord" , img: "vinnare/2022.jpg" },
    2023: { p: "oversten", value: "24", unit: "i placeringssumma", note: "bästa 7 av 9" , img: "vinnare/2023.jpg" },
    2024: { p: "spikrak",  value: "35", unit: "i placeringssumma" , img: "vinnare/2024.jpg" },
    2025: { p: "oversten", value: "1 213", unit: "poäng" , img: "vinnare/2025.jpg" },
    2026: { p: "lufsen",   value: "1 180", unit: "poäng" }
  },

  /* Vår historia – texterna bygger på historiksidan på gamla hgmtouren.se */
  history: [
    { year: 2021, title: "Premiären", img: "galleri/tidigare-14.jpg", final: "Skogaby", champion: "lillegubben", grund: "oversten",
      text: "HGM Tourens grundare Anders Engelbrektsson, EB, bröt sig ur den tidigare KIF Touren och startade HGM. Tävlingen spelades både som singelspel och som lagtävling, precis som i dag. Finalrundan spelades på klassiska Skogaby i tuffa förhållanden, och segrare i första upplagan blev Lars Ambratt, även kallad Lillegubben. Alla minns att 27:an vann ett par strumpor. Översten vann grundomgången. Skogaby bjöd varken på bra väder eller en bra anläggning, så det bestämdes snabbt att touren behövde ett nytt finalställe." },
    { year: 2022, title: "Till solen i Torrevieja", img: "galleri/tidigare-15.jpg", final: "Torrevieja", champion: "kaka", grund: "oversten",
      text: "Efter ett regnigt finalspel året innan suktade grabbarna efter värme och sol. Andra upplagan avslutades därför i värmen i Torrevieja, som blev tourens favoritställe. Finalen blev en jämn fight mellan EB och Kaka, och många minns Kakas omöjliga slag på 17:e hålet som troligen var avgörande. Till slut stod Kaka som vinnare efter att ha avgjort på sista hålet. Översten vann grundspelet." },
    { year: 2023, title: "Översten tar sin första titel", img: "galleri/tidigare-16.jpg", final: "Torrevieja", champion: "oversten", grund: "oversten",
      text: "Efter en övertygande seger i grundspelet kom Översten tillbaka till Torrevieja och den spanska solkusten med riktigt gott självförtroende. Efter en tight finalrunda tog han sin första HGM-seger, ett slag före Hasse Spikrak. Ännu ett slutspel som avgjordes på sista hålet." },
    { year: 2024, title: "Spikrak segrar i Landskrona", img: "galleri/tidigare-17.jpg", final: "Landskrona GK", champion: "spikrak", grund: "spikrak",
      text: "Efter två år av finalspel i Spanien testade touren Landskrona Golfklubb, en mycket utmanande bana med tuffa greener och svårbemästrad vind. Efter andraplatsen 2023 och seger i grundspelet kom Hasse Spikrak till Landskrona med gott självförtroende. En stabil start gav stor ledning inför sista rundan, som nästan blåste bort, men Spikrak säkrade sin första HGM-seger. Han blev därmed bara den fjärde vinnaren av HGM Touren." },
    { year: 2025, title: "Översten blir tourens gigant", img: "galleri/tidigare-18.jpg", final: "Landskrona GK", champion: "oversten", grund: "oversten",
      text: "Många tyckte att Landskrona var tufft 2024 och ville ha revansch, så tävlingsledaren EB förlade finalspelet där igen. Översten vann grundspelet för fjärde gången och tog med sig ett slags fördel in i finalen. Det visade sig vara helt avgörande: efter sista putten på det 54:e hålet vann han på 224 slag netto, ett slag före Lufsen och Lillegubben. Därmed hade Översten vunnit fyra av fem grundomgångar och två mästartitlar, och han var den alla ville slå när 2026 drog igång." },
    { year: 2026, title: "Duellen och tredje titeln", img: "galleri/2026-01.jpg", final: "Araslövs GK", champion: "oversten", grund: "lufsen",
      text: "Fjorton spelare, två lag och åtta grundomgångar som blev en duell mellan Lufsen och Frallan. Lufsen tog fyra delsegrar och vann grundspelet med 1 180 poäng, Frallan tog tre och slutade på 1 065. Översten tog sin åttonde delseger genom tiderna på Vinbergs GK, med ett birdieslag från 171 meter på hål 16, och blev ensam rekordinnehavare. Lag G vann lagtävlingen i grundspelet med 431 mot 354. I slutspelet på Araslöv 11–13 september vann Översten på 221 slag netto före EB och Frallan och blev först med tre mästartitlar. Spikrak blev bästa puttare, Frallan vann Lilla Rundan och Lag G vann alla tre lagfinalerna." }
  ],

  /* Tävlingsformerna */
  formats: [
    { id: "poang",  name: "Individuell poängställning", desc: "Placeringspoäng varje omgång: 250, 200, 160, 130, 110, 100 … ner till 20 p för 14:e plats. Delad placering delar poängen. Bästa 6 av 8 räknas." },
    { id: "match",  name: "Matchspel Lag G mot Lag H", desc: "Lagtävlingen: matchspel G mot H ger 10 p för vinst och 5 p för delat. Därtill tippning och sidospel som EB bestämmer per omgång." },
    { id: "netto",  name: "Lägsta nettoscore",  desc: "Lägst nettoscore vinner." },
    { id: "putt",   name: "Bästa puttaren",     desc: "Lägst antal puttar vinner." },
    { id: "lilla",  name: "Lilla Rundan",       desc: "De sista 6 hålen – högst poäng vinner." },
    { id: "extra",  name: "Närmast hål & längsta drive", desc: "Två hål per runda. Antal vinster summeras över alla 8 omgångar." }
  ],

  /* Regler för grundspel och slutspel */
  rules: [
    "8 omgångar i grundspelet – de 2 sämsta stryks, bästa 6 av 8 räknas (netto, Lilla Rundan och puttar).",
    "Längsta drive och närmast hål summeras över alla omgångar.",
    "Slutspel för topp 10: 3 finalrundor på Araslöv, lägst nettoscore vinner. Ledaren startar på −1."
  ],

  /* Placeringspoäng per plats 1–14 */
  pointScale: [250, 200, 160, 130, 110, 100, 90, 80, 70, 60, 50, 40, 30, 20],

  /* Topplistor genom tiderna (från gamla hgmtouren.se, 2021–2025 + 2026 för delsegrar) */
  allTime: {
    wins: { oversten: 8, idioten: 7, lufsen: 6, "27an": 5, kaka: 5, spikrak: 5, ossa: 5, frallan: 4, eb: 3, mike: 3, svagern: 3, lillegubben: 2, elof: 2, tamo: 2, sillen: 1 },
    /* Snitt puttar per runda 2021–2026 (6 bästa per säsong, varje säsong väger lika) */
    putt: { "idioten": 30.761, "27an": 30.851, "spikrak": 30.869, "lillegubben": 31.194, "oversten": 31.257, "eb": 31.507, "tamo": 31.563, "ossa": 31.618, "mike": 32.032, "kaka": 32.682, "lufsen": 32.851, "sillen": 33.014, "frallan": 33.450, "elof": 34.917, "svagern": 38.219 },
    /* Lilla Rundan: snittpoäng per runda 2021–2026 (6 bästa per säsong) */
    lilla: { "lufsen": 11.779, "idioten": 11.533, "lillegubben": 11.471, "eb": 11.285, "oversten": 11.222, "kaka": 11.071, "frallan": 11.032, "27an": 10.891, "ossa": 10.871, "spikrak": 10.666, "svagern": 10.069, "tamo": 9.979, "mike": 9.959, "elof": 9.320, "sillen": 8.848 },
    /* Andel spelade grundomgångar 2021–2026 i procent (Idioten 2021–2025) */
    loyal: { "oversten": 100.0, "eb": 94.2, "kaka": 92.1, "ossa": 91.7, "idioten": 90.0, "lufsen": 90.0, "lillegubben": 85.8, "spikrak": 85.4, "27an": 73.3, "frallan": 73.3, "elof": 72.9, "mike": 72.4, "tamo": 60.6, "svagern": 59.2, "sillen": 53.3 }
  },
  records: [
    { label: "Lägsta nettoscore", value: "64 slag", player: "tamo", note: "2025" },
    { label: "Lägsta bruttoscore", value: "68 slag", player: "spikrak", note: "2021, Forsgårdens GK" },
    { label: "Flest delsegrar", value: "8 st", player: "oversten", note: "2021–2026" },
    { label: "Mest trogna spelaren", value: "100 %", player: "oversten", note: "alla grundomgångar 2021–2026" },
    { label: "Lägst placeringssumma", value: "27", player: "oversten", note: "säsongen 2022" }
  ],
  /* Bildgalleri: s = 2026 | tidigare | jubileum */
  gallerySections: [["2026", "Säsongen 2026"], ["tidigare", "Tidigare år"], ["jubileum", "5-årsjubileet"]],
  gallery: [{"f":"2026-01","s":"2026","w":640,"h":480},{"f":"2026-02","s":"2026","w":640,"h":480},{"f":"2026-03","s":"2026","w":640,"h":480},{"f":"2026-04","s":"2026","w":640,"h":480},{"f":"2026-08","s":"2026","w":480,"h":640},{"f":"2026-09","s":"2026","w":480,"h":640},{"f":"2026-10","s":"2026","w":640,"h":480},{"f":"2026-11","s":"2026","w":480,"h":640},{"f":"2026-12","s":"2026","w":480,"h":640},{"f":"2026-13","s":"2026","w":640,"h":480},{"f":"2026-19","s":"2026","w":640,"h":480},{"f":"2026-20","s":"2026","w":640,"h":480},{"f":"2026-21","s":"2026","w":640,"h":480},{"f":"2026-22","s":"2026","w":640,"h":480},{"f":"2026-23","s":"2026","w":640,"h":480},{"f":"2026-24","s":"2026","w":640,"h":480},{"f":"2026-25","s":"2026","w":640,"h":480},{"f":"2026-26","s":"2026","w":640,"h":480},{"f":"2026-27","s":"2026","w":640,"h":360},{"f":"2026-28","s":"2026","w":640,"h":480},{"f":"tidigare-07","s":"tidigare","w":640,"h":480},{"f":"tidigare-14","s":"tidigare","w":640,"h":467},{"f":"tidigare-15","s":"tidigare","w":366,"h":640},{"f":"tidigare-16","s":"tidigare","w":640,"h":342},{"f":"tidigare-17","s":"tidigare","w":640,"h":467},{"f":"tidigare-18","s":"tidigare","w":640,"h":480},{"f":"tidigare-34","s":"tidigare","w":480,"h":640},{"f":"tidigare-35","s":"tidigare","w":640,"h":480},{"f":"tidigare-37","s":"tidigare","w":480,"h":640},{"f":"jubileum-29","s":"jubileum","w":480,"h":640},{"f":"jubileum-30","s":"jubileum","w":467,"h":640},{"f":"jubileum-31","s":"jubileum","w":480,"h":640},{"f":"jubileum-32","s":"jubileum","w":480,"h":640},{"f":"jubileum-33","s":"jubileum","w":480,"h":640}],

  /* Omgångar som går att rapportera i appen */
  rounds: ["Grundspel 1", "Grundspel 2", "Grundspel 3", "Grundspel 4", "Grundspel 5", "Grundspel 6", "Grundspel 7", "Grundspel 8", "Final 1", "Final 2", "Final 3"]
};

/* Små hjälpfunktioner */
HGM.byId = id => HGM.players.find(p => p.id === id);
HGM.titles = id => HGM.champions.filter(c => c.player === id).map(c => c.year);
HGM.seasonYears = () => Object.keys(HGM.seasons).map(Number).sort((a, b) => b - a);
/* Vald säsong: #2025 i adressen, annars senast valda, annars standard */
HGM.pickSeason = () => {
  const h = parseInt((location.hash || "").replace("#", ""), 10);
  if (HGM.seasons[h]) return h;
  try { const v = parseInt(localStorage.getItem("hgm.season"), 10); if (HGM.seasons[v]) return v; } catch (e) {}
  return HGM.defaultSeason;
};
HGM.S = y => HGM.seasons[y];
HGM.teamOf = (y, id) => { const t = HGM.S(y).teams; return Object.keys(t).find(k => t[k].members.includes(id)) || null; };
HGM.inSeason = y => { const S = HGM.S(y); return [...new Set(Object.values(S.teams).flatMap(t => t.members))].map(HGM.byId); };
HGM.isPlac = y => HGM.S(y).scoring === "plac";
HGM.ranked = y => {
  const plac = HGM.isPlac(y);
  return HGM.inSeason(y).map(p => ({ ...p, points: HGM.S(y).points[p.id] || 0, team: HGM.teamOf(y, p.id) }))
    .sort((a, b) => (plac ? a.points - b.points : b.points - a.points) || a.nick.localeCompare(b.nick, "sv"));
};
/* Placering med delade platser vid lika resultat */
HGM.rank = (y, id) => { const r = HGM.ranked(y), me = r.find(p => p.id === id); if (!me || !me.points) return null;
  return 1 + r.filter(p => p.points && (HGM.isPlac(y) ? p.points < me.points : p.points > me.points)).length; };
/* Enhet för grundspelets resultat */
HGM.rounds = y => HGM.S(y).roundCount || 8;
HGM.unit = y => HGM.isPlac(y) ? { short: "plac.", long: "i placeringssumma", label: "Placeringssumma", note: "Lägst placeringssumma vinner" } : { short: "p", long: "poäng", label: "Poäng", note: "Flest poäng vinner" };
HGM.teamTotal = (y, t) => HGM.ranked(y).filter(p => p.team === t).reduce((s, p) => s + p.points, 0);
