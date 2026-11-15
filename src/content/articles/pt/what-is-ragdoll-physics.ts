import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-ragdoll-physics",
  "slug": "o-que-e-fisica-ragdoll",
  "game": "stickragdoll",
  "title": "Física ragdoll: o que é e como os jogos usam",
  "seoTitle": "O que é física ragdoll e como funciona | GameLake",
  "description": "A física ragdoll faz os personagens caírem e rolarem como bonecos de pano. O que é, como funciona (pontos ligados por varetas) e a história.",
  "answer": "**Física ragdoll** é animar personagens com uma simulação física em vez de animações feitas à mão: o corpo é um conjunto de **pontos (articulações) ligados por varetas (ossos)** e, quando leva um golpe, cai, dobra e rola como um boneco de pano. É usada em quedas e nocautes de muitos jogos, como o jogo de luta de stickman [Ragdoll Ruckus](/pt/jogos/jogo-de-luta-stickman/).",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. O que é física ragdoll",
      "blocks": [
        {
          "type": "p",
          "text": "Normalmente um personagem se move com animações prontas. Com física ragdoll, o computador simula o corpo como um boneco articulado com gravidade e colisões, então cada queda é diferente: os braços balançam, as pernas dobram e o corpo desliza pelo chão conforme o golpe. Começou para mostrar personagens nocauteados e hoje aparece em tropeços, arremessos e jogos inteiros feitos de corpos molengas."
        }
      ]
    },
    {
      "heading": "2. Como funciona: pontos e varetas",
      "blocks": [
        {
          "type": "p",
          "text": "Um ragdoll simples é um esqueleto de pontos ligados por varetas de tamanho fixo. A cada passo do jogo:"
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
                "label": "O esqueleto"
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
                "label": "Ragdoll no arremesso"
              }
            ]
          },
          "alt": "Duas imagens de Ragdoll Ruckus. 1: Kuro com o esqueleto desenhado por cima em verde-limão: 11 articulações (cabeça, pescoço, quadril, cotovelos, mãos, joelhos, pés) ligadas por 10 varetas. 2: Juno arremessa Ronin, e rastros mostram o corpo dele rolando mole pelo ar.",
          "caption": "Os lutadores de Ragdoll Ruckus são 11 pontos e 10 varetas; num arremesso ou nocaute viram ragdoll completo."
        },
        {
          "type": "ol",
          "items": [
            "**Mova cada ponto.** Cada ponto mantém a velocidade que tinha e a gravidade o puxa para baixo (é a integração de Verlet).",
            "**Corrija as varetas.** Pontos que se afastaram ou aproximaram demais voltam à distância certa, algumas vezes seguidas, para o corpo não se desmanchar.",
            "**Bata no mundo.** Pontos que entraram no chão ou numa parede são empurrados para fora, com um pouco de atrito.",
            "**Desenhe.** A forma do personagem é desenhada em volta dos pontos."
          ]
        }
      ]
    },
    {
      "heading": "3. Um pouco de história",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Ano",
            "Marco"
          ],
          "rows": [
            [
              "1998",
              "Jurassic Park: Trespasser costuma ser citado como o primeiro jogo com física ragdoll"
            ],
            [
              "2000",
              "Hitman: Codename 47 usa pontos e varetas com integração de Verlet"
            ],
            [
              "2001",
              "Thomas Jakobsen explica a técnica na palestra “Advanced Character Physics”"
            ],
            [
              "Anos 2000",
              "Os motores de física tornam o ragdoll o padrão para nocautes em jogos de ação"
            ],
            [
              "2008",
              "Animação e física se misturam: os personagens tentam amortecer a queda (“ragdolls ativos”)"
            ],
            [
              "Hoje",
              "Há jogos inteiros feitos de ragdolls molengas e engraçados, de lutas de stickman a jogos de festa"
            ]
          ]
        }
      ]
    },
    {
      "heading": "4. Os ragdolls em Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "[Ragdoll Ruckus](/pt/jogos/jogo-de-luta-stickman/) mistura os dois tipos de movimento:"
        },
        {
          "type": "ul",
          "items": [
            "**Os golpes têm poses.** Mãos e pés são posicionados em cada soco ou chute, e joelhos e cotovelos são calculados sozinhos, então os ataques são rápidos e fáceis de ler.",
            "**Os impactos são física.** Recuos, quiques na parede e arremessos empurram os pontos, então nenhuma queda é igual.",
            "**Nocautes e arremessos são ragdoll completo.** Os 11 pontos e 10 varetas são simulados 120 vezes por segundo, com cinco passadas por passo, até o corpo parar."
          ]
        }
      ]
    },
    {
      "heading": "5. Por que os ragdolls são tão engraçados",
      "blocks": [
        {
          "type": "p",
          "text": "Ragdolls são imprevisíveis: o mesmo golpe pode fazer um corpo dar estrelas ou dobrar ao meio. Essa surpresa, mais um recuo exagerado, é o que torna os jogos de stickman ragdoll tão populares. Teste você: arremesse alguém contra a parede em [Ragdoll Ruckus](/pt/jogos/jogo-de-luta-stickman/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "O que significa ragdoll nos jogos?",
      "Ragdoll é um personagem cujo corpo é movido por uma simulação física em vez de uma animação, então ele fica mole e rola como um boneco de pano ao cair ou ser nocauteado."
    ],
    [
      "Qual foi o primeiro jogo com física ragdoll?",
      "Os ragdolls chegaram no fim dos anos 90: uma aventura de dinossauros de 1998 costuma ser citada como a primeira, e um jogo de furtividade de 2000 popularizou o método de pontos e varetas. Os dois estão na tabela de história."
    ],
    [
      "O que é um ragdoll ativo?",
      "Um ragdoll que continua movido pela física, mas também tenta se mover sozinho, como manter o equilíbrio ou pôr os braços na frente ao cair."
    ],
    [
      "Ragdoll Ruckus é grátis?",
      "Sim. Jogue grátis no navegador do celular, tablet ou computador, sem download e sem conta."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-a-parry",
    "what-is-drifting"
  ]
};

export default article;
