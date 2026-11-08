import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "okey-strategy",
  slug: "strategia-okey",
  game: "okey",
  title: "Strategia Okey: 9 trucchi per chiudere per primo",
  seoTitle: "Strategia Okey: trucchi e tattiche per vincere | GameLake",
  description:
    "Le tattiche dell'Okey che funzionano: tieni l'okey, costruisci coppie aperte, osserva chi hai intorno, non aiutare chi hai a destra e punta alle coppie.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per vincere a Okey, **non scartare mai l'okey** (per chi gioca dopo di te è un jolly gratis), **tieni coppie aperte** come il 5-6 rosso, che possono crescere da entrambi i lati, invece di coppie con il buco come 5-7, e **guarda cosa prende il giocatore alla tua destra**, così non gli butti le tessere che gli servono. Conta le tessere già scartate: quando entrambe le copie di una tessera sono uscite, ogni combinazione che la aspettava è morta. Con cinque o più coppie già nei primi turni, **puntare alle sette coppie** è spesso la strada più veloce.",
  sections: [
    {
      heading: "1. Trova l'okey e tienitelo",
      blocks: [
        {
          type: "p",
          text: "Appena viene scoperta la tessera indicatore, conta uno in più nello stesso colore e cerca quella tessera nel tuo leggio. Entrambi gli okey sono jolly, quindi trasformano qualsiasi quasi-combinazione in una combinazione vera. **Non scartarne mai uno**: il giocatore alla tua destra riceverebbe un jolly in regalo.",
        },
      ],
    },
    {
      heading: "2. Meglio le coppie aperte di quelle con il buco",
      blocks: [
        {
          type: "p",
          text: "Due tessere consecutive dello stesso colore diventano una scala con il vicino da **entrambi** i lati: il 5-6 rosso aspetta un 4 o un 7, quindi quattro tessere possibili in tutto. Due tessere con un buco in mezzo aspettano **esattamente** quella di mezzo: il 5-7 rosso aspetta solo un 6 rosso, cioè due tessere.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Aperta", tiles: ["r5", "r6"], note: "4 o 7: 4 tessere" },
              { label: "Buco", tiles: ["r5", "", "r7"], note: "solo il 6: 2 tessere" },
            ],
            ring: ["0,0", "0,1"],
            warn: ["1,0", "1,2"],
          },
          alt: "Due righe. Aperta: 5 rosso e 6 rosso, cerchiati in verde lime, che aspettano un 4 o un 7, quattro tessere. Buco: 5 rosso e 7 rosso, cerchiati in arancione, che aspettano solo un 6, due tessere.",
          caption: "Una coppia aperta aspetta il doppio delle tessere rispetto a una con il buco.",
        },
      ],
    },
    {
      heading: "3. Scarta prima le tessere isolate",
      blocks: [
        {
          type: "p",
          text: "All'inizio della mano scarta le tessere che non si collegano a niente: nessuna vicina dello stesso colore, nessun numero uguale. Tieni quelle che possono stare in due combinazioni diverse (un 7 rosso accanto a un 6 rosso che potrebbe anche entrare in un gruppo di 7): sono le tessere più flessibili che hai.",
        },
      ],
    },
    {
      heading: "4. Non aiutare chi hai a destra",
      blocks: [
        {
          type: "p",
          text: "Tutto quello che scarti finisce davanti al giocatore alla tua destra. Se prima ha preso da te un 8 blu, probabilmente sta costruendo con il 7-9 blu o con gli 8. Buttargli un 7 blu, un 9 blu o un altro 8 può fargli chiudere la mano. Nel dubbio, scarta una tessera che ha già lasciato passare.",
        },
      ],
    },
    {
      heading: "5. Leggi il gioco di chi hai a sinistra",
      blocks: [
        {
          type: "p",
          text: "Le tessere che scarta chi hai a sinistra ti dicono cosa non gli serve, e quelle che raccoglie ti dicono cosa gli serve. Prendere la sua tessera, però, svela a tutti cosa stai collezionando: fallo solo se completa una combinazione o se si incastra in una buona coppia.",
        },
      ],
    },
    {
      heading: "6. Conta le tessere morte",
      blocks: [
        {
          type: "p",
          text: "Di ogni tessera esistono solo due copie. Quando sono stati scartati entrambi i 6 rossi, il tuo 5-7 rosso con il buco non potrà più essere riempito, se non con l'okey. Smonta presto le combinazioni morte e usa quelle tessere per qualcosa che può ancora chiudersi.",
        },
      ],
    },
    {
      heading: "7. Sappi quando puntare alle sette coppie",
      blocks: [
        {
          type: "p",
          text: "Con **cinque o più coppie** nei primi turni, le sette coppie sono spesso la chiusura più rapida, e fanno perdere 4 punti a tutti invece di 2. Tieni però d'occhio gli scarti: una coppia ha bisogno di quell'unico gemello esatto, e se è già uscito, quella coppia non si farà mai.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [{ tiles: ["r3", "r3", "", "y9", "y9", "", "b12", "b12", "", "k5", "k5", "", "r11", "r11"] }, { tiles: ["b2", "y6", "k13"] }],
            ring: ["0,0", "0,1", "0,3", "0,4", "0,6", "0,7", "0,9", "0,10", "0,12", "0,13"],
          },
          alt: "Un leggio con cinque coppie cerchiate in verde lime: 3 rossi, 9 gialli, 12 blu, 5 neri e 11 rossi, e sotto tre tessere singole: 2 blu, 6 giallo, 13 nero.",
          caption: "Cinque coppie già pronte: ne bastano altre due e la mano si chiude per 4 punti.",
        },
      ],
    },
    {
      heading: "8. Tieni l'okey per la chiusura",
      blocks: [
        {
          type: "p",
          text: "Chiudere **scartando l'okey** come ultima tessera raddoppia la vittoria (4 punti da ciascuno invece di 2). Se il tuo leggio è completo anche senza, tieni l'okey fino all'ultimo e chiudi con quello. Sette coppie più lo scarto dell'okey valgono 8.",
        },
      ],
    },
    {
      heading: "9. Mostra l'indicatore",
      blocks: [
        {
          type: "p",
          text: "Se ti capita il gemello della tessera indicatore, mostralo al primo turno: tutti gli altri perdono un punto. È facile dimenticarsene, ed è gratis.",
        },
        {
          type: "p",
          text: "Allena queste tattiche contro Hops in [Okey su GameLake](/it/giochi/okey/). **Insegnami** ti indica la tessera da prendere o scartare e ti spiega perché. Sei alle prime armi? Parti da [come si gioca a Okey](/it/guide/regole-okey/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore strategia a Okey?",
      "Tieni l'okey, costruisci coppie aperte, scarta per prime le tessere isolate ed evita di buttare le tessere che sta raccogliendo il giocatore alla tua destra.",
    ],
    [
      "Conviene scartare l'okey?",
      "Solo come tessera di chiusura, che raddoppia la vittoria. In qualsiasi altro momento regali un jolly al giocatore successivo.",
    ],
    [
      "Quando conviene puntare alle coppie a Okey?",
      "Quando hai cinque o più coppie già all'inizio della mano. Le sette coppie si chiudono in fretta e fanno perdere 4 punti a tutti.",
    ],
    [
      "Come capisci cosa serve agli altri giocatori?",
      "Osserva le tessere che prendono dal giocatore che li precede e quelle che scartano. Entrambe mostrano quali colori e numeri stanno collezionando.",
    ],
  ],
  related: ["how-to-play-okey", "dominoes-strategy", "mahjong-solitaire-strategy"],
};

export default article;
