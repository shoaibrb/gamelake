import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-hangman",
  slug: "regole-impiccato",
  game: "hangman",
  title: "Come si gioca a Impiccato (e come vincere più spesso)",
  seoTitle: "Regole dell'Impiccato e trucchi per vincere | GameLake",
  description: "Le regole dell'Impiccato in parole semplici: come scegliere la parola, come funzionano tentativi ed errori e le lettere da provare per vincere.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare a Impiccato, un giocatore sceglie una **parola segreta** e disegna **un trattino per ogni lettera**. L'altro prova a indovinare **una lettera alla volta**: se la lettera c'è, viene scritta in tutti i trattini giusti; se non c'è, si aggiunge **un tratto al disegno dell'impiccato**. Se indovini la parola prima che il disegno sia completo, vinci. Parti da **E, A e le altre vocali**, poi passa alle consonanti più comuni come **R, N, T e S**.",
  sections: [
    {
      heading: "Le regole",
      blocks: [
        {
          type: "ol",
          items: [
            "Chi sceglie la parola ne pensa una e disegna un trattino (_) per ogni lettera. Dire la **categoria** (un animale, un cibo) rende la sfida più equa.",
            "Chi indovina dice una lettera.",
            "Se la lettera è nella parola, la si scrive in **tutti** i trattini in cui compare.",
            "Se non c'è, si disegna la parte successiva della figura e si scrive la lettera da un lato, così nessuno la prova due volte.",
            "Chi indovina può tentare la parola intera in qualsiasi momento. Una parola sbagliata di solito conta come errore.",
            "Chi indovina vince completando la parola; chi ha scelto vince se il disegno viene completato prima.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EAOS", used: [2, 3], slots: "_E_E", theme: "Cibo" },
          alt: "Tessere con le lettere E, A, O e S, con O e S sbiadite perché sbagliate, sopra lo schema _E_E per un cibo.",
          caption: "Cibo, 4 lettere, due errori: _E_E può essere PERE o MELE. Una buona lettera da provare ora è P o M.",
        },
      ],
    },
    {
      heading: "Quanti errori puoi fare?",
      blocks: [
        {
          type: "p",
          text: "Dipende da quanto è dettagliato il disegno. La figura classica ammette **6 errori** (testa, corpo, due braccia, due gambe); se aggiungi anche la forca (base, palo, trave, corda) diventano 10. In [Impiccato di GameLake](/it/giochi/impiccato/) hai **10 errori a Facile, 7 a Normale e 5 a Difficile**.",
        },
      ],
    },
    {
      heading: "Le migliori lettere da provare per prime",
      blocks: [
        {
          type: "table",
          head: ["Ordine", "Lettere", "Perché"],
          rows: [
            ["1ª", "E", "È tra le lettere più frequenti in italiano."],
            ["2ª", "A, I, O", "Le vocali mostrano subito la forma della parola."],
            ["3ª", "R, N, T, S, L", "Sono le consonanti più comuni."],
            ["Dopo", "C, D, P, M, G, B", "Frequenza media: scegli in base allo schema."],
            ["Per ultime", "Z, V, F, H, Q", "Lettere rare: provale solo se lo schema lo suggerisce."],
          ],
        },
        {
          type: "p",
          text: "**Attenzione alla Q.** Se esce una Q, la lettera dopo è quasi sempre una U: prova subito U. E ricorda che molte parole italiane finiscono con una vocale, quindi controlla l'ultimo trattino.",
        },
      ],
    },
    {
      heading: "Trucchi per vincere a Impiccato",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ragiona per schemi, non per lettere.** Quando vedi _E_E, elenca le parole che ci stanno (PERE, MELE, VELE, TELE) e scegli la lettera che le divide meglio.",
            "**Guarda i finali.** -ARE, -ERE, -IRE, -ONE, -ZIONE e -MENTE sono ovunque: una sola R o una sola Z può svelare un intero finale.",
            "**Ricorda le coppie.** La Q è sempre seguita da U; la C davanti a H o a I ed E cambia suono e compare spesso in coppia.",
            "**Sfrutta la categoria.** In \"Uccelli\", _ _ _ _ _ è magari FALCO o AQUILA a seconda delle lettere, mentre in \"Frutta\" _ _ _ A potrebbe essere PERA.",
            "**Tenta la parola intera quando sei sicuro.** Dirla subito ti fa risparmiare errori per il round dopo.",
          ],
        },
        {
          type: "tip",
          text: "Sei bloccato in [Impiccato di GameLake](/it/giochi/impiccato/)? Premi Insegnami e Hops ti suggerisce la lettera presente nel maggior numero di parole ancora compatibili con lo schema: lo stesso trucco dei giocatori migliori.",
        },
      ],
    },
    {
      heading: "Varianti da provare",
      blocks: [
        {
          type: "ul",
          items: [
            "**Frasi:** indovina un modo di dire invece di una parola, mostrando gli spazi. Guarda [parole e frasi per Impiccato](/it/guide/parole-per-impiccato/).",
            "**Modalità difficile:** parole corte con lettere rare. Prova le [parole difficili per Impiccato](/it/guide/parole-difficili-impiccato/).",
            "**A squadre:** due squadre si alternano a indovinare; ognuna ha i suoi errori.",
            "**Parola del giorno:** su GameLake c'è una parola uguale per tutti, ogni giorno.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Come si gioca a Impiccato?", "Un giocatore sceglie una parola segreta e disegna un trattino per ogni lettera. L'altro prova le lettere: quelle giuste riempiono i trattini, quelle sbagliate aggiungono una parte al disegno dell'impiccato. Devi trovare la parola prima che il disegno sia completo."],
    ["Quanti tentativi hai a Impiccato?", "Di solito 6 errori per testa, corpo, due braccia e due gambe, o di più se disegni anche la forca. GameLake ne dà 10 a Facile, 7 a Normale e 5 a Difficile. Le lettere giuste non contano mai come errori."],
    ["Qual è la migliore prima lettera a Impiccato?", "La E, una delle lettere più frequenti in italiano. Poi prova A, I, O e le consonanti R, N, T, S e L."],
    ["Qual è la parola più difficile a Impiccato?", "Le parole corte con lettere rare, come ZAINO, QUIZ, WHISKY o ZEBRA. Guarda il nostro elenco di parole difficili per Impiccato."],
    ["Si può tentare la parola intera a Impiccato?", "Sì, in qualsiasi momento. Quasi tutti contano una parola sbagliata come un errore."],
    ["Posso giocare a Impiccato online con gli amici?", "Sì. In Impiccato di GameLake scegli 2 giocatori per usare lo stesso dispositivo, oppure Online e Sfida un amico per mandare un link a 2-6 giocatori."],
  ],
  related: ["hard-hangman-words", "good-hangman-words", "how-to-play-word-ladder"],
};

export default article;
