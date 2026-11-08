import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-checkers",
  slug: "come-vincere-a-dama",
  game: "checkers",
  title: "Come vincere a dama: strategia per principianti",
  seoTitle: "Come vincere a dama: strategia per principianti | GameLake",
  description:
    "Vinci più partite a dama: controlla il centro, difendi l'ultima fila, tieni i pezzi coperti e sfrutta la presa obbligatoria. La dama è un gioco risolto?",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per vincere a dama, **controlla il centro**, **tieni la tua ultima fila** il più a lungo possibile così l'avversario non può fare dama, e **muovi i pezzi in coppia** così nessuno può essere mangiato. Poi sfrutta la presa obbligatoria: offri un pezzo che l'avversario **deve** prendere, così poi ne mangi due. Fai dama presto e scambia i pezzi quando sei in vantaggio. Con il gioco perfetto nessuno può forzare la vittoria: la dama è stata risolta nel 2007 ed è patta.",
  sections: [
    {
      heading: "1. Controlla il centro",
      blocks: [
        {
          type: "p",
          text: "I pezzi al centro della scacchiera hanno due mosse in avanti e possono sostenersi a vicenda in entrambe le direzioni. I pezzi sui bordi laterali ne hanno una sola. All'inizio della partita porta le tue pedine verso le case centrali e cerca di impedire all'avversario di installarsi lì. Un centro solido ti permette di scegliere dove si combatte.",
        },
        {
          type: "p",
          text: "I bordi però servono: un pezzo sul lato della scacchiera **non può essere mangiato**, perché dietro non c'è nessuna casa dove atterrare. I pezzi sul bordo sono quindi appoggi sicuri, anche se poco attivi.",
        },
      ],
    },
    {
      heading: "2. Difendi l'ultima fila",
      blocks: [
        {
          type: "p",
          text: "La tua ultima fila è la fila dove l'avversario fa dama. Finché i tuoi pezzi stanno lì, le sue pedine non possono arrivare su quelle case e diventare dame. I principianti spesso muovono per primi i pezzi dietro, perché sono i più lontani dalla battaglia: è proprio il contrario di quello che conviene fare.",
        },
        {
          type: "p",
          text: "Non devi tenerli tutti e quattro per sempre. Molti giocatori conservano due pezzi nell'ultima fila fino a tarda partita e sviluppano gli altri. Quando inizi a muoverli, assicurati che le pedine avversarie siano ancora lontane.",
        },
      ],
    },
    {
      heading: "3. Tieni i pezzi coperti",
      blocks: [
        {
          type: "p",
          text: "Un pezzo può essere mangiato solo se la casa **in diagonale dietro di lui** (dal punto di vista di chi attacca) è vuota. Quindi muoviti in coppie e in triangoli: un pezzo con un compagno subito dietro è al sicuro da quel lato. Prima di ogni mossa controlla la casa che stai lasciando: apre una casa di atterraggio per una presa avversaria?",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "..w.....",
                  "...g....",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["3,2", "5,4"]],
                captures: ["4,3"],
              },
              alt: "Una pedina verde acqua con una casa vuota dietro di sé. Un pezzo avorio la salta in diagonale e la cattura.",
              caption:
                "Scoperta: la casa dietro la pedina verde acqua è vuota, quindi l'avorio può mangiarla.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "..w.....",
                  "...g....",
                  "....g...",
                  "........",
                  "........",
                ],
                highlight: ["5,4"],
              },
              alt: "La stessa pedina verde acqua, ora con una seconda pedina verde acqua sulla casa in diagonale dietro di lei, così il pezzo avorio non ha dove atterrare.",
              caption:
                "Coperta: una seconda pedina occupa la casa di atterraggio, quindi la presa è impossibile.",
            },
          ],
        },
      ],
    },
    {
      heading: "4. Sfrutta la presa obbligatoria per prenderne due con uno",
      blocks: [
        {
          type: "p",
          text: "Poiché le prese sono obbligatorie, puoi **scegliere la mossa dell'avversario al suo posto**. Offri un pezzo in un punto in cui, prendendolo, il suo pezzo finisce su una casa dove puoi mangiarlo, meglio ancora con una presa doppia. Nella dama si chiama **sacrificio combinato** (o «tiro»), ed è così che si vincono e si perdono quasi tutte le partite tra principianti.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  ".w......",
                  "..w.....",
                  "........",
                  "..w.w...",
                  "........",
                  "..g.g...",
                  ".....g..",
                  "......g.",
                ],
                paths: [["5,4", "4,3"]],
                highlight: ["5,4"],
              },
              alt: "Il verde acqua avanza una pedina nel varco tra due pezzi avorio, dove uno dei due sarà costretto a mangiarla.",
              caption:
                "Passo 1: il verde acqua avanza apposta. L'unica mossa legale dell'avorio è mangiarla.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  ".w......",
                  "..w.....",
                  "........",
                  "....w...",
                  "........",
                  "..g.w...",
                  ".....g..",
                  "......g.",
                ],
                paths: [["6,5", "4,3", "2,5"]],
                captures: ["5,4", "3,4"],
              },
              alt: "Dopo la presa obbligata dell'avorio, il suo pezzo è atterrato davanti a una pedina verde acqua. Il verde acqua fa una presa doppia e cattura due pezzi avorio.",
              caption:
                "Passo 2: l'avorio ha dovuto atterrare proprio davanti al pezzo di rincalzo del verde acqua, che fa la presa doppia. Un pezzo ceduto, due presi.",
            },
          ],
        },
        {
          type: "p",
          text: "Il rovescio della medaglia: prima di muovere, chiediti **quale presa mi sto imponendo al prossimo turno?** L'avversario può tendere le stesse trappole. Se una mossa gli permette di offrirti un pezzo che porta la tua pedina in una brutta posizione, scegli un'altra mossa.",
        },
      ],
    },
    {
      heading: "5. Fai dama, poi usala",
      blocks: [
        {
          type: "p",
          text: "Una dama si muove in entrambe le direzioni, quindi può attaccare le pedine da dietro, dove non possono difendersi, e ritirarsi quando è in pericolo. Cerca una strada libera verso l'ultima fila avversaria quando la scacchiera inizia ad aprirsi e, quando ottieni una dama, rimettila subito in gioco invece di lasciarla nell'angolo.",
        },
      ],
    },
    {
      heading: "6. Scambia quando sei in vantaggio",
      blocks: [
        {
          type: "p",
          text: "Se hai un pezzo in più, scambia i pezzi uno a uno. Essere 4 contro 3 è un vantaggio molto più grande che essere 12 contro 11, e con meno pezzi sulla scacchiera è più difficile per l'avversario preparare sacrifici combinati. Se sei in svantaggio, fai l'opposto: tieni i pezzi sulla scacchiera e cerca tattiche.",
        },
      ],
    },
    {
      heading: "7. Conosci l'angolo doppio nel finale",
      blocks: [
        {
          type: "p",
          text: "Ogni giocatore ha un **angolo doppio** sulla propria destra: due case affiancate vicino all'angolo. Una dama sola che si nasconde lì può fare avanti e indietro tra le due case, e diventa difficile da intrappolare. Se sei tu quello in svantaggio, punta a un angolo doppio; se sei in vantaggio, cerca di tenere la dama avversaria lontana da lì e spingila verso un angolo singolo (l'unica casa scura nell'angolo sinistro di ogni giocatore) o verso i bordi.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "........",
              "........",
              "........",
              ".....G..",
              "..G.....",
              ".......W",
              "........",
            ],
            highlight: ["7,6", "6,7", "0,1", "1,0"],
          },
          alt: "Una scacchiera con due dame verde acqua e una dama avorio. Le due coppie di case negli angoli in basso a destra e in alto a sinistra sono evidenziate; la dama avorio è nella coppia in basso a destra.",
          caption:
            "I due angoli doppi sono evidenziati. La dama avorio, rimasta sola, è corsa in uno di essi, dove può spostarsi avanti e indietro tra due case.",
        },
      ],
    },
    {
      heading: "La dama è un gioco risolto?",
      blocks: [
        {
          type: "p",
          text: "Sì. Nel 2007 un gruppo dell'Università di Alberta guidato da **Jonathan Schaeffer** ha pubblicato sulla rivista Science la dimostrazione che la dama è **patta con il gioco perfetto** da entrambe le parti. Il loro programma, **Chinook**, non si può battere: il massimo che puoi ottenere contro di lui è la patta. Il gruppo iniziò il progetto nel 1989 e fece girare i calcoli su decine di computer per anni; il gioco ha circa 500 miliardi di miliardi (5 × 10²⁰) di posizioni possibili, anche se per la dimostrazione ne è bastata una piccola frazione.",
        },
        {
          type: "p",
          text: "Chinook aveva già fatto la storia: nel 1994 è diventato il primo programma a vincere un titolo mondiale contro gli umani in un qualsiasi gioco, dopo che la sfida con Marion Tinsley, considerato da molti il più grande giocatore di dama di sempre, si è chiusa col ritiro di Tinsley per malattia.",
        },
        {
          type: "p",
          text: "Cosa significa per te: non esiste una sequenza segreta che vince sempre. Ma le persone sbagliano, e le idee qui sopra sono il modo per sbagliare meno del tuo avversario.",
        },
      ],
    },
    {
      heading: "Errori comuni dei principianti",
      blocks: [
        {
          type: "ul",
          items: [
            "**Svuotare presto l'ultima fila,** permettendo all'altro di fare dama con facilità.",
            "**Lasciare pezzi isolati con case vuote dietro.**",
            "**Dimenticare che le prese sono obbligatorie,** e finire dritti in un sacrificio combinato due per uno.",
            "**Lanciare una pedina in avanti da sola.** Di solito viene circondata e mangiata.",
            "**Scambiare quando si è in svantaggio,** che fa pesare ancora di più la differenza.",
          ],
        },
        {
          type: "p",
          text: "Allena queste idee contro Hops su GameLake. Facile sbaglia spesso, Medio meno, e Difficile guarda molte mosse avanti e non sbaglia. Sei bloccato? **Insegnami** evidenzia una buona mossa e ti spiega perché, che sia una presa sicura, uno scambio o un motivo per tenere l'ultima fila. Sei nuovo del gioco? Parti da [come si gioca a dama](/it/guide/regole-dama/).",
        },
      ],
    },
  ],
  faq: [
    [
      "La dama è un gioco risolto?",
      "Sì. Il gruppo di Jonathan Schaeffer all'Università di Alberta ha dimostrato nel 2007 che la dama è patta se entrambi i giocatori giocano in modo perfetto. Il loro programma Chinook non può perdere.",
    ],
    [
      "Chi ha risolto la dama?",
      "Un gruppo dell'Università di Alberta guidato da Jonathan Schaeffer, con il programma Chinook. Il risultato è stato pubblicato su Science nel 2007.",
    ],
    [
      "Esiste un trucco per vincere sempre a dama?",
      "No. Con il gioco perfetto la dama è patta, quindi nessuna strategia vince ogni volta. Controllare il centro, tenere l'ultima fila e preparare sacrifici combinati due per uno fa vincere la maggior parte delle partite contro le persone.",
    ],
    [
      "A dama è meglio muovere per primi o per secondi?",
      "Con il gioco perfetto non cambia nulla, perché la partita è patta. Nelle partite tra amici contano molto di più la preparazione e il non commettere errori che chi muove per primo.",
    ],
    [
      "Cos'è un sacrificio combinato a dama?",
      "Una mossa che regala un pezzo apposta, costringendo l'avversario a mangiarlo, così che tu possa rimangiare e prendere più pezzi, di solito due per uno.",
    ],
    [
      "Devo muovere i pezzi dell'ultima fila a dama?",
      "Tienine almeno una parte il più a lungo possibile. I pezzi sull'ultima fila impediscono all'avversario di fare dama.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "checkers-rules-jumps-kings",
    "how-to-win-connect-4",
  ],
};

export default article;
