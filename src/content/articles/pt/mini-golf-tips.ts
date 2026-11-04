import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "dicas-de-mini-golf",
  game: "minigolf",
  title: "Dicas de mini golf: como jogar melhor e vencer",
  seoTitle: "Dicas de mini golf: como jogar melhor e vencer | GameLake",
  description:
    "Dicas de mini golf para baixar sua pontuação: controle a força, tabele nas paredes, leia as rampas, acerte o tempo do moinho e jogue seguro perto da água.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para jogar melhor mini golf, controle a **velocidade** antes de tudo: uma bola que chega devagar cai no buraco, uma rápida pula por cima. Use as **paredes** para tabelar (a bola sai da parede no mesmo ângulo em que bate), leia as **rampas** antes de tacar, acerte o **tempo** dos moinhos e obstáculos em movimento e jogue **seguro** longe da água. Duas tacadas sempre valem mais que um tchibum.",
  sections: [
    {
      heading: "1. Primeiro a força, depois a mira",
      blocks: [
        {
          type: "p",
          text: "A maioria das tacadas se perde pela velocidade, não pela direção. O buraco só segura uma bola que rola devagar, e quanto mais devagar ela rola, mais do buraco ela consegue aproveitar: uma tacada suave um pouco fora da linha ainda pode entrar fazendo a curva, enquanto uma rápida bem no centro pode pular o buraco e seguir em frente.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 272, power: 70 }],
              },
              alt: "Um buraco reto e cercado. Uma linha pontilhada verde-limão vai do ponto de saída direto até o buraco.",
              caption: "Chegando devagar: a bola cai.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 271, power: 77.5, tone: "bad" }],
              },
              alt: "O mesmo buraco. Uma linha pontilhada laranja passa por cima do buraco e para depois dele, perto da parede do fundo.",
              caption:
                "Um pouco mais forte na mesma linha: ela pula o buraco.",
            },
          ],
        },
        {
          type: "p",
          text: "Tente fazer a bola parar a um ou dois comprimentos de bola depois do buraco, caso erre. Assim até o erro deixa um toquinho fácil. Em inglês isso se chama **lagging**: chegar perto em vez de arriscar, e é assim que os bons jogadores evitam precisar de três tacadas no mesmo buraco.",
        },
      ],
    },
    {
      heading: "2. Tabele nas paredes",
      blocks: [
        {
          type: "p",
          text: "Quando o buraco está depois de uma curva, não tente passar raspando. Use a parede como um espelho: a bola sai no mesmo ângulo em que entra. Escolha um ponto na parede que fique no meio do caminho entre você e o buraco (no sentido do espelho), mire ali e deixe a parede fazer a curva.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "m5",
            shots: [{ angle: 227, power: 95 }],
          },
          alt: "Um buraco de pedra cercado, com um bloco de muro no meio escondendo o buraco. Uma linha pontilhada verde-limão vai do ponto de saída até a parede da esquerda, bate nela e contorna o bloco até o buraco.",
          caption:
            "O bloco esconde o buraco, então tabele na parede da esquerda: a bola sai no mesmo ângulo e contorna até o buraco.",
        },
        {
          type: "tip",
          text: "A bola perde um pouco de velocidade a cada batida, então uma tabela em duas paredes pede bem mais força do que uma tacada reta do mesmo comprimento.",
        },
      ],
    },
    {
      heading: "3. Leia a rampa antes de tacar",
      blocks: [
        {
          type: "p",
          text: "Rampas e morros empurram a bola ladeira abaixo o tempo todo em que ela está em cima deles. Tacar subindo pede mais força do que parece, e a bola volta se faltar. Tacar descendo pede bem menos. Quando a rampa cruza a sua linha, mire do lado mais alto e deixe a rampa trazer a bola até o buraco.",
        },
        {
          type: "p",
          text: "No GameLake as setas pintadas na rampa mostram para que lado ela empurra, e elas deslizam devagar ladeira abaixo.",
        },
      ],
    },
    {
      heading: "4. Acerte o tempo dos moinhos e dos obstáculos em movimento",
      blocks: [
        {
          type: "p",
          text: "As pás do moinho e os troncos em movimento devolvem a bola se estiverem no caminho quando ela chega. Não taque assim que estiver pronto: veja o obstáculo dar uma volta, conte o ritmo e taque para a bola chegar à passagem logo depois que uma pá ou o tronco passar. Lembre que a bola leva um instante para chegar lá.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 85,
                shots: [{ angle: 242.5, power: 87.5, tick: 0 }],
              },
              alt: "Um buraco cercado com um tronco deslizando pelo meio. Uma linha pontilhada verde-limão vai do ponto de saída até a parede da esquerda, sobe por trás do tronco e entra no buraco.",
              caption:
                "Tabelando na parede da esquerda, a bola passa pelo tronco e entra.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 69,
                shots: [{ angle: 257, power: 87.5, tick: 0, tone: "bad" }],
              },
              alt: "O mesmo buraco. Uma linha pontilhada laranja vai do ponto de saída até o tronco e volta em direção à saída.",
              caption:
                "Reto para cima no mesmo momento: o tronco está no caminho e devolve a bola.",
            },
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 72,
                rows: [2, 10],
                shots: [{ angle: 242, power: 72.5, tick: 0 }],
              },
              alt: "Um buraco dividido por um muro de pedra com o eixo de um moinho no meio e uma passagem de cada lado. Uma linha pontilhada verde-limão passa pela passagem da esquerda entre as pás.",
              caption:
                "Com o tempo certo, a bola passa pelo vão entre as pás.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 67,
                rows: [2, 10],
                shots: [{ angle: 244, power: 47.5, tick: 0, tone: "bad" }],
              },
              alt: "O mesmo moinho. Uma linha pontilhada laranja mais fraca chega à passagem quando uma pá desce e é devolvida.",
              caption:
                "Mais devagar, então mais tarde: uma pá chega antes e devolve a bola.",
            },
          ],
        },
      ],
    },
    {
      heading: "5. Jogue seguro perto da água",
      blocks: [
        {
          type: "p",
          text: "A água custa a tacada e mais uma de penalidade, e você joga de novo do mesmo lugar. Quando a linha até o buraco passa por uma beirada aberta, normalmente é melhor tacar para o meio seguro do gramado e fazer em duas do que arriscar em uma. Guarde as tacadas ousadas para os buracos cercados por paredes.",
        },
        {
          type: "p",
          text: "Deques estreitos e pontes de pedra pedem mira, então reserve um momento para alinhar bem a seta. Já os pinos rebatem a bola com força: não taque perto deles a não ser que queira usá-los.",
        },
      ],
    },
    {
      heading: "6. Areia: contorne ou bata mais forte",
      blocks: [
        {
          type: "p",
          text: "A areia para a bola muito rápido. Tacar através dela raramente funciona, então procure uma linha que a contorne, muitas vezes uma tabela numa parede lateral. Se a bola parar na areia, bata bem mais forte do que o normal para sair.",
        },
      ],
    },
    {
      heading: "7. Preparando um hole in one",
      blocks: [
        {
          type: "ul",
          items: [
            "**Escolha os buracos.** Aces são realistas em buracos curtos com linha livre ou uma única tabela. Em buracos longos com água, jogue pelo par.",
            "**Ache a linha primeiro,** depois calcule a força. Imagine a bola parando um pouco depois do buraco.",
            "**Use a parede do fundo.** Em buracos com uma parede logo atrás do buraco, uma bola um pouco rápida demais pode voltar dela e ainda cair.",
            "**Repita o que funcionou.** Num percurso que você joga de novo (como o Fácil, o Médio e o Difícil do GameLake), lembre da tacada que entrou da última vez.",
          ],
        },
      ],
    },
    {
      heading: "8. Treine com o Me ensina",
      blocks: [
        {
          type: "p",
          text: "No [Mini Golf](/pt/jogos/mini-golf/) do GameLake, toque em **Me ensina** e o sapo Hops testa centenas de tacadas com a física real do jogo, fica com as que ainda funcionam se a sua mão tremer um pouco e desenha a melhor linha e a força no percurso. Ele também explica o porquê: \"Tabele na parede da esquerda, para ela voltar rolando até o buraco. Essa linha passa pelo tronco.\" Toque em **Tacar** para jogá-la (em buracos com troncos ou moinhos o Hops espera o momento que planejou) e veja o que acontece, depois tente a próxima sozinho. Uma rodada com o Me ensina conta como treino, então fica fora do seu recorde e do ranking.",
        },
        {
          type: "p",
          text: "Comece no Fácil, onde uma linha pontilhada mostra por onde cada tacada começa a rolar, depois passe para o Médio e o Difícil, e experimente o percurso Diário para comparar a sua pontuação com a de todo mundo. É novo no jogo? Comece por [como jogar mini golf](/pt/guias/como-jogar-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é o segredo do mini golf?",
      "Controlar a velocidade. Uma bola que rola devagar cai mesmo um pouco fora da linha, enquanto uma rápida pula o buraco. Tente terminar logo depois do buraco e use as paredes para tabelar.",
    ],
    [
      "Como fazer uma tabela no mini golf?",
      "Trate a parede como um espelho: a bola sai no mesmo ângulo em que bate. Mire no ponto da parede que manda a bola para o buraco e ponha um pouco mais de força para cada batida.",
    ],
    [
      "Como fazer um hole in one no mini golf?",
      "Escolha buracos curtos com linha livre ou uma tabela fácil, ache a linha primeiro e taque com força só para parar um pouco depois do buraco. Uma parede logo atrás do buraco pode segurar uma bola um pouco rápida demais.",
    ],
    [
      "Como passar pelo moinho?",
      "Veja as pás darem uma volta e taque para a bola chegar à passagem logo depois que uma pá passar. No GameLake a pá só devolve a bola, sem penalidade.",
    ],
    [
      "É bom bater forte no mini golf?",
      "Normalmente não. Tacadas firmes servem para subidas, para sair da areia ou para tabelas longas, mas uma bola rápida demais pula o buraco e pode acabar na água.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
