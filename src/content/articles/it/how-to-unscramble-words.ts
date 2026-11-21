import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-unscramble-words",
  slug: "come-trovare-parole-con-le-lettere",
  game: "scramble",
  title: "Come trovare parole con le lettere: 9 trucchi che funzionano",
  seoTitle: "Come trovare parole con le lettere: 9 trucchi | GameLake",
  description:
    "Come riordinare le lettere e trovare la parola: parti da suffissi e gruppi comuni, separa vocali e consonanti, prova la prima lettera e usa il tema.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Per trovare la parola nascosta tra le lettere, **cerca prima i gruppi comuni**: coppie come CH, GL, GN, SC e QU, e terminazioni come -ARE, -ERE, -IRE, -ZIONE, -MENTE e -ONE. Mettili da parte, poi prova le lettere rimaste attorno a questi blocchi, **partendo da una prima lettera probabile**. Separare vocali e consonanti, usare l'indizio o il tema e **riscrivere le lettere in un altro ordine** (o in cerchio) aiutano a far saltare fuori la parola.",
  sections: [
    {
      heading: "1. Isola le terminazioni",
      blocks: [
        {
          type: "p",
          text: "Moltissime parole italiane finiscono in pochi modi. Se vedi le lettere di **-ARE, -ERE, -IRE, -ZIONE, -MENTE o -ONE**, mettile da parte come un blocco unico. Quello che resta è un puzzle molto più corto.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "ALBLARE", highlight: [1, 5, 6], slots: "____ARE" },
          alt: "Le lettere mescolate A L B L A R E su tessere color crema, con A, R ed E evidenziate in giallo. Sotto, la riga della risposta finisce con A R E e ha quattro caselle vuote davanti.",
          caption: "A, R ed E formano -ARE: mettile da parte. Restano A, L, B e L, e nelle quattro caselle davanti trovi BALL: la parola è BALLARE.",
        },
      ],
    },
    {
      heading: "2. Trova le lettere che stanno insieme",
      blocks: [
        {
          type: "p",
          text: "Alcune lettere compaiono quasi sempre in coppia. Riconoscerle riduce di nuovo il puzzle:",
        },
        {
          type: "table",
          head: ["Cerca", "Esempi"],
          rows: [
            ["CH, GH (sempre prima di E o I)", "CHIAVE, CHILO, GHIRO, SPAGHETTI"],
            ["GL, GN, SC", "FIGLIO, LUNGO, GNOMO, SCALA, PESCE"],
            ["QU (la Q è sempre seguita da U)", "QUADRO, QUANDO, ACQUA"],
            ["Doppie", "PALLA, CASSA, PANNA, NONNA"],
            ["Gruppi a inizio parola: BR, CR, ST, PR, TR", "BRACCIO, CRETA, STELLA, PRATO, TRENO"],
          ],
          caption: "Gruppi di lettere molto comuni in italiano.",
        },
      ],
    },
    {
      heading: "3. Indovina la prima lettera",
      blocks: [
        {
          type: "p",
          text: "Una parola si vede molto meglio quando la prima lettera è fissata. Prova ogni consonante all'inizio, una alla volta, e pronuncia ad alta voce l'attacco: «S... ST... STR...». Lettere come Z, Q e H raramente aprono una parola, e un gruppo di tre vocali non apre quasi mai una parola lunga.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "ORBACC", slots: "B_____", highlight: [2] },
          alt: "Le lettere mescolate O R B A C C, con la B evidenziata in giallo. Sotto, la riga della risposta inizia con B e ha cinque caselle vuote.",
          caption: "Prova la B per prima: BR è un attacco comune. Con le altre cinque lettere (R, A, C, C, O) la parola è BRACCO, e le cinque caselle dopo la B si riempiono con R, A, C, C, O. Fissata la prima lettera, il resto si incastra.",
        },
      ],
    },
    {
      heading: "4. Separa vocali e consonanti",
      blocks: [
        {
          type: "p",
          text: "Scrivi le vocali (A, E, I, O, U) su una riga e le consonanti su un'altra. In italiano quasi ogni sillaba finisce in vocale, quindi un'alternanza consonante-vocale-consonante-vocale è un ottimo primo tentativo. Se le vocali sono poche, la parola probabilmente ha gruppi di consonanti come STR o SCR.",
        },
      ],
    },
    {
      heading: "5. Usa l'indizio o il tema",
      blocks: [
        {
          type: "p",
          text: "Il tema è l'aiuto più potente che hai. Se il tema è **Frutta**, elenca a mente qualche frutto e confrontalo con le lettere: LIMONE, MELONE, MANGO... La maggior parte dei puzzle, compreso [Anagrammi su GameLake](/it/giochi/anagrammi/), ti dà un tema proprio per questo motivo.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", theme: "Frutta", tiles: "NOMELI", slots: "LIMONE", solved: false },
          alt: "Il tema Frutta sopra le lettere mescolate N O M E L I. Sotto, la riga della risposta mostra la parola LIMONE, lunga sei lettere.",
          caption: "Con il tema Frutta, NOMELI si risolve in fretta: LIMONE usa esattamente le stesse sei lettere.",
        },
      ],
    },
    {
      heading: "6. Riscrivi le lettere in un altro ordine",
      blocks: [
        {
          type: "p",
          text: "Il cervello si blocca sull'ordine che vede per primo. Riscrivi le lettere **in cerchio**, oppure in ordine alfabetico, oppure al contrario. Nel gioco online premi **Mescola**. Una disposizione nuova spesso fa saltare fuori la parola di colpo.",
        },
      ],
    },
    {
      heading: "7. Conta le lettere",
      blocks: [
        {
          type: "p",
          text: "Se hai trovato una parola ma ti avanza una lettera, non è la risposta giusta. Conta quante lettere hai di ogni tipo, soprattutto le doppie: PALLA vuole due L, CASSA vuole due S e NONNA vuole due N.",
        },
      ],
    },
    {
      heading: "8. Cerca parole più piccole dentro",
      blocks: [
        {
          type: "p",
          text: "Le parole lunghe spesso nascondono parole corte. Cerca piccole parole tra le lettere, come SOLE, FIORE o ARE: in GIRASOLE trovi SOLE, in PORTAFOGLIO trovi PORTA e FOGLIO. Le parole composte sono frequenti nei puzzle a tema.",
        },
      ],
    },
    {
      heading: "9. Allenati un po' ogni giorno",
      blocks: [
        {
          type: "p",
          text: "Si diventa più veloci con la pratica, perché cominci a riconoscere gli schemi di lettere senza pensarci. Un puzzle al giorno è l'abitudine più facile: gli [Anagrammi di GameLake](/it/giochi/anagrammi/) hanno un tema nuovo per tutti ogni giorno. Per allenarti a tema, prova anche i nostri anagrammi di [Natale](/it/guide/anagrammi-di-natale-con-soluzioni/), del [Ringraziamento](/guides/thanksgiving-word-scramble/) e di [Halloween](/guides/halloween-word-scramble/), con le soluzioni.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual è il modo più veloce per riordinare le lettere di una parola?",
      "Isola le terminazioni comuni come -ARE e -ZIONE, individua le coppie come CH e QU, poi prova una prima lettera probabile. Un tema o un indizio restringe subito il campo.",
    ],
    [
      "Le stesse lettere possono formare più di una parola?",
      "Spesso sì: per esempio ROMA e AMOR, oppure SALE e LESA. Negli Anagrammi di GameLake vale qualsiasi parola vera della lista che usi esattamente le stesse lettere.",
    ],
    [
      "Riordinare le lettere fa bene al cervello?",
      "È un buon esercizio per ortografia, vocabolario e riconoscimento di schemi, e molte persone usano i giochi di parole come breve allenamento mentale quotidiano.",
    ],
    [
      "Con quali lettere iniziano più spesso le parole?",
      "In italiano le iniziali più comuni sono C, S, P e A. Z, Q e H sono rare a inizio parola, e la Q è sempre seguita da U.",
    ],
  ],
  related: ["christmas-word-scramble", "halloween-word-scramble", "best-starting-words", "how-to-find-words-in-a-word-search"],
};

export default article;
