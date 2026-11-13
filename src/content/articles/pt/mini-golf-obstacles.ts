import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-obstacles",
  slug: "obstaculos-de-mini-golf",
  game: "minigolf",
  title: "Obstáculos de mini golf: todos os tipos e como passar por cada um",
  seoTitle: "Obstáculos de mini golf e como passar por cada um | GameLake",
  description:
    "Todos os obstáculos de mini golf e como vencê-los: rampas, bate-bate, moinhos, pás, vagonetes, areia, cascalho, água, precipícios, pontes e saltos.",
  published: "2026-11-14",
  updated: "2026-11-14",
  answer:
    "Os obstáculos de mini golf se dividem em poucas famílias: **ladeiras e rampas** que aceleram ou freiam a bola, **bate-bates e paredes** que a fazem quicar, **coisas que giram** como moinhos e pás, **coisas que se movem** como troncos e vagonetes, **chão lento** como areia e cascalho, e **perigos** como água e precipícios, que custam uma tacada. Cada um tem uma resposta simples: observe primeiro e depois escolha a força.",
  sections: [
    {
      heading: "1. Ladeiras, morros e rampas",
      blocks: [
        {
          type: "p",
          text: "A ladeira é o obstáculo mais comum e o mais fácil de calcular errado. Subindo, a bola perde velocidade; descendo, ganha, e ela nunca fica parada numa inclinação: uma tacada que para no meio da subida volta rolando até embaixo. Uma tigela que desce até o buraco faz o contrário e puxa tudo para ele.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 13, crop: [-2, 36], shots: [{ angle: 94, power: 88 }] },
          alt: "Buraco 13 das Mesas do Cânion, A tigela, visto de cima: um campo verde e largo com bordas de arenito, setas mostrando o chão descendo para o centro, um pilar de rocha redondo à esquerda do centro e pequenos bate-bates vermelhos em volta do buraco. Uma linha pontilhada verde-limão sai do tee embaixo, passa por um acelerador, vai pela esquerda da rocha e faz a curva até o buraco.",
          caption: "A tigela das Mesas do Cânion: o campo desce até o buraco, então basta a bola chegar ao fundo.",
        },
        {
          type: "tip",
          text: "Bata mais forte do que parece subindo e mais fraco descendo. Se uma rampa sobe para um terreno mais alto, garanta que a bola chegue lá em cima: se ela parar na rampa, volta para os seus pés.",
        },
      ],
    },
    {
      heading: "2. Bate-bates, pinos e paredes",
      blocks: [
        {
          type: "p",
          text: "Paredes e bordas devolvem a bola mais ou menos no mesmo ângulo em que ela chega, como um espelho, e por isso servem para tabelas nas curvas. Os bate-bates são diferentes: lançam a bola mais rápido do que ela chegou, então até uma tacada fraca perto de um pode sair voando para o outro lado.",
        },
        {
          type: "ul",
          items: [
            "**Bordas:** mire no ponto que reflete a bola para o buraco e acrescente um pouco de força para cada quique.",
            "**Bate-bates:** dê espaço a eles, a não ser que queira o impulso, e nunca bata forte direto num deles.",
            "**Paredes atravessando o campo:** ache a passagem e jogue por ela; um zigue-zague de paredes costuma ser duas ou três tacadas fáceis, não uma difícil.",
          ],
        },
      ],
    },
    {
      heading: "3. Moinhos e pás",
      blocks: [
        {
          type: "p",
          text: "Os obstáculos que giram fecham a passagem parte do tempo. As pás de um moinho fecham o túnel de vez em quando; os braços de uma pá giratória varrem um círculo e rebatem a bola, mais forte nas pontas do que perto do meio.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, crop: [12, 44] },
          alt: "Buraco 6 das Mesas do Cânion, Roda de carroça, visto de cima: uma roda de madeira de quatro raios gira no meio do campo na frente do buraco, com uma rocha de cada lado e quatro pequenos bate-bates vermelhos.",
          caption: "Roda de carroça: quatro raios giram na frente do buraco. Veja uma volta e bata para a bola chegar à roda logo depois que um raio passar.",
        },
        {
          type: "p",
          text: "Veja o obstáculo dar uma volta inteira antes de bater. A bola leva um tempinho para chegar, então solte um pouco antes de a passagem abrir. Se houver um caminho em volta, como a grama livre ao lado de uma pá, ele costuma ser a escolha mais segura.",
        },
      ],
    },
    {
      heading: "4. Obstáculos em movimento",
      blocks: [
        {
          type: "p",
          text: "Troncos deslizantes, vagonetes, bolas de feno e pedras rolando atravessam o campo num caminho fixo e num ritmo fixo. Eles não custam tacadas, mas uma batida tira a bola da linha, às vezes para bem longe.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 12, crop: [-2, 32], tick: 515, shots: [{ angle: 89, power: 86, tick: 0, tone: "bad" }] },
          alt: "Buraco 12 das Mesas do Cânion, Vagonete da mina, visto de cima: dois vagonetes sobre trilhos atravessam o campo de um lado ao outro. Uma linha pontilhada laranja sobe reta do tee e encontra o vagonete do fundo bem quando ele cruza a linha.",
          caption: "Hora errada: o segundo vagonete chega junto com a bola. Bater um segundo antes ou depois deixa a bola passar.",
        },
        {
          type: "p",
          text: "O truque é o mesmo do moinho, só que de lado: veja onde o obstáculo vai estar quando a bola chegar, não onde ele está agora. Quando dois obstáculos cruzam em velocidades diferentes, calcule o do fundo e deixe o mais perto passar primeiro.",
        },
      ],
    },
    {
      heading: "5. Areia, cascalho e outros chãos lentos",
      blocks: [
        {
          type: "p",
          text: "A areia para a bola rapidinho e o cascalho freia muito. Os dois podem transformar uma boa tacada numa curta, então contorne ou bata forte o bastante para atravessar. Nunca tente parar a bola logo antes de um banco de areia: se passar um pouco, ela fica na areia e a próxima tacada precisa de muita força.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, crop: [-2, 30], shots: [{ angle: 86, power: 100 }] },
          alt: "Buraco 8 das Mesas do Cânion, Rio seco, visto de cima: duas faixas de cascalho marrom cruzam o campo verde na diagonal. Uma linha pontilhada verde-limão sai do tee, sobe uma pequena rampa de salto de madeira e voa por cima da primeira faixa de cascalho, caindo na grama do outro lado.",
          caption: "Rio seco: a rampa de salto perto do tee faz uma tacada com força total voar limpa por cima do primeiro leito de cascalho.",
        },
      ],
    },
    {
      heading: "6. Água, quedas e precipícios",
      blocks: [
        {
          type: "p",
          text: "Os perigos são os únicos obstáculos que custam uma tacada. No [Mini Golf](/pt/jogos/mini-golf/) do GameLake, uma bola que cai num lago ou num precipício volta para onde você tacou, mais uma tacada. Os precipícios das Mesas do Cânion não têm grade, então uma bola que sai da linha simplesmente cai.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 90, power: 100 }] },
              alt: "Buraco 3 das Mesas do Cânion, Ponte de corda, visto de cima: um precipício escuro cruza o campo com uma ponte de tábuas por cima, uma passagem de grama na ponta da direita e uma rampa de salto antes dele. Uma linha pontilhada verde-limão sobe reta pela ponte e para na grama do outro lado.",
              caption: "Reto pelo meio da ponte: seguro.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, crop: [8, 34], shots: [{ from: [-2, 12], angle: 84, power: 100, tone: "bad" }] },
              alt: "O mesmo buraco. Uma linha pontilhada laranja sai do mesmo lugar um pouco para a direita, escapa pela lateral da ponte e termina no precipício, onde um círculo laranja marca a bola.",
              caption: "Alguns graus fora: a bola sai das tábuas e cai.",
            },
          ],
        },
        {
          type: "tip",
          text: "Em pontes estreitas o que conta é a mira, não a força. Alinhe a tacada com as tábuas antes de soltar e, se a linha for arriscada, duas tacadas seguras em volta do perigo valem mais do que uma que termina em penalidade.",
        },
      ],
    },
    {
      heading: "7. Saltos",
      blocks: [
        {
          type: "p",
          text: "Uma rampa de salto joga uma bola rápida no ar, por cima de quedas, paredes e chão lento. Uma bola lenta só passa por cima dela, então o salto é um teste de força: fraco demais e a bola cai antes, talvez no mesmo precipício que você queria pular; forte demais e ela pode passar do ponto de pouso.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 77, power: 92 }] },
              alt: "Buraco 16 das Mesas do Cânion, Duas pontes, visto de cima: dois precipícios escuros cruzam o campo, cada um com uma ponte de tábuas, e perto do tee há uma rampa de salto com um acelerador na frente. Uma linha pontilhada verde-limão passa pelo acelerador, sobe a rampa, voa sobre o primeiro precipício e segue rolando pela segunda ponte.",
              caption: "Firme pelo acelerador e rampa acima: a bola passa o primeiro precipício e segue pela segunda ponte.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 16, crop: [-2, 34], shots: [{ angle: 73, power: 60, tone: "bad" }] },
              alt: "O mesmo buraco. Uma linha pontilhada laranja pega a rampa devagar demais e termina no primeiro precipício, marcada com um círculo laranja.",
              caption: "Fraco demais: a bola decola, mas cai no precipício.",
            },
          ],
        },
        {
          type: "p",
          text: "Os aceleradores na frente de um salto estão lá para ajudar: passe reto por eles em direção à rampa. Se não tiver certeza de que tem força, a ponte está sempre lá.",
        },
      ],
    },
    {
      heading: "Experimente todos nas Mesas do Cânion",
      blocks: [
        {
          type: "p",
          text: "Todos os obstáculos deste guia estão no [Mini Golf](/pt/jogos/mini-golf/) do GameLake, grátis no navegador. Escolha **Mesas do Cânion** embaixo do jogo para 18 buracos grandes em mesas de rocha vermelha com saltos, precipícios, pontes de corda, vagonetes e pedras, ou o Lago das Vitórias-régias para moinhos, troncos ocos e lagos. Toque em **Me ensina** e o Hops planeja uma tacada com a física real e desenha no campo.",
        },
        {
          type: "p",
          text: "É novo no jogo? Comece por [como jogar mini golf](/pt/guias/como-jogar-mini-golf/) e depois melhore com as nossas [dicas de mini golf](/pt/guias/dicas-de-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se chamam os obstáculos do mini golf?",
      "Os mais comuns são ladeiras ou morros, rampas, bate-bates, paredes, moinhos, pás giratórias, túneis, pontes, obstáculos móveis como troncos deslizantes, bancos de areia e obstáculos de água. Percursos maiores acrescentam saltos e precipícios.",
    ],
    [
      "Qual é o obstáculo mais difícil do mini golf?",
      "Em geral um perigo que custa uma tacada, como água ou uma queda sem grade, numa linha estreita. Obstáculos de tempo como os moinhos parecem difíceis no começo, mas ficam fáceis quando você assiste a uma volta antes de bater.",
    ],
    [
      "Como passar por um moinho ou uma pá no mini golf?",
      "Veja uma volta e bata para a bola chegar bem quando a passagem abre ou logo depois que um braço passa. A bola leva um tempinho para chegar, então solte um pouco antes.",
    ],
    [
      "O que acontece se a bola sair do campo?",
      "Na maioria dos mini golfs, uma bola na água ou fora do campo custa uma tacada e você joga de novo de onde tacou. Nas Mesas do Cânion do GameLake, é isso também que acontece quando a bola cai num precipício.",
    ],
    [
      "Como usar uma rampa de salto no mini golf?",
      "Bata firme e reto rampa acima: só uma bola rápida decola. Aproveite o acelerador que estiver na frente e, se não tiver força, vá pela ponte ou pelo caminho mais longo.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
