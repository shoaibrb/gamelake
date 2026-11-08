import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dots-and-boxes",
  slug: "regole-gioco-dei-puntini",
  game: "dotsandboxes",
  title: "Come si gioca a Punti e quadrati: regole per principianti",
  seoTitle: "Regole di Punti e quadrati: come si gioca | GameLake",
  description: "Le regole di Punti e quadrati spiegate semplici: tracciare linee, chiudere quadrati, il turno extra, come vincere, griglie per carta e primi consigli.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per giocare a Punti e quadrati, a turno ogni giocatore **traccia una linea tra due puntini vicini**, in orizzontale o in verticale. **Chi traccia il quarto lato di un quadrato lo conquista e gioca di nuovo.** Quando tutti i quadrati sono stati presi, **vince chi ne ha di più**. La regola d'oro per chi comincia: **non tracciare mai il terzo lato di un quadrato**, perché il giocatore dopo di te se lo prende subito.",
  sections: [
    {
      heading: "Cosa ti serve",
      blocks: [
        {
          type: "p",
          text: "Basta un foglio con due penne di colore diverso, oppure puoi [giocare a Punti e quadrati online](/it/giochi/punti-e-quadrati/). Disegna una griglia di puntini: **4 × 4 puntini** per una partita veloce da 9 quadrati, **6 × 6 puntini** per la partita classica da 25. Di solito si gioca in due, ma si può anche in 3 o 4.",
        },
      ],
    },
    {
      heading: "Le regole",
      blocks: [
        {
          type: "ol",
          items: [
            "Decidete chi comincia.",
            "Al tuo turno, traccia **una sola linea retta** che unisce due puntini vicini, in orizzontale o in verticale (mai in diagonale).",
            "Se la tua linea **chiude un quadrato** (il suo quarto lato), scrivici dentro la tua iniziale o colorarlo, e **gioca ancora**. Se con una linea ne chiudi due, li prendi entrambi.",
            "Se la tua linea non chiude nessun quadrato, il turno passa all'altro.",
            "Quando tutti i quadrati sono stati presi, contateli. **Vince chi ne ha di più**; se ne avete lo stesso numero, è pareggio.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "dotsboxes", cols: 3, rows: 3, h: ["-..", "-.-", "...", "..-"], v: ["|g..", "...|", "|..."] },
          alt: "Una griglia di 3 per 3 quadrati. Il quadrato in alto a sinistra ha già il lato superiore, quello sinistro e quello inferiore; il lato destro è evidenziato in verde lime come la linea da tracciare. Sul resto della griglia ci sono altre linee sparse.",
          caption: "Il quadrato in alto a sinistra ha tre lati. Traccia il quarto (in lime) per conquistarlo, poi gioca di nuovo.",
        },
      ],
    },
    {
      heading: "I primi consigli di strategia",
      blocks: [
        {
          type: "ul",
          items: [
            "**Non tracciare il terzo lato di un quadrato.** Sarebbe un regalo: l'altro lo chiude e gioca ancora.",
            "**All'inizio, traccia linee che non toccano nessun quadrato con tre lati.** Sono le mosse sicure: giocale finché ce ne sono.",
            "**Verso la fine, ogni linea regala qualcosa.** A quel punto regala il gruppo **più piccolo** di quadrati che riesci.",
            "**Fai attenzione alle catene:** file di quadrati in cui, presone uno, puoi prendere anche il successivo. Di solito vince chi controlla le catene lunghe.",
          ],
        },
        {
          type: "p",
          text: "Le catene, il doppio incrocio e la regola della catena lunga sono spiegati in [come vincere a Punti e quadrati](/it/guide/come-vincere-a-unisci-i-puntini-quadrati/).",
        },
        {
          type: "tip",
          text: "Nel [gioco Punti e quadrati di GameLake](/it/giochi/punti-e-quadrati/) puoi scegliere una griglia 3×3, 5×5 o 7×7, giocare contro Hops a tre livelli (Facile / Medio / Difficile) o contro gli amici online, e premere Insegnami per avere una buona linea con tanto di spiegazione.",
        },
      ],
    },
  ],
  faq: [
    ["Come si gioca a Punti e quadrati?", "A turno si traccia una linea tra due puntini vicini. Chi completa il quarto lato di un quadrato lo conquista e gioca di nuovo. Quando tutti i quadrati sono stati presi, vince chi ne ha di più."],
    ["Si gioca ancora dopo aver chiuso un quadrato?", "Sì. Ogni volta che la tua linea chiude un quadrato, devi tracciarne un'altra. È così che un giocatore può prendere un'intera catena di quadrati di fila."],
    ["Si possono tracciare linee in diagonale a Punti e quadrati?", "No. Le linee uniscono solo puntini vicini, in orizzontale o in verticale."],
    ["Quanti puntini deve avere la griglia di Punti e quadrati?", "Per una partita veloce, 4 × 4 puntini (9 quadrati). Per la partita classica, 6 × 6 puntini (25 quadrati). Le griglie più grandi danno partite più lunghe e più strategiche."],
    ["Chi comincia a Punti e quadrati?", "Può cominciare chiunque; alternatevi a ogni nuova partita. Sulla maggior parte delle griglie chi gioca per secondo non è molto svantaggiato."],
    ["Che altri nomi ha Punti e quadrati?", "In Italia lo conosci anche come gioco dei puntini, unisci i puntini o gioco dei quadratini. All'estero si chiama Dots and Boxes, in spagnolo spesso Timbiriche, in francese Pipopipette e in tedesco Käsekästchen."],
  ],
  related: ["how-to-win-dots-and-boxes", "how-to-win-tic-tac-toe", "how-to-play-nine-mens-morris"],
};

export default article;
