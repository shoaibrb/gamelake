import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mahjong-solitaire-strategy",
  slug: "strategia-mahjong-solitario",
  game: "mahjong",
  title: "Strategia Mahjong Solitario: come svuotare il tavolo",
  seoTitle: "Strategia Mahjong Solitario: svuota il tavolo | GameLake",
  description:
    "Svuota più tavoli a Mahjong: libera prima le pile alte e le file lunghe, scegli bene le due tessere su tre, non isolare mai un gemello e risparmia i mescolamenti.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per svuotare un tavolo di Mahjong Solitario, scegli le coppie in base a **ciò che liberano**, non solo a ciò che combacia. Togli prima le tessere **in cima alle pile** e **alle estremità delle file lunghe**. Se tre tessere uguali sono libere, prendi le due che liberano di più e togli sempre una tessera che sta **sopra la sua gemella**. Tieni il conto di ciò che è uscito e usa Mescola solo quando sei davvero bloccato.",
  sections: [
    {
      heading: "Perché i tavoli si bloccano",
      blocks: [
        {
          type: "p",
          text: "Abbinare la prima coppia che vedi sembra produttivo, ma è proprio così che la maggior parte dei tavoli finisce senza mosse. Un tavolo si blocca quando le tessere che ti servono sono tutte **sotto o accanto** a tessere che non puoi togliere. Ogni coppia che prendi o apre nuove tessere o non le apre, e il bello del Mahjong Solitario sta soprattutto nel saperle distinguere. (Sei alle prime armi? Parti da [come si gioca a Mahjong](/it/guide/come-si-gioca-a-mahjong/).)",
        },
      ],
    },
    {
      heading: "Le strategie",
      blocks: [
        {
          type: "h3",
          text: "1. Guarda tutto il tavolo prima di ogni coppia",
        },
        {
          type: "p",
          text: "Prenditi un attimo per trovare **tutte** le coppie libere, non solo la prima. Spesso ce ne sono tre o quattro e non sono tutte ugualmente buone. Il tempo speso a guardare lo recuperi subito evitando di bloccarti.",
        },
        {
          type: "h3",
          text: "2. Libera prima le pile alte e le file lunghe",
        },
        {
          type: "p",
          text: "Le tessere in mezzo a una fila lunga restano bloccate finché la fila non viene mangiata da un'estremità, e quelle in fondo a una pila aspettano che sia sparito tutto ciò che sta sopra. Quindi una tessera in cima a una pila, o all'estremità di una fila lunga, **trattiene** più tessere di una all'estremità di una fila corta. Togli prima quelle.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 K1 K2 K3 K4 K5 F2", "F4 L9 . . . . ."],
              ["F1 . . . . . .", ". . . . . . ."],
            ],
            pick: ["0,0,1", "6,0,0"],
            warn: ["0,1,0"],
          },
          alt: "Una fila lunga di sette tessere con un fiore sopra la prima tessera, un fiore all'estremità destra e una fila corta sotto che inizia con un terzo fiore. Il fiore in cima e quello in fondo alla fila lunga sono cerchiati di verde lime; il fiore della fila corta è cerchiato di arancione.",
          caption:
            "Tre fiori sono liberi. La coppia lime libera due tessere (l'1 di caratteri sotto il fiore in cima e il 5 di bambù all'estremità della fila). Quella arancione non libera nulla, quindi tienila per il quarto fiore.",
        },
        {
          type: "h3",
          text: "3. Con tre libere, scegli le due giuste",
        },
        {
          type: "p",
          text: "Quando tre tessere dello stesso tipo sono libere, la quarta è ancora sepolta da qualche parte. Prendi le due che liberano di più e lascia la terza ad aspettare l'ultima gemella. Quando **tutte e quattro** sono libere non fa differenza: togli entrambe le coppie.",
        },
        {
          type: "h3",
          text: "4. Non isolare mai una tessera sopra la sua gemella",
        },
        {
          type: "p",
          text: "È la trappola classica. Se una tessera sta sopra la sua gemella, quella sotto si libera solo quando sparisce quella sopra. Abbina la tessera in cima **subito**, finché c'è ancora un'altra gemella libera con cui farlo. Se togli prima le altre due, le ultime due non potranno mai incontrarsi.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                warn: ["0,0,0", "2,1,0"],
              },
              alt: "Sei tessere su due file, con un 5 di bambù sopra un altro 5 di bambù a destra nella fila alta. Altri due 5 di bambù liberi, all'estremità sinistra della fila alta e all'estremità destra della fila bassa, sono cerchiate di arancione.",
              caption:
                "Trappola: se abbini queste due, il 5 di bambù in cima resta sopra la sua unica gemella.",
            },
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                pick: ["2,0,1", "0,0,0"],
              },
              alt: "Le stesse tessere con il 5 di bambù in cima alla pila e il 5 di bambù all'estremità sinistra della fila alta cerchiate di verde lime.",
              caption:
                "Giusto: togli subito il 5 di bambù in cima. Quello sotto si libera per l'ultima gemella.",
            },
          ],
        },
        {
          type: "h3",
          text: "5. Tieni il conto di ciò che è uscito",
        },
        {
          type: "p",
          text: "In Difficile ogni tessera ha esattamente quattro copie. Quando due 7 di caratteri sono usciti, gli altri due sono una coppia garantita ogni volta che sono liberi entrambi, e puoi toglierli quando vuoi. Lo stesso vale per ogni tipo le cui tessere rimaste sono tutte libere: abbinarle non può mai fare danno. In Facile e Medio si usa solo una parte del set, quindi un tipo può avere anche solo due tessere.",
        },
        {
          type: "h3",
          text: "6. Non avere fretta con le coppie facili sui bordi",
        },
        {
          type: "p",
          text: "Due tessere libere alle estremità di file corte resteranno libere anche dopo. Se non aprono niente, non sono urgenti. Toglierle presto può perfino sprecarle, perché una delle due potrebbe essere l'unica compagna di una tessera che stai per scoprire.",
        },
        {
          type: "h3",
          text: "7. Risparmia Mescola e usa Annulla",
        },
        {
          type: "p",
          text: "Quando non resta nessuna coppia libera, Mescola rimescola le tessere rimaste in un tavolo che si può ancora svuotare. Su GameLake costa 50 punti e il risultato a tre stelle, quindi prima di mescolare prova **Annulla** (fino a 40 coppie indietro, 10 punti ciascuna): spesso basta una scelta diversa qualche coppia prima per evitare del tutto il vicolo cieco.",
        },
        {
          type: "h3",
          text: "8. La velocità viene per ultima",
        },
        {
          type: "p",
          text: "Le coppie fatte a meno di quattro secondi l'una dall'altra formano una combo che vale fino a cinque volte i punti. Ma una coppia sbagliata e veloce costa più di una giusta e lenta. Pianifica qualche coppia in anticipo, poi giocale in fretta una dopo l'altra.",
        },
      ],
    },
    {
      heading: "Una lista di controllo per scegliere le coppie",
      blocks: [
        {
          type: "ol",
          items: [
            "Se una tessera sta sopra la sua gemella, toglila insieme a un'altra gemella libera.",
            "Altrimenti, prendi la coppia che libera più tessere nuove.",
            "Se nessuna coppia libera tessere, prendi quella che trattiene di più (cime delle pile, estremità delle file lunghe).",
            "Se tre tessere uguali sono libere, tieni quella che libera meno.",
            "Nessuna coppia disponibile? Prima annulla qualche mossa; usa Mescola solo se non basta.",
          ],
        },
        {
          type: "p",
          text: "È anche così che sceglie **Insegnami** su GameLake: Hops illumina la coppia che libera più tessere e ti spiega perché, ti avvisa se una gemella è intrappolata sotto e fa una ricerca veloce, così la sua scelta non lascia mai il tavolo bloccato. Per altri rompicapi che premiano chi pensa un passo avanti, guarda i [trucchi per Water Sort](/it/guide/trucchi-water-sort-puzzle/) e [come vincere a Campo minato](/it/guide/come-vincere-a-campo-minato/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore strategia per il Mahjong Solitario?",
      "Scegli le coppie in base a ciò che liberano: prima le tessere in cima alle pile e alle estremità delle file lunghe. Togli prima di tutto una tessera che sta sopra la sua gemella e, con tre tessere libere dello stesso tipo, tieni quella che libera meno.",
    ],
    [
      "Quali tessere conviene togliere per prime nel Mahjong Solitario?",
      "Quelle in cima alle pile più alte e alle estremità delle file più lunghe, perché bloccano più tessere di tutte.",
    ],
    [
      "Cosa fai quando tre tessere uguali sono libere?",
      "Prendi le due che liberano più tessere e tieni la terza per la quarta. Se una delle tre sta sopra la quarta, deve essere una delle due che togli.",
    ],
    [
      "Mescolare nel Mahjong Solitario è sbagliato?",
      "È l'ultima risorsa. Mescolare ti rimette in moto, ma su GameLake costa 50 punti e il risultato a tre stelle, quindi prova prima Annulla.",
    ],
    [
      "Ogni tavolo di Mahjong Solitario si può svuotare?",
      "I tavoli casuali a volte no. Ogni tavolo di GameLake è costruito giocando una partita al contrario, quindi si può sempre svuotare, e Mescola mantiene questa garanzia.",
    ],
  ],
  related: [
    "how-to-play-mahjong-solitaire",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
