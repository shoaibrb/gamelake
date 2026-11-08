import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  slug: "strategia-batak",
  source: "batak-strategy",
  game: "batak",
  title: "Strategia Batak: come dichiarare e vincere a Batak",
  seoTitle: "Strategia Batak: consigli su dichiarazioni e gioco | GameLake",
  description:
    "Consigli di Batak che funzionano: conta le prese prima di dichiarare, scegli bene la briscola, gestisci l'asta, ferma chi dichiara e gioca bene a coppie.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare bene a Batak serve un conteggio onesto delle prese: assegnati una presa per ogni **Asso**, per ogni **Re con l'Asso o con un'altra carta vicina**, per ogni **briscola alta** e una in più per **ogni briscola oltre la quinta**. Dichiara solo quello che sai contare e scegli come briscola il seme con **più carte e più alte**. Quando l'asta la vince un altro, **fai squadra con gli altri giocatori per farlo andare sotto**: tieni gli Assi per i suoi semi e taglia le sue prese vincenti.",
  sections: [
    {
      heading: "1. Conta le prese prima di dichiarare",
      blocks: [
        {
          type: "p",
          text: "Immagina il tuo seme migliore come briscola e conta le carte che quasi di sicuro faranno presa:",
        },
        {
          type: "table",
          head: ["Carte in mano", "Prese"],
          rows: [
            ["Un Asso fuori dalla briscola", "1"],
            ["Un Re con l'Asso, o con un'altra carta", "1 (con l'A), circa ½ (protetto)"],
            ["Asso, Re, Donna di briscola", "1 ciascuno"],
            ["Ogni briscola oltre la quinta", "1"],
            ["Un vuoto (nessuna carta) in un seme laterale", "circa 1, se hai briscole in più"],
          ],
          caption: "Un conteggio approssimativo delle prese a Batak. Arrotonda per difetto.",
        },
        {
          type: "tip",
          text: "Andare sotto ti costa tutta la dichiarazione, mentre una dichiarazione prudente che superi fa comunque punti per ogni presa. Nel dubbio, dichiara una presa in meno.",
        },
      ],
    },
    {
      heading: "2. Scegli la briscola prima per lunghezza, poi per forza",
      blocks: [
        {
          type: "p",
          text: "Sei briscole piccole di solito battono quattro grosse: avere un seme lungo significa continuare a tagliare quando gli altri ne sono ormai senza. Se due semi hanno la stessa lunghezza, scegli quello con le carte più alte. E ricorda che gli altri giocatori devono tagliare quando non possono rispondere al seme, quindi una briscola lunga li costringe anche a sprecare le loro briscole.",
        },
      ],
    },
    {
      heading: "3. Sfrutta la regola del «gioca più alto»",
      blocks: [
        {
          type: "p",
          text: "Poiché i giocatori devono giocare più alto quando possono, aprire con una **carta bassa** in un seme obbliga gli altri a spendere le carte alte. Aprire subito con l'**Asso**, invece, permette a tutti di tenere le loro. Parti dal basso nei semi lunghi per far uscire le figure degli avversari, poi incassa le tue prese sicure.",
        },
      ],
    },
    {
      heading: "4. Tira fuori le briscole presto quando dichiari tu",
      blocks: [
        {
          type: "p",
          text: "Appena la briscola è stata rotta, giocala per togliere le briscole agli altri giocatori. Dopo, i tuoi Assi e Re nei semi laterali non rischiano più di essere tagliati. Conta le briscole man mano che cadono: sono 13 e devi sapere quando le tue sono le uniche rimaste.",
        },
      ],
    },
    {
      heading: "5. Quando non dichiari tu, fate squadra",
      blocks: [
        {
          type: "p",
          text: "Nel Batak con asta, tutti i giocatori tranne chi ha dichiarato ci guadagnano se lui va sotto. Tieni gli Assi per i semi laterali di chi dichiara, taglia le sue prese vincenti quando puoi ed evita di aprire con i semi in cui è forte. Ogni presa che fai è anche un punto per te.",
        },
      ],
    },
    {
      heading: "6. Spingi l'asta con prudenza",
      blocks: [
        {
          type: "p",
          text: "Rilanciare di uno la dichiarazione di qualcuno lo costringe ad alzare ancora o a lasciartela. È una buona mossa quando il tuo conteggio è al limite, ma pericolosa quando non lo è: il mazziere costretto a prenderla al minimo spesso va sotto. A fine partita, se sei molto avanti, spesso basta passare e incassare le tue prese.",
        },
      ],
    },
    {
      heading: "7. Batak a coppie: conta le due mani",
      blocks: [
        {
          type: "p",
          text: "Nel Batak a coppie le tue prese e quelle del compagno valgono insieme, quindi la dichiarazione minima di 7 è un obiettivo di squadra. Ascolta la dichiarazione del compagno: se Hops dichiara alto, i tuoi Assi fanno parte del suo conto. Non prendere le prese che il compagno sta già vincendo: scarta una carta bassa e tieni quelle alte per dopo.",
        },
        {
          type: "p",
          text: "Allenati su tutto questo con [Batak su GameLake](/it/giochi/batak/): **Insegnami** ti suggerisce una dichiarazione, una briscola o una carta e ti spiega perché. Per le regole, leggi [come si gioca a Batak](/it/guide/regole-batak/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si capisce quanto dichiarare a Batak?",
      "Conta gli Assi, i Re protetti, le briscole alte e una presa per ogni briscola oltre la quinta, poi dichiara quel numero o uno in meno.",
    ],
    [
      "Quale seme conviene scegliere come briscola a Batak?",
      "Il tuo seme più lungo e, se due sono lunghi uguali, quello con le carte più alte.",
    ],
    [
      "Come si fa andare sotto chi dichiara a Batak?",
      "Tieni gli Assi per i suoi semi laterali, taglia le sue prese vincenti quando sei a corto del seme e non aprire con il suo seme più forte.",
    ],
    [
      "Conviene aprire con una carta alta o bassa a Batak?",
      "Spesso bassa: la regola del «gioca più alto» fa spendere agli altri le carte grosse, e le tue carte alte vincono più tardi.",
    ],
  ],
  related: ["how-to-play-batak", "spades-strategy", "hearts-strategy"],
};

export default article;
