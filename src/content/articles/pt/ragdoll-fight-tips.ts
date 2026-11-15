import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "ragdoll-fight-tips",
  "slug": "dicas-lutas-ragdoll",
  "game": "stickragdoll",
  "title": "Dicas de luta ragdoll: como vencer lutas de stickman",
  "seoTitle": "Dicas de luta ragdoll: vença lutas de stickman | GameLake",
  "description": "Como vencer lutas ragdoll: defenda e apare, agarre quem só defende, encadeie socos e lançamentos, use as armas e guarde o Especial. Dicas com imagens.",
  "answer": "Para vencer uma luta ragdoll, **defenda primeiro e revide depois**: segure para trás para defender, toque para trás bem na hora do golpe para aparar e castigue. **Agarre quem só fica defendendo**, encadeie socos com um lançamento para bater no ar e **guarde o Especial** para uma brecha. Em [Ragdoll Ruckus](/pt/jogos/jogo-de-luta-stickman/) você vence a luta ao ganhar 2 rounds.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Como se vence uma luta ragdoll",
      "blocks": [
        {
          "type": "p",
          "text": "Cada luta de [Ragdoll Ruckus](/pt/jogos/jogo-de-luta-stickman/) é melhor de 3 rounds. Você ganha o round com um nocaute ou tendo mais vida quando os 60 segundos acabam. Três medidores importam:"
        },
        {
          "type": "ul",
          "items": [
            "**Vida.** Cada golpe limpo tira um pouco; golpes defendidos quase nada.",
            "**Chi.** Enche quando você bate e apanha. Quando brilhar, o Especial está pronto (o lanche do Samon precisa de duas barras).",
            "**Rounds.** Dois rounds vencem a luta; se estiver bem na frente no fim, proteja a vantagem: defenda e deixe o tempo correr."
          ]
        }
      ]
    },
    {
      "heading": "2. Combos: soco, lançamento e golpes no ar",
      "blocks": [
        {
          "type": "p",
          "text": "Soco várias vezes faz jab, jab, direto e gancho; o gancho levanta o rival. O Chute fecha qualquer sequência com um chute giratório que faz o rival quicar na parede. Lançar joga o rival pro alto para você pular atrás e continuar batendo no ar."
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
                "label": "Soco ×4"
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
                "label": "Lançar"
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
                "label": "Pule atrás"
              }
            ]
          },
          "alt": "Três imagens do jogo. 1: Script dá quatro socos seguidos, com rastros mostrando cada passo, e Trickster recua. 2: o lançamento de Script joga Trickster para o alto. 3: Script pula atrás dele para bater de novo no ar.",
          "caption": "Um combo básico: soco, soco, soco, lançar, e pule atrás para continuar batendo."
        },
        {
          "type": "ul",
          "items": [
            "**Comece com um jab.** É o golpe mais rápido, e a sequência continua sozinha enquanto você aperta Soco.",
            "**Termine com Chute perto da parede.** O chute giratório faz o rival quicar e voltar até você.",
            "**Lance quando ele estiver perto e atordoado.** No ar ele não defende, então todo golpe entra."
          ]
        }
      ]
    },
    {
      "heading": "3. Defender, aparar e defesa baixa",
      "blocks": [
        {
          "type": "p",
          "text": "Segure para trás (longe do rival) para defender. Se tocar para trás bem na hora do golpe, você **apara** (parry): ele fica atordoado e aberto. Agache e segure para trás para defender chutes baixos; em pé você não para esses."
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
          "type": "tip",
          "text": "Quase toda sequência termina num golpe grande e lento que dá para ver chegando. Defenda os primeiros, apare o último e revide enquanto o rival está atordoado."
        }
      ]
    },
    {
      "heading": "4. Agarre quem defende demais",
      "blocks": [
        {
          "type": "p",
          "text": "O agarrão passa pela defesa. Chegue perto e aperte Agarrar: você dá uma gravata, uma joelhada e arremessa para onde está virado. Se te agarrarem, aperte Agarrar rápido para escapar. Mas o agarrão demora a sair: não tente contra quem está batendo."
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
      "heading": "5. Use as armas",
      "blocks": [
        {
          "type": "p",
          "text": "Com as armas ligadas, de vez em quando uma cai no cenário. Fique em cima e aperte Agarrar para pegar, Soco ou Chute para golpear e Agarrar de novo para arremessar. Cada uma quebra depois de alguns golpes, então arremesse quando estiver acabando."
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
                "label": "Taco"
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
                "label": "Frigideira"
              }
            ]
          },
          "alt": "Duas imagens do jogo no Portão da Lua de Sangue. Ronin acerta Script com um taco de beisebol; Script bate em Volt com uma frigideira e aparece BONK!",
          "caption": "As armas batem mais forte que os punhos, mas se gastam."
        },
        {
          "type": "table",
          "head": [
            "Arma",
            "Para que serve"
          ],
          "rows": [
            [
              "Taco de beisebol",
              "Com Chute é um home run que faz o rival quicar na parede"
            ],
            [
              "Frigideira",
              "Deixa o rival tonto; a frigideira de metal também apara golpes"
            ],
            [
              "Nunchaku",
              "Golpes pequenos e muito rápidos"
            ],
            [
              "Galinha de borracha",
              "Quase não machuca, mas manda o rival voando"
            ],
            [
              "Cadeira dobrável",
              "Um golpe enorme e quebra"
            ],
            [
              "Banana",
              "Ao golpear você solta a casca na frente do rival para ele escorregar (o Samon come)"
            ],
            [
              "Cone",
              "Bonk, e pode parar na cabeça dele (Beco)"
            ],
            [
              "Guarda-chuva",
              "Abra para bloquear o que jogam em você e para descer flutuando (Beco)"
            ],
            [
              "Ancinho",
              "Bom alcance; quem pisa num no chão leva uma pancada (Casa de Chá)"
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Conheça o Especial do seu lutador",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Lutador",
            "Especial",
            "Como usar"
          ],
          "rows": [
            [
              "Script",
              "Pico de Lag",
              "Congela, teleporta e o corte chega atrasado: use de perto"
            ],
            [
              "Trickster",
              "Truque do Chapéu",
              "O chapéu encolhe o rival, e encolhido ele não ataca"
            ],
            [
              "Syla",
              "Paz Interior",
              "Cura a Syla e faz o outro sentar"
            ],
            [
              "Samon",
              "Pausa pro Lanche",
              "Cura comendo; quem bate nele no meio do lanche leva uma barrigada de dano em dobro"
            ],
            [
              "Kuro",
              "Número do Sumiço",
              "Um combo de mágica longo e bobo"
            ],
            [
              "Volt",
              "Chamado do Trovão",
              "Três raios caem onde você estava: não pare"
            ],
            [
              "Ronin",
              "Palma do Trovão",
              "Um golpe de palma enorme"
            ],
            [
              "Juno",
              "Presa Ascendente",
              "Um gancho subindo, rápido"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Treine com **Dicas do treinador** ligadas: um aviso na luta diz quando defender, dar rasteira, agarrar ou usar o Especial. Depois [jogue Ragdoll Ruckus](/pt/jogos/jogo-de-luta-stickman/) no Fácil, Médio ou Difícil, ou lute online com um amigo."
        }
      ]
    }
  ],
  "faq": [
    [
      "Como vencer jogos de luta ragdoll?",
      "Defenda primeiro e revide quando o rival errar ou parar. Agarre quem defende, encadeie socos com lançamentos e guarde o Especial para uma brecha clara. Em Ragdoll Ruckus, vença 2 rounds para ganhar a luta."
    ],
    [
      "Como fazer combos em Ragdoll Ruckus?",
      "Aperte Soco várias vezes para uma sequência de quatro golpes que termina em gancho, feche com Chute para o rival quicar na parede, ou use Lançar e pule atrás para bater no ar."
    ],
    [
      "Por que não consigo atacar depois do chapéu do Trickster?",
      "O Truque do Chapéu encolhe você por alguns segundos, e um lutador encolhido fica com medo demais para atacar. Fuja e defenda até voltar ao tamanho normal."
    ],
    [
      "Como aparar um golpe?",
      "Toque para trás (longe do rival) bem na hora do golpe. Segurar para trás defende; um toque na hora certa apara e deixa o rival atordoado."
    ],
    [
      "Dá para jogar lutas ragdoll com um amigo?",
      "Sim. Em Ragdoll Ruckus escolha Online, depois Jogar com um amigo e mande o link, ou Partida rápida para lutar com quem estiver procurando."
    ]
  ],
  "related": [
    "what-is-a-parry",
    "what-is-ragdoll-physics",
    "air-hockey-tips"
  ]
};

export default article;
