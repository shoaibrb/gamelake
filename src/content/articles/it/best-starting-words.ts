import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "best-starting-words",
  slug: "migliori-parole-indovina-la-parola",
  game: "wordguess",
  title: "Le migliori parole di partenza per i giochi da 5 lettere",
  seoTitle: "Migliori parole di partenza per giochi da 5 lettere | GameLake",
  description:
    "Le migliori prime parole per Indovina la parola di GameLake: frequenza delle lettere, seconda parola, lettere doppie e significato dei colori.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Le migliori parole di partenza usano cinque lettere diverse e comuni. In italiano le lettere più frequenti sono E, A, I, O, poi R, N, L, T e S: scegli una parola che ne mescoli cinque diverse, per esempio **RATIO**, **LARIO** o **ARENO**. Evita le lettere doppie al primo tentativo e usa il secondo per cinque lettere nuove, come **TANGO** dopo **RATIO**.",
  sections: [
    {
      heading: "Cosa significano i colori",
      blocks: [
        {
          type: "p",
          text: "Dopo ogni tentativo, ogni tessera cambia colore e ti dice qualcosa su quella lettera. In Indovina la parola di GameLake:",
        },
        {
          type: "ul",
          items: [
            "**Arancione**: la lettera giusta al posto giusto.",
            "**Verde acqua con un puntino**: la lettera c'è nella parola, ma in un'altra posizione.",
            "**Scuro**: la lettera non c'è nella parola (o non ce n'è tante quante ne hai scritte).",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "wordguess", answer: "TRENO", guesses: ["SALTO"] },
          alt: "Il tentativo SALTO contro la soluzione TRENO. S, A e L sono scure, la T è verde acqua e la O è arancione.",
          caption:
            "La soluzione è TRENO. La O è al posto giusto (arancione), la T c'è ma in un'altra posizione (verde acqua), S, A e L non ci sono.",
        },
        {
          type: "p",
          text: "Se conosci i giochi di parole quotidiani più famosi, l'arancione fa il lavoro del verde e il verde acqua quello del giallo. Il puntino sulle tessere verde acqua ti permette di non dipendere mai solo dal colore.",
        },
      ],
    },
    {
      heading: "Quali sono le lettere più comuni?",
      blocks: [
        {
          type: "p",
          text: "Il primo tentativo serve soprattutto a provare lettere. In italiano le vocali dominano: **E, A, I e O** compaiono in moltissime parole, seguite da consonanti come **R, N, L, T e S**. Ecco le lettere più utili per cominciare:",
        },
        {
          type: "table",
          head: ["Lettera", "Perché è utile"],
          rows: [
            ["E", "Vocale più frequente, spesso in fondo alla parola"],
            ["A", "Molto comune, anche in mezzo e in finale"],
            ["I", "Frequente, soprattutto nei plurali"],
            ["O", "Molto comune, finale tipica dei maschili"],
            ["R", "Consonante più comune"],
            ["N", "Compare in tante parole, anche in -ONE"],
            ["L", "Molto frequente, anche doppia (-LL-)"],
            ["T", "Tipica di -TA, -TO, -ZIONE"],
            ["S", "Utile all'inizio e nei plurali"],
            ["C", "Comune, ma cambia suono con E e I"],
          ],
          caption: "Le lettere più utili per un primo tentativo in italiano.",
        },
        {
          type: "p",
          text: "All'estremo opposto, lettere come **Q, Z, H e V** compaiono poco, quindi sono uno spreco di spazio all'inizio. Ricorda anche che la **Q** è sempre seguita da U. La posizione conta: le parole italiane finiscono quasi sempre con una vocale, in particolare **A, E, I e O**, mentre le consonanti finali sono rare.",
        },
      ],
    },
    {
      heading: "Le migliori parole di partenza",
      blocks: [
        {
          type: "p",
          text: "Le lettere comuni sono una buona regola, ma la vera prova è quanto una parola restringe le possibilità. Una buona parola di partenza ha cinque lettere diverse, almeno due vocali e un paio di consonanti frequenti. Queste sono scelte solide:",
        },
        {
          type: "table",
          head: ["Prima parola", "Lettere provate", "Perché funziona"],
          rows: [
            ["**RATIO**", "R, A, T, I, O", "Tre vocali e due consonanti frequenti"],
            ["**LARIO**", "L, A, R, I, O", "Tre vocali, R e L molto comuni"],
            ["**ARENO**", "A, R, E, N, O", "Prova A, E, O insieme a R e N"],
            ["**TARLO**", "T, A, R, L, O", "Due vocali e tre consonanti forti"],
            ["**CARTE**", "C, A, R, T, E", "Cinque lettere diverse e molto comuni"],
          ],
          caption:
            "Cinque lettere diverse, vocali e consonanti frequenti: la ricetta di una buona prima parola.",
        },
        {
          type: "p",
          text: "Scegline una e usala sempre: imparerai presto cosa ti dicono i suoi colori. Se la tua parola sta nella lista delle soluzioni hai anche una piccola possibilità di vincere al primo colpo.",
        },
        {
          type: "tip",
          text: "**Perché non una parola con tutte vocali?** Parole piene di vocali provano molte vocali insieme, ma la maggior parte delle parole italiane ne ha due o tre e il resto sono consonanti. Le vocali le trovi in fretta; sono le consonanti come R, N, L e T a dividere davvero l'elenco.",
        },
      ],
    },
    {
      heading: "Una buona seconda parola",
      blocks: [
        {
          type: "p",
          text: "Se il primo tentativo è tornato quasi tutto scuro, non sprecare il secondo riusando quelle lettere. Una seconda parola con **cinque lettere nuove e comuni** prova dieci lettere in due tentativi:",
        },
        {
          type: "table",
          head: ["Primi due tentativi", "Lettere provate"],
          rows: [
            ["RATIO, poi TANGO", "R, A, T, I, O, N, G"],
            ["CARTE, poi LINGO", "C, A, R, T, E, L, I, N, G, O"],
            ["ARENO, poi DUCTI", "A, R, E, N, O, D, U, C, T, I"],
          ],
        },
        {
          type: "p",
          text: "Se il primo tentativo ha già acceso due o tre tessere, di solito conviene giocare una parola che rispetti quegli indizi. Ma quando restano poche soluzioni, una parola che prova le lettere che non hanno in comune può essere più rapida, anche se non può essere la soluzione. Ecco un esempio con tre tentativi:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "TRENO",
            guesses: ["SALTO", "PIENO", "TRENO"],
            blank: 3,
          },
          alt: "Tre tentativi contro la soluzione TRENO. SALTO: S, A, L scure, T verde acqua, O arancione. PIENO: P e I scure, E, N, O arancioni. TRENO: tutte e cinque le tessere arancioni.",
          caption:
            "SALTO trova la O in ultima posizione e una T altrove. PIENO conferma E, N, O al posto giusto ed esclude P e I. Resta una sola parola: TRENO.",
        },
      ],
    },
    {
      heading: "Le lettere possono ripetersi?",
      blocks: [
        {
          type: "p",
          text: "Sì. Molte parole italiane hanno una lettera doppia, come CASSA, PALLA, ALTRO o MAMMA. Per questo una lettera ripetuta è un cattivo primo tentativo (prova solo quattro lettere), ma vale la pena pensarci più avanti, quando gli indizi sembrano portare a una parola come PALLA.",
        },
        {
          type: "p",
          text: "Le lettere doppie vengono colorate una copia alla volta. Prima si contano quelle al posto giusto, e ogni copia in più si accende solo se nella soluzione ce n'è ancora una da abbinare:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordguess",
                answer: "PIANO",
                guesses: ["PALLA"],
              },
              alt: "Il tentativo PALLA contro la soluzione PIANO: P arancione, A verde acqua, le due L e la A finale scure.",
              caption:
                "Soluzione PIANO: ha una sola A, quindi solo la prima A si accende (verde acqua), la A finale resta scura.",
            },
            {
              diagram: {
                kind: "wordguess",
                answer: "PALLA",
                guesses: ["PIZZA"],
              },
              alt: "Il tentativo PIZZA contro la soluzione PALLA: P arancione, I e le due Z scure, A finale arancione.",
              caption:
                "Soluzione PALLA: la P e la A finale sono al posto giusto, le altre lettere non ci sono.",
            },
          ],
        },
      ],
    },
    {
      heading: "Un piano semplice per ogni partita",
      blocks: [
        {
          type: "ol",
          items: [
            "Apri con una parola forte come RATIO, CARTE o ARENO e tienila sempre, così impari i suoi schemi.",
            "Se hai ottenuto un solo colore o nessuno, gioca subito cinque lettere nuove (per esempio LINGO o MONDI).",
            "Quando hai due o tre indizi, prova solo parole che li rispettino tutti.",
            "Pensa alla posizione: quasi tutte le parole finiscono con una vocale, e la Q è sempre seguita da U.",
            "Indeciso tra poche parole? Scegline una che provi anche una lettera capace di escludere le altre.",
            "Ricordati delle doppie. Se niente torna, prova una parola con una lettera ripetuta.",
          ],
        },
      ],
    },
    {
      heading: "Ogni giorno, Difficile e Insegnami su GameLake",
      blocks: [
        {
          type: "p",
          text: "La parola **Ogni giorno** è la stessa per tutti quelli che giocano nella stessa lingua e cambia a mezzanotte, ora locale. **Facile**, **Medio** e **Difficile** sono partite di allenamento che puoi rigiocare quante volte vuoi: Facile sceglie tra le parole più comuni e ti lascia svelare una lettera, mentre Difficile ti obbliga a tenere ogni lettera arancione al suo posto e a riusare ogni lettera verde acqua. In modalità Difficile, una seconda parola con cinque lettere nuove è permessa solo se il primo tentativo è tornato tutto scuro.",
        },
        {
          type: "p",
          text: "In Facile e Medio, **Insegnami** ti dice cosa sai finora e ti suggerisce una parola che rispetta ogni indizio e prova le nuove lettere più utili. Prova a usarlo: ti aiuta a capire come ragionare dopo il primo tentativo.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore parola di partenza per un gioco da 5 lettere?",
      "Una parola con cinque lettere diverse e comuni, con almeno due vocali. In italiano funzionano bene parole come RATIO, CARTE o ARENO, perché provano E, A, I, O e consonanti frequenti come R, N, L e T.",
    ],
    [
      "La soluzione può avere la stessa lettera due volte?",
      "Sì. Molte parole italiane hanno una lettera doppia, come PALLA o CASSA. Una lettera si accende tante volte quante compare nella soluzione.",
    ],
    [
      "Cosa significano i colori in Indovina la parola?",
      "Arancione significa lettera giusta al posto giusto. Verde acqua con un puntino significa che la lettera c'è ma in un'altra posizione. Scuro significa che non c'è nella parola.",
    ],
    [
      "Conviene usare una parola con tante vocali?",
      "Non è la scelta migliore. Trova le vocali, ma le consonanti comuni come R, N, L e T dividono meglio l'elenco delle possibili soluzioni.",
    ],
    [
      "Devo usare la stessa parola di partenza ogni giorno?",
      "È una buona abitudine. Impari cosa significa di solito ogni schema di colori della tua parola, e il secondo tentativo diventa più veloce e più preciso.",
    ],
    [
      "In che lingua è la parola Ogni giorno?",
      "È la stessa per tutti quelli che giocano nella stessa lingua e cambia a mezzanotte, ora locale. Puoi sempre allenarti con Facile, Medio e Difficile.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
  ],
};

export default article;
