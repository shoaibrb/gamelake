import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "come-giocare-indovina-4-parole",
  "source": "how-to-play-word-guess-quad",
  "game": "wordquad",
  "title": "Come giocare a Indovina 4 parole: regole e prime mosse",
  "seoTitle": "Indovina 4 parole: come si gioca, regole e colori | GameLake",
  "description": "Come si gioca a indovinare 4 parole insieme: un tentativo su quattro griglie, 9 tentativi, cosa vogliono dire i colori e la tastiera, e la modalità 8 parole.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "È il classico gioco «indovina la parola», ma con quattro parole insieme. **In un gioco a 4 parole cerchi quattro parole nascoste di 5 lettere nello stesso momento, con 9 tentativi.** Ogni parola che scrivi va su tutte e quattro le griglie e **ogni griglia la colora secondo la sua soluzione**: arancione per il posto giusto, verde acqua per un altro posto in quella parola, scuro se non c'è in quella parola. Una griglia si ferma quando la risolvi; **risolvile tutte e quattro entro 9 tentativi per vincere** (con 8 parole hai 13 tentativi).",
  "sections": [
    {
      "heading": "L'idea",
      "blocks": [
        {
          "type": "p",
          "text": "Indovina 4 parole è un gioco di parole di 5 lettere che si gioca su **quattro griglie insieme** con una sola tastiera. Se hai già giocato a un gioco di parole di cinque lettere, i colori funzionano allo stesso modo; la novità è che ogni tentativo conta su tutte le griglie. Il gioco più famoso di questo tipo è Quordle; su GameLake è gratis, in 8 lingue e ha un enigma del giorno."
        },
        {
          "type": "p",
          "text": "Gioca qui: [Indovina 4 parole](/it/giochi/indovina-4-parole/)."
        }
      ]
    },
    {
      "heading": "Un tentativo, quattro soluzioni",
      "blocks": [
        {
          "type": "p",
          "text": "Mettiamo che le quattro parole nascoste siano TRENO, CREMA, FORTE e SPESA, e che il tuo primo tentativo sia SPORT. Ogni griglia colora SPORT secondo la sua parola:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "TRENO",
            "guesses": [
              "SPORT"
            ]
          },
          "alt": "Griglia 1: SPORT contro TRENO. O, R e T sono verde acqua, S e P sono scure.",
          "caption": "In TRENO, O, R e T ci sono, ma in altri posti."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "SPESA",
            "guesses": [
              "SPORT"
            ]
          },
          "alt": "Griglia 4: SPORT contro SPESA. S e P sono arancioni, le altre lettere scure.",
          "caption": "In SPESA, S e P sono già al posto giusto."
        },
        {
          "type": "p",
          "text": "Tutto il trucco è qui: una parola ti dà quattro serie di indizi, quindi anche un tentativo sbagliato dappertutto ti serve comunque."
        }
      ]
    },
    {
      "heading": "Regole",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Scrivi una parola vera di 5 lettere e premi Invio. Viene controllata nell'elenco delle parole e poi va su ogni griglia ancora aperta.",
            "**Arancione**: lettera giusta, posto giusto. **Verde acqua con un puntino**: la lettera è nella parola di quella griglia, ma in un altro posto. **Scuro**: non c'è nella parola di quella griglia (o non tante volte quante l'hai scritta).",
            "Quando scrivi la parola di una griglia, quella griglia è risolta e si ferma; le altre vanno avanti.",
            "Hai **9 tentativi** per quattro griglie. Risolvile tutte e quattro per vincere.",
            "Nella modalità **8 parole** hai 13 tentativi per otto griglie."
          ]
        }
      ]
    },
    {
      "heading": "Leggere la tastiera",
      "blocks": [
        {
          "type": "p",
          "text": "Ogni tasto della tastiera ha **una piccola macchia per ogni griglia**: in alto a sinistra la griglia 1, in alto a destra la griglia 2, in basso a sinistra la griglia 3 e in basso a destra la griglia 4 (otto macchie nella modalità 8 parole). La macchia mostra cosa ha fatto quella lettera su quella griglia, così con un'occhiata alla E capisci se è arancione su una griglia, verde acqua su un'altra e scura sulle restanti. Le macchie si svuotano quando una griglia è risolta."
        }
      ]
    },
    {
      "heading": "L'enigma del giorno",
      "blocks": [
        {
          "type": "p",
          "text": "La modalità **Ogni giorno** ha quattro parole, le stesse per tutti quelli che giocano nella tua lingua quel giorno. Finiscila per tenere viva la tua serie, poi gioca quante partite di allenamento vuoi con 4 o 8 parole."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quanti tentativi hai in un gioco a 4 parole?",
      "9 tentativi per quattro parole. Nella modalità 8 parole hai 13 tentativi per otto parole."
    ],
    [
      "Ogni tentativo conta su tutte le griglie?",
      "Sì, su tutte le griglie ancora aperte. Quando risolvi una griglia, non riceve più tentativi."
    ],
    [
      "Cosa vogliono dire arancione e verde acqua?",
      "Arancione vuol dire lettera giusta al posto giusto per la parola di quella griglia; verde acqua (con un puntino) vuol dire che la lettera è in quella parola, ma in un altro posto."
    ],
    [
      "Le quattro parole possono avere lettere in comune?",
      "Sì. Le parole sono scelte in modo indipendente, quindi la stessa lettera può essere arancione su una griglia e scura su un'altra."
    ],
    [
      "C'è un enigma nuovo ogni giorno?",
      "Sì: la modalità Ogni giorno ha quattro parole, le stesse per tutti nella tua lingua ogni giorno."
    ]
  ],
  "related": [
    "word-guess-quad-strategy",
    "8-word-guess-tips"
  ]
};

export default article;
