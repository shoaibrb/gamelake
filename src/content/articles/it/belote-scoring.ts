import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  slug: "come-contare-punti-belote",
  source: "belote-scoring",
  game: "belote",
  title: "Come contare i punti a Belote: il punteggio spiegato",
  seoTitle: "Punteggio Belote: come contare i punti | GameLake",
  description:
    "Come contare i punti a Belote: valore delle carte con e senza atout, ultima presa, belote-rebelote, dedans, litige, capot e annonces, con esempi.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per contare i punti a Belote, ogni squadra somma le carte delle prese che ha vinto: nell'atout il **Fante vale 20, il 9 vale 14, l'Asso 11, il 10 10, il Re 4 e la Donna 3**; negli altri semi l'**Asso vale 11, il 10 10, il Re 4, la Donna 3 e il Fante 2**. La squadra che vince l'ultima presa aggiunge **10**. In totale fanno **162** a mano. **Belote-rebelote** aggiunge 20. Se chi ha preso fa meno punti dei difensori, è **dedans** e i difensori segnano tutti i 162.",
  sections: [
    {
      heading: "Valore delle carte",
      blocks: [
        {
          type: "table",
          head: ["Carta", "Atout", "Altri semi"],
          rows: [
            ["Fante", "20", "2"],
            ["9", "14", "0"],
            ["Asso", "11", "11"],
            ["10", "10", "10"],
            ["Re", "4", "4"],
            ["Donna", "3", "3"],
            ["8 e 7", "0", "0"],
          ],
          caption: "L'atout vale in tutto 62 punti; ogni altro seme ne vale 30. Con i 10 dell'ultima presa: 62 + 3 × 30 + 10 = 162.",
        },
        {
          type: "tip",
          text: "Un trucco per ricordarlo: Asso, 10, Re e Donna valgono uguale ovunque (11, 10, 4, 3). Cambiano solo il Fante e il 9: 20 e 14 nell'atout, 2 e 0 negli altri semi.",
        },
      ],
    },
    {
      heading: "Contare una mano, passo per passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Ogni squadra **somma le carte** delle prese che ha vinto.",
            "La squadra che ha vinto l'**ultima presa aggiunge 10** (dix de der).",
            "Aggiungi **20 per belote-rebelote** alla squadra che aveva Re e Donna di atout.",
            "Aggiungi le eventuali **annonces**, se giocate con le annonces.",
            "Controlla chi ha preso: ha fatto **più punti dei difensori**?",
          ],
        },
        {
          type: "p",
          text: "Una scorciatoia utile: conta solo le carte di una squadra e sottrai il risultato da 162 per avere i punti dell'altra. Molti giocatori arrotondano i punteggi alla decina più vicina alla fine di ogni mano, ma GameLake tiene i punti esatti.",
        },
      ],
    },
    {
      heading: "Contratto riuscito, dedans e litige",
      blocks: [
        {
          type: "table",
          head: ["Chi ha preso", "Difensori", "Risultato"],
          rows: [
            ["92", "70", "Riuscito: chi ha preso 92, difensori 70"],
            ["72", "90", "Dedans: chi ha preso 0, difensori 162"],
            ["81", "81", "Litige: difensori 81, gli 81 di chi ha preso vanno a chi vince la mano successiva"],
            ["92 + belote 20", "70", "Riuscito: chi ha preso 112, difensori 70"],
          ],
          caption: "Chi ha preso deve fare più punti dei difensori, belote e annonces compresi.",
        },
        {
          type: "p",
          text: "Andare **dedans** è il grande rischio di chi prende: i difensori si portano a casa tutti i punti della mano, più tutte le annonces. Solo la belote-rebelote resta alla squadra che ce l'aveva.",
        },
      ],
    },
    {
      heading: "Capot: tutte e otto le prese",
      blocks: [
        {
          type: "p",
          text: "Una squadra che vince **tutte e 8 le prese** fa **capot** e segna **252** invece di 162. L'altra squadra non segna nulla. È raro, ma vale la pena puntarci quando hai una mano fortissima nell'atout.",
        },
      ],
    },
    {
      heading: "Belote-rebelote",
      blocks: [
        {
          type: "p",
          text: "Il giocatore che ha **Re e Donna di atout** porta **20 punti** alla sua squadra: dice «belote» giocando la prima carta e «rebelote» con la seconda. I punti restano sempre alla squadra che li aveva, anche se quella squadra va dedans.",
        },
      ],
    },
    {
      heading: "Annonces",
      blocks: [
        {
          type: "table",
          head: ["Annonce", "Punti"],
          rows: [
            ["Tierce: 3 carte in sequenza, stesso seme", "20"],
            ["Cinquante: 4 in sequenza", "50"],
            ["Cent: 5 in sequenza", "100"],
            ["Quattro Fanti", "200"],
            ["Quattro 9", "150"],
            ["Quattro Assi, 10, Re o Donne", "100"],
          ],
          caption: "Le sequenze seguono l'ordine A K Q J 10 9 8 7. Solo la squadra con la annonce migliore segna le sue annonces.",
        },
        {
          type: "p",
          text: "Le annonces sono facoltative. Su GameLake puoi attivarle prima di iniziare la partita.",
        },
      ],
    },
    {
      heading: "Vincere la partita",
      blocks: [
        {
          type: "p",
          text: "Tieni un totale aggiornato. La prima squadra che arriva a **1.000 punti** alla fine di una mano vince; se entrambe superano la soglia nella stessa mano, vince chi ha il punteggio più alto. GameLake ti permette anche di giocare a 500 o a 1.500 e somma per te ogni mano. Per le regole complete, leggi [come si gioca a Belote](/it/guide/regole-belote/), oppure [gioca a Belote](/it/giochi/belote/) con Hops come compagno.",
        },
      ],
    },
  ],
  faq: [
    [
      "Quanto vale il Fante di atout a Belote?",
      "20 punti, il massimo tra tutte le carte. Subito dopo viene il 9 di atout con 14.",
    ],
    [
      "Quanti punti ci sono in una mano di Belote?",
      "162 a mano: 152 nelle carte e 10 per l'ultima presa. Un capot vale 252.",
    ],
    [
      "Cosa succede se le due squadre fanno 81 a testa?",
      "È un litige: i difensori segnano i loro 81, mentre gli 81 di chi ha preso vanno alla squadra che vince la mano successiva.",
    ],
    [
      "La belote-rebelote conta anche se vai dedans?",
      "Sì. La belote-rebelote resta sempre alla squadra che la aveva, anche quando il resto della mano va ai difensori.",
    ],
    [
      "Quanti punti servono per vincere a Belote?",
      "Di solito 1.000. Le partite più brevi arrivano a 500, quelle più lunghe a 1.500.",
    ],
  ],
  related: ["how-to-play-belote", "spades-scoring", "how-to-play-hearts"],
};

export default article;
