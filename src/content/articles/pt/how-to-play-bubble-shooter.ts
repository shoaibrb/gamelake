import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-bubble-shooter",
  slug: "como-jogar-bubble-shooter",
  game: "bubbleshooter",
  title: "Como jogar Bubble Shooter: regras e dicas",
  seoTitle: "Como jogar Bubble Shooter: regras e dicas | GameLake",
  description:
    "Regras do Bubble Shooter para iniciantes: mirar, juntar três, bolinhas que caem e caçapas, objetivos, bolinhas especiais, power-ups e estrelas.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "No Bubble Shooter você mira com um lançador na parte de baixo da tela e atira bolinhas coloridas para cima, no tabuleiro. A bolinha gruda onde encosta e, quando se junta a **três ou mais da mesma cor**, elas estouram. As bolinhas que ficam sem nada segurando **caem** em caçapas de pontos e dão pontos extras. Cada fase tem **tiros limitados** e um **objetivo**: limpar o tabuleiro, salvar as tartaruguinhas presas, derrubar um número de bolinhas ou chegar a uma pontuação.",
  sections: [
    {
      heading: "O objetivo",
      blocks: [
        {
          type: "p",
          text: "Um monte de bolinhas fica pendurado no alto da tela, e cada fase diz o que fazer com ele. A ideia vem do fliperama Puzzle Bobble, de 1994, e desde então surgiram inúmeras versões. Este guia explica as regras do [Bubble Shooter do GameLake](/pt/jogos/bubble-shooter/), jogado num tabuleiro azul-meia-noite e tranquilo, com fases sem fim. O objetivo e os tiros restantes aparecem lá em cima:",
        },
        {
          type: "ul",
          items: [
            "**Limpe o tabuleiro:** estoure ou derrube todas as bolinhas.",
            "**Salve as tartarugas:** tem tartaruguinhas presas em bolhas. Faça cada uma cair cortando o que segura ela.",
            "**Derrube bolinhas:** solte um número certo de bolinhas.",
            "**Faça pontos:** chegue à pontuação indicada antes de acabarem os tiros.",
          ],
        },
        {
          type: "p",
          text: "Limpar o tabuleiro inteiro sempre vence, seja qual for o objetivo. Você perde a fase se os tiros acabarem antes, ou se uma bolinha parar abaixo da linha perto do lançador. Os tiros que sobram quando você vence dão bônus.",
        },
      ],
    },
    {
      heading: "Mirar e atirar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mire** arrastando em qualquer lugar acima do lançador. Uma linha pontilhada mostra por onde a bolinha vai passar.",
            "**Atire** soltando. Na tela de toque você também pode deslizar o dedo para os lados na faixa lá embaixo e soltar ali, assim o polegar nunca cobre a linha de mira. No computador, mire com as setas e atire com a barra de espaço.",
            "**Quique** os tiros nas paredes laterais para alcançar bolinhas que você não acerta de frente. A linha de mira mostra a tabela.",
            "A bolinha voa até encostar em outra bolinha ou no teto e então gruda no espaço livre mais próximo.",
          ],
        },
        {
          type: "p",
          text: "O tabuleiro é montado como uma colmeia: fileiras de 9 bolinhas se alternam com fileiras de 8 deslocadas meia bolinha para a direita, então cada bolinha pode encostar em até outras seis.",
        },
      ],
    },
    {
      heading: "Juntar três: como as bolinhas estouram",
      blocks: [
        {
          type: "p",
          text: "Quando sua bolinha para encostada em outras da **mesma cor**, conte o grupo ligado inteiro, incluindo a nova. Com três ou mais, o grupo estoura. Duas não bastam: a bolinha só fica ali, o que ainda pode ser útil como começo de um trio futuro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: ["abcabcabc", "bcadcabc", "ca.d.bca.", "e......."],
            shooter: "d",
            next: "a",
            target: "2,4",
            pop: ["1,3", "2,3", "2,4"],
            depth: 9,
          },
          alt: "Um tabuleiro de bolinhas coloridas. O lançador tem uma bolinha azul com uma gota, mirada num espaço ao lado de duas bolinhas azuis. A nova bolinha e as duas azuis que ela toca estão circuladas em verde-limão.",
          caption:
            "A bolinha azul para ao lado de duas azuis. Isso forma um grupo de três, então as três estouram.",
        },
        {
          type: "p",
          text: "No GameLake as bolinhas brilham suavemente no tabuleiro noturno, e cada cor tem seu próprio símbolo: um coração rosa, uma estrela cor de mel, uma folha verde-limão, uma gota azul-céu, uma lua lilás e uma flor cor de pêssego, então dá para combinar pela forma, não só pela cor.",
        },
      ],
    },
    {
      heading: "Bolinhas que caem e as caçapas de pontos",
      blocks: [
        {
          type: "p",
          text: "Depois de um estouro, todas as bolinhas que não estão mais ligadas ao teto, por uma corrente de outras bolinhas, caem do tabuleiro. A cor delas não importa. Bolinhas que caem valem mais do que as estouradas, e é assim que as fases grandes se resolvem rápido.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "abc.d.cab",
              "ab.ed.ab",
              "c..be...c",
              "..aa....",
              "..bb.....",
            ],
            shooter: "d",
            next: "c",
            target: "2,5",
            pop: ["0,4", "1,4", "2,5"],
            fall: ["1,3", "2,3", "2,4", "3,2", "3,3", "4,2", "4,3"],
            depth: 9,
          },
          alt: "Um tabuleiro onde um cacho de sete bolinhas está pendurado em duas bolinhas azuis lá em cima. O tiro completa um grupo azul de três, circulado em verde-limão, e as sete bolinhas penduradas embaixo estão circuladas com linhas laranja tracejadas.",
          caption:
            "Estourar as três azuis (verde-limão) solta as sete bolinhas de baixo (laranja tracejado). Cada uma pontua e cai numa caçapa que dá pontos extras.",
        },
        {
          type: "p",
          text: "As bolinhas que caem vão para **cinco caçapas de pontos** ao longo da parte de baixo, que valem **100, 250, 500, 250 e 100** pontos da esquerda para a direita. Uma bolinha cai mais ou menos embaixo de onde estava pendurada, com algum quique, então os cachos derrubados pelo meio costumam pontuar mais.",
        },
      ],
    },
    {
      heading: "Tiros, o teto e a linha",
      blocks: [
        {
          type: "p",
          text: "Cada fase tem um número fixo de **tiros**, mostrado no canto superior direito. Todos contam, inclusive os que estouram alguma coisa, então jogue pelo objetivo em vez de atirar no que é mais fácil.",
        },
        {
          type: "p",
          text: "Nas fases mais avançadas **o teto desce**: a cada poucos tiros o tabuleiro inteiro desce uma fileira. No Fácil isso começa na fase 20, no Médio na fase 8 e no Difícil desde a primeira fase. Se uma bolinha ficar abaixo da linha, você perde a fase. Por isso fique de olho nas bolinhas **mais baixas**, não na altura média do tabuleiro: um único fio pendurado no meio é o que chega primeiro à linha.",
        },
      ],
    },
    {
      heading: "Trocar e a próxima bolinha",
      blocks: [
        {
          type: "p",
          text: "Você sempre vê a **próxima** bolinha ao lado do lançador. Toque no lançador (ou aperte S no teclado) para trocar as duas. Trocar é de graça e dá para fazer quantas vezes quiser antes de atirar.",
        },
        {
          type: "p",
          text: "O lançador só carrega cores que **ainda estão no tabuleiro**. Quando você tira a última bolinha de uma cor, essa cor para de vir, então o fim de uma fase fica mais fácil à medida que as cores somem.",
        },
      ],
    },
    {
      heading: "Bolinhas especiais",
      blocks: [
        {
          type: "p",
          text: "As bolinhas especiais chegam aos poucos conforme você avança nas fases, na mesma ordem em todas as dificuldades:",
        },
        {
          type: "table",
          head: ["Bolinha", "O que faz", "Aparece na"],
          rows: [
            ["Bomba", "Explode dois anéis de bolinhas em volta quando seu tiro encosta nela ou quando uma bolinha do lado estoura", "Fase 2"],
            ["Arco-íris", "Entra em qualquer grupo de cor, então completa um trio de qualquer cor", "Fase 4"],
            ["Estrela", "Estoura todas as bolinhas da cor com que você acerta nela, no tabuleiro inteiro", "Fase 6"],
            ["Gelo", "Congelada: não combina com nada até uma bolinha do lado estourar e descongelar", "Fase 8"],
            ["Acorrentada", "Continua presa mesmo quando fica solta, até uma bolinha do lado estourar", "Fase 14"],
          ],
          caption: "As fases de chefão e o desafio diário costumam ter mais delas.",
        },
      ],
    },
    {
      heading: "Power-ups",
      blocks: [
        {
          type: "p",
          text: "Os power-ups são tiros especiais que você carrega no lugar de uma bolinha. Eles ficam numa bandeja embaixo do tabuleiro: toque num deles para carregar, ou aperte de 1 a 4 no computador. Você começa com alguns e só ganha mais jogando. Não tem nada para comprar.",
        },
        {
          type: "table",
          head: ["Power-up", "O que faz"],
          rows: [
            ["Bola de fogo", "Atravessa todas as bolinhas no caminho, quicando nas paredes"],
            ["Bomba", "Explode as bolinhas onde cair"],
            ["Arco-íris", "Estoura todos os grupos de cor que tocar"],
            ["Mira longa", "Mostra a linha de mira inteira e onde a bolinha vai parar, por 4 tiros"],
          ],
        },
        {
          type: "p",
          text: "Você ganha power-ups ao terminar uma fase com **3 estrelas** pela primeira vez, ao terminar **cada 5.ª fase** e ao vencer o **desafio diário**.",
        },
      ],
    },
    {
      heading: "Fases sem fim, dificuldade e o desafio diário",
      blocks: [
        {
          type: "p",
          text: "Não existe última fase. Fácil, Médio e Difícil são cada um uma jornada própria de fases 1, 2, 3 e assim por diante, e seu progresso e suas estrelas ficam salvos separadamente em cada um. Cada fase é criada a partir de uma forma (fileiras, coração, losango, arco, colunas, zigue-zague, funil, anéis ou asas) e é igual para todos os jogadores, então dá para comparar pontuações com os amigos. A dificuldade sobe aos poucos: mais cores, mais fileiras, mais bolinhas especiais e, mais tarde, um teto que desce. **A cada 10 fases vem uma fase de chefão**, com uma cor a mais, uma fileira a mais, um teto mais rápido e tartaruguinhas para salvar.",
        },
        {
          type: "table",
          head: ["Modo", "Cores", "Teto", "Linha de mira"],
          rows: [
            ["Fácil", "3, até 5", "Parado até a fase 20", "Inteira, até onde gruda"],
            ["Médio", "4, até 6", "Desce a partir da fase 8", "Mais curta"],
            ["Difícil", "5, até 6", "Desce desde a fase 1", "Curta"],
            ["Diário", "Uma fase Média do meio da jornada", "Como no Médio", "Mais curta"],
          ],
          caption:
            "O desafio diário é uma fase especial por dia, igual para todos os jogadores, com ranking próprio.",
        },
      ],
    },
    {
      heading: "Pontos, combos e estrelas",
      blocks: [
        {
          type: "table",
          head: ["O que acontece", "Pontos"],
          rows: [
            ["Cada bolinha que estoura", "50"],
            ["Cada bolinha que cai", "80, mais a caçapa (de 100 a 500)"],
            ["Cada tartaruga que você salva", "500"],
            ["Cada tiro que sobra quando você vence", "150"],
            ["Limpar o tabuleiro inteiro", "1.000 de bônus"],
          ],
          caption:
            "Descongelar gelo, quebrar correntes e queimar bolinhas com a Bola de fogo também dão alguns pontos.",
        },
        {
          type: "p",
          text: "Tiros seguidos que estouram alguma coisa formam um **combo**: o segundo vale ×1,25, o terceiro ×1,5, e assim por diante até o dobro de pontos. Um tiro que não estoura nada acaba com o combo.",
        },
        {
          type: "p",
          text: "Cada fase dá **de uma a três estrelas**. Vencer dá a primeira; a barra de estrelas lá em cima mostra os pontos para a segunda e a terceira. Quedas grandes, a caçapa do meio, combos longos e tiros guardados para o fim são o que rende três.",
        },
      ],
    },
    {
      heading: "Cinco dicas para iniciantes",
      blocks: [
        {
          type: "ol",
          items: [
            "**Leia o objetivo primeiro.** Numa fase de tartarugas, só importam mesmo as bolinhas que seguram as tartarugas.",
            "**Mire no que segura o resto.** Estourar três bolinhas perto do topo pode derrubar um cacho inteiro, e rende muito mais pontos do que estourar três lá embaixo.",
            "**Use as paredes.** Um tiro com tabela leva sua bolinha para trás dos obstáculos e para baixo das saliências.",
            "**Olhe a próxima bolinha antes de atirar.** Se a atual não tem um bom lugar, troque.",
            "**Travou? Toque em Me ensina.** O Hops, a tartaruga ao lado do lançador, mostra o melhor tiro e explica por quê.",
          ],
        },
        {
          type: "p",
          text: "Para saber mais sobre tabelas, bolinhas especiais, power-ups e como ganhar três estrelas, leia nossas [dicas de Bubble Shooter](/pt/guias/dicas-bubble-shooter/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se joga Bubble Shooter?",
      "Mire com o lançador e atire bolinhas no tabuleiro. Quando uma bolinha se junta a três ou mais da mesma cor, elas estouram, e as que ficam penduradas caem nas caçapas de pontos. Cumpra o objetivo da fase antes de acabarem os tiros e antes que alguma bolinha passe da linha de baixo.",
    ],
    [
      "Quantas bolinhas é preciso juntar?",
      "Três ou mais da mesma cor, contando a que você acabou de atirar. Duas da mesma cor ficam no tabuleiro. Uma bolinha arco-íris conta como qualquer cor.",
    ],
    [
      "Quantas fases existem?",
      "Elas nunca acabam. Fácil, Médio e Difícil têm cada um sua própria sequência infinita de fases, criadas a partir de formas e iguais para todos, com uma fase de chefão a cada 10 fases.",
    ],
    [
      "Como salvo as tartarugas?",
      "Faça as bolhas delas caírem. As bolhas de tartaruga não combinam com nenhuma cor, então estoure ou corte as bolinhas que ligam cada tartaruga ao teto e ela cai livre.",
    ],
    [
      "Como ganho power-ups?",
      "Jogando: termine uma fase com 3 estrelas pela primeira vez, termine cada 5.ª fase ou vença o desafio diário. Power-ups não podem ser comprados.",
    ],
    [
      "Como ganhar três estrelas no Bubble Shooter?",
      "Passe da terceira marca na barra de estrelas. Derrube cachos grandes sobre a caçapa do meio, mantenha os combos e vença com tiros de sobra, já que cada tiro que sobra vale 150 pontos.",
    ],
    [
      "O Bubble Shooter é grátis no GameLake?",
      "Sim. É grátis no navegador do celular, tablet ou computador, sem download, sem conta e sem nada para comprar.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
