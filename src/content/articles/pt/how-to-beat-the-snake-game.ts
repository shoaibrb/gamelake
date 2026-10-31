import type { TranslatedArticle } from "../types";

/** A zigzag route across whole rows (same helper as the English file). */
function zigzag(startX: number, row: number, dir: 1 | -1, rows: number) {
  const out: string[] = [];
  let x = startX;
  let d = dir;
  for (let y = row; y < row + rows; y++) {
    while (x >= 0 && x <= 14) {
      out.push(`${x},${y}`);
      x += d;
    }
    x -= d;
    d = d === 1 ? -1 : 1;
    if (y + 1 < row + rows) out.push(`${x},${y + 1}`);
    x += d;
  }
  return out;
}

const article: TranslatedArticle = {
  source: "how-to-beat-the-snake-game",
  slug: "como-ganhar-no-jogo-da-cobrinha",
  game: "snake",
  title: "Como ganhar no jogo da cobrinha: dicas para um recorde",
  seoTitle: "Como ganhar no jogo da cobrinha: dicas de recorde | GameLake",
  description:
    "Como zerar o jogo da cobrinha e bater recordes: fique nas bordas, vire cedo, nunca entre num espaço menor que o seu corpo, siga o rabo e faça combos.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Você vence o jogo da cobrinha crescendo e fazendo mais pontos antes de bater, e uma partida perfeita enche o tabuleiro inteiro. Fique nas **bordas** e deixe o meio livre, **vire cedo** em vez de no último quadrado, nunca entre num **espaço menor que o seu corpo** e, quando estiver comprida, **siga o próprio rabo**. No GameLake, comer rápido monta um combo de até ×5.",
  sections: [
    {
      heading: "O que conta como ganhar no jogo da cobrinha?",
      blocks: [
        {
          type: "p",
          text: "O jogo da cobrinha não tem última fase. Toda partida acaba quando a cobrinha bate, então ganhar significa bater uma meta: o seu recorde, um tamanho, ou a meta máxima, encher todos os quadrados do tabuleiro.",
        },
        {
          type: "p",
          text: "No GameLake a cobrinha começa com 3 quadrados num tabuleiro de 15×15. Chegue ao tamanho **10** e a partida conta como vitória (uma estrela); **18** dá duas estrelas e **30** dá três. Uma partida perfeita encheria os 225 quadrados.",
        },
      ],
    },
    {
      heading: "Como funciona a pontuação no GameLake",
      blocks: [
        {
          type: "table",
          head: ["Comida", "Pontos", "Crescimento"],
          rows: [
            ["Maçã ou frutinha", "10", "+1 quadrado"],
            [
              "Lótus dourada",
              "50",
              "+3 quadrados (ela some depois de uns 7 segundos)",
            ],
          ],
        },
        {
          type: "p",
          text: "Depois os pontos são multiplicados duas vezes. A velocidade multiplica por **×1 no Fácil, ×2 no Médio e ×3 no Difícil**. E se você comer de novo em até **3,5 segundos** depois da última mordida, o combo sobe um, até o máximo de **×5**. Uma lótus dourada no Difícil com combo ×5 vale 50 × 3 × 5 = **750 pontos**, o mesmo que 75 maçãs comuns no Fácil.",
        },
        {
          type: "table",
          head: ["Velocidade", "Passos por segundo no começo", "Bordas"],
          rows: [
            ["Fácil", "cerca de 7", "Atravessa"],
            ["Médio", "cerca de 9", "Atravessa"],
            ["Difícil", "cerca de 12", "Paredes sólidas"],
          ],
          caption:
            "A cobrinha também acelera um pouco a cada 5 quadrados que cresce.",
        },
      ],
    },
    {
      heading: "Dica 1: fique nas bordas e deixe o meio livre",
      blocks: [
        {
          type: "p",
          text: "A maioria das batidas acontece quando o próprio corpo da cobrinha corta o tabuleiro em espaços pequenos. Se você anda pelas bordas e volta para elas depois de cada mordida, o seu corpo fica do lado de fora e o meio continua uma grande área aberta. A comida sempre aparece num quadrado vazio, então entre rapidinho para pegá-la e volte para fora.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "0,9",
              "0,10",
              "0,11",
              "0,12",
              "0,13",
              "0,14",
              "1,14",
              "2,14",
              "3,14",
              "4,14",
              "5,14",
              "6,14",
              "7,14",
              "8,14",
              "9,14",
              "10,14",
            ],
            food: [
              { at: "6,4", kind: "apple" },
              { at: "11,8", kind: "berry" },
            ],
            path: [
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "1,4",
              "2,4",
              "3,4",
              "4,4",
              "5,4",
              "6,4",
            ],
          },
          alt: "Um tabuleiro de 15 por 15 com paredes. A cobrinha está ao longo da borda de baixo e subindo pela borda esquerda, com a cabeça para cima. Uma linha pontilhada sobe pela borda esquerda e depois atravessa até uma maçã perto do meio de cima. O meio do tabuleiro está vazio.",
          caption:
            "O corpo forra as bordas, então o meio fica livre. Planeje a curva em direção à maçã alguns quadrados antes.",
        },
      ],
    },
    {
      heading: "Dica 2: vire cedo, não em cima da comida",
      blocks: [
        {
          type: "p",
          text: "Em alta velocidade, o último quadrado antes de uma parede ou do seu corpo é o pior lugar para decidir para onde ir. Escolha o caminho enquanto ainda está a alguns quadrados de distância: em qual linha ou coluna vai virar e para que lado vai depois da mordida.",
        },
        {
          type: "p",
          text: "Para fazer um retorno rápido, aperte as duas curvas uma logo depois da outra (por exemplo, para cima e depois para a esquerda). O GameLake guarda até três curvas em ordem, então um toque duplo rápido vira um retorno limpo em vez de uma batida. Uma curva direto de volta para o próprio pescoço é ignorada.",
        },
      ],
    },
    {
      heading: "Dica 3: nunca entre num espaço menor que o seu corpo",
      blocks: [
        {
          type: "p",
          text: "Esta é a regra que decide as partidas longas. Antes de entrar num espaço fechado, conte mais ou menos os quadrados dele. Se o espaço for menor que a sua cobrinha, vai faltar lugar antes que o seu rabo saia do caminho e abra uma saída. Vire para o outro lado, mesmo que a comida esteja lá dentro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            walls: true,
            body: [
              "9,6",
              "8,6",
              "7,6",
              "6,6",
              "5,6",
              "5,7",
              "5,8",
              "5,9",
              "4,9",
              "3,9",
              "2,9",
              "1,9",
              "0,9",
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "0,3",
              "0,2",
              "1,2",
              "2,2",
              "3,2",
              "4,2",
            ],
            danger: ["9,7"],
            path: ["9,5", "9,4", "9,3"],
          },
          alt: "Um tabuleiro de 10 por 10 com paredes. Uma cobrinha de 24 quadrados vai do canto de cima à esquerda, desce pela borda esquerda, passa pela borda de baixo e sobe e atravessa até a cabeça encostar na parede direita. Embaixo da cabeça há um espaço fechado de 12 quadrados vazios no canto inferior direito, marcado em laranja na entrada. Uma linha pontilhada mostra a cabeça virando para cima.",
          caption:
            "Uma cobrinha de 24 quadrados não sobrevive num espaço de 12: o rabo não abre uma saída a tempo. Vire para cima.",
        },
      ],
    },
    {
      heading: "Dica 4: siga o rabo quando estiver comprida",
      blocks: [
        {
          type: "p",
          text: "O rabo é a única parte da cobrinha que sempre se afasta. No GameLake você pode até entrar no quadrado que o rabo está deixando, porque ele já está livre quando a cabeça chega (a não ser que você tenha acabado de comer, quando o rabo fica parado um passo enquanto você cresce). Quando estiver encurralada, correr atrás do rabo ganha tempo até o espaço abrir de novo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: [
              "4,4",
              "4,5",
              "4,6",
              "5,6",
              "6,6",
              "6,5",
              "6,4",
              "6,3",
              "5,3",
              "4,3",
            ],
            path: ["4,3", "5,3", "6,3"],
            food: [{ at: "8,1", kind: "berry" }],
          },
          alt: "Uma cobrinha de 10 quadrados enrolada num laço pequeno, com a cabeça apontando para cima, para o quadrado da ponta do próprio rabo. Uma linha pontilhada segue o rabo pelo laço.",
          caption:
            "Entrar no quadrado que o rabo está deixando é seguro, então um laço apertado pode dar voltas enquanto você espera uma brecha.",
        },
      ],
    },
    {
      heading: "Dica 5: use as bordas no Fácil e no Médio",
      blocks: [
        {
          type: "p",
          text: "No Fácil e no Médio não há paredes: saia por um lado e você volta pelo lado oposto. Isso transforma o tabuleiro num circuito e dá atalhos. Uma comida perto da borda direita pode ficar mais perto indo para a esquerda pela borda. Lembre que o seu corpo também atravessa, então confira o outro lado antes de passar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: ["1,4", "0,4", "9,4", "8,4", "7,4", "7,5", "7,6"],
            food: [{ at: "3,4", kind: "apple" }],
            path: ["2,4", "3,4"],
          },
          alt: "Um tabuleiro de 10 por 10 sem paredes. A cabeça da cobrinha está perto da borda esquerda e o resto do corpo continua na borda direita, porque ela acabou de atravessar a lateral do tabuleiro. Uma maçã está dois quadrados à frente da cabeça.",
          caption:
            "Atravessando: a cobrinha saiu pela borda direita e voltou pela esquerda, bem ao lado da maçã.",
        },
      ],
    },
    {
      heading: "Dica 6: só vá atrás da lótus com o caminho livre",
      blocks: [
        {
          type: "p",
          text: "Às vezes aparece uma lótus dourada depois que você come. Ela vale cinco maçãs, faz você crescer três e mantém o combo, mas some depois de uns sete segundos. Vá atrás dela quando o caminho estiver aberto. Espremer-se por uma passagem apertada para alcançá-la é o jeito clássico de jogar fora uma partida longa, principalmente porque ela deixa você três quadrados mais comprida de uma vez.",
        },
      ],
    },
    {
      heading: "O caminho em zigue-zague para uma partida quase perfeita",
      blocks: [
        {
          type: "p",
          text: "Cobrinhas muito compridas precisam de um caminho fixo. O mais seguro varre o tabuleiro em linhas, indo e voltando como quem corta grama, então o corpo sempre fica em linhas paralelas arrumadas e nunca há um bolsão onde cair. É lento, então você perde combos, mas é assim que se jogam as partidas mais longas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "9,1",
              "10,1",
              "11,1",
              "12,1",
              "13,1",
              "14,1",
              "14,0",
              "13,0",
              "12,0",
              "11,0",
              "10,0",
              "9,0",
              "8,0",
              "7,0",
              "6,0",
            ],
            food: [{ at: "4,5", kind: "apple" }],
            path: zigzag(8, 1, -1, 5),
          },
          alt: "Um tabuleiro de 15 por 15 com paredes. A cobrinha vai para a direita pela linha de cima, depois desce e volta para a esquerda pela segunda linha. Uma linha pontilhada continua o vaivém pelas próximas linhas.",
          caption:
            "Cortando a grama: linhas inteiras de ida e volta, para o corpo nunca deixar uma brecha onde você possa ficar presa.",
        },
        {
          type: "p",
          text: "Um detalhe no Difícil: o tabuleiro de 15×15 tem um número ímpar de quadrados, e um circuito fechado numa grade sempre passa por um número par. Então nenhum circuito cobre os 225 quadrados, e o finalzinho de uma partida perfeita sempre precisa de um passo fora do padrão.",
        },
      ],
    },
    {
      heading: "Controles e outros detalhes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Guie** deslizando o dedo no tabuleiro, com as setas ou W, A, S, D, ou com o controle na tela.",
            "**Pause** com o botão de pausa ou com a barra de espaço. O jogo também pausa sozinho se você trocar de aba.",
            "**Comece no Fácil.** Passos mais lentos e bordas que se atravessam são o melhor lugar para aprender os hábitos das bordas e do rabo antes das paredes do Difícil.",
            "O seu recorde fica salvo para cada velocidade, então compare igual com igual.",
          ],
        },
        {
          type: "p",
          text: "Curioso para saber de onde o jogo veio? Leia [a história do jogo da cobrinha](/pt/guias/historia-do-jogo-da-cobrinha/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Dá para zerar o jogo da cobrinha?",
      "Só enchendo o tabuleiro inteiro, o que é dificílimo. A maioria dos jogadores tenta bater o próprio recorde ou uma meta de tamanho. No GameLake, tamanho 10 conta como vitória.",
    ],
    [
      "Qual é a melhor estratégia no jogo da cobrinha?",
      "Fique nas bordas, deixe o meio livre, planeje as curvas cedo, nunca entre num espaço menor que o seu corpo e siga o rabo quando estiver comprida.",
    ],
    [
      "Como fazer muitos pontos no jogo da cobrinha do GameLake?",
      "Jogue no Médio ou no Difícil para ter o multiplicador ×2 ou ×3, coma com menos de 3,5 segundos entre uma comida e outra para montar um combo de até ×5 e pegue as lótus douradas quando o caminho estiver livre.",
    ],
    [
      "A cobrinha atravessa as paredes?",
      "No Fácil e no Médio, sim: ela sai do outro lado. No Difícil as bordas são paredes sólidas e bater numa acaba a partida.",
    ],
    [
      "A cobrinha pode voltar para trás?",
      "Não. Uma curva direto de volta para onde você veio é ignorada, então não dá para bater no próprio pescoço apertando o lado errado.",
    ],
  ],
  related: ["snake-game-history", "how-to-win-2048", "bubble-shooter-tips"],
};

export default article;
