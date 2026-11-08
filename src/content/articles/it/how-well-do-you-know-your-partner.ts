import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-well-do-you-know-your-partner",
  slug: "quanto-conosci-il-tuo-partner",
  game: "thisorthat",
  title: "Quanto conosci il tuo partner? Un gioco gratis per scoprirlo",
  seoTitle: "Quanto conosci il tuo partner? Gioco gratis | GameLake",
  description:
    "Scopri quanto conosci il tuo partner con un gioco gratis in due: scegli, indovina le risposte dell'altro, ottieni un punteggio. Più 12 domande da provare.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per scoprire **quanto conosci il tuo partner**, fatevi domande con due risposte e indovinate quale sceglierà l'altro. In [Meglio questo o quello? su GameLake](/it/giochi/questo-o-quello/) scegliete in due, indovinate in due e alla fine ottenete un punteggio, senza account e senza scaricare nulla. Si gioca sullo stesso telefono o online, anche a distanza.",
  sections: [
    {
      heading: "Come funziona il gioco",
      blocks: [
        {
          type: "ol",
          items: [
            "A ogni round compare una domanda con due risposte, per esempio **Dolce o salato?**",
            "Scegli quella che piace di più a **te**. La tua scelta resta segreta.",
            "Poi indovina quale ha scelto **il tuo partner**.",
            "Le scelte vengono svelate insieme. Ogni risposta indovinata vale un punto per chi ha indovinato.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "thisorthat", a: { pic: "candy", text: "Dolce" }, b: { pic: "pretzel", text: "Salato" }, chips: [["Tu: hai indovinato"], ["Partner: ha scelto"]], ring: ["b"], note: "Hai indovinato: +1" },
          alt: "Due carte risposta, Dolce e Salato. Salato è cerchiato perché il tuo partner l'ha scelto e tu l'hai indovinato.",
          caption: "Hai indovinato Salato e il tuo partner ha scelto Salato. Un punto per te.",
        },
        {
          type: "p",
          text: "Otto round durano circa cinque minuti. Ogni round ti dice anche se avete scelto **la stessa cosa**, che è un altro modo di fare punteggio.",
        },
      ],
    },
    {
      heading: "Cosa significa il tuo punteggio",
      blocks: [
        {
          type: "table",
          head: ["Punteggio", "Cosa dice"],
          rows: [
            ["Quasi tutto giusto", "Vi finite le frasi a vicenda. Continuate a giocare: ci sono 100 domande e ogni giorno un nuovo Ogni giorno 5."],
            ["Più della metà", "Vi conoscete bene e qualche risposta vi ha sorpreso. Ottimo spunto per la cena."],
            ["Meno della metà", "Molte cose da scoprire, e questo è un bene. Scegli la risposta che ti ha sorpreso di più e chiedi perché."],
          ],
          caption: "In questo gioco non si perde: Hops ti segnala sempre una cosa di cui vale la pena parlare.",
        },
        {
          type: "tip",
          text: "Non usare il punteggio per dimostrare di avere ragione. Il risultato più utile è una risposta sbagliata, perché ti mostra qualcosa che non sapevi.",
        },
      ],
    },
    {
      heading: "12 domande da provare",
      blocks: [
        {
          type: "p",
          text: "Alcune tratte dai cinque pacchetti del gioco (quotidiano, serata romantica, viaggi, cibo e sogni). L'elenco completo è nella nostra lista di [100 domande Meglio questo o quello?](/it/guide/domande-meglio-questo-o-quello/).",
        },
        {
          type: "ul",
          items: [
            "Tè **o** caffè?",
            "Mattinieri **o** nottambuli?",
            "Pianificare tutto **o** lasciarsi andare?",
            "Un biglietto scritto a mano **o** un messaggio vocale?",
            "Una festa a sorpresa **o** una serata tranquilla?",
            "Cena fuori **o** cucinare insieme?",
            "Guardare le stelle **o** le luci della città?",
            "Una settimana al mare **o** una settimana in una grande città?",
            "Viaggiare in treno **o** in aereo?",
            "Pizza **o** hamburger?",
            "Dolce **o** salato?",
            "Saper volare **o** essere invisibile?",
          ],
        },
      ],
    },
    {
      heading: "Giocate insieme, ovunque siate",
      blocks: [
        {
          type: "p",
          text: "Sullo stesso divano scegli **Sullo stesso telefono** e passatevelo una volta per round. Se siete lontani, scegli **Online**, tocca **Sfida un amico** e **Crea tavolo**, poi manda il link al tuo partner. In entrambi i casi puoi provare anche **Ogni giorno 5**. Per altre idee, guarda i [giochi per coppie](/it/giochi-per-coppie/) e i [giochi di carte per coppie](/it/guide/giochi-di-carte-in-coppia/).",
        },
      ],
    },
  ],
  faq: [
    ["Come posso scoprire quanto conosco il mio partner?", "Fatevi domande con due risposte e indovinate la scelta dell'altro. Meglio questo o quello? di GameLake lo fa per voi: scegliete in due, indovinate in due e alla fine vedete un punteggio."],
    ["Esiste un gioco gratis per scoprire quanto conosci il tuo partner?", "Sì. Meglio questo o quello? su GameLake è gratis, non richiede download né account e funziona su un solo telefono oppure online con un link."],
    ["Quali sono buone domande per scoprire quanto conosci il tuo partner?", "Funzionano meglio le domande con due risposte vicine, come dolce o salato, treno o aereo, pianificare tutto o lasciarsi andare, una festa a sorpresa o una serata tranquilla."],
    ["Possiamo giocare a «quanto mi conosci» a distanza?", "Sì. Scegli **Online**, crea un tavolo e manda il link. Entrambi scegliete e indovinate dal vostro schermo e le risposte compaiono nello stesso momento."],
    ["Qual è un buon punteggio?", "Ogni punteggio va bene. Un punteggio alto vuol dire che vi conoscete bene; uno basso che avete molto di cui parlare. Il gioco non chiama mai un risultato una sconfitta."],
  ],
  related: ["this-or-that-questions", "this-or-that-questions-for-couples", "card-games-for-couples"],
};

export default article;
