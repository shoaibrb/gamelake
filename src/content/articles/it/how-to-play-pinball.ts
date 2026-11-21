import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinball",
  slug: "come-si-gioca-a-flipper",
  game: "pinball",
  title: "Come si gioca a flipper: regole, comandi e punteggio",
  seoTitle: "Come si gioca a flipper: regole e punteggio | GameLake",
  description:
    "Come si gioca a flipper: lancia con la molla, tieni viva la pallina con i flipper, fai punti con bumper, orbite e bersagli e attiva il multiball. Gratis online.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare a flipper, **lancia la pallina con la molla**, poi tienila in gioco con i **due flipper** in basso. Tutto ciò che la pallina tocca (bumper, bersagli, corsie, orbite o buche) fa punti. Se la pallina cade oltre i flipper si **perde**: di solito hai **tre palline** e la partita finisce quando perdi l'ultima. Lo scopo è fare il punteggio più alto.",
  sections: [
    {
      heading: "Che cos'è il flipper?",
      blocks: [
        {
          type: "p",
          text: "Il flipper si gioca su un piano inclinato con una pallina d'acciaio. La gravità la tira verso di te e l'unico modo per rimandarla in alto è una coppia di palette piatte chiamate **flipper**. Sul tavolo ci sono tanti elementi da colpire, ognuno con il suo punteggio, e quasi tutti i tavoli hanno una serie di obiettivi (accendi queste corsie, abbatti quei bersagli, centra quel tiro) che sbloccano premi più grossi.",
        },
        {
          type: "p",
          text: "Non c'è nessun traguardo. Ogni partita è una corsa contro la buca di scarico: più a lungo tieni viva la pallina e meglio miri, più alto è il punteggio. Per questo una partita può durare 30 secondi e la successiva dieci minuti.",
        },
      ],
    },
    {
      heading: "Le parti di un tavolo da flipper",
      blocks: [
        {
          type: "p",
          text: "Ogni tavolo è diverso, ma quasi tutti hanno le stesse parti di base. Eccole sul tavolo Cielo di Mezzanotte di GameLake:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            labels: [
              "lanes",
              "bumpers",
              "bay",
              "whirlpool",
              "light",
              "orbits",
              "scoops",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "Il tavolo da flipper Cielo di Mezzanotte di GameLake visto dall'alto. In alto, quattro corsie con le lettere S, T, A e R e, sotto, tre bumper a forma di pianeta. A sinistra, la Baia della Cometa: una camera con le pareti, tre piccoli bumper all'interno e un'ampia imboccatura rivolta verso il flipper destro. Una corsia sale lungo ciascun lato del tavolo e gira intorno alla parte alta: l'orbita sinistra, con uno spinner, e a destra la corsia del Telescopio, ciascuna con una buca di lancio alla base. A destra del centro, la buca rotonda del Vortice Stellare, con quattro bersagli con le lettere M, O, O e N sulla parete accanto. Al centro, una fila di tre bersagli a scomparsa. In basso, le luci del moltiplicatore, due slingshot sopra due flipper color avorio, una corsia interna e una esterna per lato e lo scarico tra i flipper.",
          caption:
            "Le parti principali del tavolo. La corsia di lancio con la molla sale lungo il lato destro.",
        },
        {
          type: "ul",
          items: [
            "**Molla e corsia di lancio:** la molla sulla destra che lancia ogni nuova pallina.",
            "**Flipper:** i tuoi comandi. Ognuno si alza quando premi il suo pulsante.",
            "**Bumper:** paletti rotondi che respingono la pallina quando la toccano. Qui sono tre pianeti luminosi sotto le corsie in alto e tre piccoli bumper dentro la Baia della Cometa.",
            "**Slingshot:** i triangoli sopra i flipper. I loro lati di gomma sparano la pallina attraverso il tavolo.",
            "**Corsie e rollover:** stretti canali in cui la pallina rotola. Qui sono le quattro corsie S-T-A-R in alto.",
            "**Orbite:** corsie che salgono lungo i lati del tavolo e girano intorno alla parte alta. L'orbita sinistra ha dentro uno spinner; quella destra è la corsia del Telescopio. Alla base di ciascuna c'è una **buca di lancio**: una pallina che rotola sulla sua piastra tratteggiata cade dentro e viene sparata dritta su per la corsia. Una pallina mandata su per un'orbita ritorna giù dall'altra, passando davanti alla buca di quella corsia.",
            "**Baia della Cometa:** una tasca con le pareti sulla sinistra, con tre piccoli bumper all'interno. L'imboccatura è rivolta verso il flipper destro e un tiro che ci entra vale molto.",
            "**Bersagli:** elementi da colpire. I bersagli fissi (M, O, O e N, sulla destra) restano al loro posto; quelli a scomparsa (i tre al centro) si abbassano quando vengono colpiti.",
            "**Buca di blocco:** una buca che trattiene la pallina. Su questo tavolo è il Vortice Stellare, a destra del centro. Prende la pallina ogni volta, la tiene un attimo e la rimanda verso il flipper sinistro; con tutti e tre i bersagli a scomparsa abbassati, invece, la blocca.",
            "**Spinner:** la paletta che attraversa l'orbita sinistra. Gira al passaggio della pallina e fa punti a ogni giro.",
            "**Corsie interne, corsie esterne e scarico:** i canali in basso. Le corsie interne riportano la pallina su un flipper; le corsie esterne ai lati e il varco tra i flipper la fanno perdere.",
          ],
        },
      ],
    },
    {
      heading: "Lanciare la pallina",
      blocks: [
        {
          type: "p",
          text: "Ogni pallina parte dalla molla, nella corsia di lancio. Tira indietro la molla e lascia andare: più la tiri, più forte la pallina vola su per la corsia e intorno alla parte alta del tavolo.",
        },
        {
          type: "table",
          head: ["Dispositivo", "Come lanciare su GameLake"],
          rows: [
            [
              "Telefono o tablet",
              "Trascina verso il basso in un punto qualsiasi del tavolo e lascia (oppure tocca la corsia di lancio per un tiro medio).",
            ],
            [
              "Computer",
              "Tieni premuto Spazio (o ↓) e rilascia. Più tieni premuto, più la molla si tira.",
            ],
          ],
        },
        {
          type: "tip",
          text: "Su molti tavoli un lancio perfetto dà diritto a uno **skill shot**. Su GameLake una delle quattro corsie in alto lampeggia mentre la pallina aspetta. Lancia con la tirata giusta per farla cadere in quella corsia e prendere **5.000 punti**.",
        },
      ],
    },
    {
      heading: "Usare i flipper",
      blocks: [
        {
          type: "p",
          text: "Il pulsante sinistro muove il flipper sinistro e quello destro il flipper destro. Un flipper resta alzato solo finché tieni premuto il suo pulsante: un tocco veloce dà una colpo veloce, mentre tenerlo premuto lo mantiene alzato.",
        },
        {
          type: "table",
          head: ["Dispositivo", "Flipper sinistro", "Flipper destro"],
          rows: [
            [
              "Telefono o tablet",
              "Tocca la metà sinistra del tavolo",
              "Tocca la metà destra",
            ],
            ["Computer", "← oppure Z", "→ oppure M"],
          ],
        },
        {
          type: "p",
          text: "Non sai cosa fare? Premi **Insegnami** e Hops ti segna il prossimo tiro e il punto del flipper da cui farlo (le partite con aiuto non contano per i record). Due cose da sapere fin dall'inizio. Primo: un flipper alzato **ferma** la pallina: lasciala rotolare su un flipper che tieni alzato e si ferma alla base, così puoi prenderti tutto il tempo. Secondo: **dove** la pallina colpisce il flipper decide dove andrà, e lo spieghiamo con i diagrammi nella [guida ai trucchi del flipper](/it/guide/trucchi-flipper/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: ["up", "down"],
            balls: [{ x: 155, y: 898 }],
            labels: ["inlanes", "outlanes", "slings"],
          },
          alt: "La parte bassa del tavolo da flipper. Il flipper sinistro è alzato e la pallina riposa dove il flipper incontra la corsia interna sopra di lui. Le etichette indicano la corsia interna sinistra, la corsia esterna destra accanto alla corsia di lancio e gli slingshot.",
          caption:
            "Tenendo alzato il flipper sinistro, la pallina si ferma dove il flipper incontra la corsia interna.",
        },
      ],
    },
    {
      heading: "Come funziona il punteggio",
      blocks: [
        {
          type: "p",
          text: "I punti arrivano da tutto ciò che la pallina colpisce, ma i punteggi grossi arrivano dal completare gli obiettivi. Ecco quanto vale ogni cosa sul tavolo di GameLake, prima del moltiplicatore:",
        },
        {
          type: "table",
          head: ["Cosa colpisci", "Punti"],
          rows: [
            ["Slingshot", "30"],
            ["Spinner", "50 a ogni giro"],
            [
              "Bumper a pianeta",
              "100, 50 o 25 (ogni pianeta paga una cifra diversa)",
            ],
            ["Bumper della Baia della Cometa", "50"],
            [
              "Bersaglio a scomparsa",
              "400 (tutti e tre: +2.000 e si accende il blocco del Vortice Stellare)",
            ],
            [
              "Bersaglio M, O, O o N",
              "500 quando si accende (tutti e quattro: +2.500 e si accendono entrambi i kickback)",
            ],
            [
              "Corsia S-T-A-R in alto",
              "500 quando si accende (tutte e quattro: +1.500 e il moltiplicatore sale)",
            ],
            ["Orbita sinistra", "1.000 (3.000 durante il multiball)"],
            [
              "Tiro nella Baia della Cometa",
              "1.500 (3.000 durante il multiball)",
            ],
            ["Corsia del Telescopio", "2.000 (4.000 durante il multiball)"],
            [
              "Vortice Stellare",
              "1.000; con il blocco acceso, 1.500 per ogni pallina bloccata e 5.000 quando parte il multiball; 7.500 per un jackpot",
            ],
            ["Skill shot", "5.000"],
            [
              "Combo (tiri grossi entro 4 secondi)",
              "500 × il numero della combo",
            ],
          ],
          caption:
            "Ogni punteggio viene moltiplicato per il moltiplicatore attuale (da ×1 a ×5).",
        },
        {
          type: "p",
          text: "Il **moltiplicatore** è il numero più importante del tavolo. Ogni volta che accendi tutte e quattro le corsie in alto sale di uno, fino a un massimo di **×5**, e moltiplica tutto, jackpot compresi. Torna a ×1 quando la pallina si perde, quindi costruiscilo subito a ogni pallina. Anche azionare i flipper sposta quali corsie in alto sono accese, così puoi portare una corsia spenta sotto una pallina che sta cadendo.",
        },
        {
          type: "p",
          text: "Quando una pallina si perde ricevi anche un **bonus di fine pallina**: un po' di punti per ogni corsia, bersaglio e tiro fatto con quella pallina, moltiplicati per il moltiplicatore.",
        },
      ],
    },
    {
      heading: "Le missioni",
      blocks: [
        {
          type: "p",
          text: "La barra sopra il tavolo mostra sempre la tua **missione** attuale. Completala per un bel bonus e parte la successiva. Arrivano in quest'ordine:",
        },
        {
          type: "table",
          head: ["Missione", "Cosa fare", "Bonus"],
          rows: [
            ["1", "Accendi tutte e quattro le corsie S-T-A-R", "5.000"],
            [
              "2",
              "Fai rimbalzare la pallina sui bumper della Baia della Cometa 25 volte",
              "7.500",
            ],
            ["3", "Blocca 3 palline nel Vortice Stellare", "10.000"],
            ["4", "Fai la corsia del Telescopio 5 volte", "15.000"],
            [
              "5",
              "Forma la parola M-O-O-N con i bersagli sulla destra",
              "20.000",
            ],
            [
              "6",
              "Cielo di Mezzanotte: 3 tiri grossi (le orbite, la Baia della Cometa o il Vortice Stellare) in 40 secondi, ognuno da 10.000",
              "50.000",
            ],
          ],
          caption:
            "Anche i bonus delle missioni vengono moltiplicati. Dopo la sesta le missioni ricominciano e pagano il doppio, poi il triplo, e così via.",
        },
        {
          type: "p",
          text: "Le missioni proseguono da una pallina all'altra, quindi perdere una pallina non ti toglie i progressi fatti. Quando una pallina si perde si azzerano solo le corsie in alto.",
        },
      ],
    },
    {
      heading: "Scarico, salvapallina e kickback",
      blocks: [
        {
          type: "p",
          text: "Una pallina è persa quando cade tra i flipper (giù per il centro) o in una **corsia esterna**, il canale esterno su ciascun lato, accanto alla parete del cabinet a sinistra e accanto alla corsia di lancio a destra. I canali interni, le **corsie interne**, sono sicuri: rimandano la pallina su un flipper. Una pallina che scende da un'orbita scivola lungo una guida verso la corsia interna, non quella esterna.",
        },
        {
          type: "ul",
          items: [
            "**Salvapallina:** per i primi secondi dopo ogni lancio, una pallina persa viene rimessa subito in gioco. La luce tra i flipper lampeggia finché è attivo (15 secondi su Facile, 8 su Medio, 4 su Difficile).",
            "**Kickback:** ogni corsia esterna ne ha uno. Quando la luce alla base di una corsia esterna è accesa, la pallina che ci cade viene sparata di nuovo in alto. Forma M-O-O-N per accenderli entrambi. Su Facile partono accesi e si riaccendono da soli.",
          ],
        },
      ],
    },
    {
      heading: "Multiball e jackpot",
      blocks: [
        {
          type: "p",
          text: "Multiball significa più di una pallina sul tavolo allo stesso tempo ed è qui che si fanno i punteggi più alti. Abbatti i **tre bersagli a scomparsa** per accendere il blocco nel **Vortice Stellare**, poi tira la pallina dentro per bloccarla. I bersagli si rialzano dopo ogni blocco. Blocca una terza pallina e ne partono altre due, con 12 secondi di salvapallina per ambientarsi.",
        },
        {
          type: "p",
          text: "Il multiball parte con il **jackpot** acceso: tira nel Vortice Stellare per 7.500 punti (moltiplicati per il tuo moltiplicatore). Dopo un jackpot, fai un'orbita o un tiro nella Baia della Cometa per riaccenderlo. Finché dura il multiball, anche quei tiri pagano di più. Finisce quando resta una sola pallina.",
        },
      ],
    },
    {
      heading: "Modalità, tavolo Ogni giorno e sfida online",
      blocks: [
        {
          type: "table",
          head: ["Modalità", "Palline", "Salvapallina", "Cosa cambia"],
          rows: [
            ["Facile", "5", "15 s", "Pendenza più dolce, kickback sempre attivi"],
            ["Medio", "3", "8 s", "Il tavolo standard"],
            ["Difficile", "3", "4 s", "Tavolo più ripido e veloce"],
            [
              "Ogni giorno",
              "3",
              "8 s",
              "Come Medio, con la stessa fortuna del tavolo per tutti in quel giorno",
            ],
            [
              "Sfida (online)",
              "3",
              "8 s",
              "3 minuti contro un altro giocatore sullo stesso tavolo; vince il punteggio più alto",
            ],
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Come si gioca a flipper per principianti?",
      "Lancia la pallina con la molla, poi premi il flipper del lato da cui sta scendendo la pallina. Non azionare tutte le volte entrambi i flipper: usa solo quello verso cui la pallina sta andando. Tieni un flipper alzato per fermare la pallina quando ti serve un attimo per pensare.",
    ],
    [
      "Qual è lo scopo del flipper?",
      "Fare più punti possibile prima di perdere l'ultima pallina. Non c'è nessun livello da finire: il risultato è il punteggio, quindi giochi per battere il tuo record o quello di qualcun altro.",
    ],
    [
      "Quante palline si hanno a flipper?",
      "Di solito hai tre palline. Su GameLake ne hai tre su Medio e Difficile e cinque su Facile. Il salvapallina e il kickback possono restituirti una pallina persa.",
    ],
    [
      "Cos'è lo scarico nel flipper?",
      "Lo scarico è quando la pallina cade dal fondo del tavolo, tra i flipper o in una corsia esterna ai lati: quella pallina è finita.",
    ],
    [
      "Cos'è il multiball nel flipper?",
      "Il multiball è una modalità con due o più palline in gioco contemporaneamente, di solito con jackpot che valgono molto più dei tiri normali. Su GameLake parte quando blocchi tre palline nel Vortice Stellare, che accetta un blocco solo mentre i tre bersagli a scomparsa sono abbassati.",
    ],
    [
      "Posso giocare a flipper sul telefono?",
      "Sì. Il flipper di GameLake è pensato per i telefoni: tocca la metà sinistra o destra del tavolo per azionare i flipper e trascina verso il basso per lanciare. È gratis nel browser, senza scaricare nulla.",
    ],
  ],
  related: [
    "pinball-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
