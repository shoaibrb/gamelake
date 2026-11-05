import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "okey-strategy",
  slug: "estrategia-okey",
  game: "okey",
  title: "Estratégia de Okey: 9 dicas para bater primeiro",
  seoTitle: "Estratégia de Okey: dicas para ganhar mais | GameLake",
  description:
    "Táticas de Okey que ganham: guarde o okey, forme duplas abertas, leia os vizinhos, não alimente o jogador da direita e saiba quando ir de sete pares.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Para ganhar no Okey, **nunca descarte o okey** (é um coringa de graça para o próximo jogador), **guarde duplas abertas** como 5-6 vermelho, que crescem dos dois lados, em vez de buracos como 5-7, e **observe o que o jogador da sua direita pega**, para não descartar as pedras de que ele precisa. Conte as pedras já descartadas: quando as duas cópias de uma pedra já saíram, qualquer jogo que espera por ela está morto. Com cinco pares ou mais logo no começo, **ir de sete pares** costuma ser mais rápido.",
  sections: [
    {
      heading: "1. Descubra o okey e guarde",
      blocks: [
        {
          type: "p",
          text: "Assim que o indicador for virado, conte um a mais na cor dele e procure essa pedra no seu suporte. Os dois okeys são coringas, então transformam qualquer quase-jogo em jogo. **Nunca descarte um**: o jogador da sua direita ganha um coringa de graça.",
        },
      ],
    },
    {
      heading: "2. Prefira pontas abertas a buracos",
      blocks: [
        {
          type: "p",
          text: "Duas pedras em ordem da mesma cor podem virar sequência com **qualquer uma** das vizinhas: 5-6 vermelho espera um 4 ou um 7, quatro pedras possíveis no total. Duas pedras com um buraco precisam **exatamente** da pedra do meio: 5-7 vermelho só espera um 6 vermelho, duas pedras.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Aberta", tiles: ["r5", "r6"], note: "4 ou 7: 4 pedras" },
              { label: "Buraco", tiles: ["r5", "", "r7"], note: "só 6: 2 pedras" },
            ],
            ring: ["0,0", "0,1"],
            warn: ["1,0", "1,2"],
          },
          alt: "Duas fileiras. Aberta: 5 vermelho e 6 vermelho, circulados em verde-limão, esperando um 4 ou um 7, quatro pedras. Buraco: 5 vermelho e 7 vermelho, circulados em laranja, esperando só um 6, duas pedras.",
          caption: "Uma dupla aberta espera o dobro de pedras de um buraco.",
        },
      ],
    },
    {
      heading: "3. Descarte primeiro as pedras soltas",
      blocks: [
        {
          type: "p",
          text: "No começo da mão, descarte as pedras que não se ligam a nada: sem vizinha da mesma cor, sem número igual. Guarde as pedras que cabem em dois jogos possíveis (um 7 vermelho ao lado de um 6 vermelho que também poderia entrar numa trinca de 7); são as pedras mais flexíveis que você tem.",
        },
      ],
    },
    {
      heading: "4. Não alimente o jogador da sua direita",
      blocks: [
        {
          type: "p",
          text: "Tudo o que você descarta cai na frente do jogador da sua direita. Se ele pegou um 8 azul de você antes, provavelmente está montando algo com 7-9 azuis ou com 8. Descartar um 7 azul, um 9 azul ou outro 8 pode entregar a batida a ele. Na dúvida, descarte uma pedra que ele já deixou passar.",
        },
      ],
    },
    {
      heading: "5. Leia o jogador da sua esquerda",
      blocks: [
        {
          type: "p",
          text: "As pedras que o vizinho da esquerda descarta mostram o que ele não quer, e as que ele pega mostram o que ele quer. Pegar a pedra dele também mostra a todos o que você está juntando, então só pegue quando ela completar um jogo ou encaixar numa dupla forte.",
        },
      ],
    },
    {
      heading: "6. Conte as pedras mortas",
      blocks: [
        {
          type: "p",
          text: "Só existem duas cópias de cada pedra. Quando os dois 6 vermelhos já foram descartados, o seu buraco 5-7 vermelho nunca será preenchido sem o okey. Desfaça cedo os jogos mortos e use essas pedras em algo que ainda possa bater.",
        },
      ],
    },
    {
      heading: "7. Saiba quando ir de sete pares",
      blocks: [
        {
          type: "p",
          text: "Com **cinco pares ou mais** nas primeiras vezes, os sete pares costumam ser a batida mais rápida, e custam 4 pontos a todos em vez de 2. Mas fique de olho no que é descartado: um par precisa do único gêmeo exato de uma pedra, e se ele já saiu, esse par nunca vai se formar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [{ tiles: ["r3", "r3", "", "y9", "y9", "", "b12", "b12", "", "k5", "k5", "", "r11", "r11"] }, { tiles: ["b2", "y6", "k13"] }],
            ring: ["0,0", "0,1", "0,3", "0,4", "0,6", "0,7", "0,9", "0,10", "0,12", "0,13"],
          },
          alt: "Um suporte com cinco pares circulados em verde-limão: 3 vermelhos, 9 amarelos, 12 azuis, 5 pretos e 11 vermelhos, e embaixo três pedras soltas: 2 azul, 6 amarelo e 13 preto.",
          caption: "Já são cinco pares: mais dois e a mão termina valendo 4 pontos.",
        },
      ],
    },
    {
      heading: "8. Guarde o okey para a batida",
      blocks: [
        {
          type: "p",
          text: "Bater **descartando o okey** como última pedra dobra a sua vitória (4 pontos de cada um em vez de 2). Se o seu suporte está completo sem ele, guarde o okey até o fim e bata com ele. Sete pares mais o descarte do okey valem 8.",
        },
      ],
    },
    {
      heading: "9. Mostre o indicador",
      blocks: [
        {
          type: "p",
          text: "Se você recebeu o gêmeo do indicador, mostre-o na sua primeira vez: todos os outros perdem um ponto. É fácil esquecer, e sai de graça.",
        },
        {
          type: "p",
          text: "Treine essas táticas contra o Hops no [Okey do GameLake](/pt/jogos/okey/). **Me ensina** aponta a pedra para pegar ou descartar e explica por quê. Novo no jogo? Comece por [como jogar Okey](/pt/guias/como-jogar-okey/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor estratégia no Okey?",
      "Guarde o okey, forme duplas abertas, descarte primeiro as pedras soltas e evite descartar as pedras que o jogador da sua direita está juntando.",
    ],
    [
      "Vale a pena descartar o okey?",
      "Só como pedra de batida, porque dobra a sua vitória. Descartá-lo em qualquer outro momento dá um coringa de graça ao próximo jogador.",
    ],
    [
      "Quando ir de pares no Okey?",
      "Quando você tem cinco pares ou mais no começo da mão. Sete pares batem rápido e custam 4 pontos a todos.",
    ],
    [
      "Como saber do que os outros jogadores precisam?",
      "Observe as pedras que eles pegam do jogador anterior e as que descartam. As duas coisas mostram quais cores e números eles estão juntando.",
    ],
  ],
  related: ["how-to-play-okey", "dominoes-strategy", "mahjong-solitaire-strategy"],
};

export default article;
