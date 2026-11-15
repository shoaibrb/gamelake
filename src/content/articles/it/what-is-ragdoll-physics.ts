import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-ragdoll-physics",
  "slug": "fisica-ragdoll",
  "game": "stickragdoll",
  "title": "Fisica ragdoll: cos'è e come la usano i giochi",
  "seoTitle": "Cos'è la fisica ragdoll e come funziona | GameLake",
  "description": "La fisica ragdoll fa cadere e rotolare i personaggi come bambole di pezza. Cos'è, come funziona (punti uniti da bastoncini), la storia e perché fa ridere.",
  "answer": "La **fisica ragdoll** anima i personaggi con una simulazione fisica invece che con animazioni fatte a mano: il corpo è un insieme di **punti (articolazioni) uniti da bastoncini (ossa)** e, quando viene colpito, cade, si piega e rotola come una bambola di pezza. Si usa per cadute e K.O. in molti giochi, tra cui il gioco di combattimento con stickman [Ragdoll Ruckus](/it/giochi/gioco-di-combattimento-stickman/).",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Cos'è la fisica ragdoll",
      "blocks": [
        {
          "type": "p",
          "text": "Di solito un personaggio si muove con animazioni preparate prima. Con la fisica ragdoll, invece, il computer simula il corpo come una bambola snodata con gravità e urti, quindi ogni caduta è diversa: le braccia ciondolano, le gambe si piegano e il corpo scivola a terra a seconda di come è stato colpito. È nata per mostrare i personaggi messi K.O. e oggi si usa per inciampi, proiezioni e giochi interi basati su corpi molli."
        }
      ]
    },
    {
      "heading": "2. Come funziona: punti e bastoncini",
      "blocks": [
        {
          "type": "p",
          "text": "Una ragdoll semplice è uno scheletro di punti uniti da bastoncini di lunghezza fissa. A ogni passo del gioco:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Kuro",
                "b": null,
                "steps": [
                  {
                    "s": 0.2
                  }
                ],
                "skeleton": true,
                "tag": "1",
                "label": "Lo scheletro"
              },
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  },
                  {
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3,
                    "ghost": true
                  },
                  {
                    "s": 0.15,
                    "ghost": true
                  },
                  {
                    "s": 0.15
                  }
                ],
                "tag": "2",
                "label": "Ragdoll in proiezione"
              }
            ]
          },
          "alt": "Due immagini da Ragdoll Ruckus. 1: Kuro con lo scheletro disegnato sopra in verde lime: 11 articolazioni (testa, collo, bacino, gomiti, mani, ginocchia, piedi) unite da 10 bastoncini. 2: Juno proietta Ronin e delle scie mostrano il suo corpo che rotola molle in aria.",
          "caption": "I lottatori di Ragdoll Ruckus sono 11 punti e 10 bastoncini; in una proiezione o un K.O. diventano ragdoll completa."
        },
        {
          "type": "ol",
          "items": [
            "**Muovi ogni punto.** Ogni punto mantiene la velocità che aveva e la gravità lo tira giù (si chiama integrazione di Verlet).",
            "**Correggi i bastoncini.** I punti troppo lontani o troppo vicini vengono riportati alla distanza giusta, più volte, così il corpo resta unito.",
            "**Urta il mondo.** I punti finiti nel pavimento o in un muro vengono spinti fuori, con un po' di attrito.",
            "**Disegna.** La forma del personaggio viene disegnata intorno ai punti."
          ]
        }
      ]
    },
    {
      "heading": "3. Un po' di storia",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Anno",
            "Tappa"
          ],
          "rows": [
            [
              "1998",
              "Jurassic Park: Trespasser è spesso indicato come il primo gioco con fisica ragdoll"
            ],
            [
              "2000",
              "Hitman: Codename 47 usa punti e bastoncini con l'integrazione di Verlet"
            ],
            [
              "2001",
              "Thomas Jakobsen spiega la tecnica nel suo intervento «Advanced Character Physics»"
            ],
            [
              "Anni 2000",
              "I motori fisici rendono la ragdoll lo standard per i K.O. nei giochi d'azione"
            ],
            [
              "2008",
              "Animazione e fisica si fondono: i personaggi provano ad attutire la caduta («ragdoll attive»)"
            ],
            [
              "Oggi",
              "Interi giochi si basano su ragdoll molli e buffe, dai combattimenti tra stickman ai party game"
            ]
          ]
        }
      ]
    },
    {
      "heading": "4. Le ragdoll in Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "[Ragdoll Ruckus](/it/giochi/gioco-di-combattimento-stickman/) mescola i due tipi di movimento:"
        },
        {
          "type": "ul",
          "items": [
            "**Le mosse hanno pose.** Mani e piedi vengono posizionati per ogni pugno o calcio e ginocchia e gomiti si calcolano da soli, così gli attacchi sono rapidi e chiari.",
            "**Gli impatti sono fisica.** Contraccolpi, rimbalzi sul muro e proiezioni spingono i punti, quindi nessuna caduta è uguale a un'altra.",
            "**K.O. e proiezioni sono ragdoll completa.** Gli 11 punti e i 10 bastoncini vengono simulati 120 volte al secondo, con cinque passate per passo, finché il corpo si ferma."
          ]
        }
      ]
    },
    {
      "heading": "5. Perché le ragdoll fanno così ridere",
      "blocks": [
        {
          "type": "p",
          "text": "Le ragdoll sono imprevedibili: lo stesso colpo può far fare la ruota a un corpo o piegarlo a metà. Questa sorpresa, più un contraccolpo esagerato, spiega il successo dei giochi di stickman ragdoll. Provalo tu: scaglia qualcuno contro un muro in [Ragdoll Ruckus](/it/giochi/gioco-di-combattimento-stickman/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Cosa significa ragdoll nei videogiochi?",
      "Una ragdoll è un personaggio il cui corpo è mosso da una simulazione fisica invece che da un'animazione: quando cade o va K.O. diventa molle e rotola come una bambola di pezza."
    ],
    [
      "Qual è stato il primo gioco con la fisica ragdoll?",
      "Le ragdoll sono arrivate alla fine degli anni '90: un'avventura con dinosauri del 1998 viene spesso indicata come la prima, e un gioco stealth del 2000 ha reso popolare il metodo dei punti e bastoncini. Sono entrambi nella tabella della storia."
    ],
    [
      "Cos'è una ragdoll attiva?",
      "Una ragdoll ancora guidata dalla fisica che però prova anche a muoversi da sola, per esempio a restare in equilibrio o a mettere avanti le braccia cadendo."
    ],
    [
      "Ragdoll Ruckus è gratis?",
      "Sì. Gioca gratis nel browser su telefono, tablet o computer, senza download e senza account."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-a-parry",
    "what-is-drifting"
  ]
};

export default article;
