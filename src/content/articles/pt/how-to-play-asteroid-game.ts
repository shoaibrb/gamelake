import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-asteroid-game",
  slug: "como-jogar-jogo-de-asteroides",
  game: "spacerocks",
  title: "Como jogar o jogo de asteroides: regras e controles",
  seoTitle: "Como jogar o jogo de asteroides: regras | GameLake",
  description:
    "Regras do jogo de nave contra asteroides: girar, voar e atirar, rochas que se partem em três tamanhos, bordas que dão a volta, discos, ondas e vidas.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "No jogo de asteroides você pilota uma pequena nave que pode **girar, voar para frente e atirar**, e destrói as rochas que flutuam pela tela. Cada acerto parte a rocha em duas: **grande → média → pequena**, e as pequenas se desfazem de vez. Quebre todas as rochas para terminar a onda, cuidado com os discos voadores que atiram de volta e lembre que tudo **dá a volta pelas bordas**. O jogo acaba quando a sua última nave é atingida.",
  sections: [
    {
      heading: "O objetivo",
      blocks: [
        {
          type: "p",
          text: "Você faz pontos quebrando rochas e derrubando discos voadores, e tenta sobreviver o máximo possível. Não existe fase final: cada onda traz mais rochas, um pouco mais rápidas, até que uma rocha ou um disco finalmente pegue você. A meta é a pontuação, seja o seu recorde, o de um amigo ou a do Diário de hoje.",
        },
        {
          type: "p",
          text: "No GameLake o jogo se chama [Rochas Espaciais](/pt/jogos/jogo-de-nave/). O sapo Hops pilota uma nave de vitória-régia por um céu estrelado, as rochas são pedaços simpáticos em lilás, cinza e areia, e os discos voadores têm carinhas sorridentes. As regras são as do fliperama clássico.",
        },
      ],
    },
    {
      heading: "Controles: girar, voar e atirar",
      blocks: [
        {
          type: "p",
          text: "A sua nave só faz três coisas, e todas as outras habilidades vêm de combinar essas três:",
        },
        {
          type: "table",
          head: ["Ação", "Teclado", "Celular: Controle", "Celular: Mirar"],
          rows: [
            [
              "Girar",
              "← → ou A D",
              "Botões ↺ e ↻",
              "Toque no céu: a nave vira para o seu dedo",
            ],
            ["Voar para frente", "↑ ou W", "Botão ▲", "Segure o botão Voar"],
            [
              "Atirar",
              "Espaço (segure para continuar atirando)",
              "Botão Atirar",
              "Atira sozinha enquanto você toca no céu",
            ],
            ["Pausar", "P ou Esc", "❚❚ embaixo do céu", "❚❚ embaixo do céu"],
          ],
        },
        {
          type: "p",
          text: "No celular, escolha Mirar ou Controle embaixo do céu. O Fácil começa em Mirar, os outros modos em Controle, e o jogo lembra a sua escolha.",
        },
        {
          type: "p",
          text: "A nave dá uma volta completa em cerca de um segundo e meio, então é mais rápido virar para uma rocha do que voar em volta dela. Segurar Atirar continua disparando, uns seis ou sete tiros por segundo, mas só **quatro tiros seus** podem estar na tela ao mesmo tempo (cinco no Fácil). Cada tiro percorre um pouco mais da metade do céu antes de sumir.",
        },
      ],
    },
    {
      heading: "Inércia: a nave continua deslizando",
      blocks: [
        {
          type: "p",
          text: "Não existe freio. Quando você solta Voar, a nave continua deslizando na mesma direção e só perde velocidade aos poucos, como as coisas se movem no espaço. Para parar, vire para o lado oposto e dê um toque curto em Voar. Para mudar de direção, vire primeiro e depois voe; o novo impulso se soma ao movimento antigo.",
        },
        {
          type: "tip",
          text: "Toques curtos em Voar são mais fáceis de controlar do que segurar o botão. Nave rápida demais é o jeito mais comum de perder uma vida.",
        },
      ],
    },
    {
      heading: "A tela dá a volta: não há paredes",
      blocks: [
        {
          type: "p",
          text: "O céu não tem bordas. Saia pela direita e você reaparece na esquerda, na mesma altura; saia por cima e volta por baixo. Rochas, discos e os seus tiros dão a volta do mesmo jeito, então uma rocha pode atingir você por trás depois de atravessar uma borda, e um tiro que sai por um lado ainda pode acertar algo do outro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            wrap: true,
            ship: { at: [880, 480], heading: 0 },
            arrows: [
              { from: [930, 480], to: [995, 480] },
              { from: [5, 480], to: [110, 480] },
            ],
            shots: [[60, 300]],
            rocks: [
              { at: [130, 300], size: 2, ring: "lime" },
              { at: [520, 160], size: 3 },
              { at: [470, 800], size: 1, v: [-90, 50] },
            ],
            lines: [
              [
                [900, 300],
                [998, 300],
              ],
              [
                [2, 300],
                [50, 300],
              ],
            ],
          },
          alt: "O céu noturno com uma borda tracejada. A nave do Hops está perto da borda direita, apontando para a direita; uma seta sai pela borda direita e outra entra pela esquerda na mesma altura. Um tiro que saiu pela direita está prestes a acertar uma rocha média perto da borda esquerda.",
          caption:
            "Saia por uma borda e você volta pela oposta. Os tiros também dão a volta, então a rocha da esquerda pode ser acertada pela direita.",
        },
      ],
    },
    {
      heading: "As rochas se partem: grande, média, pequena",
      blocks: [
        {
          type: "p",
          text: "Toda rocha atingida se quebra. Uma rocha **grande** se parte em duas **médias**, uma média se parte em duas **pequenas**, e uma pequena simplesmente se desfaz. Os pedaços saem em novas direções, e os menores andam mais rápido, então um céu que começou com quatro rochas lentas logo pode ter uma dúzia de rochas velozes.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [0, 0, 1000, 420],
            rocks: [
              { at: [150, 190], size: 3, label: "20" },
              { at: [470, 110], size: 2, v: [70, -30] },
              { at: [470, 270], size: 2, label: "50", v: [60, 40] },
              { at: [790, 70], size: 1 },
              { at: [880, 150], size: 1 },
              { at: [790, 250], size: 1 },
              { at: [880, 330], size: 1, label: "100" },
            ],
            arrows: [
              { from: [250, 190], to: [380, 190], color: "cream" },
              { from: [560, 190], to: [700, 190], color: "cream" },
            ],
          },
          alt: "Uma rocha grande lilás que vale 20 pontos, uma seta para duas rochas médias cinza que valem 50 e uma seta para quatro rochas pequenas cor de areia que valem 100.",
          caption:
            "Uma rocha grande vira duas médias e depois quatro pequenas: 20 + 2 × 50 + 4 × 100 = 520 pontos no total.",
        },
        {
          type: "table",
          head: ["Alvo", "Pontos", "O que acontece"],
          rows: [
            ["Rocha grande", "20", "Parte-se em 2 rochas médias"],
            ["Rocha média", "50", "Parte-se em 2 rochas pequenas"],
            ["Rocha pequena", "100", "Desfaz-se de vez"],
            ["Disco grande", "200", "Some"],
            ["Disco pequeno", "1.000", "Some"],
          ],
        },
        {
          type: "p",
          text: "Os pontos são os mesmos em todos os modos. Bater numa rocha também a quebra e conta os pontos, mas custa uma nave.",
        },
      ],
    },
    {
      heading: "Discos voadores",
      blocks: [
        {
          type: "p",
          text: "De vez em quando um disco voador entra pela esquerda ou pela direita, balança para cima e para baixo e sai pelo outro lado se você não o pegar. O **disco grande** atira em direções aleatórias. O **disco pequeno** vale cinco vezes mais porque mira na sua nave, errando só um pouquinho. No Médio o disco pequeno começa a aparecer a partir da onda 3, no Difícil a partir da onda 2, e no Fácil nunca.",
        },
        {
          type: "p",
          text: "Os tiros dos discos quebram as rochas que atingem, e um disco que bate numa rocha é destruído junto com ela, mas nada disso dá pontos para você. Os discos também aparecem mais cedo quando restam poucas rochas, então não dá para esticar uma onda para sempre.",
        },
      ],
    },
    {
      heading: "Ondas, vidas e naves extras",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ondas**: a onda 1 começa com 4 rochas grandes no Médio (3 no Fácil, 5 no Difícil), entrando pelas bordas. Cada nova onda soma mais duas, até 9 (7 no Fácil, 10 no Difícil), e as rochas ficam um pouco mais rápidas a cada onda.",
            "**Terminar uma onda**: quebre todas as rochas. Depois de uma pequena pausa chega a próxima onda. A sua nave mantém a posição e a velocidade.",
            "**Naves**: você começa com 3 (5 no Fácil). Quando é atingido, a próxima nave aparece no meio assim que nenhuma rocha estiver perto demais, e ela não pode ser atingida por alguns segundos.",
            "**Naves extras**: uma a cada 10.000 pontos (a cada 5.000 no Fácil), até 9 de uma vez.",
            "**Fim de jogo**: quando a sua última nave é atingida. Terminar 1, 3 ou 5 ondas dá uma, duas ou três estrelas.",
          ],
        },
      ],
    },
    {
      heading: "Modos: Fácil, Médio, Difícil, Diário e Corrida",
      blocks: [
        {
          type: "table",
          head: ["Modo", "O que muda"],
          rows: [
            [
              "Fácil",
              "5 naves, rochas mais lentas, só discos grandes e tranquilos, uma área de colisão menor e mais tempo protegido depois de cada nova nave",
            ],
            [
              "Médio",
              "O jeito clássico do fliperama: 3 naves, 4 rochas grandes no começo, discos pequenos a partir da onda 3",
            ],
            [
              "Difícil",
              "Rochas mais rápidas, 5 rochas grandes no começo, discos pequenos de boa mira a partir da onda 2",
            ],
            [
              "Diário",
              "Regras do Médio com as mesmas rochas em cada onda para todo mundo hoje",
            ],
            [
              "Corrida",
              "Jogue contra alguém online: a mesma partida no Médio para os dois, vence a maior pontuação depois de 3 minutos",
            ],
          ],
        },
        {
          type: "p",
          text: "Na Corrida, o servidor da mesa repete cada movimento seu para conferir a pontuação, então os pontos que você vê são reais. Se você perder a última nave cedo, a sua pontuação continua valendo, e o outro jogador segue até o tempo acabar.",
        },
      ],
    },
    {
      heading: "Visual clássico e Me ensina",
      blocks: [
        {
          type: "p",
          text: "Rochas Espaciais é a versão do GameLake para o clássico de fliperama de 1979 Asteroids. Ligue o **Visual clássico** embaixo do jogo para trocar o lago noturno por linhas brancas brilhantes numa tela preta, com o placar em estilo vetorial no canto, como num antigo monitor vetorial. As regras não mudam.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            classic: true,
            window: [150, 150, 700, 500],
            ship: { at: [500, 420], heading: -60, thrust: true },
            rocks: [
              { at: [300, 260], size: 3 },
              { at: [700, 300], size: 2 },
              { at: [640, 560], size: 1 },
            ],
            shots: [
              [545, 340],
              [575, 290],
            ],
            saucer: { at: [380, 560] },
          },
          alt: "O Visual clássico: rochas em contorno branco, uma nave triangular com uma pequena chama, dois tiros quadrados e um disco em contorno sobre fundo preto.",
          caption:
            "Visual clássico: o mesmo jogo desenhado com linhas vetoriais brilhantes.",
        },
        {
          type: "p",
          text: "Ligue o **Me ensina** e o jogo fica um pouco mais lento enquanto o Hops treina você: ele marca com um anel a rocha que está para chegar, desenha uma linha pontilhada até o ponto onde o seu tiro vai encontrá-la e avisa quando você está voando rápido demais. Partidas com ajuda são treino, então não valem recorde. Para estratégia além das regras, leia as nossas [dicas para fazer mais pontos](/pt/guias/dicas-jogo-de-asteroides/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se joga o jogo de asteroides?",
      "Gire a nave, voe para frente e atire nas rochas. Cada acerto parte uma rocha (a grande em duas médias, a média em duas pequenas, e as pequenas se desfazem). Quebre todas as rochas para terminar a onda, desvie dos discos e dos tiros deles e continue até a sua última nave ser atingida.",
    ],
    [
      "Quais são os controles no computador?",
      "As setas para a esquerda e para a direita (ou A e D) giram, a seta para cima (ou W) voa para frente, Espaço atira e P pausa.",
    ],
    [
      "Dá para jogar no celular?",
      "Sim. Escolha Mirar para tocar no céu onde quer atirar (a nave vira e atira sozinha, e um botão Voar move você) ou Controle para ter botões de girar e voar à esquerda e um botão Atirar à direita.",
    ],
    [
      "Quantos pontos valem as rochas?",
      "As grandes 20, as médias 50 e as pequenas 100. Um disco grande vale 200 e um pequeno 1.000. Uma rocha grande quebrada até o fim vale 520.",
    ],
    [
      "Como ganhar vidas extras?",
      "Você ganha uma nave extra a cada 10.000 pontos (a cada 5.000 no Fácil), até 9 naves de uma vez.",
    ],
    [
      "Existe botão de hiperespaço?",
      "Não. Rochas Espaciais fica só no girar, voar e atirar. Uma nave nova não pode ser atingida por alguns segundos, e no lugar disso o Fácil dá uma área de colisão menor e mais naves.",
    ],
  ],
  related: [
    "asteroid-game-tips",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
