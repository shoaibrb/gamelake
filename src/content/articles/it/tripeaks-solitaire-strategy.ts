import type { TranslatedArticle } from "../types";

/** One peak in the middle of a game: the 8♣ is already gone from the bottom row. */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "7s", "9s"]];

const article: TranslatedArticle = {
  source: "tripeaks-solitaire-strategy",
  slug: "strategia-solitario-tripeaks",
  game: "tripeaks",
  title: "Strategia Solitario TriPeaks: 7 trucchi per serie più lunghe",
  seoTitle: "Strategia Solitario TriPeaks: 7 trucchi per vincere | GameLake",
  description:
    "Vinci più partite a Solitario TriPeaks: scopri prima le carte coperte, pianifica la serie più lunga, tieni attive le tre cime e guarda avanti prima del mazzo.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "La migliore strategia a TriPeaks è **scoprire prima le carte coperte**: quando due carte vanno bene sul mucchio, scegli quella che libera una carta nascosta, perché ogni carta nuova è un'occasione in più per continuare. Prima di ogni mossa **cerca la serie più lunga** che riesci a vedere, tieni in movimento **tutte e tre le cime** e **guarda avanti prima di usare il mazzo**, conservando le carte che ti faranno da ponte alla prossima pescata. Le serie lunghe e le carte avanzate nel mazzo sono anche il modo per fare punti.",
  sections: [
    {
      heading: "1. Scopri prima le carte coperte",
      blocks: [
        {
          type: "p",
          text: "A TriPeaks puoi pianificare solo con le carte che vedi, e 18 delle 28 iniziali sono coperte. Una mossa che **scopre una carta** ti dà nuove informazioni e un'altra possibilità di continuare; una mossa che non scopre nulla consuma solo una carta. Quando due carte vanno bene, quella che libera qualcosa è di solito la scelta migliore.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PEAK,
            stock: 15,
            waste: "8d",
            labels: ["Mazzo", "Mucchio"],
            ring: ["7s"],
            warn: ["9s"],
          },
          alt: "Una cima di TriPeaks con l'8 di quadri sul mucchio. Nella fila in basso il 7 di picche è cerchiato di verde lime e il 9 di picche di arancione. Il 6 di quadri sopra il 7 è attenuato, perché è ancora coperto.",
          caption: "Il 7♠ e il 9♠ vanno entrambi sull'8♦. Prendi il 7♠: libera la carta sopra di sé (qui il 6♦, che va bene subito dopo). Il 9♠ per ora non libera nulla.",
        },
        {
          type: "p",
          text: "Nell'immagine le carte attenuate sono mostrate per aiutarti a seguire il ragionamento; nel gioco sono coperte. Il 6♦ si scopre nel momento in cui il 7♠ se ne va, e va bene subito sul 7♠. Se avessi giocato il 9♠, la serie si sarebbe fermata lì.",
        },
      ],
    },
    {
      heading: "2. Trova la serie più lunga che riesci a vedere",
      blocks: [
        {
          type: "p",
          text: "Ogni carta di una serie vale 10 punti in più della precedente, quindi **una serie da 10 carte vale 550 punti, mentre due serie da 5 ne valgono solo 300**. Prima di giocare, segui ogni percorso possibile tra le carte scoperte: 7, 8, 9, 10 è meglio che fermarsi all'8, e una serie può anche invertire direzione (7, 8, 7, 6) quando così arriva più lontano.",
        },
        {
          type: "tip",
          text: "Conta anche le carte che scoprirai lungo la strada. Una serie che finisce accanto a una carta appena scoperta spesso non è ancora finita.",
        },
      ],
    },
    {
      heading: "3. Tieni in movimento tutte e tre le cime",
      blocks: [
        {
          type: "p",
          text: "Viene voglia di svuotare una cima alla volta, ma una cima che ignori tiene bloccate le sue carte coperte fino alla fine, e potrebbero essere proprio quelle che ti servono. Distribuisci le mosse in modo da scoprire carte su **tutte** le cime. Più carte scoperte ci sono sul tavolo, più scelte hai per ogni nuova carta del mucchio.",
        },
      ],
    },
    {
      heading: "4. Conserva le carte ponte",
      blocks: [
        {
          type: "p",
          text: "A volte una carta va bene adesso, ma è l'unica carta scoperta che andrà bene sulla prossima carta del mazzo o che collegherà due gruppi di carte più avanti. Giocarla come ultima carta di una serie corta è uno spreco. Se una serie sta comunque per finire, pensa a quali carte scoperte ti piacerebbe tenere per dopo la prossima pescata.",
        },
        {
          type: "p",
          text: "Per questo **Insegnami** a volte dice che una carta va bene ma che giocarla ora porta a un vicolo cieco: pescare prima la conserva per dopo.",
        },
      ],
    },
    {
      heading: "5. Guarda avanti prima di usare il mazzo",
      blocks: [
        {
          type: "p",
          text: "Il mazzo si scorre una volta sola, e ogni pescata interrompe la tua serie. Prima di toccarlo:",
        },
        {
          type: "ol",
          items: [
            "Controlla **ogni** carta scoperta su tutte e tre le cime. Una carta che va bene all'estrema destra è facile da perdere.",
            "Chiediti di cosa hai bisogno dopo: quali valori darebbero il via a una serie lunga tra le carte che vedi?",
            "Ricorda che ogni valore ha quattro carte. Se tre Jack sono già sul mucchio, non contare sull'ultimo per salvare un 10 e una Donna rimasti soli.",
            "Pesca quando niente ti aiuta. Ogni carta rimasta nel mazzo quando vinci vale 25 punti, quindi finire presto conviene.",
          ],
        },
      ],
    },
    {
      heading: "6. Occhio a Re e Assi in Difficile",
      blocks: [
        {
          type: "p",
          text: "In Facile, Medio e nella partita Ogni giorno, Re e Assi sono vicini, quindi le serie possono girare in tondo dalla Donna al Re, all'Asso e al 2. In **Difficile** non è così: un Asso accetta solo un 2 e un Re solo una Donna, e questo li rende dei vicoli ciechi naturali. Scopri presto le carte intorno a loro e cerca di giocarli a fine serie invece che a metà.",
        },
      ],
    },
    {
      heading: "7. Usa Annulla e Insegnami per imparare",
      blocks: [
        {
          type: "p",
          text: "Ogni mano su GameLake è stata controllata da un risolutore, quindi si può sempre vincere. Se finisci le mosse, usa **Annulla** per tornare all'ultima scelta importante e prova l'altra carta, oppure premi **Riprova questa mano**. **Insegnami** ti mostra una mossa che mantiene la mano vincibile e ti spiega perché, senza rivelare le carte coperte. Gioca qualche mano con il suo aiuto e inizierai a riconoscere da solo gli stessi schemi.",
        },
        {
          type: "p",
          text: "Sei nuovo del gioco? Parti da [come si gioca a Solitario TriPeaks](/it/guide/regole-solitario-tripeaks/). Lo stesso modo di pianificare aiuta anche nel [Solitario Golf](/it/guide/strategia-solitario-golf/) e nel [Solitario Piramide](/it/guide/strategia-solitario-piramide/), e i nostri [trucchi per vincere a Solitario](/it/guide/come-vincere-a-solitario/) riguardano il gioco classico. Poi [gioca a Solitario TriPeaks](/it/giochi/solitario-tripeaks/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore strategia per TriPeaks?",
      "Scopri prima le carte coperte, cerca la serie più lunga prima di giocare, tieni in movimento tutte e tre le cime e controlla ogni carta scoperta prima di pescare dal mazzo.",
    ],
    [
      "Quale carta devo giocare quando ne vanno bene due?",
      "Di solito quella che scopre una carta coperta. Se nessuna delle due lo fa, prendi quella che dà il via alla serie più lunga che vedi e tieni l'altra come ponte per dopo.",
    ],
    [
      "Come si fa un punteggio alto a TriPeaks?",
      "Fai serie lunghe: ogni carta di una serie vale 10 punti in più della precedente, quindi una serie da 10 vale 550. Libera le cime per i bonus, vinci con carte del mazzo ancora da usare (25 punti ciascuna) e chiudi in fretta a un livello più difficile.",
    ],
    [
      "Conviene pescare presto dal mazzo?",
      "Solo quando non c'è nessuna carta utile da giocare. Ogni pescata interrompe la tua serie, e ogni carta del mazzo che non ti serve conta come punti quando vinci.",
    ],
    [
      "TriPeaks è fortuna o abilità?",
      "Entrambe. Le carte nascoste e l'ordine del mazzo dipendono dalla fortuna, ma quale carta giochi e quando peschi dipende da te. Ogni mano di GameLake si può vincere con le mosse giuste.",
    ],
  ],
  related: ["how-to-play-tripeaks-solitaire", "golf-solitaire-strategy", "pyramid-solitaire-strategy", "how-to-win-solitaire"],
};

export default article;
