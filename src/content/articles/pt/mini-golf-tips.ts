import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mini-golf-tips",
  slug: "dicas-de-mini-golf",
  game: "minigolf",
  title: "Dicas de mini golf: como jogar melhor e vencer",
  seoTitle: "Dicas de mini golf: como jogar melhor e vencer | GameLake",
  description:
    "Dicas de mini golf para baixar sua pontuação: controle a velocidade, use as tabelas, leia as ladeiras, acerte o tempo de moinhos e obstáculos móveis, use bem os itens e jogue seguro perto dos buracos.",
  published: "2026-11-01",
  updated: "2026-11-15",
  answer:
    "Para melhorar no mini golf, controle a **velocidade** antes de tudo: uma bola que chega devagar cai, uma rápida bate na borda e passa. Use as **tabelas** para rebater (a bola sai da tabela mais ou menos no mesmo ângulo em que chega), leia as **ladeiras** antes de tacar, **acerte o tempo** de moinhos e obstáculos móveis e jogue **seguro** longe de buracos e beiradas abertas. Duas tacadas são melhores que uma penalidade.",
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
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
              alt: "Buraco 2 do Parque das Sebes, Portão do moinho, visto de cima: um gramado listrado com uma sebe no meio e um portão de moinho nela, o tee embaixo e o buraco com a bandeira vermelha em cima. Uma linha pontilhada verde-limão vai do tee, reta pelo portão, até o buraco.",
              caption: "Chegando devagar: a bola cai.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 90, power: 95, tone: "bad" }] },
              alt: "O mesmo buraco. Uma linha pontilhada laranja sobe reta pelo portão, passa por cima do buraco e para logo depois, onde um anel laranja marca a bola.",
              caption: "Um pouco mais forte na mesma linha: bate na borda do buraco e passa direto.",
            },
          ],
        },
        {
          type: "p",
          text: "Tente fazer a bola parar a poucas bolas depois do buraco se errar. Assim até o erro deixa um toquinho fácil. Isso se chama **deixar perto**, e é assim que os bons jogadores evitam três tacadas. A seta só mostra a direção e a força (verde, amarelo, vermelho), não onde a bola para, então treine logo a sensação do puxão.",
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
          diagram: { kind: "lakegolf", course: "garden", hole: 4, shots: [{ angle: 7.375, power: 64.9 }] },
          alt: "Buraco 4 do Parque das Sebes, Pista do cortador, visto de cima: um gramado cruzado por duas sebes, cada uma com uma abertura no meio, e cortadores de grama indo e vindo. Uma linha pontilhada verde-limão sai do tee à esquerda, rebate em zigue-zague nas bordas de baixo e de cima do gramado, passa pelos cortadores e termina no buraco à direita.",
          caption:
            "Buraco 4, Pista do cortador: em vez de passar de frente pelos cortadores, esta tacada rebate em zigue-zague nas bordas do gramado e cai no buraco.",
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
          text: "Os morros puxam a bola ladeira abaixo o tempo todo, e a bola nunca fica parada numa ladeira: se parar no meio da subida, volta rolando. Subir pede mais força do que você imagina, descer bem menos. Um morro tira velocidade na subida e devolve na descida, então calcule a força para o caminho todo, não só para a primeira subida. O Pico Gelado é cheio de morros.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "frost", hole: 5, shots: [{ angle: 5, power: 100 }, { angle: 5, power: 90, tone: "bad" }] },
          alt: "Buraco 5 do Pico Gelado, Colina do iglu, visto de cima: um campo nevado mais baixo com batentes, uma ladeira longa até um platô com um anel de iglu em volta do buraco, com a porta virada para o tee, e uma bola de neve cruzando o platô. Uma linha pontilhada verde-limão sobe a ladeira e para no platô diante do iglu. Uma laranja na mesma linha perde força na ladeira e volta, terminando num anel laranja.",
          caption:
            "Buraco 5, Colina do iglu. A tacada verde-limão tem velocidade para subir a ladeira. A laranja é um pouco fraca: sobe, para e volta rolando.",
        },
        {
          type: "p",
          text: "Os aceleradores (as placas laranja com setas) empurram a bola para onde as setas apontam. O gelo do Pico Gelado quase não freia a bola, então taque bem mais fraco do que parece. Areia, canteiros, montes de neve e a gosma roxa da Cidade Neon param a bola muito rápido, então procure uma linha que passe longe deles.",
        },
      ],
    },
    {
      heading: "4. Acerte o tempo de moinhos, hélices e obstáculos móveis",
      blocks: [
        {
          type: "p",
          text: "As pás do moinho descem na frente da passagem e devolvem a bola se estiverem no caminho quando ela chega. Não taque assim que estiver pronto: veja as pás girarem uma vez e taque para a bola chegar à passagem quando as pás estiverem em cima. Lembre que a bola demora um pouco para chegar, então você taca antes de a passagem abrir, não quando ela abre.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 90, shots: [{ angle: 89, power: 78, tick: 0 }] },
              alt: "Buraco 2 do Parque das Sebes visto de cima: uma sebe no meio com um portão de moinho aberto no centro. Uma linha pontilhada verde-limão vai do tee, reta pelo portão, até o buraco.",
              caption: "Na hora certa: as pás estão em cima quando a bola chega à passagem, e ela segue até o buraco.",
            },
            {
              diagram: { kind: "lakegolf", course: "garden", hole: 2, tick: 293, shots: [{ angle: 89, power: 78, tick: 200, tone: "bad" }] },
              alt: "O mesmo portão de moinho, agora fechado. Uma linha pontilhada laranja sobe do tee até o portão e volta pelo gramado, terminando num anel laranja um pouco acima do tee.",
              caption: "A mesma tacada um instante depois: as pás estão baixas quando a bola chega e a mandam de volta.",
            },
          ],
        },
        {
          type: "p",
          text: "As hélices giram a uma velocidade constante, e os cortadores de grama, vagonetes, barras laser, bolas de neve e bonecos de neve vão e voltam num trajeto fixo: veja um passar de ida e volta e taque para a bola cruzar logo depois que ele saiu. Uma batida não tem penalidade, só conta a tacada.",
        },
      ],
    },
    {
      heading: "5. Jogue seguro perto de buracos e beiradas",
      blocks: [
        {
          type: "p",
          text: "Um buraco no chão custa a tacada e mais uma de penalidade, e você joga de novo do mesmo lugar; o mesmo vale para a bola que voa para fora do percurso. Quando a linha até o buraco passa perto de um buraco no chão ou de uma beirada aberta, geralmente é melhor tacar para o lado seguro e fazer duas do que arriscar uma. Pontes estreitas pedem mira, então alinhe bem antes de soltar. As aberturas no meio-fio de um degrau são outra história: descer por uma para o nível de baixo não custa nada e muitas vezes é o atalho.",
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
            "**Bola fantasma:** atravessa batentes, moinhos e obstáculos móveis por uma tacada. Guarde para o Portão do moinho, a Pista do cortador ou um buraco cheio de bolas de neve, onde ela tira toda a questão do tempo.",
            "**Buraco ímã:** o buraco puxa a bola de mais longe. Ótimo em tacadas longas que você só conseguiria deixar perto.",
            "**Bola grudenta:** para antes. Use no gelo do Pico Gelado ou numa tacada ladeira abaixo, onde uma bola que corre demais desliza além ou foge.",
            "**Mulligan:** repita sua última tacada. Guarde para a tacada que caiu num buraco ou passou muito do ponto.",
          ],
        },
      ],
    },
    {
      heading: "7. Olhe antes de tacar",
      blocks: [
        {
          type: "p",
          text: "Cada buraco começa com a vista completa: use esses segundos para ver os buracos no chão, as aberturas nos meios-fios, as ladeiras e a melhor linha. Depois arraste longe da bola para girar a câmera e faça pinça ou use a roda do mouse para aproximar uma passagem estreita. Toque em 🔭 para olhar mais adiante no percurso e em ⟲ para voltar à sua bola. Ver uma curva de lado muitas vezes mostra uma tabela que você não veria de trás da bola.",
        },
      ],
    },
    {
      heading: "8. Preparando um hole in one",
      blocks: [
        {
          type: "ul",
          items: [
            "**Escolha seus buracos.** Hole in one é realista em buracos com uma linha limpa, como o Portão do moinho com o portão aberto ou o Salto de mesa pela rampa. Em buracos cheios de obstáculos móveis, jogue pelo par.",
            "**Primeiro a linha,** depois a força. Imagine a bola parando um pouco depois do buraco.",
            "**Use as tabelas.** Uma tabela num meio-fio ou numa sebe pode transformar um dois em um, como na Pista do cortador.",
            "**Repita o que deu certo.** Cada percurso é igual toda vez que você joga, então lembre da tacada que caiu da última vez (e de quando você a deu).",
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
          text: "Comece no Fácil, depois passe para o Médio e o Difícil, experimente os quatro percursos e jogue o Diário para comparar sua pontuação com a de todo mundo. É novo no jogo? Comece por [como jogar mini golf](/pt/guias/como-jogar-mini-golf/).",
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
      "Normalmente não. Tacadas firmes servem na subida, para sair da areia ou em tabelas longas, mas uma bola rápida demais passa do buraco e pode cair num buraco no chão ou voar por uma beirada.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
