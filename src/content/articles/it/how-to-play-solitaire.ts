import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-solitaire",
  slug: "come-si-gioca-a-solitario",
  game: "solitaire",
  title: "Come si gioca a Solitario: le regole per principianti",
  seoTitle: "Come si gioca a Solitario: regole per iniziare | GameLake",
  description:
    "Impara le regole del Solitario classico (Klondike) e segui una prima partita mossa per mossa: pile base, costruzione, mazzo e colonne vuote.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Nel Solitario devi portare tutte le 52 carte sulle **quattro pile base**, una per seme, **dall'Asso al Re**. Nelle sette colonne costruisci **in ordine decrescente alternando i colori** (un 6 rosso su un 7 nero), giri ogni carta coperta che scopri e puoi mettere in una colonna vuota solo un **Re**. Quando non hai più mosse, scopri carte dal mazzo.",
  sections: [
    {
      heading: "Qual è l'obiettivo",
      blocks: [
        {
          type: "p",
          text: "Il gioco di carte che quasi tutti chiamano Solitario è il **Klondike**. Si gioca da soli con un normale mazzo da 52 carte. Vinci quando ogni carta è stata sistemata sulle quattro pile base: tutte le picche dall'Asso al Re su una pila, tutti i cuori su un'altra, e così via.",
        },
        {
          type: "p",
          text: "All'inizio vengono distribuite 28 carte in sette colonne (il **tableau**), con scoperta solo la carta in cima a ogni colonna, mentre le altre 24 carte restano coperte nel **mazzo**. Se giochi con le carte vere, [come si prepara il Solitario](/it/guide/come-si-prepara-il-solitario/) ti mostra la distribuzione passo passo. Questa guida racconta cosa succede dopo: le regole e una prima partita giocata mossa per mossa.",
        },
      ],
    },
    {
      heading: "Le regole del Solitario",
      blocks: [
        {
          type: "table",
          head: ["Dove", "Cosa puoi fare"],
          rows: [
            [
              "Pile base",
              "Ogni pila parte da un Asso, poi aggiungi il 2, il 3, il 4… dello **stesso seme**, fino al Re.",
            ],
            [
              "Colonne del tableau",
              "Metti una carta su una carta scoperta di **valore immediatamente superiore** e di **colore opposto**: un 9 nero su un 10 rosso.",
            ],
            [
              "Sequenze",
              "Sposta insieme una sequenza di carte scoperte, purché la sua carta più alta si adatti a dove la metti.",
            ],
            [
              "Carte coperte",
              "Quando l'ultima carta scoperta lascia una colonna, gira la carta che sta sotto.",
            ],
            [
              "Colonne vuote",
              "Qui può andare solo un Re, o una sequenza che inizia con un Re.",
            ],
            [
              "Mazzo e scarti",
              "Scopri carte dal mazzo e mettile nella pila degli scarti. Si può giocare solo la carta in cima agli scarti.",
            ],
          ],
          caption: "Le sei regole che coprono tutto il gioco.",
        },
        {
          type: "p",
          text: "Due dettagli fregano i principianti. Primo: nelle colonne **i colori si alternano, il seme non conta**: l'8 di cuori e l'8 di quadri possono andare entrambi sul 9 di fiori. Secondo: l'ordine è fisso: una Donna va su un Re, un Fante su una Donna, e sopra un Asso nelle colonne non va niente. Gli Assi stanno sulle pile base.",
        },
        {
          type: "p",
          text: "Quando il mazzo è finito, rigira la pila degli scarti e diventa di nuovo il mazzo. Nel gioco classico, e su GameLake, puoi ripassare il mazzo quante volte vuoi. Alcuni sistemi di punteggio, come il Vegas, limitano i passaggi.",
        },
      ],
    },
    {
      heading: "La tua prima partita, mossa per mossa",
      blocks: [
        {
          type: "p",
          text: "Ecco una distribuzione vera del livello Facile di GameLake, che scopre una carta alla volta dal mazzo. Ogni mossa qui sotto è stata verificata con le regole del gioco, quindi puoi seguirla con un mazzo di carte o semplicemente leggere.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 24 },
              {},
              null,
              { text: "A" },
              { text: "A" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Mazzo" },
              { from: 1, to: 1, text: "Scarti" },
              { from: 3, to: 6, text: "Pile base" },
            ],
            columns: [
              { up: ["K♠"] },
              { down: 1, up: ["7♠"] },
              { down: 2, up: ["A♠"] },
              { down: 3, up: ["J♥"] },
              { down: 4, up: ["J♣"] },
              { down: 5, up: ["Q♦"] },
              { down: 6, up: ["A♣"] },
            ],
            arrows: [
              ["c2", "t3"],
              ["c6", "t4"],
              ["c5", "c0+"],
            ],
            numbers: true,
          },
          alt: "Una distribuzione appena fatta del Solitario. Le colonne da 1 a 7 mostrano scoperti K♠, 7♠, A♠, J♥, J♣, Q♦ e A♣. Le frecce mandano l'Asso di picche e l'Asso di fiori sulle pile base e la Donna di quadri sul Re di picche.",
          caption:
            "La posizione iniziale. Entrambi gli Assi vanno subito a casa, e la Donna rossa si adatta al Re nero.",
        },
        {
          type: "ol",
          items: [
            "**A♠ su una pila base.** Gli Assi salgono sempre subito. La colonna 3 scopre un 5♥.",
            "**A♣ su una pila base.** La colonna 7 scopre un 8♦.",
            "**Q♦ sul K♠.** Donna rossa su Re nero. La colonna 6 scopre un K♣.",
            "**J♣ sulla Q♦.** Fante nero su Donna rossa, e la sequenza nella colonna 1 cresce. La colonna 5 scopre un 6♦.",
            "**7♠ sull'8♦.** La colonna 2 perde la sua unica carta coperta e mostra un 6♠.",
            "**6♦ sul 7♠.** La sequenza nella colonna 7 diventa 8♦ 7♠ 6♦, e la colonna 5 scopre un 6♣.",
            "**5♥ sul 6♠.** La colonna 3 scopre la sua ultima carta nascosta, un J♠.",
          ],
        },
        {
          type: "p",
          text: "Sette mosse, sette carte nascoste girate, e il mazzo non è stato nemmeno toccato. È l'abitudine da costruire: **guarda prima le colonne**, e pesca solo quando non hanno più niente da offrire.",
        },
        {
          type: "p",
          text: "Ora nel tableau non resta nulla di utile (la Q♦ e il J♣ potrebbero spostarsi sul K♣, ma sarebbe solo un giro a vuoto), quindi è il momento del mazzo. La prima carta è il 7♥, che non ha dove andare: gli serve un 8 nero, e nessuno è in vista. La successiva è il 5♠, che va sul 6♦. Poi il 2♥, che aspetta il suo Asso, e il 4♠, che va sul 5♥.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 20 },
              { card: "2♥" },
              null,
              { card: "A♠" },
              { card: "A♣" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Mazzo" },
              { from: 1, to: 1, text: "Scarti" },
              { from: 3, to: 6, text: "Pile base" },
            ],
            columns: [
              { up: ["K♠", "Q♦", "J♣"] },
              { up: ["6♠", "5♥", "4♠"] },
              { up: ["J♠"] },
              { down: 3, up: ["J♥"] },
              { down: 2, up: ["6♣"] },
              { down: 4, up: ["K♣"] },
              { down: 5, up: ["8♦", "7♠", "6♦", "5♠"] },
            ],
            ring: ["t1", "c6.0-"],
            numbers: true,
          },
          alt: "La stessa partita qualche mossa dopo. Gli Assi di picche e di fiori sono sulle pile base, il 2 di cuori è negli scarti, la colonna 1 contiene K♠ Q♦ J♣, la colonna 2 contiene 6♠ 5♥ 4♠ e la colonna 7 ha cinque carte coperte sotto la sequenza 8♦ 7♠ 6♦ 5♠.",
          caption:
            "Nove mosse e quattro pescate dopo. Il 2♥ aspetta il suo Asso; la colonna 7 nasconde ancora cinque carte, ed è lì che conviene scavare adesso.",
        },
        {
          type: "p",
          text: "Da qui la partita continua allo stesso modo: continua a scoprire carte dal mazzo, gioca quelle che si adattano e ogni volta che spunta una carta nascosta riguarda tutto il tavolo. Questa distribuzione si può vincere, come ogni distribuzione di GameLake.",
        },
      ],
    },
    {
      heading: "Come finisce una partita",
      blocks: [
        {
          type: "ul",
          items: [
            "**Vinci** quando tutte le 52 carte sono sulle pile base. Quando ogni carta è scoperta e il mazzo è finito, il resto è una formalità: su GameLake compare un pulsante **Finish** che manda a casa tutte le carte al posto tuo.",
            "**Sei bloccato** quando hai passato tutto il mazzo senza riuscire a giocare nemmeno una carta. Con le carte vere la partita è finita; su GameLake puoi annullare le mosse e provare un'altra strada.",
          ],
        },
        {
          type: "tip",
          text: "Hai mandato una carta sulla pila base troppo presto? Su GameLake puoi trascinarla di nuovo giù su una colonna, cosa che molti principianti non sanno. Spesso è proprio la mossa che sblocca una partita ferma.",
        },
      ],
    },
    {
      heading: "Giocare a Solitario da solo con le carte vere",
      blocks: [
        {
          type: "p",
          text: "Le regole sono identiche con un mazzo di carta. Qualche accorgimento rende tutto più comodo:",
        },
        {
          type: "ul",
          items: [
            "**Sovrapponi le colonne** verso il basso, così leggi ogni carta scoperta. Le carte coperte possono stare quasi una sopra l'altra.",
            "**Tieni il mazzo in mano** e scopri le carte negli scarti una alla volta (o tre alla volta per la versione più difficile).",
            "**Decidi le regole di casa con te stesso** prima di cominciare: pescare 1 o 3 carte, e quanti passaggi del mazzo ammetti. Vanno bene entrambe, basta non cambiarle a metà partita.",
            "**Niente annulla.** Con le carte vere ogni mossa è definitiva, quindi fermati un attimo prima delle mosse che non si possono ritirare, come mandare una carta su una pila base.",
          ],
        },
        {
          type: "p",
          text: "Non tutte le distribuzioni mescolate si possono vincere, nemmeno giocando alla perfezione, quindi una partita persa con le carte vere non è sempre colpa tua. Online su GameLake ogni distribuzione viene prima controllata da un risolutore.",
        },
      ],
    },
    {
      heading: "Errori da principiante da evitare",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pescare prima di controllare le colonne.** Prima le mosse nel tableau, poi il mazzo.",
            "**Costruire con lo stesso colore.** Un 5 rosso non può andare su un 6 rosso, per quanto sia allettante.",
            "**Svuotare una colonna senza un Re per riempirla.** Solo un Re può usare quello spazio.",
            "**Dimenticare le colonne di destra.** Nascondono più carte, fino a sei nella colonna 7.",
          ],
        },
        {
          type: "p",
          text: "Vuoi andare oltre? [Come vincere a Solitario](/it/guide/come-vincere-a-solitario/) ha dieci strategie, dalla scelta del Re giusto a quando trattenere le carte dalle pile base. Preferisci un gioco di carte più difficile? Prova il [Solitario Spider](/it/guide/regole-solitario-spider/) o [FreeCell](/it/guide/regole-freecell/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si gioca a Solitario passo passo?",
      "Distribuisci sette colonne (da 1 a 7 carte, con la carta in cima scoperta) e tieni 24 carte come mazzo. Porta gli Assi sulle pile base, costruisci le colonne in ordine decrescente alternando i colori, gira le carte nascoste man mano che le liberi e pesca dal mazzo quando finiscono le mosse. Per vincere sistema ogni seme dall'Asso al Re.",
    ],
    [
      "Nel Solitario si può mettere qualsiasi carta in una colonna vuota?",
      "No. Nel Klondike classico in una colonna vuota può andare solo un Re, o una sequenza di carte che inizia con un Re.",
    ],
    [
      "Il seme conta quando si costruiscono le colonne?",
      "Conta solo il colore. Costruisci in ordine decrescente alternando i colori, quindi l'8 di cuori e l'8 di quadri possono andare entrambi su un 9 nero. I semi contano solo sulle pile base.",
    ],
    [
      "Quante volte si può ripassare il mazzo nel Solitario?",
      "Nel Solitario classico, e su GameLake, quante volte vuoi. Alcuni sistemi di punteggio, come il Vegas, ti limitano a uno o tre passaggi.",
    ],
    [
      "Si possono riportare le carte indietro dalla pila base?",
      "Molte versioni lo permettono, GameLake compreso: trascina la carta in cima a una pila base di nuovo su una colonna dove si adatta. Alcune regole di casa rigide non lo ammettono con le carte vere.",
    ],
  ],
  related: [
    "how-to-set-up-solitaire",
    "how-to-win-solitaire",
    "how-to-play-spider-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
