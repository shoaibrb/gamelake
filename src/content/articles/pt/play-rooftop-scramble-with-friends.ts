import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "play-rooftop-scramble-with-friends",
  "slug": "rooftop-scramble-com-amigos",
  "game": "rooftop",
  "title": "Como jogar Rooftop Scramble com amigos online",
  "seoTitle": "Jogue Rooftop Scramble com amigos online | GameLake",
  "description": "Como correr contra amigos em Rooftop Scramble: crie um grupo, compartilhe o link ou o código, escolha vagas e times, jogue em Duplas e o que o Hops faz.",
  "answer": "Para jogar [Rooftop Scramble](/pt/jogos/rooftop-scramble/) com amigos, abra o jogo e toque em **Jogar com amigos**, depois em **Convidar** para compartilhar o link (ou fale o código de grupo de 6 caracteres). Cada um abre o link e toca numa vaga, e o anfitrião aperta **Começar corrida**. Cabem até 8 pessoas por grupo, nas Duplas as vagas lado a lado formam um time e o Hops corre nas vagas livres. É grátis, sem download e sem conta.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Crie um grupo, passo a passo",
      "blocks": [
        {
          "type": "p",
          "text": "Uma pessoa é o anfitrião. Abra [Rooftop Scramble](/pt/jogos/rooftop-scramble/) no celular ou no computador e:"
        },
        {
          "type": "ol",
          "items": [
            "Toque em **Jogar com amigos** (no celular é o botão **Amigos**, ao lado de Jogar).",
            "Toque em **Convidar** para mandar o link num chat, ou toque no código no topo para copiá-lo.",
            "Seus amigos abrem o link, ou tocam em **Tem um código de grupo? Entrar** e digitam o código.",
            "Cada um toca num **+** no telhado para escolher a vaga.",
            "O anfitrião escolhe **Duplas** ou **Solo** e aperta **Começar corrida** quando houver pelo menos duas pessoas."
          ]
        },
        {
          "type": "tip",
          "text": "Estão na mesma sala? Falem o código em voz alta: são seis letras e números, em dois grupos de três."
        }
      ]
    },
    {
      "heading": "2. Vagas, times e o Hops",
      "blocks": [
        {
          "type": "p",
          "text": "Um grupo tem 8 vagas no telhado. As que não têm uma pessoa ficam com o Hops, então a corrida sempre fica cheia, mesmo com só duas pessoas."
        },
        {
          "type": "ul",
          "items": [
            "**Qualquer vaga:** toque num **+** livre para ir para lá. Sua etiqueta com o nome vai junto.",
            "**Times nas Duplas:** vagas lado a lado formam um time, marcado de Time 1 a 4 aos pés deles.",
            "**Embaralhar:** o anfitrião pode tocar em **Embaralhar** para misturar todo mundo em vagas e times novos.",
            "**Quem sai:** se alguém sair no meio da corrida, o Hops assume o corredor e a corrida continua."
          ]
        }
      ]
    },
    {
      "heading": "3. Duplas: corra num time de dois",
      "blocks": [
        {
          "type": "p",
          "text": "Nas Duplas você e seu parceiro vencem juntos: o time continua enquanto um dos dois estiver correndo. Vocês passam um pelo outro, seus empurrões nunca o atingem e vocês podem se lançar para a frente com Q."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 36,
            "runners": [
              {
                "lane": -1,
                "d": 22,
                "tone": "mate",
                "label": "Parceiro"
              },
              {
                "lane": -1,
                "d": 16,
                "tone": "you",
                "label": "Você"
              },
              {
                "lane": 1,
                "d": 27,
                "tone": "rival"
              },
              {
                "lane": 1,
                "d": 9,
                "tone": "rival"
              }
            ],
            "arrows": [
              {
                "from": [
                  -1,
                  25
                ],
                "to": [
                  -1,
                  34
                ],
                "tone": "mate"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 4,
                "text": "Nas Duplas, fiquem juntos"
              }
            ]
          },
          "alt": "Dois times num telhado. Seu parceiro corre logo à sua frente na faixa da esquerda, com uma seta mostrando um lançamento para a frente; dois rivais correm na faixa da direita.",
          "caption": "Fique perto do parceiro: logo atrás dele, o Q o lança para a frente."
        },
        {
          "type": "ul",
          "items": [
            "Corram na mesma faixa para ter sempre um lançamento pronto.",
            "Com o bando perto, lance quem está mais atrás.",
            "Dê os poderes que sobrarem ao parceiro com R, e passe por ele para soltá-lo se ficar preso."
          ]
        }
      ]
    },
    {
      "heading": "4. Rodadas",
      "blocks": [
        {
          "type": "p",
          "text": "Uma rodada acaba quando sobra um corredor (ou time). Todos veem o resultado e tocam em **Voltar ao grupo**. O anfitrião aperta **Próxima rodada** para continuar e pode trocar entre Duplas e Solo entre as rodadas."
        },
        {
          "type": "ul",
          "items": [
            "Só o anfitrião começa uma rodada; os outros veem quem estão esperando.",
            "Novos amigos podem entrar entre as rodadas com o mesmo link ou código.",
            "A cor do seu moletom em Visual é a cor em que seus amigos veem você."
          ]
        }
      ]
    },
    {
      "heading": "5. Se algo der errado",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Você vê…",
            "O que fazer"
          ],
          "rows": [
            [
              "\"Esse grupo está cheio ou já começou.\"",
              "As 8 vagas estão ocupadas ou tem uma rodada rolando. Espere a rodada acabar ou peça ao anfitrião para abrir espaço."
            ],
            [
              "\"Esse grupo já acabou.\"",
              "O anfitrião saiu. Crie um grupo novo e compartilhe o link novo."
            ],
            [
              "\"O jogo online não está disponível agora.\"",
              "Sua conexão caiu ou o servidor do jogo não responde. Confira a internet e tente de novo; enquanto isso, dá para correr contra o Hops sozinho."
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Hora de correr",
      "blocks": [
        {
          "type": "p",
          "text": "Junte seus amigos e [jogue Rooftop Scramble](/pt/jogos/rooftop-scramble/). É novo no jogo? Leia primeiro [como jogar Rooftop Scramble](/pt/guias/como-jogar-rooftop-scramble/) e depois as [dicas de corrida de parkour](/pt/guias/dicas-corrida-de-parkour/) para vencer."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quantas pessoas podem jogar Rooftop Scramble juntas?",
      "Até 8 num grupo online. O Hops corre nas vagas livres, então dá para começar com só duas pessoas."
    ],
    [
      "Meus amigos precisam de conta ou de app?",
      "Não. Eles abrem o link no navegador do celular ou do computador e tocam numa vaga. Sem download e sem conta."
    ],
    [
      "Como funcionam os times?",
      "Nas Duplas, vagas lado a lado formam um time de dois. O anfitrião pode tocar em Embaralhar para misturar os times."
    ],
    [
      "Dá para jogar no mesmo aparelho?",
      "Rooftop Scramble é jogado online, uma pessoa por celular ou computador. Todos podem estar na mesma sala, cada um no seu aparelho."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "how-to-play-rooftop-scramble",
    "play-chess-online-with-friends"
  ]
};

export default article;
