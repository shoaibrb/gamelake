import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "ragdoll-fight-tips",
  "slug": "consigli-combattimento-ragdoll",
  "game": "stickragdoll",
  "title": "Consigli per i combattimenti ragdoll: come vincere tra stickman",
  "seoTitle": "Consigli per vincere i combattimenti ragdoll | GameLake",
  "description": "Come vincere i combattimenti ragdoll: para e devia, afferra chi para sempre, concatena pugni e lanci, usa le armi e tieni da parte la Speciale.",
  "answer": "Per vincere un combattimento ragdoll, **prima para e poi rispondi**: tieni indietro per parare, tocca indietro proprio quando arriva il colpo per deviarlo e poi punisci. **Afferra chi continua a parare**, concatena i pugni con un lancio per colpire in aria e **tieni da parte la Speciale** per un'apertura. In [Ragdoll Ruckus](/it/giochi/gioco-di-combattimento-stickman/) vinci l'incontro con 2 round.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Come si vince un combattimento ragdoll",
      "blocks": [
        {
          "type": "p",
          "text": "Ogni incontro di [Ragdoll Ruckus](/it/giochi/gioco-di-combattimento-stickman/) è al meglio di 3 round. Vinci un round per K.O. o con più vita allo scadere dei 60 secondi. Contano tre barre:"
        },
        {
          "type": "ul",
          "items": [
            "**Vita.** Ogni colpo pulito ne toglie un po'; i colpi parati quasi niente.",
            "**Chi.** Si riempie quando colpisci e quando vieni colpito. Quando brilla, la Speciale è pronta (lo spuntino di Samon richiede due tacche).",
            "**Round.** Due round vincono l'incontro: se a fine round sei molto avanti, difendi il vantaggio parando fino allo scadere."
          ]
        }
      ]
    },
    {
      "heading": "2. Le combo: pugno, lancio e colpi in aria",
      "blocks": [
        {
          "type": "p",
          "text": "Pugno più volte fa jab, jab, diretto e montante; il montante lo solleva. Calcio chiude qualsiasi serie con un calcio girato che lo fa rimbalzare sul muro. Lancia lo spedisce in alto, così salti dietro di lui e continui a colpirlo in aria."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "street",
            "cols": 3,
            "panels": [
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.25,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Pugno ×4"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.35
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Lancia"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  },
                  {
                    "a": [
                      "up"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.12
                  }
                ],
                "words": true,
                "tag": "3",
                "label": "Saltagli dietro"
              }
            ]
          },
          "alt": "Tre immagini dal gioco. 1: Script tira quattro pugni di fila, con scie che mostrano ogni passo, e Trickster arretra. 2: il lancio di Script manda Trickster in aria. 3: Script gli salta dietro per colpirlo di nuovo in aria.",
          "caption": "Una combo base: pugno, pugno, pugno, lancio, poi saltagli dietro e continua a colpire."
        },
        {
          "type": "ul",
          "items": [
            "**Inizia con un jab.** È il colpo più veloce e la serie continua da sola finché premi Pugno.",
            "**Chiudi con Calcio vicino a un muro.** Il calcio girato lo fa rimbalzare e tornare verso di te.",
            "**Lancialo quando è vicino e stordito.** In aria non può parare: entra tutto."
          ]
        }
      ]
    },
    {
      "heading": "3. Parata, deviazione e parata bassa",
      "blocks": [
        {
          "type": "p",
          "text": "Tieni indietro (lontano dall'avversario) per parare. Se tocchi indietro proprio quando arriva il colpo, lo **devii** (parry): resta stordito e scoperto. Abbassati e tieni indietro per parare i calci bassi; in piedi passano."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "dusk",
            "cols": 3,
            "panels": [
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.06
                  }
                ],
                "words": true,
                "label": "Indietro: parata"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "punch"
                    ],
                    "s": 0.04
                  },
                  {
                    "a": [
                      "back"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.06
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Tocco sul colpo: parry"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down",
                      "kick"
                    ],
                    "s": 0.12
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.1
                  }
                ],
                "words": true,
                "label": "Abbassato + indietro"
              }
            ]
          },
          "alt": "Tre immagini dal gioco. Syla para in piedi il pugno di Volt; poi tocca indietro proprio quando arriva e compare DEVIATO! mentre Volt barcolla; poi si abbassa e para il suo calcio basso.",
          "caption": "Parata, deviazione e parata bassa, con le mosse del gioco."
        },
        {
          "type": "tip",
          "text": "Quasi ogni serie finisce con un colpo grosso e lento che si vede arrivare. Para i primi colpi, devia l'ultimo e rispondi mentre è stordito."
        }
      ]
    },
    {
      "heading": "4. Afferra chi para troppo",
      "blocks": [
        {
          "type": "p",
          "text": "Una presa supera la parata. Avvicinati e premi Afferra: presa al collo, ginocchiata e proiezione dalla parte in cui guardi. Se ti afferrano, premi Afferra in fretta per liberarti. La presa però parte lenta: non tentarla contro chi sta colpendo."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "garden",
            "cols": 2,
            "panels": [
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
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Afferra"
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
                    "s": 0.35,
                    "ghost": true
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Proiezione"
              }
            ]
          },
          "alt": "Due immagini dal gioco. Juno afferra Ronin mentre para e lo tiene in una presa al collo; poi lo proietta e lui vola via rotolando.",
          "caption": "La presa batte la parata: presa al collo, poi proiezione."
        }
      ]
    },
    {
      "heading": "5. Usa le armi",
      "blocks": [
        {
          "type": "p",
          "text": "Con le armi attive, ogni tanto ne cade una nello scenario. Mettiti sopra e premi Afferra per prenderla, Pugno o Calcio per colpire e di nuovo Afferra per lanciarla. Ognuna si rompe dopo qualche colpo: lanciala quando è quasi finita."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Ronin",
                "b": "Script",
                "gap": 130,
                "weapon": "bat",
                "steps": [
                  {
                    "a": [
                      "kick"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  }
                ],
                "words": true,
                "label": "Mazza"
              },
              {
                "a": "Script",
                "b": "Volt",
                "gap": 130,
                "weapon": "pan",
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Padella"
              }
            ]
          },
          "alt": "Due immagini dal gioco alla Porta della Luna di Sangue. Ronin colpisce Script con una mazza da baseball; Script colpisce Volt con una padella e compare BONK!",
          "caption": "Le armi colpiscono più forte dei pugni, ma si consumano."
        },
        {
          "type": "table",
          "head": [
            "Arma",
            "A cosa serve"
          ],
          "rows": [
            [
              "Mazza da baseball",
              "Con Calcio è un fuoricampo che lo fa rimbalzare sul muro"
            ],
            [
              "Padella",
              "Lo stordisce; una padella di metallo può anche deviare"
            ],
            [
              "Nunchaku",
              "Colpi piccoli e rapidissimi"
            ],
            [
              "Pollo di gomma",
              "Fa poco male, ma lo fa volare"
            ],
            [
              "Sedia pieghevole",
              "Un colpo enorme, poi si rompe"
            ],
            [
              "Banana",
              "Colpendo lasci la buccia davanti a lui perché scivoli (Samon invece la mangia)"
            ],
            [
              "Cono stradale",
              "Bonk, e può finirgli in testa (Vicolo)"
            ],
            [
              "Ombrello",
              "Aperto ferma ciò che ti lanciano e ti fa scendere planando (Vicolo)"
            ],
            [
              "Rastrello",
              "Lunga portata; chi ne pesta uno a terra lo prende in faccia (Casa del Tè)"
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Conosci la Speciale del tuo lottatore",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Lottatore",
            "Speciale",
            "Come usarla"
          ],
          "rows": [
            [
              "Script",
              "Picco di Lag",
              "Si blocca, si teletrasporta e il taglio arriva in ritardo: usala da vicino"
            ],
            [
              "Trickster",
              "Trucco del Cappello",
              "Il cappello rimpicciolisce l'avversario, che non può attaccare"
            ],
            [
              "Syla",
              "Pace Interiore",
              "Cura Syla e fa sedere l'altro"
            ],
            [
              "Samon",
              "Pausa Merenda",
              "Si cura mangiando; chi lo colpisce mentre mangia si becca una panciata a danno doppio"
            ],
            [
              "Kuro",
              "Numero della Sparizione",
              "Una lunga combo di magia assurda"
            ],
            [
              "Volt",
              "Richiamo del Tuono",
              "Tre fulmini cadono dov'eri: continua a muoverti"
            ],
            [
              "Ronin",
              "Palmo del Tuono",
              "Un enorme colpo di palmo"
            ],
            [
              "Juno",
              "Zanna Ascendente",
              "Un montante veloce verso l'alto"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Allenati con i **Consigli del coach**: un consiglio sul combattimento ti dice quando parare, fare lo sgambetto, afferrare o usare la Speciale. Poi [gioca a Ragdoll Ruckus](/it/giochi/gioco-di-combattimento-stickman/) in Facile, Medio o Difficile, o sfida un amico online."
        }
      ]
    }
  ],
  "faq": [
    [
      "Come si vince nei giochi di combattimento ragdoll?",
      "Prima para, poi rispondi quando l'avversario manca o si ferma. Afferra chi para, concatena pugni e lanci e tieni la Speciale per un'apertura chiara. In Ragdoll Ruckus vinci con 2 round."
    ],
    [
      "Come si fanno le combo in Ragdoll Ruckus?",
      "Premi Pugno più volte per una serie di quattro colpi che finisce col montante, chiudi le serie con Calcio per farlo rimbalzare sul muro, oppure usa Lancia e saltagli dietro per colpirlo in aria."
    ],
    [
      "Perché non posso attaccare dopo il cappello di Trickster?",
      "Il Trucco del Cappello ti rimpicciolisce per qualche secondo e un lottatore rimpicciolito ha troppa paura per attaccare. Scappa e para finché non torni normale."
    ],
    [
      "Come si fa il parry?",
      "Tocca indietro (lontano dall'avversario) proprio quando arriva il colpo. Tenere premuto para; un tocco al momento giusto devia e stordisce l'avversario."
    ],
    [
      "Posso fare combattimenti ragdoll con un amico?",
      "Sì. In Ragdoll Ruckus scegli Online, poi Sfida un amico e manda il link, o Partita veloce per sfidare chi sta cercando."
    ]
  ],
  "related": [
    "what-is-a-parry",
    "what-is-ragdoll-physics",
    "air-hockey-tips"
  ]
};

export default article;
