import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-win-gomoku",
  "slug": "como-ganhar-no-gomoku",
  "game": "gomoku",
  "title": "Como ganhar no gomoku: três, quatro e ameaças duplas",
  "seoTitle": "Como ganhar no gomoku: estratégia e dicas | GameLake",
  "description": "Estratégia de gomoku que vence: comece no centro, responda a cada três aberto, transforme o quatro aberto em vitória e monte um quatro-três.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Para ganhar no gomoku, **jogue perto do centro**, **bloqueie na hora cada três aberto** do adversário e ataque com ameaças que ele precise responder. Um **quatro aberto** (quatro seguidas com as duas pontas livres) não pode ser parado, e uma **ameaça dupla**, como um quatro e um três aberto feitos com uma só pedra, vence porque o adversário só bloqueia uma.",
  "sections": [
    {
      "heading": "1. Comece no centro e jogue perto",
      "blocks": [
        {
          "type": "p",
          "text": "Uma pedra no meio do tabuleiro pode virar um cinco em todas as direções; uma pedra perto da borda tem menos linhas. Coloque suas primeiras pedras perto umas das outras e do centro, para que cada pedra nova ajude **duas ou mais linhas** ao mesmo tempo."
        }
      ]
    },
    {
      "heading": "2. Conheça as formas: três aberto e quatro aberto",
      "blocks": [
        {
          "type": "p",
          "text": "Um **três aberto** são três pedras suas seguidas com **as duas pontas vazias**. Mais uma pedra o transforma num **quatro aberto**, que tem dois jeitos de terminar e não pode ser bloqueado. Por isso um três aberto é uma ameaça que o adversário precisa responder na hora."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              "..XXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,1",
              "3,5"
            ]
          },
          "alt": "Três pedras pretas seguidas com as duas pontas vazias; os dois pontos das pontas estão marcados com um círculo vermelho.",
          "caption": "Um três aberto. As brancas precisam jogar agora numa das pontas marcadas."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              ".XXXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,0",
              "3,5"
            ]
          },
          "alt": "Quatro pedras pretas seguidas com as duas pontas vazias; as duas pontas estão marcadas com um círculo vermelho.",
          "caption": "Um quatro aberto: dois jeitos de fazer cinco e as brancas só bloqueiam um. As pretas já venceram."
        },
        {
          "type": "tip",
          "text": "Um **quatro fechado** (com uma ponta bloqueada) continua sendo ameaça: o adversário precisa bloquear a outra ponta. Use quatros fechados para forçar a pedra dele onde você quiser."
        }
      ]
    },
    {
      "heading": "3. Defenda primeiro: responda a cada três aberto",
      "blocks": [
        {
          "type": "p",
          "text": "A maioria das partidas de iniciantes é perdida por um três aberto que não foi bloqueado. Antes de atacar, olhe cada linha de pedras do adversário. Se ele tiver um três aberto, bloqueie uma ponta já; se tiver quatro, bloqueie o quinto ponto. Você só pode ignorar isso se puder fazer cinco, ou um quatro que ele precise responder antes."
        },
        {
          "type": "ol",
          "items": [
            "Posso fazer cinco? Faça.",
            "Ele pode fazer cinco na próxima jogada? Bloqueie.",
            "Posso fazer um quatro aberto? Faça: vence.",
            "Ele tem um três aberto? Bloqueie uma ponta, de preferência a que também ajuda suas linhas.",
            "Se não, construa: faça seu próprio três ou uma pedra que ajude duas linhas suas."
          ]
        }
      ]
    },
    {
      "heading": "4. Vença com uma ameaça dupla",
      "blocks": [
        {
          "type": "p",
          "text": "O ataque mais forte faz **duas ameaças com uma pedra**. O clássico é o **quatro-três**: uma pedra faz ao mesmo tempo um quatro (que precisa ser bloqueado) e um três aberto. O adversário bloqueia o quatro e seu três vira um quatro aberto na jogada seguinte."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              "...O...",
              "...X...",
              "...X...",
              "...X...",
              ".XX....",
              ".......",
              "......."
            ],
            "play": [
              "4,3"
            ]
          },
          "alt": "As pretas têm três pedras numa coluna (bloqueada em cima por uma pedra vermelha) e duas pedras numa linha; o ponto onde as duas linhas se cruzam está marcado com um círculo vermelho.",
          "caption": "As pretas jogam no ponto marcado: um quatro na coluna e um três aberto na linha ao mesmo tempo."
        },
        {
          "type": "p",
          "text": "Procure pontos onde **duas linhas suas se cruzam**. É assim que bons jogadores vencem: colocam pedras para criar vários desses pontos e seguem ameaçando até a ameaça dupla ser inevitável."
        }
      ]
    },
    {
      "heading": "5. Treine contra o Hops",
      "blocks": [
        {
          "type": "p",
          "text": "[Jogue gomoku](/pt/jogos/gomoku/) contra o Hops: no **Fácil** ele às vezes não vê seus três, no **Médio** bloqueia toda ameaça que vê e no **Difícil** procura ameaças duplas várias jogadas à frente. Travou? Toque em **Me ensina** e o Hops marca um bom ponto e explica por quê."
        }
      ]
    }
  ],
  "faq": [
    [
      "Existe um jeito de sempre ganhar no gomoku?",
      "Num tabuleiro de 15×15, o gomoku livre é uma vitória comprovada do primeiro jogador com jogo perfeito (mostrado por busca em computador por Victor Allis no início dos anos 1990). As jogadas vencedoras são longas demais para decorar, então em partidas reais vence quem ataca melhor."
    ],
    [
      "Qual é a melhor primeira jogada no gomoku?",
      "O ponto central. Ele faz parte do maior número de linhas de cinco possíveis."
    ],
    [
      "O que é um quatro-três no gomoku?",
      "Uma jogada que faz um quatro e um três aberto ao mesmo tempo. O quatro precisa ser bloqueado, e então o três vira um quatro aberto impossível de parar."
    ],
    [
      "Como paro um três aberto?",
      "Coloque uma pedra numa das duas pontas abertas, de preferência a que também ajuda suas pedras."
    ]
  ],
  "related": [
    "how-to-play-gomoku",
    "how-to-win-connect-4",
    "nine-mens-morris-strategy"
  ]
};

export default article;
