import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "yatzy-strategy",
  slug: "strategia-yatzy",
  game: "yatzy",
  title: "Strategia Yatzy: quali dadi tenere e dove segnare i punti",
  seoTitle: "Strategia Yatzy: quali dadi tenere | GameLake",
  description: "Strategia Yatzy che funziona: come ottenere il bonus da 63 punti, quali dadi tenere, quando puntare alle scale e allo Yatzy e quale casella sacrificare.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "La migliore strategia a Yatzy è **puntare prima al bonus della sezione alta**: ottieni tre o più dadi per ogni numero da Uno a Sei e i 35 punti del bonus di solito decidono la partita. **Tieni coppie e tris dei numeri alti**, insegui le scale solo da una **sequenza di quattro aperta da entrambi i lati** (2-3-4-5), tieni **Chance** per un brutto lancio a fine partita e, quando devi segnare uno 0, **sacrifica gli Uno o, a partita avanzata, lo Yatzy**.",
  sections: [
    {
      heading: "1. Il bonus della sezione alta viene prima di tutto",
      blocks: [
        {
          type: "p",
          text: "Il bonus da 35 punti per chi arriva a 63 o più da Uno a Sei vale più di un Full. **63 sono esattamente tre dadi per ogni numero**, quindi pensa a ogni casella alta come a «tris o meglio». Fare quattro dadi di un numero è un credito che puoi spendere su una casella più debole: quattro 6 (24) sono 6 sopra la media, abbastanza per coprire uno 0 negli Uno.",
        },
        {
          type: "table",
          head: ["Casella", "Base (tre dadi)", "Con quattro dadi"],
          rows: [
            ["Uno", "3", "+1"],
            ["Due", "6", "+2"],
            ["Tre", "9", "+3"],
            ["Quattro", "12", "+4"],
            ["Cinque", "15", "+5"],
            ["Sei", "18", "+6"],
          ],
          caption: "Tieni il conto di quanto sei sopra o sotto la base: se sei in pari o sopra quando la sezione alta è piena, il bonus è tuo.",
        },
      ],
    },
    {
      heading: "2. Cosa tenere dopo il primo lancio",
      blocks: [
        {
          type: "ol",
          items: [
            "**Tris o poker:** tienili. Punta a farne ancora: il risultato va bene in una casella alta, in Tris, in Poker o nello Yatzy.",
            "**Una sequenza di quattro, aperta da entrambi i lati** (2-3-4-5): tienila. Un 1 o un 6 fa la scala grande, circa il 56% di probabilità in due lanci.",
            "**Doppia coppia:** tienila per un Full: circa il 56% in due lanci.",
            "**Una coppia:** tieni la coppia (prima i numeri più alti) e rilancia tre dadi.",
            "**Niente:** tieni il dado più alto o una piccola sequenza e rilancia il resto, oppure segna Chance a fine partita.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Tieni la sequenza", dice: [2, 3, 4, 5, 5], keep: [0, 1, 2, 3], dim: [4], pts: "1 o 6" },
              { label: "Tieni la coppia", dice: [6, 6, 1, 3, 4], keep: [0, 1], dim: [2, 3, 4], pts: "Sei" },
            ],
          },
          alt: "Due lanci di esempio. Primo: 2, 3, 4, 5, 5 con la sequenza 2-3-4-5 tenuta e un 5 da rilanciare, sperando in un 1 o in un 6. Secondo: 6, 6, 1, 3, 4 con i due 6 tenuti.",
          caption: "In alto: una sequenza di quattro aperta, tienila. In basso: una coppia e una piccola sequenza: a inizio partita i 6 valgono di più.",
        },
      ],
    },
    {
      heading: "3. Le scale: insegui quelle aperte",
      blocks: [
        {
          type: "p",
          text: "Una sequenza **aperta da entrambi i lati** (2-3-4-5) ha due modi per completarsi. Una chiusa (1-2-3-4 o 3-4-5-6) ne ha uno solo, circa il 31% di probabilità in due lanci. Non spezzare mai una coppia di 6 per una sequenza di tre dadi a inizio partita.",
        },
        {
          type: "tip",
          text: "Scala piccola e scala grande valgono sempre lo stesso, qualunque siano i numeri, quindi segnale appena le ottieni.",
        },
      ],
    },
    {
      heading: "4. Puntare allo Yatzy",
      blocks: [
        {
          type: "p",
          text: "Se a ogni lancio tieni il numero più frequente, fai Yatzy in **circa il 4,6% dei turni**, cioè più o meno una volta ogni 22 tentativi. Su un'intera partita la probabilità di farne almeno uno è migliore di quanto pensi, perché i lanci con tris e poker ti danno occasioni in più. Nello Yatzy classico ogni Yatzy extra vale +100, quindi la casella merita di essere inseguita quando la sezione alta è al sicuro.",
        },
      ],
    },
    {
      heading: "5. Dove segnare uno zero",
      blocks: [
        {
          type: "ul",
          items: [
            "**Prima gli Uno.** Valgono solo 3 alla base, quindi uno 0 lì pesa pochissimo sul bonus.",
            "**Lo Yatzy, a partita avanzata.** Con due o tre turni rimasti, la probabilità di un altro Yatzy è bassa.",
            "**Non Chance.** Chance è la tua rete di sicurezza per un lancio alto che non va in nessun'altra casella: usarla presto per 14 punti la spreca.",
            "**La scala piccola prima di quella grande** nello Yatzy scandinavo, dove valgono solo 15 e 20.",
          ],
        },
        {
          type: "tip",
          text: "Allenati nel [gioco Yatzy di GameLake](/it/giochi/yatzy/): Insegnami ti dice quali dadi tenere o quale casella segnare, con la spiegazione. Hops Difficile gioca in base al valore atteso, quindi se lo batti stai giocando bene. Sei alle prime armi? Parti da [come si gioca a Yatzy](/it/guide/regole-yatzy/).",
        },
      ],
    },
  ],
  faq: [
    ["Qual è la migliore strategia a Yatzy?", "Punta al bonus della sezione alta segnando almeno tre dadi per ogni numero da Uno a Sei, tieni coppie e tris alti, insegui solo le scale aperte, tieni Chance per le emergenze e segna gli zeri negli Uno o, a fine partita, nello Yatzy."],
    ["Qual è un buon punteggio a Yatzy?", "Nello Yatzy classico, 200 è una partita solida e 250 è ottimo. Con gioco perfetto la media è poco sopra i 250 punti."],
    ["Che probabilità ci sono di fare Yatzy?", "Circa 1 su 1.296 con un singolo lancio di cinque dadi e circa il 4,6% in un turno completo di tre lanci, se tieni il numero più frequente."],
    ["Meglio puntare a una scala o a una coppia?", "A inizio partita tieni una coppia alta piuttosto che una sequenza di tre dadi. Tieni invece una sequenza di quattro aperta da entrambi i lati (come 2-3-4-5): si completa circa il 56% delle volte in due lanci."],
    ["Quando conviene usare Chance a Yatzy?", "A fine partita, con un lancio alto (20 o più) che non va in nessuna casella libera. Usarla presto con un totale basso spreca la tua rete di sicurezza."],
  ],
  related: ["how-to-play-yatzy", "farkle-strategy", "shut-the-box-strategy"],
};

export default article;
