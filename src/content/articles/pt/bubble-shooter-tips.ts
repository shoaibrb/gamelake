import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "dicas-bubble-shooter",
  game: "bubbleshooter",
  title: "Dicas de Bubble Shooter: como passar de todas as fases",
  seoTitle: "Dicas de Bubble Shooter: como passar de fase | GameLake",
  description:
    "Passe de fase no Bubble Shooter com menos tiros: derrube cachos, use tabelas, salve as tartarugas, use bolinhas especiais e power-ups, faça 3 estrelas.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "Para passar de uma fase no Bubble Shooter, **mire nas bolinhas que seguram cachos grandes**: estoure essas e tudo o que está pendurado embaixo cai de uma vez, por muito mais pontos. **Quique os tiros nas paredes** para chegar a buracos que você não alcança de frente, **troque** de bolinha quando a cor atual não encaixar e **jogue pelo objetivo da fase**, porque cada fase tem um número limitado de tiros.",
  sections: [
    {
      heading: "Como funciona uma fase",
      blocks: [
        {
          type: "p",
          text: "Você mira o lançador lá de baixo e atira uma bolinha de cada vez. Ela gruda onde encosta em outra bolinha ou no teto. Se ela se juntar a um grupo de **três ou mais da mesma cor**, o grupo inteiro estoura, e as bolinhas que não estão mais ligadas ao teto caem nas caçapas de pontos lá embaixo. Cada fase tem um objetivo (limpar o tabuleiro, salvar as tartaruguinhas presas, derrubar um número de bolinhas ou chegar a uma pontuação) e um número fixo de tiros, mostrado no canto superior direito. Se os tiros acabarem ou uma bolinha passar da linha de baixo, você tenta a fase de novo.",
        },
        {
          type: "p",
          text: "No GameLake cada cor também tem seu próprio símbolo (coração, estrela, folha, gota, lua e flor), então dá para combinar pela forma, não só pela cor.",
        },
      ],
    },
    {
      heading: "1. Derrube cachos em vez de só estourar",
      blocks: [
        {
          type: "p",
          text: "Estourar três bolinhas tira três. Estourar as três de onde **pende** um cacho inteiro pode tirar quinze. Antes de cada tiro, procure grupinhos de uma cor perto do topo dos quais tudo o que está embaixo depende. Esses são seus melhores alvos, mesmo que um grupo maior da mesma cor lá embaixo seja mais fácil de acertar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "aab..dd..",
              "ab...bff",
              "cc...eecc",
              "d....ab.",
              "......a..",
            ],
            shooter: "d",
            next: "e",
            target: "0,4",
            pop: ["0,4", "0,5", "0,6"],
            fall: [
              "1,5",
              "1,6",
              "1,7",
              "2,5",
              "2,6",
              "2,7",
              "2,8",
              "3,5",
              "3,6",
              "4,6",
            ],
          },
          alt: "Um tabuleiro de Bubble Shooter. Uma bolinha azul é atirada reto para o teto, ao lado de duas bolinhas azuis. Um cacho de dez bolinhas de outras cores está pendurado nessas duas azuis, à direita.",
          caption:
            "Atire a azul reto para cima ao lado das duas azuis do teto. Três estouram (verde-limão) e as dez bolinhas penduradas nelas (laranja) caem.",
        },
        {
          type: "p",
          text: "E ainda vale mais. No GameLake cada bolinha estourada vale 50 pontos, enquanto cada bolinha que cai vale 80 **mais** a caçapa em que ela cai (de 100 a 500). O tiro acima dá pelo menos 150 pelos estouros e 1.800 pelas dez que caem; estourar três bolinhas soltas em outro lugar daria 150.",
        },
      ],
    },
    {
      heading: "2. Tiros com tabela nas paredes",
      blocks: [
        {
          type: "p",
          text: "As paredes laterais são suas melhores amigas. Uma bolinha que quica na parede chega em ângulo, então alcança buracos escondidos atrás de outras bolinhas ou embaixo de uma saliência. A linha de mira mostra a tabela: no Fácil ela vai até onde a bolinha gruda, enquanto no Médio e no Difícil é mais curta e o resto você calcula.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "bbcceeddf",
              "bcceedfd",
              "baaedeff.",
              "..dfeb..",
              "..edfe...",
              "..ce.d..",
            ],
            shooter: "a",
            next: "c",
            target: "3,1",
            bounce: "left",
            pop: ["2,1", "2,2", "3,1"],
          },
          alt: "Uma bolinha rosa quica na parede esquerda e sobe até um pequeno buraco embaixo de duas bolinhas rosa do lado esquerdo. Um tiro reto até esse buraco bateria nas bolinhas penduradas no meio.",
          caption:
            "O buraco embaixo das duas rosa fica escondido atrás das bolinhas do meio. Quicando na parede esquerda, a rosa entra e três estouram.",
        },
        {
          type: "tip",
          text: "Quanto mais perto da parede está o alvo, mais alto na parede tem que ser o quique. Para um alvo mais para dentro, quique mais embaixo. No celular, deslize o polegar pela faixa de baixo para ajustar o ângulo sem cobrir a linha de mira.",
        },
      ],
    },
    {
      heading: "3. Use a troca e planeje duas bolinhas à frente",
      blocks: [
        {
          type: "p",
          text: "Você sempre vê a próxima bolinha ao lado do lançador. Toque no lançador (ou aperte S) para atirar ela primeiro. Antes de atirar, olhe as duas: se a cor atual não tem um bom lugar mas a próxima tem, troque. Se as duas encaixam, jogue a que prepara a outra, por exemplo colocando uma azul agora para que a próxima azul estoure um grupo.",
        },
      ],
    },
    {
      heading: "4. Jogue pelo objetivo",
      blocks: [
        {
          type: "ul",
          items: [
            "**Salve as tartarugas:** uma bolha de tartaruga nunca combina com uma cor, então ela só fica livre quando cai. Ache as bolinhas que ligam ela ao teto e corte essas. As tartarugas costumam ficar lá no alto, então uma tabela até a fileira de cima muitas vezes é o caminho mais rápido.",
            "**Derrube bolinhas:** só contam as que caem, não as estouradas. Deixe de lado os estouros fáceis e vá atrás dos elos que seguram cachos grandes.",
            "**Faça pontos:** derrube cachos sobre a caçapa do meio e mantenha o combo. Cada tiro que sobra quando você chega à pontuação vale mais 150.",
            "**Limpe o tabuleiro:** acabe com as cores. Quando a última bolinha de uma cor some, ela para de vir no lançador.",
          ],
        },
      ],
    },
    {
      heading: "5. Faça as bolinhas especiais trabalharem para você",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bomba:** explode quando seu tiro encosta nela ou quando uma bolinha do lado estoura, limpando dois anéis em volta. Detone ela onde também solte um cacho e você leva a queda junto.",
            "**Arco-íris:** entra em qualquer cor, então é um trio de graça para o que estiver no lançador. Guarde para uma cor que não tem outro lugar.",
            "**Estrela:** acerte nela com a cor que mais aparece no tabuleiro, e todas as bolinhas dessa cor estouram de uma vez.",
            "**Gelo:** uma bolinha congelada não combina até algo do lado estourar. Descongele primeiro ou trate como parede por enquanto.",
            "**Acorrentada:** continua presa mesmo quando você corta o que segura. Estoure algo do lado para quebrar a corrente antes de contar com uma grande queda embaixo dela.",
          ],
        },
      ],
    },
    {
      heading: "6. Guarde os power-ups para as fases difíceis",
      blocks: [
        {
          type: "p",
          text: "Os power-ups são ganhos, nunca comprados: por terminar uma fase com 3 estrelas pela primeira vez, a cada 5.ª fase e pelo desafio diário. Então use onde faz diferença. Uma **Bola de fogo** atirada pela parte mais cheia de uma fase de chefão queima uma faixa inteira e quica nas paredes. Uma **Bomba** no meio de um monte limpa um anel de cores misturadas. Um **Arco-íris** colocado entre vários grupos de cor estoura todos eles. A **Mira longa** mostra a linha de mira inteira e onde a bolinha para por 4 tiros, ideal para uma série de tabelas difíceis no Médio ou no Difícil.",
        },
        {
          type: "tip",
          text: "No computador, as teclas de 1 a 4 carregam os power-ups, assim você não tira os olhos do tabuleiro.",
        },
      ],
    },
    {
      heading: "7. Fique à frente do teto",
      blocks: [
        {
          type: "p",
          text: "Nas fases mais avançadas o tabuleiro inteiro desce uma fileira a cada poucos tiros, e **todo tiro conta**, inclusive os que estouram alguma coisa:",
        },
        {
          type: "table",
          head: ["Modo", "Cores", "O teto desce", "Linha de mira"],
          rows: [
            ["Fácil", "3, até 5", "A partir da fase 20, no início a cada 14 tiros", "Inteira"],
            ["Médio", "4, até 6", "A partir da fase 8, no início a cada 11 tiros", "Mais curta"],
            ["Difícil", "5, até 6", "Desde a fase 1, no início a cada 9 tiros", "Curta"],
          ],
          caption:
            "O teto fica um pouco mais rápido conforme as fases avançam, e mais ainda nas fases de chefão.",
        },
        {
          type: "p",
          text: "Fique de olho nas bolinhas **mais baixas**, não na média. Um fio comprido pendurado no meio chega à linha muito antes do resto do tabuleiro. Quando uma descida estiver chegando, gaste um tiro tirando o que está pendurado mais embaixo, mesmo que não seja o tiro que mais pontua.",
        },
      ],
    },
    {
      heading: "8. Mais estrelas: combos, caçapas e tiros de sobra",
      blocks: [
        {
          type: "p",
          text: "Vencer dá uma estrela; a barra de estrelas lá em cima mostra os pontos para a segunda e a terceira. Três coisas fazem você subir. **Combos:** cada tiro seguido que estoura alguma coisa multiplica os pontos (×1,25, ×1,5 e até o dobro), então evite tiros desperdiçados. **Caçapas:** cachos derrubados pelo meio caem na caçapa de 500. **Tiros de sobra:** cada tiro que sobra quando você vence vale 150, e limpar o tabuleiro inteiro soma 1.000.",
        },
      ],
    },
    {
      heading: "Erros comuns",
      blocks: [
        {
          type: "ul",
          items: [
            "**Estourar o grupo mais fácil** em vez do que segura um cacho.",
            "**Esquecer o objetivo,** por exemplo estourando bolinhas lá embaixo numa fase de tartarugas.",
            "**Atirar sempre reto pelo meio,** o que empilha bolinhas no centro e leva elas mais rápido até a linha.",
            "**Não olhar a próxima bolinha** antes de atirar a atual.",
            "**Contar com uma bolinha de gelo ou acorrentada** antes de estourar algo do lado dela.",
          ],
        },
        {
          type: "p",
          text: "Comece no Fácil, onde a linha de mira mostra exatamente onde a bolinha vai grudar, para treinar as tabelas. Depois passe para o Médio e o Difícil, onde a linha fica mais curta e você tem que calcular o quique. Se travar, toque em **Me ensina** e o Hops mostra o melhor tiro. Se você curte esse tipo de quebra-cabeça, experimente nossas [dicas do Jogo de Blocos](/pt/guias/dicas-jogo-de-blocos/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se ganha no Bubble Shooter?",
      "Cumpra o objetivo da fase antes de acabarem os tiros e antes que alguma bolinha passe da linha de baixo. Mire nas bolinhas que seguram grupos grandes para que cachos inteiros caiam de uma vez.",
    ],
    [
      "Qual a melhor estratégia no Bubble Shooter?",
      "Derrube cachos estourando as bolinhas de onde eles pendem, use tabelas nas paredes para chegar a buracos escondidos, troque quando a cor atual não encaixar e jogue sempre pelo objetivo da fase.",
    ],
    [
      "Como fazer tabela no Bubble Shooter?",
      "Mire numa parede lateral em vez das bolinhas. A bolinha quica no mesmo ângulo e assim alcança buracos atrás de outras bolinhas. A linha de mira pontilhada do GameLake mostra o quique.",
    ],
    [
      "Bolinhas que caem valem mais?",
      "Sim. No GameLake uma bolinha estourada vale 50 pontos, enquanto uma que cai vale 80 mais a caçapa em que cai, de 100 nas pontas a 500 no meio.",
    ],
    [
      "Como salvo as tartarugas?",
      "Corte o que segura elas. Uma bolha de tartaruga nunca combina com uma cor, então estoure as bolinhas que ligam ela ao teto e ela cai livre.",
    ],
    [
      "Quando devo usar um power-up?",
      "Nas fases que você não passa sem um, como as de chefão. Power-ups só se ganham jogando, então guarde para onde uma Bola de fogo ou uma Bomba limpe muita coisa de uma vez.",
    ],
    [
      "Dá para jogar Bubble Shooter sem distinguir cores?",
      "Dá. Cada cor tem seu próprio símbolo, então daltônicos podem combinar as bolinhas pela forma.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
