import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "dicas-de-mini-golf",
  game: "minigolf",
  title: "Dicas de mini golf: como jogar melhor e vencer",
  seoTitle: "Dicas de mini golf: como jogar melhor e vencer | GameLake",
  description:
    "Dicas de mini golf para baixar sua pontuação: controle a força, tabele nas bordas, leia as rampas, acerte o tempo dos moinhos e use bem os itens.",
  published: "2026-11-01",
  updated: "2026-11-09",
  answer:
    "Para jogar melhor mini golf, controle a **velocidade** antes de tudo: uma bola que chega devagar cai no buraco, uma rápida bate na borda do buraco e passa direto. Use as **bordas** para tabelar (a bola sai quase no mesmo ângulo em que bate), leia as **rampas** antes de tacar, acerte o **tempo** dos moinhos e dos troncos deslizantes e jogue **seguro** longe da água. Duas tacadas sempre valem mais que um tchibum.",
  sections: [
    {
      heading: "1. Primeiro a força, depois a mira",
      blocks: [
        {
          type: "p",
          text: "A maioria das tacadas se perde pela força, não pela direção. O buraco só pega uma bola que chega devagar, e quanto mais devagar ela rola, mais buraco ela aproveita: uma tacada suave um pouco torta ainda pode cair, enquanto uma rápida bem no centro pode bater na borda e seguir em frente.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 82 }] },
              alt: "O buraco 1 do Lago das Vitórias-régias visto de cima: uma pista verde reta com bordas creme sobre a água azul, a saída embaixo e o buraco com bandeira vermelha perto do topo. Uma linha pontilhada verde-limão sobe reta da saída até o buraco.",
              caption: "Chegando devagar: a bola cai.",
            },
            {
              diagram: { kind: "lakegolf", hole: 1, shots: [{ angle: 90, power: 92, tone: "bad" }] },
              alt: "O mesmo buraco. Uma linha pontilhada laranja sobe reta por cima do buraco e para depois dele, perto da borda de cima, onde um anel laranja marca a bola.",
              caption: "Um pouco mais forte na mesma linha: bate na borda do buraco e passa direto.",
            },
          ],
        },
        {
          type: "p",
          text: "Tente fazer a bola parar a poucas bolas depois do buraco se errar. Assim até o erro deixa um toquinho fácil. Isso se chama **deixar perto**, e é assim que os bons jogadores evitam três tacadas. No Fácil a guia pontilhada longa mostra por onde a bola vai rolar; no Médio ela é curta e no Difícil é com você, então treine logo a sensação do puxão.",
        },
      ],
    },
    {
      heading: "2. Tabele nas bordas",
      blocks: [
        {
          type: "p",
          text: "Quando o buraco está depois de uma curva ou atrás de alguma coisa, não tente passar espremido. Use a borda como um espelho: a bola sai quase no mesmo ângulo em que entra. Escolha o ponto da borda que manda a bola para o buraco, mire ali e deixe a borda fazer a curva.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 15, shots: [{ angle: 74, power: 64 }] },
          alt: "O buraco 15 do Lago das Vitórias-régias visto de cima: uma pista estreita sai da saída e se abre num green largo e redondo, com setas mostrando rampas que descem até um vale onde fica o buraco, e uma mancha de areia à direita. Uma linha pontilhada verde-limão sai para a direita, raspa na borda direita logo antes de a pista se alargar e faz a curva de volta até o buraco.",
          caption:
            "Buraco 15, O vale: mire pelo lado direito. A bola raspa na borda direita logo antes de a pista se abrir, e a descida para o vale a leva até o buraco.",
        },
        {
          type: "tip",
          text: "Cada batida tira um pouco de velocidade da bola, então uma tabela precisa de um pouco mais de força que uma tacada reta da mesma distância. Os batentes são diferentes: eles chutam a bola com velocidade extra, então só taque perto deles quando quiser usá-los.",
        },
      ],
    },
    {
      heading: "3. Leia a rampa antes de tacar",
      blocks: [
        {
          type: "p",
          text: "Os morros puxam a bola morro abaixo o tempo todo em que ela está neles, e no Lago das Vitórias-régias uma bola nunca para numa rampa: se ela parar no meio da subida, volta rolando. Morro acima precisa de mais força do que parece, morro abaixo bem menos. O morro tira velocidade na subida e devolve na descida, então calcule a força para o caminho todo, não só para a primeira subida.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "lakegolf",
            hole: 5,
            shots: [
              { angle: 90, power: 82 },
              { angle: 90, power: 60, tone: "bad" },
            ],
          },
          alt: "O buraco 5 do Lago das Vitórias-régias visto de cima: uma pista reta com uma lombada no meio, marcada por setas que apontam morro acima dos dois lados. Uma linha pontilhada verde-limão vai da saída, passa a lombada e entra no buraco em cima. Uma linha pontilhada laranja na mesma linha termina com um anel no pé da lombada, logo antes da primeira subida.",
          caption:
            "Buraco 5, Morrinho. A tacada verde tem velocidade para passar a lombada e cair. A laranja é fraca demais: sobe, para e volta rolando até embaixo.",
        },
        {
          type: "p",
          text: "Os aceleradores (as placas laranja com setas) empurram a bola para onde as setas apontam, e no buraco 10 levam a bola até um green elevado. As tábuas molhadas do buraco 14, Cais escorregadio, quase não freiam a bola: taque bem mais fraco do que parece. E a areia para a bola rapidinho, então procure uma linha que passe longe dela.",
        },
      ],
    },
    {
      heading: "4. Acerte o tempo dos moinhos e dos troncos",
      blocks: [
        {
          type: "p",
          text: "As pás do moinho descem na frente da passagem e devolvem a bola se estiverem no caminho quando ela chega. Não taque assim que estiver pronto: veja as pás girarem uma vez e taque para a bola chegar à passagem quando as pás estiverem em cima. Lembre que a bola demora um pouco para chegar, então você taca antes de a passagem abrir, não quando ela abre.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 126, shots: [{ angle: 90, power: 92, tick: 0 }] },
              alt: "O buraco 7 do Lago das Vitórias-régias visto de cima: uma pista reta com o corpo vermelho de um moinho atravessado no meio e uma passagem aberta no centro. Uma linha pontilhada verde-limão vai reta da saída, passa pela passagem e entra no buraco.",
              caption: "Na hora certa: as pás estão em cima quando a bola chega à passagem, e ela segue até o buraco.",
            },
            {
              diagram: { kind: "lakegolf", hole: 7, tick: 277, shots: [{ angle: 90, power: 92, tick: 150, tone: "bad" }] },
              alt: "O mesmo moinho, agora com uma pá branca fechando a passagem. Uma linha pontilhada laranja sobe da saída até a pá e volta descendo a pista, terminando num anel laranja a um terço da subida.",
              caption: "A mesma tacada, pouco mais de um segundo depois: uma pá está embaixo quando ela chega e a devolve.",
            },
          ],
        },
        {
          type: "p",
          text: "O buraco 13, Moinhos gêmeos, tem dois moinhos que giram fora de compasso: passe o primeiro limpo e depois acerte o tempo do segundo de onde a bola parar. No buraco 16, Troncos rolantes, dois troncos deslizam pela pista: veja um ir e voltar e taque para a bola passar logo depois que o tronco saiu do caminho. Ser devolvido não dá penalidade, só conta a tacada.",
        },
      ],
    },
    {
      heading: "5. Jogue seguro perto da água",
      blocks: [
        {
          type: "p",
          text: "Uma lagoa custa a tacada e mais uma de penalidade, e você joga de novo do mesmo lugar. Quando a linha até o buraco passa perto de uma lagoa, geralmente é melhor jogar para o lado seguro do green e fazer em duas do que arriscar em uma. Nas pontes estreitas o que conta é a mira, então alinhe bem o puxão antes de soltar.",
        },
      ],
    },
    {
      heading: "6. Use seus itens na hora certa",
      blocks: [
        {
          type: "p",
          text: "Passe por uma caixa ? para ganhar um item. Sua bolsa leva três, então use em vez de guardar para sempre. Toque num item para ativá-lo na próxima tacada.",
        },
        {
          type: "ul",
          items: [
            "**Bola fantasma:** atravessa batentes, moinhos e troncos por uma tacada. Guarde para os Moinhos gêmeos, os Troncos rolantes ou o moinho do último buraco, onde ela acaba com o problema do tempo.",
            "**Buraco ímã:** o buraco puxa a bola de mais longe. Ótimo em tacadas longas que você só conseguiria deixar perto.",
            "**Bola grudenta:** as rampas não a movem e ela para mais cedo. Use em O vale ou em O caminho longo, onde uma bola que passa do ponto volta morro abaixo.",
            "**Mulligan:** repita a última tacada. Guarde para a tacada que caiu na água ou passou muito longe.",
          ],
        },
      ],
    },
    {
      heading: "7. Olhe antes de tacar",
      blocks: [
        {
          type: "p",
          text: "Cada buraco começa com uma vista do buraco inteiro: aproveite esses segundos para ver as lagoas, as rampas e a melhor linha. Depois arraste em qualquer lugar longe da bola para girar a câmera, e faça pinça ou use a rodinha para chegar perto de uma passagem estreita. Toque em 🔭 para olhar à frente e em ⟲ para voltar para a sua bola. Ver uma curva de lado muitas vezes mostra uma tabela que você não veria de trás da bola.",
        },
      ],
    },
    {
      heading: "8. Preparando um hole in one",
      blocks: [
        {
          type: "ul",
          items: [
            "**Escolha seus buracos.** Hole in one é realista em buracos curtos e retos como Primeira tacada, Ponte de tábuas e Morrinho. Em buracos com lagoas ou moinhos, jogue pelo par.",
            "**Primeiro a linha,** depois a força. Imagine a bola parando um pouco depois do buraco.",
            "**Use as bordas.** Uma única tabela pode transformar um dois em um, como em O vale.",
            "**Repita o que deu certo.** O Lago das Vitórias-régias é igual toda vez que você joga, então lembre da tacada que entrou da última vez.",
          ],
        },
      ],
    },
    {
      heading: "9. Treine com o Me ensina",
      blocks: [
        {
          type: "p",
          text: "No [Mini Golf](/pt/jogos/mini-golf/) do GameLake, toque em **Me ensina** e o Hops planeja uma tacada com a física real do jogo, desenha a linha no campo e explica por que funciona: por exemplo, que o morro tira velocidade na subida e devolve na descida, ou quando tacar para a bola chegar ao moinho com a passagem aberta. Toque em **Usar a tacada do Hops** para jogá-la e veja o que acontece, depois tente a próxima sozinho. Uma rodada em que o Me ensina ajudou conta como treino, então não vale para o seu recorde.",
        },
        {
          type: "p",
          text: "Comece no Fácil, onde uma guia pontilhada longa mostra por onde cada tacada vai rolar, depois passe para o Médio e o Difícil, e experimente o Diário para comparar a sua pontuação com a de todo mundo. É novo no jogo? Comece por [como jogar mini golf](/pt/guias/como-jogar-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é o segredo do mini golf?",
      "Controlar a força. Uma bola que rola devagar cai mesmo um pouco fora da linha, enquanto uma rápida bate na borda do buraco e passa direto. Tente parar logo depois do buraco e use as bordas para tabelar.",
    ],
    [
      "Como fazer uma tabela no mini golf?",
      "Trate a borda como um espelho: a bola sai quase no mesmo ângulo em que bate. Mire no ponto da borda que manda a bola para o buraco e ponha um pouco mais de força para cada batida.",
    ],
    [
      "Como fazer um hole in one no mini golf?",
      "Escolha buracos curtos com a linha livre ou uma tabela fácil, encontre primeiro a linha e taque só o suficiente para a bola parar um pouco depois do buraco.",
    ],
    [
      "Como passar pelo moinho?",
      "Veja as pás girarem uma vez e taque para a bola chegar à passagem quando elas estiverem em cima. A bola demora um pouco para chegar, então taque um pouco antes de a passagem abrir. No GameLake uma pá só devolve a bola, sem penalidade, e uma Bola fantasma passa direto.",
    ],
    [
      "Deve-se tacar forte no mini golf?",
      "Normalmente não. Tacadas fortes servem morro acima, para sair da areia ou em tabelas longas, mas uma bola rápida demais passa do buraco e pode cair na água.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
