import type { TranslatedArticle } from "../types";

/*
 * Localized, not just translated: the Portuguese game uses its own answer list
 * (src/games/wordguess/words/pt.answers.json, 419 words, accents dropped), so every
 * number and example below was recomputed on that list with the game's own scoring.
 */
const article: TranslatedArticle = {
  source: "best-starting-words",
  slug: "melhores-palavras-para-comecar",
  game: "wordguess",
  title: "Melhores palavras para começar jogos de 5 letras",
  seoTitle: "Melhores palavras para começar o jogo de 5 letras | GameLake",
  description:
    "Os melhores primeiros palpites, testados nas 419 respostas do Adivinhe a Palavra: letras mais comuns, segunda palavra, letras repetidas e cores.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "As melhores palavras para começar têm cinco letras diferentes e comuns. Na lista de 419 respostas do Adivinhe a Palavra em português, as letras mais comuns são A, O, R, E, I e L, e primeiros palpites feitos com elas, como **COLAR**, **CORAL**, **MORAL** e **TOCAR**, deixam só umas 11 respostas possíveis, em média. Evite letras repetidas no primeiro palpite e depois teste cinco letras novas, como COLAR seguido de VINTE.",
  sections: [
    {
      heading: "O que as cores significam",
      blocks: [
        {
          type: "p",
          text: "Depois de cada palpite, cada quadrado muda de cor para contar algo sobre aquela letra. No Adivinhe a Palavra do GameLake:",
        },
        {
          type: "ul",
          items: [
            "**Laranja**: a letra certa no lugar certo.",
            "**Turquesa com um pontinho**: a letra está na palavra, mas em outro lugar.",
            "**Escuro**: a letra não está na palavra (ou não tantas vezes quanto você digitou).",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "wordguess", answer: "GERAL", guesses: ["COLAR"] },
          alt: "O palpite COLAR. C está escuro, O está escuro, L está turquesa, A está laranja e R está turquesa.",
          caption:
            "A resposta é GERAL. O A está no lugar certo (laranja), o L e o R estão na palavra, mas em outro lugar (turquesa), e o C e o O não estão nela.",
        },
        {
          type: "p",
          text: "Se você está acostumado com jogos de palavras diários famosos, como o Termo, o laranja faz o papel do verde e o turquesa faz o papel do amarelo. O pontinho nos quadrados turquesa faz com que você nunca dependa só da cor.",
        },
        {
          type: "tip",
          text: "Acentos e cedilha não contam no jogo: LIMÃO vira LIMAO e AÇÃO vira ACAO. Por isso as palavras deste guia aparecem sem acento, do jeito que o jogo as mostra.",
        },
      ],
    },
    {
      heading: "Quais letras são mais comuns?",
      blocks: [
        {
          type: "p",
          text: "O primeiro palpite serve principalmente para testar letras, então contamos em quantas das **419 respostas** da lista em português do Adivinhe a Palavra cada letra aparece pelo menos uma vez. Cinco letras aparecem cada uma em quase um terço das respostas ou mais:",
        },
        {
          type: "table",
          head: ["Letra", "Respostas que a têm", "Porcentagem"],
          rows: [
            ["A", "245", "58,5%"],
            ["O", "238", "56,8%"],
            ["R", "200", "47,7%"],
            ["E", "155", "37,0%"],
            ["I", "129", "30,8%"],
            ["L", "118", "28,2%"],
            ["T", "93", "22,2%"],
            ["C", "87", "20,8%"],
            ["U", "85", "20,3%"],
            ["M", "78", "18,6%"],
          ],
          caption: "As dez letras mais comuns nas respostas do Adivinhe a Palavra em português.",
        },
        {
          type: "p",
          text: "Na outra ponta, **K, Y, Q, J e X** aparecem cada uma em no máximo 10 respostas (2,4% ou menos), então gastam um espaço à toa no começo. A posição também importa: **O** termina 35% das respostas e **R** termina 23% delas (pense em todos os verbos em -AR, -ER e -IR), enquanto **C** (12%) e **P** (10%) são as iniciais mais comuns. O **A** é a letra mais comum na segunda e na quarta posição.",
        },
      ],
    },
    {
      heading: "As melhores palavras para começar, testadas",
      blocks: [
        {
          type: "p",
          text: "Letras comuns são uma boa regra prática, mas o teste de verdade é quanto uma palavra reduz as opções. Para cada palavra inicial, coloramos a palavra contra cada uma das 419 respostas, exatamente como o jogo faz, e contamos quantas respostas ainda combinariam com aquelas cores. A média é quantas palavras você normalmente teria sobrando depois do primeiro palpite.",
        },
        {
          type: "table",
          head: ["Primeiro palpite", "Respostas que sobram, em média", "Pior caso"],
          rows: [
            ["**COLAR**", "10,7", "27"],
            ["**CORAL**", "10,9", "27"],
            ["**MORAL**", "11,0", "25"],
            ["**TOCAR**", "11,1", "29"],
            ["SOLAR", "11,3", "25"],
            ["LIMAO", "11,7", "33"],
            ["MAIOR", "12,4", "32"],
            ["AUDIO", "20,2", "48"],
            ["IDEIA", "42,1", "103"],
          ],
          caption:
            "Quanto menor, melhor. Calculado com as 419 respostas da lista em português do Adivinhe a Palavra do GameLake.",
        },
        {
          type: "p",
          text: "Qualquer palavra do topo da tabela é uma ótima escolha. Entre todos os 11.967 palpites aceitos, só algumas palavras raras, como LIRAO (8,4) e TIRAO (8,6), foram um pouco melhores que COLAR, e nenhuma delas é resposta. COLAR e CORAL dão quase a mesma informação e ainda trazem uma pequena chance de acertar de primeira.",
        },
        {
          type: "tip",
          text: "**Por que não uma palavra cheia de vogais?** AUDIO e IDEIA testam muitas vogais, mas as respostas em português já têm vogais de sobra, e o U e o D são bem mais raros que o R, o L e o C. Você descobre as vogais rapidinho com COLAR; são as consoantes que realmente dividem a lista.",
        },
      ],
    },
    {
      heading: "Uma boa segunda palavra",
      blocks: [
        {
          type: "p",
          text: "Se o primeiro palpite voltar quase todo escuro, não gaste o segundo repetindo essas letras. Uma segunda palavra com **cinco letras novas e comuns** testa dez letras em dois palpites, e o par certo deixa menos de duas respostas em média:",
        },
        {
          type: "table",
          head: ["Os dois primeiros palpites", "Respostas que sobram, em média"],
          rows: [
            ["COLAR, depois VINTE", "1,75"],
            ["CORAL, depois TENIS", "1,77"],
            ["TOCAR, depois FILME", "1,82"],
          ],
        },
        {
          type: "p",
          text: "Se o primeiro palpite já acendeu dois ou três quadrados, normalmente é melhor chutar uma palavra que combine com essas pistas. Mas quando sobram só algumas respostas, uma palavra que testa as letras que elas não têm em comum pode ser mais rápida, mesmo que ela própria não possa ser a resposta:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "CHAVE",
            guesses: ["COLAR", "VINTE", "CHAVE"],
            blank: 3,
          },
          alt: "Três palpites. COLAR: C laranja e A turquesa, o resto escuro. VINTE: V turquesa e E laranja, o resto escuro. CHAVE: os cinco quadrados laranja.",
          caption:
            "COLAR acha o C na posição 1 e um A em outro lugar, o que deixa quatro respostas: CHAVE, CHUVA, CAPIM e CAPUZ. O V em outro lugar e o E no fim, de VINTE, eliminam todas menos CHAVE.",
        },
      ],
    },
    {
      heading: "As letras podem se repetir?",
      blocks: [
        {
          type: "p",
          text: "Podem. **152 das 419 respostas (36,3%)** têm pelo menos uma letra duas vezes, como MESMO, AINDA, AGORA e ASSIM. Por isso uma letra repetida é um primeiro palpite fraco (testa só quatro letras), mas vale a pena considerar mais tarde, quando as pistas combinarem com uma palavra como MESMO.",
        },
        {
          type: "p",
          text: "As letras repetidas são coloridas uma cópia de cada vez. As letras no lugar certo são contadas primeiro, e cada cópia a mais só acende se a resposta ainda tiver outra para combinar:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordguess",
                answer: "NORMA",
                guesses: ["MESMO"],
              },
              alt: "O palpite MESMO contra a resposta NORMA: M, E e S escuros, o segundo M laranja e o O turquesa.",
              caption:
                "Resposta NORMA: ela tem um M só, então só acende o M que está no lugar certo.",
            },
            {
              diagram: {
                kind: "wordguess",
                answer: "ANDAR",
                guesses: ["AINDA"],
              },
              alt: "O palpite AINDA contra a resposta ANDAR: o primeiro A laranja, I escuro, N e D turquesa e o último A turquesa.",
              caption: "Resposta ANDAR: ela tem dois A, então os dois acendem.",
            },
          ],
        },
      ],
    },
    {
      heading: "Um plano simples para toda partida",
      blocks: [
        {
          type: "ol",
          items: [
            "Abra com uma palavra forte, como COLAR, CORAL, MORAL ou TOCAR, e fique com ela para aprender os padrões dela.",
            "Se acendeu uma cor ou nenhuma, jogue cinco letras novas em seguida (VINTE, TENIS, FILME ou parecida).",
            "Quando tiver duas ou três pistas, só chute palavras que combinem com todas elas.",
            "Pense na posição: O e R adoram o fim, C e P gostam do começo, e o A é muito comum na segunda e na quarta posição.",
            "Em dúvida entre algumas palavras? Escolha uma que também teste uma letra capaz de eliminar as outras.",
            "Lembre das repetidas. Se nada combinar, tente uma palavra com uma letra repetida.",
          ],
        },
      ],
    },
    {
      heading: "Diário, modo Difícil e Me ensina no GameLake",
      blocks: [
        {
          type: "p",
          text: "A palavra do **Diário** é a mesma para todo mundo que joga no mesmo idioma e muda à meia-noite, no seu horário. Ela percorre a lista inteira de respostas numa ordem embaralhada fixa, então uma palavra só volta depois que as 419 tiverem sido usadas. **Fácil**, **Médio** e **Difícil** são partidas de treino que você pode repetir à vontade: o Fácil escolhe entre as 150 palavras mais comuns e deixa você revelar uma letra, e o Difícil obriga você a manter cada letra laranja no lugar e a reaproveitar cada letra turquesa. No modo Difícil, uma segunda palavra com cinco letras novas só é permitida se o primeiro palpite voltou todo escuro.",
        },
        {
          type: "p",
          text: "No Fácil e no Médio, o **Me ensina** conta o que você já sabe e sugere uma palavra que combina com todas as pistas e testa as letras novas mais úteis. Sem nenhuma pista ainda, a sugestão dele é MAIOR, que também está na tabela acima.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor palavra para começar um jogo de 5 letras?",
      "Uma palavra com cinco letras diferentes e comuns. Testadas nas respostas do Adivinhe a Palavra em português, COLAR, CORAL, MORAL e TOCAR se saem melhor, deixando umas 11 das 419 respostas possíveis, em média.",
    ],
    [
      "A resposta pode ter a mesma letra duas vezes?",
      "Pode. Mais de 1 em cada 3 respostas do Adivinhe a Palavra em português tem uma letra repetida, como MESMO ou AINDA. Uma letra só acende tantas vezes quantas aparece na resposta.",
    ],
    [
      "O que significam as cores no Adivinhe a Palavra?",
      "Laranja quer dizer a letra certa no lugar certo. Turquesa com um pontinho quer dizer que a letra está na palavra, mas em outro lugar. Escuro quer dizer que ela não está na palavra.",
    ],
    [
      "AUDIO é uma boa palavra para começar?",
      "Não é a melhor. Ela acha vogais, mas deixa umas 20 respostas em média, contra umas 11 de COLAR ou CORAL, porque consoantes comuns como R, L e C dividem melhor a lista.",
    ],
    [
      "Devo usar a mesma palavra inicial todo dia?",
      "É um bom hábito. Você aprende o que cada padrão de cores da sua palavra costuma significar, e isso deixa o segundo palpite mais rápido e melhor.",
    ],
    [
      "A palavra do Diário se repete?",
      "Não por um bom tempo. O Diário percorre as 419 respostas numa ordem embaralhada fixa, uma por dia, antes de qualquer palavra voltar.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
  ],
};

export default article;
