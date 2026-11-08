import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-strategy",
  slug: "como-ganhar-no-buraco",
  game: "burraco",
  title: "Como ganhar no Buraco: dicas de estratégia",
  seoTitle: "Como ganhar no Buraco: 7 dicas de estratégia | GameLake",
  description:
    "Como ganhar no Buraco: quando pegar o descarte, como fazer um buraco limpo, quando pegar o pozzetto, o que descartar e como bater primeiro.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Para ganhar no Buraco, faça um buraco limpo cedo, pegue o descarte quando ele aumentar um jogo e pegue o pozzetto antes de a mão acabar.** Um buraco limpo vale 200, o dobro de um sujo. Guarde coringas e 2 para lacunas que não dá para preencher de outro jeito, descarte cartas que não ajudem o Hops e baixe as cartas altas antes de bater.",
  sections: [
    {
      heading: "1. Busque um buraco limpo",
      blocks: [
        {
          type: "p",
          text: "Um buraco limpo (sem curinga) marca **+200**; um sujo marca +100. Comece uma sequência de um naipe e vá juntando cartas naturais. Use um curinga só para preencher uma lacuna que você não pode esperar, e pense duas vezes antes de pôr um curinga em uma sequência que já tem 6 cartas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["5♠", "6♠", "7♠", "8♠", "9♠", "10♠", "J♠"],
              },
            ],
          },
          alt: "Uma sequência de sete espadas, do cinco ao valete.",
          caption: "Sete espadas naturais: um buraco limpo.",
        },
      ],
    },
    {
      heading: "2. Pegue o descarte quando valer a pena",
      blocks: [
        {
          type: "p",
          text: "Um descarte grande é um monte de cartas e pontos extras. Pegue-o quando a carta de cima **aumentar um jogo** que você já tem, ou completar um jogo novo com duas cartas da sua mão. Cuidado com montes pequenos que só lhe dão uma carta incômoda.",
        },
        {
          type: "tip",
          text: "O Hops costuma pegar o descarte quando a carta de cima encaixa em um dos jogos dele. Não descarte cartas que encaixem nos jogos dele.",
        },
      ],
    },
    {
      heading: "3. Não jogue fora o que ajuda o Hops",
      blocks: [
        {
          type: "p",
          text: "Antes de descartar, olhe os jogos do lado dele. Uma carta que aumenta um deles é um presente. Jogue uma carta que não encaixa em nada na mesa e não tem par na sua mão. Nunca descarte um curinga se não for obrigado: você entrega um jogo.",
        },
      ],
    },
    {
      heading: "4. Pegue o pozzetto cedo",
      blocks: [
        {
          type: "p",
          text: "Esvaziar a mão uma vez dá a você 11 cartas novas. Faça isso **antes** de a mão estar perto do fim, porque você perde **100 pontos** se a mão acabar sem você tê-lo pego. Ele também dá mais material para um buraco.",
        },
      ],
    },
    {
      heading: "5. Planeje como vai bater",
      blocks: [
        {
          type: "p",
          text: "Você precisa de um buraco na mesa e do pozzetto já pego. Conte as cartas da mão: com um buraco baixado, você pode baixar todas menos uma e descartar a última para bater e ganhar **+100**. Sem um buraco, mantenha pelo menos duas cartas na mão.",
        },
      ],
    },
    {
      heading: "6. Livre-se das cartas altas",
      blocks: [
        {
          type: "p",
          text: "Cada carta que sobra na mão conta contra você pelo valor dela: um coringa custa 30, um 2 custa 20, um Ás 15. Quando o adversário parecer perto de bater, baixe primeiro Ases, coringas e figuras, mesmo em jogos pequenos.",
        },
      ],
    },
    {
      heading: "7. Use o Me ensina",
      blocks: [
        {
          type: "p",
          text: "Treine contra o Hops no nível Difícil no [Buraco](/pt/jogos/buraco/) e toque em **Me ensina** para ver se deve comprar ou pegar o descarte, quais cartas baixar e o que descartar, com o motivo em uma linha. Novo nas regras? Comece por [como jogar Buraco](/pt/guias/como-jogar-buraco/) e [Pontuação do Buraco](/pt/guias/pontuacao-buraco/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se ganha no Buraco?",
      "Faça um buraco limpo, pegue o pozzetto cedo, pegue o descarte quando ele aumentar um jogo e bata antes do adversário.",
    ],
    [
      "Quando devo pegar o descarte?",
      "Quando a carta de cima encaixa em um jogo existente ou completa um novo, principalmente se o monte for grande.",
    ],
    [
      "Devo usar coringas e 2 cedo?",
      "Em geral não. Guarde-os para lacunas que não dá para preencher com cartas naturais, assim seu buraco pode ficar limpo.",
    ],
    [
      "Que cartas devo descartar?",
      "Cartas que não encaixam em nada na sua mão nem nos jogos do adversário. Evite descartar curingas.",
    ],
    [
      "Vale a pena bater rápido?",
      "Sim, se você tem um buraco: bater marca +100 e deixa o adversário com cartas na mão que contam contra ele.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-rules", "burraco-scoring"],
};

export default article;
