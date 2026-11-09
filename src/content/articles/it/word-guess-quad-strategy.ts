import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "strategia-indovina-4-parole",
  "source": "word-guess-quad-strategy",
  "game": "wordquad",
  "title": "Strategia per Indovina 4 parole: parole iniziali e consigli",
  "seoTitle": "Strategia Indovina 4 parole: le migliori parole iniziali | GameLake",
  "description": "Come vincere a indovinare 4 parole in 9 tentativi: le migliori parole iniziali, quale griglia chiudere prima, come leggere la tastiera e risparmiare tentativi.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Apri con due o tre parole che provano lettere comuni diverse, come SPORT, CLIMA e FUNGE, poi chiudi per prima la griglia con meno soluzioni possibili.** Queste tre aperture provano 15 lettere, cioè le 15 più comuni, su tutte e quattro le griglie insieme. Dopo, fai in modo che ogni tentativo sia una parola che può essere la soluzione di una griglia, così non sprechi nessun tentativo.",
  "sections": [
    {
      "heading": "1. Usa i primi tentativi per le lettere",
      "blocks": [
        {
          "type": "p",
          "text": "Con quattro griglie puoi permetterti più esplorazione che in un gioco a una sola parola. Nell'elenco di parole italiane di GameLake le lettere più comuni sono **O, A, E, R, T, I, C, S, L e N**. **SPORT, CLIMA e FUNGE** le provano tutte e dieci, più P, M, U, G e F, le cinque che vengono subito dopo, senza ripetere nessuna lettera."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "CREMA",
            "guesses": [
              "SPORT",
              "CLIMA",
              "FUNGE"
            ]
          },
          "alt": "Tre aperture sulla griglia CREMA: SPORT mostra la R nella parola, CLIMA trova C, M e A ai posti 1, 4 e 5, FUNGE mostra la E nella parola.",
          "caption": "Dopo tre aperture, la griglia di CREMA ha già C, M e A al loro posto e R ed E da qualche altra parte."
        },
        {
          "type": "p",
          "text": "Due aperture (SPORT, CLIMA) bastano se vuoi tenere più tentativi per risolvere; tre ti danno un quadro chiaro di tutte e quattro le parole già al tentativo 4."
        }
      ]
    },
    {
      "heading": "2. Chiudi prima la griglia più facile",
      "blocks": [
        {
          "type": "p",
          "text": "Dopo le aperture, cerca la griglia con più arancione: quella dove vanno bene ancora solo una o due parole. Risolvila, e le lettere che confermi lì spesso aiutano anche le altre."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "CREMA",
            "guesses": [
              "SPORT",
              "CLIMA",
              "FUNGE",
              "CREMA"
            ]
          },
          "alt": "Il quarto tentativo CREMA risolve quella griglia: tutte e cinque le tessere arancioni.",
          "caption": "Una griglia chiusa in quattro tentativi; restano cinque tentativi per tre griglie."
        }
      ]
    },
    {
      "heading": "3. Ogni tentativo sia una soluzione possibile",
      "blocks": [
        {
          "type": "p",
          "text": "Quando sai già molto, smetti di esplorare. Ogni tentativo dovrebbe essere una parola che **può essere la soluzione di una delle griglie aperte**: se è giusta, risolvi una griglia; se no, colora comunque le altre."
        }
      ]
    },
    {
      "heading": "4. Leggi le macchie della tastiera",
      "blocks": [
        {
          "type": "p",
          "text": "Ogni tasto ha una macchia per griglia. Una lettera scura su tre griglie e verde acqua su una ti dice esattamente quale griglia ne ha bisogno. Prima di ogni tentativo, controlla le macchie delle lettere che vuoi usare."
        }
      ]
    },
    {
      "heading": "5. Pianifica gli ultimi tentativi",
      "blocks": [
        {
          "type": "p",
          "text": "Con 9 tentativi per quattro griglie, cerca di avere ogni griglia ridotta a una sola parola possibile verso il tentativo 6. Se verso la fine due griglie hanno ancora diverse opzioni, risolvi prima quella più sicura: una griglia persa ti fa perdere la partita, qualunque sia."
        }
      ]
    },
    {
      "heading": "6. Allenati con Insegnami",
      "blocks": [
        {
          "type": "p",
          "text": "Premi **Insegnami** e Hops sceglie la griglia aperta con meno parole possibili, ti dice cosa sai di quella griglia e ti suggerisce una parola che rispetta tutti gli indizi. Anche le partite con l'aiuto contano come vittorie."
        }
      ]
    }
  ],
  "faq": [
    [
      "Qual è la migliore parola iniziale per un gioco a 4 parole?",
      "Una parola con cinque lettere comuni diverse, come SPORT, seguita da una parola con cinque nuove lettere comuni, come CLIMA. Una terza apertura come FUNGE completa le 15 lettere più comuni."
    ],
    [
      "Conviene usare tre parole iniziali?",
      "Con quattro griglie è una buona abitudine: ti restano sei tentativi per risolvere quattro parole e conoscerai la maggior parte delle lettere di tutte."
    ],
    [
      "Quale griglia conviene risolvere per prima?",
      "Quella con meno parole possibili rimaste, di solito quella con più tessere arancioni."
    ],
    [
      "Come faccio a non finire i tentativi?",
      "Dopo le aperture, prova solo parole che possono essere la soluzione di una delle griglie aperte e usa le macchie della tastiera per evitare lettere già escluse."
    ],
    [
      "Con 8 parole la strategia è la stessa?",
      "Quasi: apri con tre parole, poi risolvi le griglie una alla volta. Con 13 tentativi per otto griglie hai circa un tentativo di scorta per griglia."
    ]
  ],
  "related": [
    "how-to-play-word-guess-quad",
    "8-word-guess-tips"
  ]
};

export default article;
