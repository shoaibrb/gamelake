import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "como-jogar-mini-golf",
  game: "minigolf",
  title: "Como jogar mini golf: regras, par e pontuação",
  seoTitle: "Como jogar mini golf: regras, par e pontuação | GameLake",
  description:
    "Regras do mini golf (minigolfe) sem complicação: como tacar, o que é par, como marcar pontos, penalidades na água, birdie, bogey e o hole in one.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "No mini golf você leva a bola do ponto de saída até o buraco com o menor número de tacadas possível. Cada buraco tem um **par**, o número de tacadas que um bom jogador precisa (normalmente 2 ou 3). Conte todas as tacadas, some **uma tacada de penalidade** se a bola cair na água ou sair do campo e, depois de todos os buracos, **vence o menor total**.",
  sections: [
    {
      heading: "As regras básicas",
      blocks: [
        {
          type: "p",
          text: "O mini golf (também chamado de minigolfe ou golfe em miniatura) é o golfe só com a parte das tacadas curtas. Cada buraco é uma pista curta e cercada, com o ponto de saída numa ponta e o buraco na outra, e obstáculos no meio: rampas, para-choques, túneis, água e o famoso moinho.",
        },
        {
          type: "ol",
          items: [
            "Coloque a bola no ponto de saída (o tapetinho de início) e taque em direção ao buraco.",
            "Jogue a bola de onde ela parar. Cada tacada conta como uma **tacada**, mesmo um toquinho.",
            "Continue tacando até a bola cair no buraco. Pronto, buraco terminado.",
            "Anote as suas tacadas no buraco e todo mundo passa para o próximo.",
            "Depois do último buraco (normalmente 9 ou 18), some as tacadas. **Vence o menor total**.",
          ],
        },
        {
          type: "p",
          text: "Os campos de verdade têm algumas regras da casa, que mudam de lugar para lugar. As mais comuns: espere a bola parar antes de tacar de novo, quem está mais longe do buraco joga primeiro, uma bola encostada na parede pode ser afastada o comprimento da cabeça do taco, e há um **máximo de tacadas por buraco** (muitas vezes 6) para um buraco difícil não segurar todo mundo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "e3",
            shots: [{ angle: 270, power: 72.5 }],
          },
          alt: "Um buraco de mini golf visto de cima: um gramado verde cercado por um muro de pedra, um deque de madeira estreito atravessando a água no meio, o ponto de saída embaixo e o buraco com uma bandeira verde-limão em cima. Uma linha pontilhada vai reto da bola no ponto de saída, por cima do deque, até o buraco.",
          caption:
            "Buraco 3 do percurso Fácil do GameLake: saída embaixo, buraco em cima, água aberta ao lado do deque. Uma tacada reta e média cai de primeira, um hole in one.",
        },
      ],
    },
    {
      heading: "O que significa par no mini golf?",
      blocks: [
        {
          type: "p",
          text: "**Par** é o número de tacadas que se espera que um bom jogador precise num buraco. No mini golf costuma ser 2 ou 3, com um par 4 de vez em quando para um buraco longo ou complicado. Some o par de todos os buracos e você tem o par do percurso inteiro.",
        },
        {
          type: "p",
          text: "A pontuação muitas vezes é dada em relação ao par: \"no par\" quer dizer que você empatou com ele, \"+3\" quer dizer três tacadas acima e \"−2\" duas abaixo. O golfe também tem um nome para cada resultado num buraco:",
        },
        {
          type: "table",
          head: ["Nome", "Tacadas no buraco", "Exemplo num par 3"],
          rows: [
            ["Hole in one (ace)", "1", "1"],
            ["Eagle", "2 abaixo do par", "1"],
            ["Birdie", "1 abaixo do par", "2"],
            ["Par", "Exatamente o par", "3"],
            ["Bogey", "1 acima do par", "4"],
            ["Duplo bogey", "2 acima do par", "5"],
          ],
          caption:
            "Num par 3, um hole in one também é um eagle; a maioria dos jogadores chama só de hole in one.",
        },
        {
          type: "p",
          text: "No GameLake cada par foi definido por um programa que joga o buraco com a física real do jogo: o par é o menor número de tacadas usando tacadas que ainda funcionam quando a mira ou a força saem um pouco erradas, e não uma jogada de sorte de uma em mil.",
        },
      ],
    },
    {
      heading: "Como marcar os pontos",
      blocks: [
        {
          type: "p",
          text: "Use um cartão com uma linha por jogador e uma coluna por buraco. Depois de cada buraco, anote quantas tacadas foram, incluindo as de penalidade. No fim, some cada linha. Ajuda escrever o par de cada buraco no alto, para todo mundo ver como está indo durante o jogo.",
        },
        {
          type: "table",
          head: ["Buraco", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Total"],
          rows: [
            ["Par", "2", "2", "2", "2", "2", "2", "2", "3", "3", "20"],
            ["Ana", "2", "3", "1", "2", "2", "4", "2", "3", "3", "22"],
            ["Ben", "3", "2", "2", "2", "3", "2", "2", "4", "3", "23"],
          ],
          caption:
            "Um cartão preenchido. Ana vence com 22, duas acima do par, mesmo com um 4 no buraco 6.",
        },
        {
          type: "p",
          text: "No jogo, o cartão se preenche sozinho embaixo do percurso. Cada quadrinho fica verde-azulado quando o resultado é abaixo do par e dourado num hole in one, e o total em relação ao par aparece em cima do percurso enquanto você joga.",
        },
      ],
    },
    {
      heading: "Penalidades: água, fora do campo e limite de tacadas",
      blocks: [
        {
          type: "p",
          text: "Se a bola cair na água ou pular para fora do campo, você **soma uma tacada de penalidade** e joga de novo de onde tacou (alguns campos deixam colocar a bola perto de onde ela saiu). Ou seja, um tchibum custa duas tacadas no total: a tacada em si e a penalidade.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "e3",
            shots: [{ angle: 247, power: 70, tone: "bad" }],
          },
          alt: "O mesmo buraco. Uma linha pontilhada laranja sai do ponto de saída mirando muito para a esquerda, passa pelo muro e sai pela lateral do deque de madeira para dentro da água, onde um anel laranja marca o tchibum.",
          caption:
            "Mirada um pouco à esquerda demais, a bola rola para fora do deque. É a tacada mais uma de penalidade, e a próxima é do ponto de saída de novo.",
        },
        {
          type: "ul",
          items: [
            "**Água ou fora do campo:** +1 tacada, jogue de novo de onde tacou.",
            "**Limite de tacadas:** a maioria dos campos para você num máximo por buraco, muitas vezes 6. No GameLake o limite é 10: depois disso a bola é recolhida e você marca 10 no buraco.",
            "**Obstáculos em movimento:** se uma pá do moinho ou um tronco em movimento devolver a bola, não há penalidade. Você só joga de onde ela parar.",
          ],
        },
      ],
    },
    {
      heading: "Como funciona o hole in one",
      blocks: [
        {
          type: "p",
          text: "Um hole in one (ou ace) é colocar a bola no buraco logo na primeira tacada. No mini golf eles são muito mais comuns do que no golfe de verdade, porque os buracos são curtos e as paredes podem guiar a bola. A velocidade importa tanto quanto a mira: uma bola que chega rápido demais pula por cima do buraco.",
        },
        {
          type: "p",
          text: "Alguns campos dão prêmio para um ace no último buraco. No GameLake um hole in one vale mais pontos do que qualquer outro resultado, o Hops solta fogos de artifício e ele aparece como um quadrinho dourado no seu cartão.",
        },
      ],
    },
    {
      heading: "Mini golf no GameLake",
      blocks: [
        {
          type: "p",
          text: "O [Mini Golf](/pt/jogos/mini-golf/) do GameLake coloca os buracos sobre vitórias-régias, deques de madeira e caminhos de pedra num lago. As regras são as mesmas: vence quem usar menos tacadas, água custa uma tacada e cada buraco tem um par.",
        },
        {
          type: "ul",
          items: [
            "**Tacar:** arraste para trás de qualquer ponto do percurso, como um estilingue, e solte. A seta mostra a direção e a força.",
            "**Fácil, Médio e Difícil** são percursos de nove buracos. O Fácil é todo cercado e mostra uma linha pontilhada no começo de cada tacada; o Médio e o Difícil têm água aberta, troncos, moinhos e rampas.",
            "**Diário:** um percurso novo de nove buracos todo dia, igual para todos, com três buracos fáceis, três médios e três difíceis.",
            "**2–4 jogadores:** passe um celular de mão em mão. Cada jogador termina o buraco na sua vez, e o cartão compartilhado guarda as tacadas de todos.",
            "**Corrida:** jogue os mesmos nove buracos que alguém online ao mesmo tempo. Vence quem usar menos tacadas; terminar mais buracos vence terminar menos.",
            "**Me ensina:** o Hops desenha uma boa linha e a força para a sua próxima tacada e explica por que funciona.",
          ],
        },
        {
          type: "p",
          text: "Pronto para baixar a sua pontuação? Leia as nossas [dicas de mini golf](/pt/guias/dicas-de-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quais são as regras básicas do mini golf?",
      "Leve a bola do ponto de saída até o buraco com o menor número de tacadas, sempre jogando de onde ela parou. Cada tacada conta, água ou fora do campo soma uma tacada de penalidade, e depois de todos os buracos vence o menor total.",
    ],
    [
      "O que é par no mini golf?",
      "Par é o número de tacadas que um bom jogador deve precisar num buraco, normalmente 2 ou 3 no mini golf. Uma abaixo do par é birdie, uma acima é bogey.",
    ],
    [
      "Existe um máximo de tacadas no mini golf?",
      "A maioria dos campos tem, muitas vezes 6 tacadas por buraco, para os buracos lentos não segurarem o grupo. No GameLake o limite é 10, e depois disso a bola é recolhida.",
    ],
    [
      "O que acontece se a bola cair na água no mini golf?",
      "Você soma uma tacada de penalidade e joga de novo do lugar de onde tacou, então o tchibum custa duas tacadas no total.",
    ],
    [
      "Qual é uma boa pontuação no mini golf?",
      "Terminar no par do percurso ou perto dele é uma rodada muito boa. Para a maioria dos jogadores casuais, algumas tacadas acima do par é normal, e um único hole in one já faz qualquer rodada valer a pena.",
    ],
    [
      "Quantos buracos tem um percurso de mini golf?",
      "A maioria dos campos tem 18 buracos, e os menores têm 9. Todos os percursos do GameLake, incluindo o Diário, têm 9 buracos.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
