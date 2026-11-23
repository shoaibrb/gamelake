import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-ladder-tips",
  slug: "come-risolvere-scala-di-parole",
  game: "wordladder",
  title: "Come risolvere una scala di parole: 8 trucchi che funzionano",
  seoTitle: "Come risolvere una scala di parole: 8 trucchi | GameLake",
  description:
    "Come risolvere la scala di parole più in fretta: conta le lettere diverse, parti dal traguardo, cambia presto la vocale e riconosci quando serve una deviazione.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per risolvere una scala di parole, **confronta la parola di partenza e quella finale lettera per lettera**: le lettere diverse sono quelle che devi cambiare, quindi la scala richiede almeno altrettanti passi. Cambiale una alla volta, **pianifica presto il cambio di vocale**, lascia stare le lettere che già coincidono e **parti a ritroso dal traguardo** quando ti blocchi. Se nessun passo diretto funziona, di solito **una deviazione di un passo** attraverso un'altra lettera apre la strada.",
  sections: [
    {
      heading: "1. Conta le lettere diverse",
      blocks: [
        {
          type: "p",
          text: "Metti le due parole una sopra l'altra e confrontale posizione per posizione. Ogni lettera che non coincide deve cambiare almeno una volta, quindi **il numero di lettere diverse è il minimo di passi possibile**. Se il par del puzzle è uguale a quel numero, ognuna di quelle lettere cambia esattamente una volta e le lettere già uguali non si muovono mai.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "ladder", tiles: "MARE", slots: "CANE", highlight: [0, 2] },
          alt: "La parola di partenza MARE su tessere crema con la M e la R evidenziate in oro, e sotto la parola finale CANE su tessere verdi. Sono uguali solo la A e la E.",
          caption: "MARE e CANE differiscono in due lettere (oro), quindi la scala richiede almeno due passi. La A e la E restano ferme.",
        },
        {
          type: "p",
          text: "Qui il par è 2, quindi la soluzione cambia la R e la M una volta sola: MARE, MANE, CANE. Quando il par è più alto del numero di lettere diverse, sai già che una lettera dovrà cambiare due volte (vedi il trucco 6).",
        },
      ],
    },
    {
      heading: "2. Parti a ritroso dal traguardo",
      blocks: [
        {
          type: "p",
          text: "Una scala si legge uguale in entrambe le direzioni, quindi puoi risolverla dall'alto verso il basso o viceversa. Elenca le parole **a un passo dal traguardo** e cerca quella più vicina alla parola di partenza. Per CANE ci sono, per esempio, CANI, CENE, CONE, LANE, MANE, PANE, SANE, VANE. Tra queste, MANE è l'unica che conserva la M e la A di MARE: ti basta cambiare una sola lettera e sei a metà strada.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["MARE", "MANE", "CANE"],
            focus: ["1,2", "2,0"],
            found: [["0,0", "0,3"], ["2,0", "2,3"]],
          },
          alt: "La scala MARE, MANE, CANE letta dall'alto verso il basso, con la lettera cambiata cerchiata in ogni riga: prima la terza lettera, poi la prima.",
          caption: "Trovata da entrambi i capi: MANE è l'unica parola vicina a CANE che conserva la M e la A di MARE.",
        },
        {
          type: "tip",
          text: "Nelle scale lunghe lavora da entrambi i capi insieme e punta a una parola a metà strada. Due ricerche brevi sono molto più facili di una lunga.",
        },
      ],
    },
    {
      heading: "3. Cambia presto la vocale",
      blocks: [
        {
          type: "p",
          text: "Le consonanti si scambiano facilmente, le vocali no. Da PANE puoi cambiare la prima lettera in molti modi (CANE, LANE, MANE, SANE, VANE), ma cambiando la vocale le parole comuni si contano sulle dita. Anche da MALE le vicine per consonante sono tante (PALE, SALE, TALE, DALE), mentre quelle per vocale sono pochissime (MELE, MILE, MOLE). Quindi cerca per primo il passo che cambia una vocale, finché hai ancora spazio per scegliere le consonanti intorno.",
        },
        {
          type: "p",
          text: "Se una vocale non può diventare subito la lettera che ti serve, falla passare per un'altra. Da SOLE a SALE a SALA la vocale centrale e quella finale si muovono una per volta, e ogni parola resta una parola vera.",
        },
      ],
    },
    {
      heading: "4. Tieni le lettere già giuste",
      blocks: [
        {
          type: "p",
          text: "Una lettera già al posto giusto è un progresso che hai messo da parte. Nel gioco, le lettere che coincidono ricevono un segnino sotto la tessera, così vedi a colpo d'occhio cosa resta da cambiare. Tocca una lettera già giusta solo quando ogni altra mossa è bloccata, e poi pianifica di rimetterla a posto (questa è una deviazione, trucco 6).",
        },
      ],
    },
    {
      heading: "5. Sfrutta gli schemi più comuni",
      blocks: [
        {
          type: "ul",
          items: [
            "**Le famiglie di parole** ti danno tante mosse sulla prima lettera: CANE, MANE, PANE, SANE, VANE, oppure MALE, PALE, SALE, TALE.",
            "**Le terminazioni** spesso si scambiano tra A, E e O: CASA, CASE, CASO. Provale quando devi cambiare l'ultima lettera.",
            "**Plurali e forme del verbo** valgono nel gioco (CANE, CANI, AMARE), e possono essere il ponte che ti serve verso la fine della parola.",
            "**Le vocali che si scambiano** aprono strade che le consonanti non offrono: SOLE, SALE e SALA sono tutti passaggi utili.",
          ],
        },
      ],
    },
    {
      heading: "6. Riconosci quando serve una deviazione",
      blocks: [
        {
          type: "p",
          text: "A volte la strada diretta è bloccata e **una lettera deve cambiare due volte**. Costa un passo in più, ed è il motivo per cui il par a volte è più alto del numero di lettere diverse. SALA e MOLE differiscono in tre lettere, eppure il par è 4:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["SALA", "SALE", "SOLE", "MOLE"],
            focus: ["1,3", "2,1", "3,0"],
            found: [["0,0", "0,3"], ["3,0", "3,3"]],
          },
          alt: "La scala SALA, SALE, SOLE, MOLE letta dall'alto verso il basso, con la lettera cambiata cerchiata in ogni riga: prima l'ultima lettera, poi la seconda, infine la prima.",
          caption: "Si cambia una lettera per volta: la A finale diventa E, poi la A centrale diventa O, e solo alla fine la S diventa M.",
        },
        {
          type: "p",
          text: "Non preoccuparti se i segnini delle lettere sembrano tornare indietro per un passo: Hops giudica ogni mossa dal numero reale di passi che restano, quindi una buona deviazione riceve comunque un **più vicino**. Quando il par è più alto delle lettere diverse, cerca una lettera temporanea che ti faccia aggirare il vicolo cieco.",
        },
      ],
    },
    {
      heading: "7. Usa bene Insegnami, Annulla e Suggerimento",
      blocks: [
        {
          type: "ul",
          items: [
            "**Annulla** è gratis. Prova un passo, guarda come reagisce Hops (più vicino, di lato o più lontano) e ritiralo se non porta da nessuna parte.",
            "**Insegnami** è gratis anche lui. Hops indica la prossima parola su una strada più breve e la spiega, per esempio «Cambia la R di MARE in N: MANE. Poi un altro passo fino a CANE.» La lettera e il suo tasto si illuminano, e la mossa la fai tu.",
            "**Suggerimento** gioca la mossa al posto tuo ma costa una stella e parte del punteggio. Tienilo per quando Insegnami non basta.",
          ],
        },
        {
          type: "p",
          text: "Il modo migliore per migliorare è usare Insegnami e poi chiederti perché Hops ha scelto proprio quella lettera. Dopo qualche scala riconoscerai gli stessi schemi senza aiuto. Nelle sfide né Insegnami né Suggerimento sono disponibili, quindi allenati prima.",
        },
      ],
    },
    {
      heading: "8. Allenati un po' ogni giorno",
      blocks: [
        {
          type: "p",
          text: "Le scale diventano più facili man mano che impari quali parole hanno molte vicine. Parti da Facile (parole di 3 lettere, par 3 o 4), passa a Medio e Difficile, e gioca la scala **Ogni giorno** da 4 lettere in [Scala di parole](/it/giochi/scala-di-parole/), una nuova ogni giorno. Per allenarti con carta e penna, prova i nostri [esempi di scala di parole con soluzioni](/it/guide/esempi-scala-di-parole/), e se sei alle prime armi leggi prima [come si gioca a scala di parole](/it/guide/come-si-gioca-a-scala-di-parole/).",
        },
        {
          type: "p",
          text: "Lo stesso ragionamento lettera per lettera aiuta negli altri giochi di parole: guarda le nostre [migliori parole di partenza](/it/guide/migliori-parole-indovina-la-parola/) per Indovina la parola e i trucchi per [trovare parole con le lettere](/it/guide/come-trovare-parole-con-le-lettere/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Esiste un trucco per risolvere le scale di parole?",
      "Conta le lettere diverse tra partenza e traguardo per sapere i passi minimi, cambia presto la vocale e parti a ritroso dal traguardo quando ti blocchi.",
    ],
    [
      "Come si sa il minimo di passi di una scala di parole?",
      "Servono almeno tanti passi quante sono le lettere diverse. Se ne servono di più, una lettera deve cambiare due volte. Su GameLake il par ti dice il numero esatto.",
    ],
    [
      "Nella scala di parole la stessa lettera può cambiare due volte?",
      "Sì. A volte una lettera deve assumere un valore temporaneo per aggirare un vicolo cieco, e questo aggiunge un passo.",
    ],
    [
      "Cosa faccio se mi blocco in una scala di parole?",
      "Elenca ogni parola a un passo da quella attuale e a un passo dal traguardo, e cerca un collegamento tra le due liste. Nel gioco, Insegnami ti mostra gratis il prossimo passo.",
    ],
    [
      "Insegnami costa stelle in Scala di parole?",
      "No. Insegnami spiega solo la prossima mossa e la giochi tu. Suggerimento invece la gioca al posto tuo e costa una stella.",
    ],
  ],
  related: ["how-to-play-word-ladder", "word-ladder-examples", "best-starting-words", "how-to-unscramble-words"],
};

export default article;
