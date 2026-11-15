import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "parkour-race-tips",
  "slug": "dicas-corrida-de-parkour",
  "game": "rooftop",
  "title": "Dicas de corrida de parkour: como vencer em Rooftop Scramble",
  "seoTitle": "Dicas de corrida de parkour: como vencer | GameLake",
  "description": "Como vencer uma corrida de parkour em Rooftop Scramble: fuja do bando, leia o telhado cedo, contra-ataque empurrões e jogue em equipe nas Duplas.",
  "answer": "Para vencer uma corrida de parkour em [Rooftop Scramble](/pt/jogos/rooftop-scramble/), **não seja o último**: o bando de pombos elimina quem está atrás, então vence quem ainda estiver correndo no fim. **Olhe um telhado à frente**, vire cedo, guarde o escudo para os vãos, **contra-ataque empurrões com Q**, jogue pão em quem está logo à frente e, nas Duplas, **lance seu parceiro** à frente do grupo.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Vencer é não ser o último",
      "blocks": [
        {
          "type": "p",
          "text": "Não existe linha de chegada em [Rooftop Scramble](/pt/jogos/rooftop-scramble/). O bando de pombos persegue os últimos, um pouco mais lento que você no começo e mais rápido conforme a rodada avança, e quem ele alcança está fora. Então a corrida se vence ficando longe do fim, rodada após rodada, até sobrar só você (ou seu time). Uma grande vantagem é boa; uma vantagem segura é melhor."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "flock": 2,
            "runners": [
              {
                "lane": 1,
                "d": 34,
                "tone": "rival"
              },
              {
                "lane": 0,
                "d": 24,
                "tone": "you",
                "label": "Você"
              },
              {
                "lane": -1,
                "d": 11,
                "tone": "rival"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 7,
                "text": "O bando pega o último"
              },
              {
                "lane": 0,
                "d": 17,
                "text": "Deixe alguém atrás de você"
              }
            ]
          },
          "alt": "Um telhado com três corredores: um rival bem à frente, você no meio e outro rival perto do fim. O bando de pombos está embaixo, logo atrás do último.",
          "caption": "O bando pega o último. Você não precisa liderar, só estar à frente de alguém."
        }
      ]
    },
    {
      "heading": "2. Leia o telhado um segundo antes",
      "blocks": [
        {
          "type": "p",
          "text": "A maioria das batidas acontece porque você olha para o seu corredor em vez do telhado à frente. Olhe o próximo obstáculo, não o que você está passando."
        },
        {
          "type": "ul",
          "items": [
            "**Escolha a faixa cedo.** Caixas e pilhas de barris fecham uma faixa inteira, então esteja em outra antes de chegar.",
            "**Vire cedo.** Deslize para a esquina assim que ela aparecer; a seta fica verde quando a curva conta. Deslizar para o lado da curva na chegada também muda você de faixa.",
            "**Deslize nas claraboias.** Deslizar sobre o vidro dá velocidade; correndo nele, você escorrega.",
            "**Faixas de fora para as tirolesas.** Nos vãos largos, a tirolesa só passa sobre as faixas da esquerda e da direita."
          ]
        }
      ]
    },
    {
      "heading": "3. Guarde o escudo para os vãos",
      "blocks": [
        {
          "type": "p",
          "text": "O Escudo de bolha leva um golpe por você: uma barreira, um palete, um jato de vapor e até uma queda num vão, da qual você quica para fora. Se você está perto do fim, guarde-o em vez de gastar na primeira barreira, e dê um escudo sobrando para um parceiro em apuros."
        },
        {
          "type": "tip",
          "text": "Alguém preso num varal ou num alçapão? Passe por ele para soltá-lo. Isso dá pontos de espírito esportivo e, nas Duplas, pode ser seu parceiro."
        }
      ]
    },
    {
      "heading": "4. Empurrões e contra-ataques",
      "blocks": [
        {
          "type": "p",
          "text": "Aperte Q (ou o botão Empurrar) ao lado de um corredor ou logo atrás dele. O empurrão joga ele uma faixa para o lado, para longe de você, então funciona melhor quando essa faixa tem algo perigoso:"
        },
        {
          "type": "table",
          "head": [
            "Empurre quando…",
            "O que acontece"
          ],
          "rows": [
            [
              "tem uma barreira, barra ou caixa logo à frente na faixa para onde ele vai",
              "ele bate e cai"
            ],
            [
              "ele está numa tirolesa",
              "ele cai no vão"
            ],
            [
              "não tem nada no caminho",
              "ele cambaleia e perde velocidade"
            ],
            [
              "ele aperta Q a tempo (botão vermelho CONTRA-ATAQUE!)",
              "quem cai é você"
            ]
          ]
        }
      ]
    },
    {
      "heading": "5. Jogue em quem está logo à frente",
      "blocks": [
        {
          "type": "p",
          "text": "O Saco de pão e o Balão de água são jogados em alguém à frente. O balão encharca e atrasa o alvo, e se tiver uma parede perto, joga ele contra ela. O pão atrai os pombos para quem é atingido, ótimo contra quem está logo à sua frente quando você está perto do fim. Jogar deixa você um pouco mais lento, então jogue num trecho livre. Se um anel vermelho cair na sua faixa, troque de faixa."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "crumbs",
                "lane": 1,
                "d": 30,
                "len": 3
              }
            ],
            "runners": [
              {
                "lane": 1,
                "d": 30,
                "tone": "rival"
              },
              {
                "lane": 0,
                "d": 8,
                "tone": "you",
                "label": "Você"
              }
            ],
            "arrows": [
              {
                "from": [
                  0,
                  11
                ],
                "to": [
                  0.9,
                  26
                ],
                "tone": "you"
              }
            ],
            "tags": [
              {
                "lane": -1,
                "d": 24,
                "text": "Jogue em quem está logo à frente"
              }
            ]
          },
          "alt": "Você, embaixo no telhado, joga um saco de pão seguindo uma seta até um rival mais acima na faixa da direita, parado sobre migalhas.",
          "caption": "Pão em quem está à frente; um anel vermelho na sua faixa quer dizer troque de faixa."
        }
      ]
    },
    {
      "heading": "6. Duplas: lance seu parceiro",
      "blocks": [
        {
          "type": "p",
          "text": "Nas Duplas você corre num time de dois. Vocês passam um pelo outro e seus empurrões nunca atingem o parceiro. Fique logo atrás dele e aperte Q: você o lança num salto longo para a frente."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "runners": [
              {
                "lane": 0,
                "d": 15,
                "tone": "mate",
                "label": "Parceiro"
              },
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "label": "Você"
              }
            ],
            "arrows": [
              {
                "from": [
                  0,
                  18
                ],
                "to": [
                  0,
                  36
                ],
                "tone": "mate"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 4,
                "text": "Logo atrás: aperte Q"
              }
            ]
          },
          "alt": "Seu parceiro logo à sua frente na faixa do meio, com uma seta longa para cima mostrando o salto depois de apertar Q.",
          "caption": "Logo atrás do parceiro, o Q o lança bem longe."
        },
        {
          "type": "ul",
          "items": [
            "Com o bando perto, lance quem está mais atrás: seu time só precisa de um corredor de pé.",
            "Fiquem na mesma faixa nas retas para ter sempre um lançamento pronto.",
            "Dê os poderes (R) para quem mais precisa."
          ]
        }
      ]
    },
    {
      "heading": "7. Treine e depois desafie seus amigos",
      "blocks": [
        {
          "type": "p",
          "text": "Corra contra o Hops com 4, 6 ou 8 corredores para aprender os telhados, depois toque em **Jogar com amigos** e compartilhe o convite. Até 8 pessoas correm num grupo e o Hops ocupa as vagas livres. [Jogue Rooftop Scramble](/pt/jogos/rooftop-scramble/) e veja quem é o último a cair do telhado."
        }
      ]
    }
  ],
  "faq": [
    [
      "Como vencer em Rooftop Scramble?",
      "Sendo o último corredor (ou time) que continua correndo. O bando de pombos elimina quem está atrás, então ficar longe do fim é o que vence."
    ],
    [
      "Como contra-atacar um empurrão?",
      "Quando alguém empurra você, aparece um botão vermelho CONTRA-ATAQUE!. Aperte Q ou toque nele a tempo e quem cai é quem empurrou."
    ],
    [
      "Para que serve o pão?",
      "O Saco de pão atrai os pombos para quem é atingido: eles cercam e atrasam o alvo. Não passe pelas suas próprias migalhas."
    ],
    [
      "Como lançar o parceiro nas Duplas?",
      "Fique logo atrás do parceiro e aperte Q. Em vez de empurrar, você o lança num salto longo para a frente."
    ]
  ],
  "related": [
    "how-to-play-rooftop-scramble",
    "dinosaur-game-high-score-tips",
    "ragdoll-fight-tips"
  ]
};

export default article;
