import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "backgammon-strategy",
  slug: "strategia-backgammon",
  game: "backgammon",
  title: "Strategia del Backgammon: aperture, punti e dado del raddoppio",
  seoTitle: "Strategia Backgammon: consigli, aperture e raddoppio | GameLake",
  description:
    "Strategia del backgammon per principianti: le migliori aperture, come fare i punti, blot, prime, corsa e conteggio dei pip, e quando raddoppiare, accettare o lasciare.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Il cuore della strategia del backgammon è **fare i punti**: due o più pedine su una casella sono al sicuro e bloccano l'avversario. Con i primi tiri costruisci il **punto 5, il punto 4 e il punto del bar** (7), evita di lasciare **blot** facili da colpire e costruisci un **prime** (un muro di punti) davanti alle pedine arretrate dell'avversario. Conta i **pip** per capire se conviene correre o combattere. Con il dado del raddoppio, **raddoppia** quando sei chiaramente in vantaggio e **accetta** se vinci almeno una partita su quattro circa.",
  sections: [
    {
      heading: "1. Fai i punti, soprattutto il punto 5",
      blocks: [
        {
          type: "p",
          text: "Un punto con due o più delle tue pedine è al sicuro dai colpi e impedisce all'avversario di fermarsi lì. I punti più preziosi sono dentro e subito fuori dalla tua casa: il **punto 5** (il «punto d'oro»), il **punto 4** e il **punto del bar** (7). Intrappolano le pedine arretrate dell'avversario e danno alle tue pedine caselle sicure dove atterrare.",
        },
        {
          type: "diagram",
          diagram: { kind: "backgammon", you: { 24: 2, 13: 4, 8: 2, 6: 4, 5: 2, 7: 1 }, opp: { 1: 2, 12: 5, 17: 3, 19: 5 }, ring: [5, 6, 7, 8], dice: [3, 1] },
          alt: "Le tue pedine dopo qualche mossa: i punti 5, 6, 7 e 8 sono evidenziati in verde lime, con due o più pedine sul 5, sul 6 e sull'8 e una sul 7.",
          caption: "Punti 5, 6 e 8 fatti, più una pedina d'appoggio sul 7: ne basta un'altra lì e hai quattro punti di fila.",
        },
      ],
    },
    {
      heading: "2. Le migliori mosse d'apertura",
      blocks: [
        {
          type: "table",
          head: ["Tiro", "Mossa migliore", "Perché"],
          rows: [
            ["3-1", "8/5, 6/5", "Fa il tuo punto 5"],
            ["4-2", "8/4, 6/4", "Fa il tuo punto 4"],
            ["6-1", "13/7, 8/7", "Fa il tuo punto del bar"],
            ["5-3", "8/3, 6/3", "Fa il tuo punto 3"],
            ["6-5", "24/13", "Porta una pedina arretrata in salvo («lover's leap»)"],
            ["6-4", "24/14 oppure 8/2, 6/2", "Corre, oppure fa il punto 2"],
            ["Altri", "Dividi una pedina arretrata e porta giù una pedina d'appoggio", "Prepara a fare punti al turno dopo"],
          ],
          caption: "Mosse d'apertura standard. «8/5» significa una pedina dal punto 8 al punto 5.",
        },
      ],
    },
    {
      heading: "3. Occhio ai blot",
      blocks: [
        {
          type: "p",
          text: "Una pedina sola può essere colpita e rimandata all'inizio. Lasciare un blot non è sempre sbagliato (spesso servono pedine d'appoggio per fare nuovi punti), ma conta quanti tiri lo colpiscono. Un blot a 6 punti di distanza da una pedina nemica può essere colpito da 17 dei 36 tiri possibili; uno a 12 punti solo da 3.",
        },
        {
          type: "table",
          head: ["Distanza dalla pedina nemica", "Tiri che colpiscono (su 36)"],
          rows: [
            ["1", "11"],
            ["3", "14"],
            ["6", "17"],
            ["7", "6"],
            ["9", "5"],
            ["12", "3"],
          ],
          caption: "Entro 6 punti i blot sono facili da colpire; oltre i 6 sono molto più sicuri.",
        },
      ],
    },
    {
      heading: "4. Costruisci un prime",
      blocks: [
        {
          type: "p",
          text: "Un **prime** è una fila di punti fatti. Sei di fila sono un prime completo: nessuna pedina dietro di esso può passare. Anche quattro o cinque di fila rendono molto difficile la fuga alle pedine arretrate dell'avversario. Costruire il prime e poi colpire una pedina intrappolata dietro il tuo muro è uno dei modi più comuni per vincere un gammon.",
        },
      ],
    },
    {
      heading: "5. Conta i pip: corri o combatti?",
      blocks: [
        {
          type: "p",
          text: "Il tuo **conteggio dei pip** è la distanza che tutte le tue pedine devono ancora percorrere: somma il numero del punto di ogni pedina (una pedina sul bar vale 25). All'inizio ogni giocatore ha 167. Se sei molto avanti nella corsa, evita il contatto e corri verso casa. Se sei indietro, tieni le pedine arretrate e le ancore dove possono ancora colpire qualcosa. GameLake mostra i due conteggi dei pip sulla scacchiera.",
        },
      ],
    },
    {
      heading: "6. Porta fuori le pedine in sicurezza",
      blocks: [
        {
          type: "p",
          text: "Quando l'avversario ha ancora una pedina nella tua casa o sul bar, porta fuori con attenzione: libera i punti partendo dal fondo (prima il punto 6) ed evita di lasciare pedine singole. Quando il contatto è finito, porta semplicemente fuori più pedine che puoi a ogni tiro.",
        },
      ],
    },
    {
      heading: "7. Come usare il dado del raddoppio",
      blocks: [
        {
          type: "ul",
          items: [
            "**Raddoppia** quando sei chiaramente avanti ma la partita non è ancora decisa: una posizione forte, un grande vantaggio nei pip, o l'avversario intrappolato dietro un prime.",
            "**Accetta** se vinci comunque almeno il **25%** delle volte circa. Accettare e perdere costa 2 punti; lasciare ne costa 1 con certezza.",
            "**Lascia** quando rischi di prendere un gammon, o sei quasi certo di perdere.",
            "Possedere il dado è un vantaggio: solo tu potrai raddoppiare per primo la volta dopo.",
            "Nella **partita Crawford** nessuno può raddoppiare. Dopo di essa, chi è in svantaggio dovrebbe raddoppiare subito.",
          ],
        },
        {
          type: "p",
          text: "Allenati con **Insegnami** in [Backgammon su GameLake](/it/giochi/backgammon/): Hops ti suggerisce una mossa o una decisione sul dado e te ne spiega il motivo. Per le basi, vedi [come si gioca a backgammon](/it/guide/regole-backgammon/) e [come si prepara la scacchiera](/it/guide/come-si-prepara-il-backgammon/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è la migliore mossa d'apertura a backgammon?",
      "Il 3-1, giocando 8/5 e 6/5 per fare il punto 5. Subito dietro ci sono il 4-2 (che fa il punto 4) e il 6-1 (che fa il punto del bar).",
    ],
    [
      "Che cos'è un prime a backgammon?",
      "Una fila di punti fatti. Un prime completo di sei punti di fila impedisce alle pedine che stanno dietro di passare finché non si rompe.",
    ],
    [
      "Quando conviene accettare un raddoppio a backgammon?",
      "Quando vinci almeno una partita su quattro circa. Sotto questa soglia, lasciare fa perdere meno in media.",
    ],
    [
      "Che cos'è il conteggio dei pip?",
      "Il numero totale di punti che le tue pedine devono ancora percorrere per uscire. Entrambi i giocatori partono da 167.",
    ],
    [
      "Bisogna colpire sempre un blot?",
      "Di solito sì, soprattutto nella tua casa, ma non se colpire ti espone a un colpo di risposta che costa più di quanto guadagni.",
    ],
  ],
  related: ["how-to-play-backgammon", "how-to-set-up-backgammon", "ludo-strategy", "checkers-rules-jumps-kings"],
};

export default article;
