import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "indovina-8-parole-consigli",
  "source": "8-word-guess-tips",
  "game": "wordquad",
  "title": "Indovina 8 parole: come risolverne 8 in 13 tentativi",
  "seoTitle": "Indovina 8 parole: risolvile in 13 tentativi | GameLake",
  "description": "Consigli per il gioco a 8 parole: perché tre aperture funzionano, come scegliere la griglia successiva, usare le macchie della tastiera e risparmiare tentativi.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Per risolvere 8 parole in 13 tentativi, apri con tre parole che coprono le lettere più comuni (per esempio SPORT, CLIMA e FUNGE), poi risolvi una griglia per tentativo.** Così ti restano 10 tentativi per otto griglie, quindi puoi sprecarne solo due. Scegli sempre come prossima la griglia con meno soluzioni possibili e fai in modo che ogni tentativo sia una vera candidata per una griglia.",
  "sections": [
    {
      "heading": "La sfida",
      "blocks": [
        {
          "type": "p",
          "text": "Nella modalità **8 parole** di [Indovina 4 parole](/it/giochi/indovina-4-parole/) hai **13 tentativi per otto griglie**. Ogni tentativo va su tutte le otto griglie ancora aperte. Il gioco più famoso di questo tipo è Octordle; colori e regole sono gli stessi del gioco a 4 parole."
        }
      ]
    },
    {
      "heading": "1. Tre aperture, nessuna ripetizione",
      "blocks": [
        {
          "type": "p",
          "text": "Usa tre parole con quindici lettere comuni diverse, come **SPORT, CLIMA e FUNGE**. Con otto griglie ogni tentativo di esplorazione vale otto volte tanto, e tre aperture di solito ti mostrano la maggior parte delle lettere di ogni parola."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "FORTE",
            "guesses": [
              "SPORT",
              "CLIMA",
              "FUNGE"
            ]
          },
          "alt": "Aperture sulla griglia FORTE: O, R e T verde acqua da SPORT, CLIMA tutta scura, F ed E arancioni da FUNGE.",
          "caption": "In FORTE le tre aperture trovano la F al posto 1 e la E al posto 5 e mostrano O, R e T da qualche altra parte."
        }
      ]
    },
    {
      "heading": "2. Una griglia per tentativo",
      "blocks": [
        {
          "type": "p",
          "text": "Dopo le aperture hai 10 tentativi per otto griglie. Cerca di **risolvere una griglia a ogni tentativo**: scegli la griglia con meno parole rimaste e scrivine una. Anche se è sbagliata, i nuovi colori aiutano quella griglia e le altre."
        }
      ]
    },
    {
      "heading": "3. Usa le macchie",
      "blocks": [
        {
          "type": "p",
          "text": "Sulla tastiera a 8 parole ogni tasto ha otto piccole macchie, una per griglia, in due file da quattro. Guarda un tasto prima di usarlo: una lettera scura sulla maggior parte delle griglie vale la pena di scriverla solo dove è arancione o verde acqua."
        }
      ]
    },
    {
      "heading": "4. Tieni due tentativi di scorta",
      "blocks": [
        {
          "type": "p",
          "text": "Cerca di arrivare alle ultime tre griglie con almeno quattro tentativi rimasti. Se due griglie sono ridotte a due parole ciascuna, prova la parola che può aiutare anche l'altra griglia."
        }
      ]
    },
    {
      "heading": "5. Fatti aiutare da Hops",
      "blocks": [
        {
          "type": "p",
          "text": "Sei bloccato? Premi **Insegnami**: Hops evidenzia la griglia più vicina alla soluzione e ti suggerisce una parola che rispetta tutti gli indizi di quella griglia."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quanti tentativi hai per 8 parole?",
      "13 tentativi. Una griglia si ferma appena la risolvi."
    ],
    [
      "Qual è un buon inizio per 8 parole?",
      "Tre aperture con quindici lettere comuni diverse, come SPORT, CLIMA e FUNGE."
    ],
    [
      "Come scelgo quale griglia risolvere dopo?",
      "Scegli quella con meno parole possibili rimaste, di solito quella con più tessere arancioni."
    ],
    [
      "Con 8 parole è più difficile che con 4?",
      "Sì: 13 tentativi per otto griglie lasciano circa due tentativi di scorta, mentre 9 tentativi per quattro griglie ne lasciano circa tre."
    ],
    [
      "C'è un enigma del giorno a 8 parole?",
      "La modalità Ogni giorno ha quattro parole; 8 parole è una modalità di allenamento che puoi giocare tutte le volte che vuoi."
    ]
  ],
  "related": [
    "how-to-play-word-guess-quad",
    "word-guess-quad-strategy"
  ]
};

export default article;
