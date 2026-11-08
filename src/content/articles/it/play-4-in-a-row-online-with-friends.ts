import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  slug: "forza-4-online-con-amici",
  source: "play-4-in-a-row-online-with-friends",
  game: "connect4",
  title: "Come giocare a Forza 4 online con gli amici",
  seoTitle: "Come giocare a Forza 4 online con un amico | GameLake",
  description:
    "Gioca a Forza 4 online con un amico: mandagli un link e la partita parte sul suo telefono o computer. Partita veloce, timer di 45 secondi, consigli e FAQ.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare a Forza 4 online con un amico, apri [Forza 4](/it/giochi/forza-4/) su GameLake, tocca **Online**, scegli **Sfida un amico** e mandagli il link. La partita parte appena lo apre, da qualsiasi telefono o computer. Fate a turno a far cadere i dischi, ognuno con un timer di **45 secondi**, e vince chi per primo ne allinea quattro. È gratis e nessuno dei due ha bisogno di un account.",
  sections: [
    {
      heading: "Invita un amico, passo dopo passo",
      blocks: [
        {
          type: "p",
          text: "Forza 4 è il classico gioco in cui si lasciano cadere i dischi in una griglia, e lo conoscono tutti. Su GameLake puoi giocarci contro Hops la tartaruga, contro un amico sullo stesso schermo oppure contro un amico lontano, a un tavolo online:",
        },
        {
          type: "ol",
          items: [
            "Apri [Forza 4](/it/giochi/forza-4/) e tocca **Online**, vicino a Facile, Medio, Difficile e 2 giocatori.",
            "Scegli **Sfida un amico**. GameLake apre un tavolo privato e ti mostra un link.",
            "Tocca **Condividi** per mandarlo con una qualsiasi app di chat, oppure **Copia link**. L'anteprima che vede il tuo amico dice più o meno \"Pebble204 ti ha invitato a giocare a Forza 4\".",
            "Il tuo amico tocca il link e arriva dritto al tuo tavolo, nel suo browser.",
            "La partita parte subito. Tu fai la prima mossa, e poi chi comincia si alterna a ogni partita.",
          ],
        },
        {
          type: "tip",
          text: "Siete vicini? Allora non ti serve internet: scegli **Sullo stesso telefono** e passatevi il telefono a ogni turno.",
        },
      ],
    },
    {
      heading: "Come funzionano le partite online",
      blocks: [
        {
          type: "table",
          head: ["", "Forza 4 online"],
          rows: [
            ["Griglia", "7 colonne × 6 righe, quella standard"],
            ["Tempo per mossa", "45 secondi"],
            ["Tempo scaduto", "La partita va all'altro giocatore"],
            ["Connessione persa", "30 secondi per tornare"],
            ["Dopo la partita", "Premete entrambi Rivincita; il tavolo tiene il punteggio"],
            ["Classifica", "Le vittorie contro altre persone vanno nella scheda Online"],
          ],
          caption: "Le regole sono identiche a quelle contro Hops; l'unica novità è il timer.",
        },
        {
          type: "p",
          text: "Nessun amico libero in questo momento? Scegli **Partita veloce** e GameLake ti abbina alla prossima persona che cerca una partita. Se nessuno arriva entro **20 secondi**, Hops si siede al posto dell'avversario, così puoi giocare comunque.",
        },
      ],
    },
    {
      heading: "Tre trucchi per battere gli amici",
      blocks: [
        {
          type: "p",
          text: "Gli amici sbagliano in modo diverso dal computer, ma queste tre abitudini battono quasi tutti.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "connect4",
                rows: [".......", ".......", ".......", ".......", ".......", "...G..."],
                arrows: [3],
              },
              alt: "Una griglia di Forza 4 vuota, a parte un disco verde in fondo alla colonna centrale, con una freccia sopra la colonna centrale.",
              caption: "1. Parti dal centro. La colonna centrale fa parte di più linee da quattro di qualsiasi altra.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [".......", ".......", ".......", ".......", "...G...", "G.GOOOo"],
                arrows: [6],
                highlight: ["5,6"],
              },
              alt: "L'arancione ha tre dischi in fila lungo il fondo, dalla quarta alla sesta colonna, e la casella alla fine di quella fila, nella settima colonna, è ancora vuota. Una freccia sopra la settima colonna indica dove deve lasciar cadere il disco il verde.",
              caption: "2. Controlla le minacce prima di ogni mossa. All'arancione ne manca solo uno: bloccalo subito.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [".......", ".......", ".......", ".......", "...O...", "gGGGgOO"],
                arrows: [0, 4],
              },
              alt: "Il verde ha tre dischi in fila lungo il fondo, con una casella vuota a ciascuna estremità, entrambe segnate come caselle vincenti, e frecce sopra la prima e la quinta colonna.",
              caption: "3. Crea due minacce insieme. Il verde può vincere da una parte o dall'altra; l'arancione ne può bloccare solo una.",
            },
          ],
        },
        {
          type: "p",
          text: "Vuoi di più? [Come vincere a Forza 4](/it/guide/come-vincere-a-forza-4/) spiega le minacce dispari e pari, e [le regole per principianti](/it/guide/regole-forza-4/) rispondono a tutte le domande su diagonali, pareggi e chi comincia.",
        },
      ],
    },
    {
      heading: "Gratis, senza account e sicuro per i bambini",
      blocks: [
        {
          type: "p",
          text: "Le partite online sono gratis e non richiedono registrazione: GameLake dà a ogni giocatore un nome ospite la prima volta che gioca. Non c'è nessuna chat libera, solo sei emote simpatiche come \"👋 Ciao!\", \"👍 Bella mossa!\" e \"🤝 Bella partita!\", quindi i bambini possono sfidare in tutta sicurezza un nonno o un compagno di classe. Puoi creare un account in un secondo momento per tenere i tuoi progressi anche su un altro dispositivo.",
        },
      ],
    },
  ],
  faq: [
    [
      "Posso giocare a Forza 4 online con un amico?",
      "Sì. Apri Forza 4 su GameLake, scegli Online, poi Sfida un amico, e manda il link. La partita parte quando il tuo amico lo apre.",
    ],
    [
      "Forza 4 online è gratis?",
      "Sì. È gratis in qualsiasi browser su telefoni, tablet e computer, senza download e senza account.",
    ],
    [
      "Quanto tempo ho per ogni mossa?",
      "45 secondi. I secondi rimasti scorrono accanto al giocatore di turno. Se il tempo finisce, la partita va all'altro giocatore.",
    ],
    [
      "Posso giocare contro una persona a caso?",
      "Sì. Scegli Partita veloce per giocare contro la prossima persona che cerca una partita. Se nessuno arriva entro 20 secondi, al suo posto gioca Hops la tartaruga.",
    ],
    [
      "Chi comincia online?",
      "Chi ha mandato l'invito comincia la prima partita, poi chi muove per primo si alterna a ogni partita, così le rivincite restano giuste.",
    ],
  ],
  related: ["how-to-play-four-in-a-row", "how-to-win-connect-4", "play-sea-battle-online-with-friends"],
};

export default article;
