import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-word-ladder",
  slug: "como-jogar-escada-de-palavras",
  game: "wordladder",
  title: "Como jogar escada de palavras: regras, par e um pouco de história",
  seoTitle: "Como jogar escada de palavras: regras e par | GameLake",
  description:
    "Como jogar escada de palavras: troque uma letra por vez, forme uma palavra de verdade a cada passo e chegue à meta. Regras, par, estrelas e história.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Numa escada de palavras você transforma uma palavra inicial numa palavra final **trocando uma letra por vez**, e **cada passo tem que ser uma palavra de verdade**. GATO vira PELO em três passos: GATO, GALO, GELO, PELO. O menor número de passos possível é o **par**; no GameLake, chegar à meta no par vale três estrelas.",
  sections: [
    {
      heading: "As regras",
      blocks: [
        {
          type: "p",
          text: "Uma escada de palavras dá a você duas palavras do mesmo tamanho: uma **palavra inicial** e uma **palavra final**, a meta. Sua tarefa é montar uma corrente de palavras entre elas. As regras são poucas:",
        },
        {
          type: "ol",
          items: [
            "Troque **exatamente uma letra** em cada passo.",
            "Deixe as outras letras no lugar: nada de acrescentar, tirar ou mudar letras de posição.",
            "Toda palavra da corrente precisa ser uma **palavra de verdade**. Nomes próprios e abreviações não valem.",
            "Continue até chegar à palavra final.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["GATO", "GALO", "GELO", "PELO"],
            focus: ["1,2", "2,1", "3,0"],
            found: [["0,0", "0,3"], ["3,0", "3,3"]],
          },
          alt: "Uma escada de palavras lida de cima para baixo: GATO, GALO, GELO, PELO. A palavra inicial GATO e a final PELO estão destacadas, e em cada linha a única letra que mudou tem um círculo dourado.",
          caption: "De GATO a PELO em três passos. Cada círculo marca a única letra que mudou em relação à palavra de cima.",
        },
        {
          type: "p",
          text: "GATO e PELO diferem em três letras, então três passos é o mínimo possível: cada uma dessas letras muda uma única vez e o O final fica parado. Nem toda escada é tão certinha: às vezes uma letra precisa mudar duas vezes, e isso custa um passo a mais. Nossas [dicas de escada de palavras](/pt/guias/dicas-escada-de-palavras/) explicam como perceber esses desvios.",
        },
      ],
    },
    {
      heading: "Como funciona um passo no GameLake",
      blocks: [
        {
          type: "p",
          text: "Na [Escada de palavras](/pt/jogos/escada-de-palavras/) a palavra inicial fica embaixo e a meta espera lá em cima. Você sobe um degrau por passo:",
        },
        {
          type: "ul",
          items: [
            "**Toque numa letra** da sua palavra e depois **toque na nova letra** do teclado. Se a palavra existir, ela vira o próximo degrau na hora.",
            "Ou **digite a palavra inteira** e aperte **Enviar**. No computador dá para usar o seu próprio teclado.",
            "Um passo que quebra as regras treme e é recusado, com o motivo: a palavra não está na lista, você trocou mais de uma letra ou é a mesma palavra.",
            "**Desfazer** volta o último passo quando você quiser, quantas vezes quiser.",
            "A letra que você acabou de trocar acende em dourado, e as letras que já batem com a meta ganham uma marquinha embaixo, para você ver o que ainda falta trocar.",
          ],
        },
        {
          type: "p",
          text: "O Hops acompanha cada passo. Ele comemora quando uma palavra te deixa **mais perto** da meta, chama de **passo de lado** quando é uma palavra de verdade mas não aproxima, e avisa quando um passo te deixa **mais longe**. Esses comentários são uma boa bússola nas escadas longas.",
        },
      ],
    },
    {
      heading: "Par e estrelas",
      blocks: [
        {
          type: "p",
          text: "Toda escada tem um **par**: o menor número de passos entre a palavra inicial e a meta. O jogo calcula o par com toda a sua lista de palavras, e cada escada é conferida para que o par possa ser alcançado com palavras do dia a dia. Suas estrelas dependem de quão perto você chega:",
        },
        {
          type: "table",
          head: ["Sua escada", "Estrelas"],
          rows: [
            ["Chegou à meta no par", "3 estrelas"],
            ["Um ou dois passos acima do par", "2 estrelas"],
            ["Três ou mais passos acima do par", "1 estrela"],
            ["Cada vez que você usa **Mostrar um passo**", "1 estrela a menos (nunca menos de 1)"],
          ],
          caption: "Como a Escada de palavras distribui estrelas.",
        },
        {
          type: "p",
          text: "A pontuação também premia usar poucos passos e terminar rápido, com mais pontos nos níveis difíceis. Um passo mostrado também baixa a pontuação, então vale a pena pensar antes de pedir um.",
        },
      ],
    },
    {
      heading: "Fácil, Médio e Difícil",
      blocks: [
        {
          type: "p",
          text: "Os três níveis de treino mudam o tamanho das palavras. Palavras mais longas têm menos vizinhas (palavras a uma letra de distância), então as escadas ficam mais longas e pedem mais planejamento.",
        },
        {
          type: "table",
          head: ["Nível", "Tamanho", "Par"],
          rows: [
            ["Fácil", "3 letras (SOL, MAR)", "3 ou 4 passos"],
            ["Médio", "4 letras (GATO, PELO)", "4 ou 5 passos"],
            ["Difícil", "5 letras (PRAZO, TRIBO)", "de 5 a 7 passos"],
          ],
          caption: "Cada jogo novo traz uma escada diferente do nível que você escolher.",
        },
        {
          type: "p",
          text: "A lista aceita formas normais das palavras, como plurais e verbos conjugados (CASAS, FALA, FEITO), mas não nomes próprios nem abreviações. Acentos e til não contam: PÃO vira PAO e CÉU vira CEU. Se quiser treinar antes no papel, experimente nossos [exemplos de escada de palavras com respostas](/pt/guias/exemplos-escada-de-palavras/), separados nos mesmos três níveis.",
        },
      ],
    },
    {
      heading: "A escada diária e as corridas online",
      blocks: [
        {
          type: "ul",
          items: [
            "**Diário**: uma escada de 4 letras por dia, a mesma para todo mundo que joga em português. Todo dia chega uma nova, e uma escada só volta depois que todas as outras já saíram.",
            "**Corrida**: escolha Corrida e depois **Partida rápida** para jogar com a próxima pessoa que estiver procurando, ou **Jogar com um amigo** para mandar um link ou código. Depois de uma contagem regressiva vocês recebem a mesma escada de 4 letras, uma barra mostra quanto cada um avançou e vence quem chegar primeiro à meta.",
          ],
        },
        {
          type: "tip",
          text: "Na corrida não há Me ensina nem Mostrar um passo, mas Desfazer continua valendo. A velocidade conta mais que o par, então um passo de lado rápido pode vencer uma longa reflexão.",
        },
      ],
    },
    {
      heading: "Me ensina e Mostrar um passo",
      blocks: [
        {
          type: "p",
          text: "Travou? Há dois tipos de ajuda, e eles funcionam de jeitos diferentes:",
        },
        {
          type: "ul",
          items: [
            "**Me ensina** faz o Hops dizer a próxima palavra de um caminho mais curto e explicar, por exemplo \"Troque o O de MOTO por A: MOTA. Depois mais 2 até BOLA.\" A letra a trocar e a tecla dela acendem, e você mesmo faz a jogada. Não custa nada.",
            "**Mostrar um passo** joga o próximo degrau por você, mas custa uma estrela e alguns pontos.",
          ],
        },
        {
          type: "p",
          text: "Me ensina é a melhor escolha quando você quer aprender: mostra a ideia por trás da jogada, não só a resposta. Quando o Hops apontar uma letra, pergunte-se por que essa, e logo você vai enxergar as mesmas jogadas sozinho.",
        },
      ],
    },
    {
      heading: "Um pouco de história: os Doublets de Lewis Carroll",
      blocks: [
        {
          type: "p",
          text: "A escada de palavras foi inventada por **Lewis Carroll**, o autor de Alice no País das Maravilhas. Ele contou que criou o jogo no Natal de 1877 para duas jovens amigas que não tinham o que fazer, e a partir de **29 de março de 1879** publicou os desafios na revista Vanity Fair com o nome de **Doublets**. No mesmo ano saiu um livrinho com eles.",
        },
        {
          type: "p",
          text: "Carroll chamava o par de palavras dadas de **doublet**, as palavras do meio de **links** (elos) e o conjunto de **chain** (corrente). Seu primeiro exemplo, em inglês, transformava HEAD (cabeça) em TAIL (cauda):",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["HEAD", "HEAL", "TEAL", "TELL", "TALL", "TAIL"],
            focus: ["1,3", "2,0", "3,2", "4,1", "5,2"],
            found: [["0,0", "0,3"], ["5,0", "5,3"]],
          },
          alt: "A corrente em inglês de Lewis Carroll lida de cima para baixo: HEAD, HEAL, TEAL, TELL, TALL, TAIL, com a letra trocada circulada em cada linha. A terceira letra aparece circulada duas vezes, em TELL e em TAIL.",
          caption: "HEAD a TAIL em cinco passos. A terceira letra muda duas vezes (de A para L e de L para I), por isso são cinco passos e não quatro.",
        },
        {
          type: "p",
          text: "Desde então o jogo ganhou muitos nomes em inglês: laddergrams, word links, word chains e **word golf**, nome que o romancista Vladimir Nabokov usou em Fogo Pálido (1962), bem apropriado para um jogo em que você conta tacadas contra um par. Mais tarde, o cientista da computação Donald Knuth estudou escadas com 5.757 palavras comuns de cinco letras em inglês e descobriu que algumas, como ALOOF, não se ligam a nenhuma outra.",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se joga escada de palavras?",
      "Troque uma letra por vez para transformar a palavra inicial na palavra final. Todas as palavras do meio precisam existir e as letras não mudam de lugar. De GATO a PELO: GATO, GALO, GELO, PELO.",
    ],
    [
      "O que significa par na escada de palavras?",
      "Par é o menor número de passos em que a escada pode ser resolvida. No GameLake, chegar no par vale três estrelas, um ou dois passos a mais valem duas, e mais que isso vale uma.",
    ],
    [
      "Quem inventou a escada de palavras?",
      "Lewis Carroll, que a publicou como \"Doublets\" na revista Vanity Fair em 1879. Seu primeiro desafio transformava HEAD (cabeça) em TAIL (cauda).",
    ],
    [
      "Dá para acrescentar ou tirar letras numa escada de palavras?",
      "Não. Todas as palavras têm o mesmo tamanho da palavra inicial, e em cada passo você só substitui uma letra.",
    ],
    [
      "Existe uma escada de palavras diária?",
      "Sim. A Escada de palavras do GameLake tem uma escada diária nova de 4 letras todo dia, a mesma para todo mundo que joga em português.",
    ],
  ],
  related: ["word-ladder-examples", "word-ladder-tips", "how-to-unscramble-words", "best-starting-words"],
};

export default article;
