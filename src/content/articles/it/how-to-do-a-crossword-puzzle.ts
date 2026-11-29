import type { TranslatedArticle } from "../types";

const mini = ["ORA#", "RAMO", "AMOR", "#ORO"];

const article: TranslatedArticle = {
  source: "how-to-do-a-crossword-puzzle",
  slug: "come-fare-le-parole-crociate",
  game: "crossword",
  title: "Come fare le parole crociate: guida per principianti",
  seoTitle: "Come fare le parole crociate: guida base | GameLake",
  description:
    "Come fare le parole crociate: come funziona lo schema numerato, orizzontali e verticali, i tipi di definizione, le sigle comuni e un metodo passo passo.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per fare le parole crociate, leggi una definizione, conta le caselle della risposta e scrivi una lettera per casella, in **orizzontale** (da sinistra a destra) o in **verticale** (dall'alto in basso) a partire dalla casella numerata. Comincia dalle definizioni di cui sei più sicuro, soprattutto le **frasi da completare** e le parole corte, poi usa le lettere che ottieni per risolvere le definizioni che le incrociano.",
  sections: [
    {
      heading: "Come funziona lo schema delle parole crociate",
      blocks: [
        {
          type: "ul",
          items: [
            "Ogni **casella bianca** contiene una lettera. Le **caselle nere** (o i vuoti) separano le parole.",
            "I **numeri** indicano la prima casella di ogni risposta. L'elenco delle definizioni è diviso in **Orizzontali** e **Verticali**, e ogni definizione inizia con il numero della sua prima casella.",
            "Le risposte **orizzontali** si leggono da sinistra a destra; quelle **verticali** dall'alto in basso. Non vanno mai al contrario né in diagonale.",
            "**La maggior parte delle caselle appartiene a due risposte**, una orizzontale e una verticale. È questo il cuore del gioco: ogni risposta che trovi ti regala lettere nelle risposte che la incrociano.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "crossword",
                rows: mini.map((r) => r.replace(/[A-Z]/g, ".")),
                blocks: true,
              },
              alt: "Uno schema 4 per 4 vuoto con una casella nera nell'angolo in alto a destra e una in quello in basso a sinistra. I numeri 1, 2 e 3 sono sulla prima riga, 4 e 5 sulla seconda, 6 sulla terza e 7 sull'ultima.",
              caption:
                "Lo schema vuoto: un numero segna dove comincia ogni risposta.",
            },
            {
              diagram: { kind: "crossword", rows: mini, blocks: true },
              alt: "Lo stesso schema risolto. Orizzontali: ORA, RAMO, AMOR, ORO. Le colonne si leggono in verticale e incrociano le parole orizzontali.",
              caption:
                "Risolto. Ogni lettera di incrocio appartiene a una risposta orizzontale e a una verticale.",
            },
          ],
        },
        {
          type: "table",
          head: ["Orizzontali", "Verticali"],
          rows: [
            ["**1** Sessanta minuti (3)", "**1** Momento preciso del giorno, sull'orologio (3)"],
            ["**4** Parte dell'albero che regge le foglie (4)", "**2** Sporge dal tronco e fa ombra (4)"],
            ["**6** L'amore, nella poesia (4)", "**3** Lo cantano i poeti, in breve (4)"],
            ["**7** Metallo giallo e prezioso (3)", "**5** Quello delle medaglie ai vincitori (3)"],
          ],
          caption:
            "Esempio di elenco di definizioni. Il numero tra parentesi è la lunghezza della risposta, un'abitudine che aiuta molto a scartare i tentativi sbagliati.",
        },
        {
          type: "p",
          text: "Guarda come funzionano i numeri. Una casella può aprire una risposta orizzontale e una verticale insieme, e allora ha un solo numero per entrambe. I numeri vanno semplicemente in ordine di lettura, da sinistra a destra e dall'alto in basso.",
        },
      ],
    },
    {
      heading: "Un metodo passo passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Leggi tutte le definizioni una volta** senza fermarti. Scrivi subito le risposte che conosci.",
            "**Parti dalle frasi da completare.** Definizioni come \"Il Bel ___\" (Paese) sono la porta d'ingresso più facile.",
            "**Conta le caselle.** La lunghezza elimina la maggior parte dei tentativi sbagliati. Una risposta di cinque lettere a \"Grosso felino a strisce\" è TIGRE, non LEONE.",
            "**Lavora con le lettere che hai.** Passa alle definizioni che incrociano le prime risposte. Una parola con due o tre lettere già messe è molto più facile.",
            "**Scrivi le ipotesi a matita** (se giochi su carta). Se le parole che si incrociano non combaciano, ripensa a una delle due.",
            "**Lascia le definizioni più dure per ultime** e ritornaci. Uno sguardo nuovo e qualche lettera in più spesso le rendono ovvie.",
          ],
        },
      ],
    },
    {
      heading: "I principali tipi di definizione",
      blocks: [
        {
          type: "table",
          head: ["Tipo di definizione", "Esempio", "Risposta"],
          rows: [
            ["Definizione diretta", "Uccello che fa qua qua", "PAPERA"],
            ["Frase da completare", "Il ___ di Natale", "PANETTONE"],
            ["Sigla o abbreviazione", "Dottore, in breve", "DR"],
            ["Plurale", "Minerali da cui si estrae il metallo", "MINERALI"],
            ["Passato", "Correva veloce", "CORREVA"],
            ["Gioco di parole (con ?)", "Ha i tasti ma non apre porte?", "PIANOFORTE"],
            ["Parola straniera", "Amico, a Parigi", "AMI"],
          ],
        },
        {
          type: "p",
          text: "La regola d'oro: **la risposta ha la stessa forma grammaticale della definizione**. Una definizione al plurale ha una risposta al plurale, una al passato ha una risposta al passato, una definizione che è un aggettivo ha come risposta un aggettivo. Se in una frase potresti sostituire la definizione con la risposta, probabilmente hai indovinato.",
        },
      ],
    },
    {
      heading: "I segnali nascosti nella definizione",
      blocks: [
        {
          type: "ul",
          items: [
            "**\"in breve\", \"abbr.\" o \"sigla\"** vuol dire che anche la risposta è abbreviata: \"Via, in breve\" è V.",
            "**Un punto interrogativo** alla fine avvisa di un gioco di parole o di un senso scherzoso. Non prenderlo alla lettera.",
            "**Le virgolette** attorno a una definizione indicano che la risposta è qualcosa che si dice: \"A presto!\" può essere CIAO.",
            "**\"a Parigi\", \"a Madrid\"** e simili chiedono una parola in quella lingua.",
            "**\"ad esempio\" o \"per esempio\"** vuol dire che la definizione è un esempio e la risposta è la categoria: \"Il pettirosso, ad esempio\" è UCCELLO.",
          ],
        },
      ],
    },
    {
      heading: "Le risposte brevi che ogni solutore impara",
      blocks: [
        {
          type: "p",
          text: "Le parole corte piene di vocali fanno comodo a chi crea gli schemi, per questo tornano di continuo. Imparale e gli angoli di molti schemi si risolveranno da soli:",
        },
        {
          type: "table",
          head: ["Definizione", "Risposta"],
          rows: [
            ["Lungo periodo di tempo", "ERA"],
            ["Uccello nero che gracchia", "CORVO"],
            ["Fiume che attraversa Roma", "TEVERE"],
            ["Pianta dal gel lenitivo", "ALOE"],
            ["Lo è il mare calmo", "PIATTO"],
            ["Lettera greca (3 lettere)", "ETA, RHO o PSI"],
            ["In mezzo al mare, senza terra", "ALLARGO"],
            ["Antico dio nordico del tuono", "THOR"],
          ],
        },
      ],
    },
    {
      heading: "Fare il Cruciverba online di GameLake",
      blocks: [
        {
          type: "p",
          text: "Il cruciverba di GameLake è sempre uno schema pieno di 9×9, come quelli che gli appassionati conoscono: ogni casella bianca fa parte di una parola orizzontale e di una verticale, e le definizioni sono dirette o da completare, senza trabocchetti criptici. Ecco come si gioca:",
        },
        {
          type: "diagram",
          diagram: { kind: "crossword", rows: ["#ZOO##TOP", "NOR.##E..", "ENT.#AR..", "TAO#.IR##", "##DA...##", "##OR.#BLU", "..EA#.IAN", "..S##.LTO", "IRA##NEO#"], active: ["4,2", "4,3", "4,4", "4,5", "4,6"], cursor: "4,4", wrong: ["6,2"] },
          alt: "Uno schema di cruciverba 9×9 con caselle nere, riempito in parte. Una parola orizzontale è evidenziata in giallo con la casella vuota successiva in rosa, e una lettera di un'altra parola è rossa con un segno rosso nell'angolo.",
          caption: "Le caselle gialle sono la parola in cui sei e quella rosa è dove va la prossima lettera. Controlla ha segnato una lettera sbagliata: diventa rossa e ha un segno nell'angolo.",
        },
        {
          type: "ul",
          items: [
            "**Tocca una casella e scrivi.** Tocca di nuovo la stessa casella per passare da Orizzontali a Verticali. La definizione attuale compare sopra lo schema, o accanto sul computer.",
            "**Passa da una definizione all'altra** con le frecce accanto alla definizione, o con Tab e Invio sulla tastiera.",
            "**Controlla** segna in rosso le lettere sbagliate senza dare la risposta. Usalo prima di Rivela.",
            "**Rivela** riempie la casella in cui sei, e **Matita** scrive le lettere in grigio finché non sei sicuro.",
            "**Livelli:** Facile, Medio e Difficile usano lo stesso schema pieno di 9×9; nei livelli più difficili cambiano solo le parole, più rare, e le definizioni, più furbe. Il **cruciverba del giorno** è uno schema Medio, uguale per tutti, che cambia a mezzanotte.",
            "**Stelle:** tre se risolvi senza rivelare nulla entro il tempo di riferimento (5:00 su Facile, 8:00 su Medio, 12:00 su Difficile); due con al massimo due rivelazioni entro il doppio di quel tempo.",
            "**Con un amico:** Gioca con un amico ti dà un codice della stanza. In Sfida fate a gara sullo stesso schema; in Insieme riempite uno schema solo, fianco a fianco.",
          ],
        },
        {
          type: "p",
          text: "Le definizioni sono scritte separatamente per ognuna delle dodici lingue di GameLake, quindi il cruciverba in italiano è uno schema a sé, non una traduzione.",
        },
      ],
    },
    {
      heading: "Da dove vengono le parole crociate",
      blocks: [
        {
          type: "p",
          text: "Il primo cruciverba viene di solito attribuito ad **Arthur Wynne**, il cui puzzle a forma di rombo \"Word-Cross\" uscì sul quotidiano New York World il **21 dicembre 1913**. Le parole crociate si diffusero in fretta sui giornali negli anni Venti e da allora sono un'abitudine quotidiana per milioni di persone.",
        },
        {
          type: "p",
          text: "Ti piacciono i giochi di parole? Prova subito i nostri [consigli per trovare parole nascoste](/it/guide/come-trovare-parole-nascoste/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Come si leggono le parole crociate?",
      "Ogni definizione ha un numero che corrisponde a una casella numerata dello schema. Le risposte orizzontali vanno da sinistra a destra a partire da quella casella, quelle verticali dall'alto in basso.",
    ],
    [
      "Da dove deve cominciare un principiante?",
      "Dalle frasi da completare e dalle risposte corte di cui è sicuro. Le loro lettere aiutano poi con le definizioni che le incrociano.",
    ],
    [
      "Cosa significa il punto interrogativo alla fine di una definizione?",
      "Che la definizione è scherzosa: un gioco di parole o un significato inatteso. Non prenderla alla lettera.",
    ],
    [
      "Cosa significa abbr. in una definizione?",
      "Significa abbreviazione: la risposta è una forma accorciata o una sigla. Anche \"in breve\" e \"sigla\" indicano la stessa cosa.",
    ],
    [
      "Su GameLake c'è un cruciverba gratuito ogni giorno?",
      "Sì. Il cruciverba del giorno è gratuito, cambia a mezzanotte ed è uguale per tutti i giocatori. Puoi anche giocare quanti schemi vuoi in Facile, Medio e Difficile.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
