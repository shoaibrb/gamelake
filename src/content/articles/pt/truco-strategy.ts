import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "truco-strategy",
  "slug": "estrategia-truco",
  "game": "truco",
  "title": "Estratégia de truco: envido, truco e blefe",
  "seoTitle": "Estratégia de truco: envido, truco e blefe | GameLake",
  "description": "Estratégia de truco argentino: quando pedir e aceitar o envido, quando pedir truco, qual carta jogar primeiro e como blefar sem perder pontos.",
  "answer": "A estratégia do truco começa pelos números: **peça envido com 27 ou mais e aceite com 28 ou mais** (com menos, um não quero custa só 1). **Peça truco quando tiver duas cartas fortes** (ás de espadas ou de paus, 7 de espadas ou de ouros, ou 3). Comece a primeira rodada com uma **carta média**, guarde a melhor para a segunda e blefe de vez em quando para seus pedidos serem críveis.",
  "sections": [
    {
      "heading": "O envido em números",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Seu envido",
            "Pedir?",
            "Aceitar?"
          ],
          "rows": [
            [
              "31–33",
              "Sim, pense em real envido",
              "Sempre"
            ],
            [
              "28–30",
              "Sim",
              "Sim"
            ],
            [
              "26–27",
              "Às vezes, sendo o mão",
              "Arriscado"
            ],
            [
              "25 ou menos",
              "Só blefando",
              "Não quero"
            ]
          ],
          "caption": "O mão ganha os empates, então pode arriscar um ponto a menos."
        },
        {
          "type": "tip",
          "text": "Conte seu envido assim que receber as cartas: só dá para pedir antes de jogar a primeira carta."
        }
      ]
    },
    {
      "heading": "Quando pedir truco",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Duas cartas fortes** (ases de espadas ou paus, 7 de espadas ou ouros, ou 3): peça truco cedo.",
            "**Uma forte e uma rodada ganha**: peça depois da primeira rodada.",
            "**Nada acima de um 2**: não peça; recuse o truco deles a menos que já tenha ganho uma rodada."
          ]
        }
      ]
    },
    {
      "heading": "Qual carta jogar primeiro",
      "blocks": [
        {
          "type": "p",
          "text": "Comece a primeira rodada com uma **carta média** (um 2 ou um 3, se tiver algo melhor). Se vencer, falta uma rodada; se perder, você ainda guarda a melhor carta para a segunda."
        }
      ]
    },
    {
      "heading": "Blefar",
      "blocks": [
        {
          "type": "p",
          "text": "Truco é jogo de blefe. Se você só pede com cartas boas, um bom adversário simplesmente recusa. Peça truco com mão fraca **de vez em quando**, principalmente depois de ganhar a primeira rodada. Recusar custa só 1 ponto, então o blefe sai barato quando a mão vale pouco."
        },
        {
          "type": "p",
          "text": "Treine contra o Hops no Difícil em [Truco](/pt/jogos/truco/): ele também blefa. Toque em **Me ensina** para ver a carta ou o pedido sugerido e o porquê."
        }
      ]
    }
  ],
  "faq": [
    [
      "Com quanto envido devo aceitar?",
      "Com 28 ou mais é um quero seguro; com 25 ou menos, recusar custa só um ponto."
    ],
    [
      "Quando pedir truco?",
      "Com duas cartas fortes, ou depois de ganhar a primeira rodada com uma carta forte na mão."
    ],
    [
      "Devo jogar a melhor carta primeiro?",
      "Normalmente não. Comece com uma carta média e guarde a melhor para a segunda rodada."
    ],
    [
      "Blefar funciona no truco?",
      "Sim, se for raro. Um pedido que pode ser blefe faz seus pedidos verdadeiros serem mais aceitos."
    ]
  ],
  "related": [
    "how-to-play-truco",
    "pinochle-bidding-strategy",
    "hearts-strategy"
  ],
  "published": "2026-11-06",
  "updated": "2026-11-06"
};

export default article;
