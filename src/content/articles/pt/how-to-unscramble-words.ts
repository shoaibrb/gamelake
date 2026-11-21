import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-unscramble-words",
  slug: "como-desembaralhar-palavras",
  game: "scramble",
  title: "Como desembaralhar palavras: 9 truques que funcionam",
  seoTitle: "Como desembaralhar palavras: 9 truques | GameLake",
  description:
    "Como desembaralhar letras de cabeça: a primeira letra, duplas e finais típicos do português, vogais e consoantes, e a dica.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Para desembaralhar uma palavra, **procure primeiro grupos de letras comuns**: duplas como CH, LH, NH, RR, SS e QU, e finais como -ÇÃO, -MENTE, -ADO, -EIRO ou -DADE. Separe-os e teste as letras que sobram em volta, **começando por uma primeira letra provável**. Separar vogais e consoantes, usar a dica ou o tema e **reescrever as letras em outra ordem** (ou em círculo) ajuda a palavra a aparecer.",
  sections: [
    {
      heading: "1. Separe os finais",
      blocks: [
        {
          type: "p",
          text: "Muitas palavras longas em português terminam de poucos jeitos. Se você vê as letras de **-ÇÃO, -MENTE, -ADO, -IDO, -EIRO, -DADE ou -ANÇA**, separe-as como um bloco. O que sobra é um passatempo bem mais curto.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "ÇOÃTASE", highlight: [0, 1, 2], slots: "____ÇÃO" },
          alt: "As letras embaralhadas Ç O Ã T A S E em fichas cor de creme, com Ç, O e Ã destacadas em amarelo. Embaixo, a fileira da resposta termina em Ç Ã O e tem quatro espaços na frente.",
          caption: "Ç, Ã e O formam -ÇÃO. Sobram T, A, S e E: ESTA + ÇÃO = ESTAÇÃO.",
        },
      ],
    },
    {
      heading: "2. Procure letras que andam juntas",
      blocks: [
        {
          type: "p",
          text: "Algumas letras quase sempre aparecem juntas. Achá-las encolhe ainda mais o passatempo:",
        },
        {
          type: "table",
          head: ["Procure", "Exemplos"],
          rows: [
            ["CH, LH, NH", "CHUVA, FILHO, BANHO"],
            ["RR e SS (só entre vogais)", "CARRO, PASSO, TERRA"],
            ["QU e GU antes de E ou I", "QUEIJO, PARQUE, GUERRA, GUITARRA"],
            ["Grupos no começo: BR, CR, PL, TR, PR", "BRAÇO, CREME, PLANO, TREM, PRAIA"],
            ["Ç e til (Ã, Õ)", "CORAÇÃO, MÃE, LIMÕES"],
          ],
          caption: "Duplas de letras comuns em português.",
        },
      ],
    },
    {
      heading: "3. Adivinhe a primeira letra",
      blocks: [
        {
          type: "p",
          text: "As palavras ficam muito mais fáceis de ver quando a primeira letra está fixa. Teste cada consoante na frente, uma de cada vez, e diga em voz alta o começo da palavra: «B… BR… BRA…». Letras como Ç, NH, LH, RR e SS nunca começam uma palavra.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "ÇOARB", slots: "B____", highlight: [4] },
          alt: "As letras embaralhadas Ç O A R B, com o B destacado em amarelo. Embaixo, a fileira da resposta começa com B e tem quatro espaços.",
          caption: "Teste primeiro o B: BR é um começo muito comum. BR + A + Ç + O = BRAÇO.",
        },
      ],
    },
    {
      heading: "4. Separe vogais e consoantes",
      blocks: [
        {
          type: "p",
          text: "Escreva as vogais (A, E, I, O, U) numa linha e as consoantes em outra. Em português as palavras alternam muito entre umas e outras, então um padrão consoante-vogal-consoante-vogal é um bom primeiro chute. E quase todas as palavras terminam em vogal ou em M, S, R, L ou Z.",
        },
      ],
    },
    {
      heading: "5. Use a dica ou o tema",
      blocks: [
        {
          type: "p",
          text: "O tema é a melhor ajuda que você vai ter. Se o tema é **Frutas**, pense em algumas frutas e compare com as letras: BANANA, LARANJA, CEREJA… A maioria dos passatempos, incluindo o [Anagramas do GameLake](/pt/jogos/anagramas/), dá um tema exatamente por isso.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", theme: "Frutas", tiles: "JAREEC", slots: "CEREJA", solved: true },
          alt: "O tema Frutas em cima das letras embaralhadas J A R E E C. Embaixo, a resposta CEREJA em fichas verdes.",
          caption: "Com o tema Frutas, JAREEC sai rápido: CEREJA. E se as letras formarem outra palavra da lista, o jogo também aceita.",
        },
      ],
    },
    {
      heading: "6. Reescreva as letras em outra ordem",
      blocks: [
        {
          type: "p",
          text: "O cérebro trava na ordem que viu primeiro. Escreva as letras de novo, **em círculo**, em ordem alfabética ou de trás para frente. No jogo online, toque em **Embaralhar**. Uma arrumação nova muitas vezes faz a palavra saltar aos olhos.",
        },
      ],
    },
    {
      heading: "7. Conte as letras",
      blocks: [
        {
          type: "p",
          text: "Se você achou uma palavra mas sobrou uma letra, não é a resposta. Conte quantas vezes cada letra aparece, principalmente as dobradas: CARRO tem dois R, e PASSO dois S.",
        },
      ],
    },
    {
      heading: "8. Procure palavras menores dentro",
      blocks: [
        {
          type: "p",
          text: "Palavras longas costumam ser feitas de outras curtas. Procure palavrinhas escondidas nas letras, como GUARDA e CHUVA em GUARDA-CHUVA ou PASSA e TEMPO em PASSATEMPO. Palavras compostas são comuns nos passatempos por tema.",
        },
      ],
    },
    {
      heading: "9. Pratique um pouco todo dia",
      blocks: [
        {
          type: "p",
          text: "Desembaralhar letras fica mais rápido com prática, porque você começa a reconhecer padrões sem pensar. Um desafio diário é o hábito mais fácil: o [desafio diário do Anagramas](/pt/jogos/anagramas/) do GameLake traz um tema novo todo dia para todo mundo. Para treinar por temporada, experimente as nossas palavras embaralhadas de [Natal](/pt/guias/palavras-embaralhadas-natal/), [Ação de Graças](/pt/guias/palavras-embaralhadas-acao-de-gracas/) e [Halloween](/pt/guias/palavras-embaralhadas-halloween/), com respostas.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é o jeito mais rápido de desembaralhar uma palavra?",
      "Separe finais como -ÇÃO ou -MENTE, procure duplas como CH, LH ou QU e teste uma primeira letra provável. Um tema ou uma dica estreitam tudo na hora.",
    ],
    [
      "As mesmas letras podem formar mais de uma palavra?",
      "Muitas vezes sim: AMOR e ROMA, ou LOBO e BOLO. No Anagramas do GameLake vale qualquer palavra da lista que use exatamente as mesmas letras.",
    ],
    [
      "Desembaralhar palavras faz bem para a cabeça?",
      "É um bom treino de ortografia, vocabulário e reconhecimento de padrões, e muita gente usa passatempos de palavras como um pequeno exercício mental diário.",
    ],
    [
      "Com que letras as palavras costumam começar em português?",
      "C, A, P, E e S começam muitíssimas palavras. Ç, NH, LH, RR e SS nunca começam uma palavra, e o Q quase sempre vem seguido de U.",
    ],
  ],
  related: ["christmas-word-scramble", "halloween-word-scramble", "best-starting-words", "how-to-find-words-in-a-word-search"],
};

export default article;
