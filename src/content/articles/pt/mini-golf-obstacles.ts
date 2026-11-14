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
          diagram: { kind: "lakegolf", course: "canyon", hole: 8, shots: [{ angle: 86, power: 88 }] },
          alt: "Buraco 8 das Mesas do Cânion, Cânion pinball, visto de cima: uma rampa inclinada embaixo sobe até uma mesa elevada onde cinco batentes vermelhos ficam na frente do buraco. Uma linha pontilhada verde-limão sai do tee, sobe a rampa até a mesa e para ao lado do buraco.",
          caption: "Cânion pinball nas Mesas do Cânion: tacada firme rampa acima. Uma bola que para na subida volta rolando até o tee.",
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
          diagram: { kind: "lakegolf", course: "neon", hole: 3 },
          alt: "Buraco 3 da Cidade Neon visto de cima: uma pista verde e comprida com uma barra giratória vermelha no meio e três batentes entre ela e o buraco.",
          caption: "Cidade Neon: a barra varre a pista. Veja ela girar uma vez e taque para a bola chegar logo depois que a barra passar.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 4, shots: [{ angle: 259.9, power: 92.5, tone: "bad" }] },
          alt: "Buraco 4 das Mesas do Cânion, Travessia das vagonetas, visto de cima: uma vagonete vai e volta num trilho que cruza o nível de baixo, com um deque elevado e duas rampas ao lado. Uma linha pontilhada laranja sai do tee, cruza o trilho e é tirada da linha pela vagonete.",
          caption: "Hora errada: a vagonete chega junto com a bola. Um segundo antes ou depois e ela passa, ou o deque leva você por cima do trilho.",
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
          diagram: { kind: "lakegolf", course: "canyon", hole: 2 },
          alt: "Buraco 2 das Mesas do Cânion, Zigue-zague, visto de cima: três níveis compridos que descem em degraus, ligados por rampas em pontas alternadas, com uma faixa de cascalho marrom no nível de baixo a caminho do buraco.",
          caption: "Zigue-zague: o cascalho do nível de baixo fica bem na linha do buraco. Contorne ou taque firme para passar reto por ele.",
        },
      ],
    },
    {
      heading: "6. Água, quedas e precipícios",
      blocks: [
        {
          type: "p",
          text: "Os perigos são os únicos obstáculos que custam uma tacada. No [Mini Golf](/pt/jogos/mini-golf/) do GameLake, uma bola que cai num lago ou num precipício volta para onde você tacou, mais uma tacada. Os precipícios das Mesas do Cânion não têm grade, então uma bola que sai da linha simplesmente cai. Cair para um nível mais baixo é diferente: não tem penalidade, e você continua jogando de onde a bola parar, o que pode ser um atalho ou um caminho longo.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 1, power: 100 }] },
              alt: "Buraco 3 das Mesas do Cânion, Arcos gêmeos, visto de cima: um precipício escuro no meio do campo com uma ponte de tábuas por cima. Uma linha pontilhada verde-limão vai reto do tee pela ponte e para na grama do outro lado.",
              caption: "Reto pelo meio da ponte: seguro.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 5, power: 100, tone: "bad" }] },
              alt: "O mesmo buraco. Uma linha pontilhada laranja sai do tee alguns graus desviada, erra as tábuas e termina no precipício, onde um anel laranja marca a bola.",
              caption: "Alguns graus fora: a bola erra as tábuas e cai.",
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
          text: "Uma rampa de salto joga uma bola rápida no ar, por cima de vãos, paredes e chão lento. Uma bola lenta só passa por cima dela, então o salto é um teste de força: fraco demais e a bola cai antes, talvez num nível mais baixo longe do buraco; forte demais e ela pode passar do ponto de pouso.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 177.75, power: 99 }] },
              alt: "Buraco 6 das Mesas do Cânion, Salto de mesa, visto de cima: duas mesas com um fundo de cânion de cascalho entre elas, e um acelerador e uma rampa de salto na borda da mesa do tee. Uma linha verde-limão passa pelo acelerador e pela rampa, cruza o vão em traços longos e pousa na mesa da frente.",
              caption: "Força total pelo acelerador e rampa acima: a bola cruza o vão e pousa na mesa da frente.",
            },
            {
              diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 177.75, power: 72, tone: "bad" }] },
              alt: "O mesmo buraco. Uma linha laranja pega a rampa devagar demais, cai antes e termina lá embaixo, no fundo de cascalho do cânion, marcada com um anel laranja.",
              caption: "Fraco demais: a bola cai no fundo do cânion e precisa subir a rampa de novo.",
            },
          ],
        },
        {
          type: "p",
          text: "Os aceleradores na frente de um salto estão lá para ajudar: passe reto por eles em direção à rampa. Se não tiver certeza de que tem força, o caminho longo descendo e subindo de novo está sempre lá.",
        },
      ],
    },
    {
      heading: "Experimente todos nas Mesas do Cânion",
      blocks: [
        {
          type: "p",
          text: "Todos os obstáculos deste guia estão no [Mini Golf](/pt/jogos/mini-golf/) do GameLake, grátis no navegador. Escolha **Mesas do Cânion** para 9 buracos de quebra-cabeça em mesas de rocha vermelha em vários níveis, com rampas, quedas, saltos, precipícios, vagonetes e batentes; a Cidade Neon para as barras giratórias, ou o Lago das Vitórias-régias para moinhos, troncos ocos e lagos. Toque em **Me ensina** e o Hops planeja uma tacada com a física real e desenha no campo.",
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
      "Na maioria dos mini golfs, uma bola na água ou fora do campo custa uma tacada e você joga de novo de onde tacou. Nas Mesas do Cânion do GameLake é isso também que acontece num precipício, mas cair de uma borda para um nível mais baixo não custa nada: você continua de onde a bola parar.",
    ],
    [
      "Como usar uma rampa de salto no mini golf?",
      "Bata firme e reto rampa acima: só uma bola rápida decola. Aproveite o acelerador que estiver na frente e, se não tiver força, vá pela ponte ou pelo caminho mais longo.",
    ],
  ],
  related: ["how-to-play-mini-golf", "mini-golf-tips", "pinball-tips"],
};

export default article;
