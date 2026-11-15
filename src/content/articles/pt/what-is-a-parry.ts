import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-parry",
  "slug": "o-que-e-parry",
  "game": "stickragdoll",
  "title": "O que é parry? Como defender e aparar em jogos de luta",
  "seoTitle": "O que é parry? Defender ou aparar em lutas | GameLake",
  "description": "Parry é uma defesa no momento exato que para o golpe e deixa o atacante aberto. Como funciona, defender ou aparar, defesa baixa e por que o agarrão vence.",
  "answer": "**Parry** (aparar) é uma defesa no momento exato: em vez de só segurar o golpe como numa defesa, você o recebe na hora certa, o ataque é desviado e **o atacante fica aberto**. Em [Ragdoll Ruckus](/pt/jogos/jogo-de-luta-stickman/) você apara **tocando para trás bem na hora do golpe**; segurar para trás é uma defesa comum.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Defender ou aparar",
      "blocks": [
        {
          "type": "p",
          "text": "Os dois param o dano. A diferença está no momento e no que acontece depois:"
        },
        {
          "type": "table",
          "head": [
            "",
            "Defender",
            "Parry"
          ],
          "rows": [
            [
              "Como",
              "Segure para trás antes do golpe",
              "Toque para trás bem na hora do golpe"
            ],
            [
              "Momento",
              "Fácil: a qualquer hora antes",
              "Difícil: uma janela curta"
            ],
            [
              "Dano",
              "Quase nenhum",
              "Nenhum"
            ],
            [
              "Depois",
              "Os dois ficam prontos de novo",
              "O atacante fica atordoado: revide"
            ],
            [
              "Risco",
              "Um agarrão passa direto",
              "Errou a hora, levou o golpe"
            ]
          ]
        }
      ]
    },
    {
      "heading": "2. Como defender e aparar em Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "A defesa funciona igual para todos os lutadores. Aqui, Syla contra Volt:"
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
                "label": "Trás: defender"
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
                "label": "Toque no golpe: aparar"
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
                "label": "Agachado + trás"
              }
            ]
          },
          "alt": "Três imagens do jogo. Syla defende em pé o soco de Volt; depois toca para trás bem na hora e aparece APARADO! enquanto Volt cambaleia; depois ela agacha e defende o chute baixo dele.",
          "caption": "Defender, aparar e defesa baixa, com os golpes do próprio jogo."
        },
        {
          "type": "ol",
          "items": [
            "**Defender:** segure para trás, longe do rival, antes de o golpe chegar. No celular, empurre o direcional para trás.",
            "**Parry:** solte e toque para trás bem na hora do golpe. Olhe o começo do movimento, não o fim.",
            "**Defesa baixa:** agache e segure para trás. Em pé você não para chutes baixos nem rasteiras.",
            "**Castigue:** depois do parry o rival fica atordoado um instante, então revide na hora com uma sequência de socos ou um lançamento."
          ]
        }
      ]
    },
    {
      "heading": "3. Por que o agarrão vence a defesa",
      "blocks": [
        {
          "type": "p",
          "text": "O agarrão passa pela defesa e pelo parry, então defender o tempo todo é uma armadilha. Se te agarrarem, aperte Agarrar rápido para escapar. Se o rival só defende, agarre você."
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
                "label": "Agarrar"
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
                "label": "Arremesso"
              }
            ]
          },
          "alt": "Duas imagens do jogo. Juno agarra Ronin enquanto ele defende e dá uma gravata; depois arremessa e Ronin sai rolando pelo ar.",
          "caption": "O agarrão vence a defesa: gravata e arremesso."
        }
      ]
    },
    {
      "heading": "4. Dicas para aparar",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Aprenda o último golpe.** As sequências terminam num golpe lento e grande (o gancho, o chute giratório). Defenda os rápidos do começo e apare esse.",
            "**Não chute.** Um toque cedo demais é só uma defesa curta; tarde demais, você leva o golpe.",
            "**Metal também apara.** Com uma frigideira na mão, um golpe na hora faz CLANG! e desvia o ataque.",
            "**Coisas arremessadas.** Um guarda-chuva aberto bloqueia tudo o que jogam em você."
          ]
        },
        {
          "type": "tip",
          "text": "Ligue **Dicas do treinador** em [Ragdoll Ruckus](/pt/jogos/jogo-de-luta-stickman/) e um aviso na luta diz quando defender e quando dar rasteira ou agarrar."
        }
      ]
    }
  ],
  "faq": [
    [
      "O que significa parry nos jogos de luta?",
      "Parry é uma defesa no momento exato que desvia um ataque e deixa o atacante aberto por um instante para o contra-ataque. É mais arriscado que defender, mas premia o bom tempo."
    ],
    [
      "Qual a diferença entre defender e aparar?",
      "A defesa é segurada antes do golpe e para quase todo o dano; o parry é feito no instante do golpe, para tudo e atordoa o atacante."
    ],
    [
      "Dá para aparar tudo?",
      "Em Ragdoll Ruckus você apara socos, chutes e golpes com armas, mas não agarrões. Ataques baixos se defendem ou aparam agachado."
    ],
    [
      "Parry é o mesmo que contra-ataque?",
      "Não exatamente. O parry desvia o ataque; o contra-ataque é o golpe que você dá depois, enquanto o rival está aberto."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-ragdoll-physics",
    "ping-pong-tips"
  ]
};

export default article;
