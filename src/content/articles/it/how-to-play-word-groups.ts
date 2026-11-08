import type { TranslatedArticle } from "../types";

const BOARD = [
  "STELLA", "LUMACA", "KIWI", "TORSO",
  "COCCO", "SPADA", "CASINO", "MANGO",
  "UOVO", "CILIEGIA", "PALLA", "GRANATA",
  "LIMONE", "TARTARUGA", "CANESTRO", "GATTO",
];

const article: TranslatedArticle = {
  slug: "come-si-gioca-a-gruppi-di-parole",
  source: "how-to-play-word-groups",
  game: "groups",
  title: "Come si gioca a Gruppi di parole: le regole del puzzle di connessioni",
  seoTitle: "Come si gioca a Gruppi di parole: regole | GameLake",
  description:
    "Come si gioca a un puzzle di connessioni tra parole: 16 parole, quattro gruppi nascosti da quattro, quattro errori. Regole, colori e un esempio.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "In un puzzle di gruppi di parole hai **16 parole che nascondono quattro gruppi da quattro**. Scegli quattro parole che secondo te hanno qualcosa in comune e confermale: se hai ragione, si bloccano insieme in un gruppo colorato; se sbagli, perdi uno dei tuoi **quattro errori**. Trova tutti e quattro i gruppi prima di finire gli errori e hai vinto. Alcune parole sembrano adatte a più gruppi, quindi il trucco è capire a quale appartengono davvero.",
  sections: [
    {
      heading: "La tabella di gioco",
      blocks: [
        {
          type: "p",
          text: "Ogni puzzle inizia con sedici parole in una griglia 4 × 4, in ordine casuale. Tra loro si nascondono esattamente **quattro gruppi da quattro**. Un gruppo può essere una categoria semplice (frutta), una descrizione (cose con il guscio), una parola che completa uno spazio (PESCE___) o un gioco di parole (parole che nascondono un animale). Il puzzle è diventato famoso con Connections del New York Times; [Gruppi di parole](/it/giochi/gruppi-di-parole/) su GameLake è la nostra versione, con tabelle scritte in sei lingue.",
        },
        {
          type: "diagram",
          diagram: { kind: "groups", words: BOARD, mistakes: 0 },
          alt: "Una tabella 4 per 4 di tessere color crema con le parole: STELLA, LUMACA, KIWI, TORSO, COCCO, SPADA, CASINO, MANGO, UOVO, CILIEGIA, PALLA, GRANATA, LIMONE, TARTARUGA, CANESTRO, GATTO. Sotto, quattro ninfee verdi indicano quattro errori ancora disponibili.",
          caption: "Sedici parole, quattro gruppi. Le ninfee qui sotto sono i tuoi quattro errori.",
        },
      ],
    },
    {
      heading: "Come si gioca",
      blocks: [
        {
          type: "ol",
          items: [
            "Guarda le sedici parole e cerca quattro parole che sembrano avere qualcosa in comune.",
            "**Tocca le quattro parole**, poi premi **Conferma**.",
            "Se tutte e quattro stanno insieme, diventano una **barra colorata** con il nome del gruppo e lasciano la tabella.",
            "Altrimenti perdi uno dei tuoi **quattro errori**. Se tre delle quattro parole erano giuste, ti viene detto che **ti manca una parola**.",
            "Vai avanti finché non hai trovato tutti e quattro i gruppi (hai vinto) o hai finito gli errori (la partita finisce e vengono mostrate le soluzioni).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["LUMACA", "KIWI", "TORSO", "COCCO", "CASINO", "MANGO", "UOVO", "CILIEGIA", "GRANATA", "LIMONE", "TARTARUGA", "CANESTRO"],
            solved: [{ name: "PESCE___", level: 3, words: ["STELLA", "SPADA", "PALLA", "GATTO"] }],
            picked: ["KIWI", "MANGO", "CILIEGIA", "LIMONE"],
            mistakes: 0,
          },
          alt: "La tabella dopo aver trovato un gruppo: una barra arancione con PESCE___ e le parole STELLA, SPADA, PALLA, GATTO. Sotto restano dodici parole, con KIWI, MANGO, CILIEGIA e LIMONE selezionate in verde lime.",
          caption: "PESCE STELLA, PESCE SPADA, PESCE PALLA, PESCE GATTO: trovato. Ora sono selezionati quattro frutti, ma anche COCCO è un frutto…",
        },
      ],
    },
    {
      heading: "I quattro colori",
      blocks: [
        {
          type: "p",
          text: "I gruppi hanno quattro livelli di difficoltà, ognuno con il suo colore. Su GameLake sono:",
        },
        {
          type: "table",
          head: ["Colore", "Livello", "Esempio"],
          rows: [
            ["Lime", "Categoria semplice", "Frutta: KIWI, MANGO, CILIEGIA, LIMONE"],
            ["Turchese", "Cose che…", "Cose con il guscio: UOVO, LUMACA, TARTARUGA, COCCO"],
            ["Arancione", "Completa lo spazio", "PESCE___: STELLA, SPADA, PALLA, GATTO"],
            ["Viola", "Gioco di parole", "Animali nascosti: GRANATA, TORSO, CANESTRO, CASINO"],
          ],
          caption: "Le soluzioni della tabella d'esempio qui sopra.",
        },
        {
          type: "p",
          text: "Le tabelle Facile usano i primi due livelli, quelle Medio hanno un gruppo per ciascun livello e quelle Difficile puntano sui gruppi arancioni e viola.",
        },
      ],
    },
    {
      heading: "Falsi indizi: parole che stanno bene in due gruppi",
      blocks: [
        {
          type: "p",
          text: "Il puzzle è difficile perché alcune parole **stanno bene in più di un gruppo**. Nell'esempio ci sono cinque frutti (KIWI, MANGO, CILIEGIA, LIMONE e COCCO), ma solo quattro possono formare il gruppo della frutta. Anche COCCO ha un guscio, e il gruppo del guscio ne ha bisogno, perché senza di lui ci sono solo tre cose con il guscio. Quindi il gruppo della frutta è formato dagli altri quattro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["LUMACA", "TORSO", "COCCO", "CASINO", "UOVO", "GRANATA", "TARTARUGA", "CANESTRO"],
            solved: [
              { name: "PESCE___", level: 3, words: ["STELLA", "SPADA", "PALLA", "GATTO"] },
              { name: "Frutta", level: 1, words: ["KIWI", "MANGO", "CILIEGIA", "LIMONE"] },
            ],
            warn: ["COCCO"],
            mistakes: 0,
          },
          alt: "Due gruppi risolti: PESCE___ in arancione e Frutta in lime. Restano otto parole: LUMACA, TORSO, COCCO, CASINO, UOVO, GRANATA, TARTARUGA, CANESTRO, con COCCO evidenziato da un contorno arancione.",
          caption: "COCCO era il falso indizio: ha un guscio, quindi sta con UOVO, LUMACA e TARTARUGA. Restano TORSO, CASINO, GRANATA e CANESTRO: dentro nascondono ORSO, ASINO, RANA e CANE.",
        },
        {
          type: "p",
          text: "Ogni tabella di GameLake è controllata per avere **un solo modo** di dividere le sedici parole in quattro gruppi, quindi ragionando con attenzione puoi sempre dimostrare la soluzione prima di confermare.",
        },
      ],
    },
    {
      heading: "Un aiuto quando sei bloccato",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mescola** sposta le parole. Una disposizione nuova spesso fa saltare all'occhio un legame che ti era sfuggito.",
            "**Insegnami** fa dire a Hops qual è il gruppo più facile rimasto e ti dà una delle sue parole.",
            "La tabella **Ogni giorno** è uguale per tutti, e puoi condividere il risultato con quadratini colorati senza rovinare la sorpresa.",
            "**Sfida un amico** sulla stessa tabella mandandogli un link.",
          ],
        },
        {
          type: "p",
          text: "Per le tecniche che risolvono le tabelle più difficili, leggi la nostra [guida alla strategia di Gruppi di parole](/it/guide/strategia-gruppi-di-parole/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quanti errori puoi fare a Gruppi di parole?",
      "Quattro. Ogni tentativo sbagliato costa una ninfea e la partita finisce quando sono finite tutte e quattro.",
    ],
    [
      "Cosa significa «ti manca una parola»?",
      "Tre delle quattro parole che hai scelto appartengono allo stesso gruppo. Cambia una parola e riprova.",
    ],
    [
      "Una parola può appartenere a due gruppi?",
      "Una parola può sembrare adatta a due gruppi, ma nella soluzione appartiene a uno solo. Quelle parole sono i falsi indizi.",
    ],
    [
      "Cosa significano i colori?",
      "Indicano la difficoltà: lime è una categoria semplice, turchese è «cose che…», arancione è un completamento dello spazio e viola è un gioco di parole.",
    ],
    [
      "Esiste un puzzle Gruppi di parole giornaliero?",
      "Sì. Ogni giorno esce una nuova tabella Ogni giorno, uguale per tutti, e puoi condividere il risultato senza svelare le soluzioni.",
    ],
  ],
  related: ["word-groups-strategy", "how-to-unscramble-words", "best-starting-words", "how-to-do-a-crossword-puzzle"],
};

export default article;
