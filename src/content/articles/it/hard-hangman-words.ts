import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "hard-hangman-words",
  slug: "parole-difficili-impiccato",
  game: "hangman",
  title: "Parole difficili per l'Impiccato: 70 parole toste che vincono",
  seoTitle: "70 parole difficili per l'Impiccato | GameLake",
  description: "Le parole più difficili da indovinare all'Impiccato: poche lettere, sillabe strane, lettere rare e doppie che mettono in crisi chiunque.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Le parole più difficili all'Impiccato sono quelle **corte, con lettere rare e poche vocali**, come **QUIZ, JAZZ, FLUX, KIWI e WIFI**. Quelle lunghe sono più facili, perché ogni lettera giusta riempie tanti spazi. Scegli parole con **Q, Z, K, X, J, W o Y**, con **una sola vocale** (come BLUFF o SPRINT) o con **una lettera rara ripetuta** (come PIZZA o JAZZ), e chi indovina finisce i tentativi in fretta.",
  sections: [
    {
      heading: "Perché alcune parole sono così difficili",
      blocks: [
        {
          type: "p",
          text: "Quasi tutti partono dalle vocali e dalle lettere più comuni: E, A, I, O, poi R, N, T, L, S. Una parola difficile non regala niente con questi tentativi. Tre cose la rendono tosta:",
        },
        {
          type: "ul",
          items: [
            "**È corta.** Una parola di 4 lettere ha pochi spazi: ogni errore costa tanto e lo schema dà pochi indizi.",
            "**Usa lettere rare.** Q, Z, K, X, J, W e Y si provano tardi, quando gli errori sono già tanti.",
            "**Ha una sola vocale, magari poco comune.** In una parola come FLUX le vocali \"facili\" (E, A, O) sbagliano tutte.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EAORLNTS", used: [0, 1, 2, 3, 4, 5, 6, 7], slots: "____", theme: "Parola nascosta: di 4 lettere" },
          alt: "Otto tessere con lettere sbiadite, E A O R L N T S, tutte sbagliate, sopra quattro spazi vuoti.",
          caption: "Indovinare una parola di 4 lettere come WIFI o KIWI: le otto lettere più usate sbagliano tutte, perché la parola non contiene nessuna di loro. A molti livelli è già game over.",
        },
      ],
    },
    {
      heading: "Parole corte con lettere rare",
      blocks: [
        {
          type: "p",
          text: "Sono le più toste in assoluto. In italiano le parole con Q, Z, K, W, X e J sono poche, e quasi sempre prestiti stranieri: proprio per questo fanno cadere tutti. Ricorda che dopo la Q arriva quasi sempre la U.",
        },
        {
          type: "table",
          head: ["3–4 lettere", "5 lettere", "6 o più lettere"],
          rows: [
            ["QUIZ", "JAZZY", "ZAINETTO"],
            ["JAZZ", "ZUZZU", "QUADRIFOGLIO"],
            ["FLUX", "WHIZZ", "SCHIZZO"],
            ["KIWI", "FUNKY", "ZIGZAG"],
            ["JEEP", "KAYAK", "BIZZARRO"],
            ["YOGA", "BLUFF", "ZUCCHINA"],
            ["WIFI", "JOLLY", "KARAOKE"],
            ["TAXI", "KOALA", "QUINDICI"],
            ["ZOOM", "WHISKY", "SQUALO"],
            ["JAVA", "QUASI", "XILOFONO"],
          ],
        },
      ],
    },
    {
      heading: "Parole con poche vocali e consonanti a catena",
      blocks: [
        {
          type: "p",
          text: "Le parole con pochissime vocali e tante consonanti di fila sono un incubo. Chi prova A, E, I, O e poi non trova nient'altro si blocca.",
        },
        {
          type: "table",
          head: ["Brevi", "Più lunghe"],
          rows: [
            ["BLUFF", "SPRINT"],
            ["SPRINT", "STRESS"],
            ["STRESS", "BRUNCH"],
            ["TRAMS", "SCRUTTRICE"],
            ["FLUX", "STRUZZO"],
            ["GYM", "SCHNAPPS"],
            ["CRISPS", "STRETCH"],
            ["TRUST", "TRIATHLON"],
            ["FRESH", "SCRIPT"],
            ["SPLIT", "SFRATTO"],
          ],
          caption: "Tante consonanti in fila e poche vocali: gli spazi si riempiono a fatica.",
        },
      ],
    },
    {
      heading: "Doppie e ripetizioni che fregano",
      blocks: [
        {
          type: "p",
          text: "Le lettere ripetute riducono il numero di lettere diverse nella parola, quindi chi indovina ha meno occasioni di avere fortuna. Sono ancora più subdole quando la lettera ripetuta è rara:",
        },
        {
          type: "ul",
          items: [
            "**Doppie rare:** JAZZ, PIZZA, ZUZZU, BIZZARRO, SQUILLO, FUZZ",
            "**Grafie strane:** WHISKY, KIWI, YOGURT, KAYAK, SQUALO, QUINDICI",
            "**Terminazioni insolite:** ZIGZAG, WHISKY, JAZZ, XILOFONO, QUIZ",
          ],
        },
        {
          type: "tip",
          text: "Giochi con gli amici? Scegli una parola che tutti conoscono. Una parola rarissima vince, ma non è divertente. QUIZ, JAZZ e KIWI sono corrette e comunque durissime.",
        },
      ],
    },
    {
      heading: "Come indovinare una parola difficile",
      blocks: [
        {
          type: "ol",
          items: [
            "Se la parola è **corta e due vocali hanno sbagliato**, prova **U** o **Y**: in parole come QUIZ e GYM sono la chiave.",
            "Dopo un colpo con Z, Q o K pensa alle **doppie e agli abbinamenti**: ZZ è frequentissima, e la Q vuole sempre la U.",
            "Usa la **categoria** se c'è: quando sai che è un frutto, KIWI viene in mente subito.",
          ],
        },
        {
          type: "p",
          text: "Altri consigli nella guida su [come si gioca e come si vince all'Impiccato](/it/guide/regole-impiccato/). Vuoi parole più facili per bambini o per una festa? Guarda [le parole e le frasi migliori per l'Impiccato](/it/guide/parole-per-impiccato/).",
        },
        {
          type: "tip",
          text: "Nell'[Impiccato di GameLake](/it/giochi/impiccato/), con 2 giocatori una persona scrive una parola segreta per l'altra, e ai tavoli online si gioca in 2-6 amici. Provale tutte lì.",
        },
      ],
    },
  ],
  faq: [
    ["Qual è la parola più difficile dell'Impiccato?", "QUIZ e JAZZ sono spesso indicate come le più difficili: sono corte, hanno una lettera rara (Q o Z, a volte raddoppiata) e poche vocali, che quasi tutti provano tardi. FLUX e KIWI non sono lontane."],
    ["Le parole lunghe sono difficili all'Impiccato?", "Di solito no. Le parole lunghe hanno tanti spazi, quindi quasi ogni lettera giusta ne rivela diverse e la forma della parola si capisce subito. Sono più toste le parole corte con lettere rare."],
    ["Quali sono buone parole difficili per l'Impiccato con gli amici?", "Parole corte e conosciute con lettere rare: QUIZ, JAZZ, KIWI, TAXI, WIFI, YOGA, ZIGZAG e KAYAK. Tutti le conoscono, ma sfuggono ai tentativi più comuni."],
    ["Che lettera provare se nessuna vocale funziona?", "La Y o la U. Parole come GYM, WHISKY o QUIZ hanno vocali insolite, e dopo la Q arriva sempre la U."],
    ["Qual è una parola difficile di 5 lettere per l'Impiccato?", "JAZZY, BLUFF, KAYAK, JOLLY, KOALA, FUNKY e QUASI sono tutte scelte toste da 5 lettere."],
  ],
  related: ["good-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
