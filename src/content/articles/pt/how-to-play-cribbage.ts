import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-cribbage",
  slug: "como-jogar-cribbage",
  game: "cribbage",
  title: "Como jogar cribbage: regras para iniciantes",
  seoTitle: "Como jogar cribbage: regras | GameLake",
  description: "Regras do cribbage em palavras simples: a distribuição e o crib, a carta de corte, o jogo até 31, a contagem das mãos e a corrida até 121.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jogar cribbage, cada jogador recebe **6 cartas e descarta 2 no crib**, uma mão extra de quem distribui. Uma **carta de corte** é virada e depois os jogadores baixam cartas em turnos, marcando pontos por **quinzes, pares, sequências e 31** sem a contagem passar de 31. No fim, **cada mão e depois o crib são contados com a carta de corte**. Os pontos movem pinos num tabuleiro e **vence quem chegar primeiro a 121**.",
  sections: [
    {
      heading: "O que você precisa",
      blocks: [
        { type: "p", text: "Um baralho comum de 52 cartas, um tabuleiro de cribbage com pinos e dois jogadores. O ás vale 1, as cartas numéricas valem seu número e o valete, a dama e o rei valem 10. [Jogue cribbage online](/pt/jogos/cribbage/) e a distribuição, a contagem e os pinos são feitos para você." },
        {
          type: "ul",
          items: [
            "**Objetivo:** ser o primeiro a chegar a 121 pontos.",
            "**Valor das cartas** para somar: A = 1, do 2 ao 10 = seu número, J, Q, K = 10.",
            "**Ordem das sequências:** A, 2, 3 … 10, J, Q, K. O ás é sempre baixo, então Q-K-A não é sequência.",
          ],
        },
      ],
    },
    {
      heading: "1. A distribuição e o crib",
      blocks: [
        { type: "p", text: "Corta-se para ver quem distribui primeiro; distribui a carta mais baixa. Quem distribui dá **seis cartas para cada um**, uma de cada vez. Depois cada jogador escolhe **duas cartas para descartar viradas para baixo no crib**. O crib é de quem distribuiu e é contado no fim da mão, então quem distribui descarta cartas que pontuam juntas e o outro descarta cartas que não pontuam. A distribuição alterna a cada mão." },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["6♣"] }, { up: ["7♦"] }, { up: ["J♠"] }, { up: ["K♥"] }, { up: ["2♣"] }], ring: ["c0", "c1", "c2", "c3"], warn: ["c4", "c5"], note: "Fique com as quatro marcadas; o K e o 2 vão para o crib." },
          alt: "Seis cartas: 5 de copas, 6 de paus, 7 de ouros, valete de espadas, rei de copas e 2 de paus. As quatro primeiras estão marcadas em verde-limão para ficar; o rei e o 2, em laranja, são o descarte.",
          caption: "Uma primeira decisão típica: fique com a sequência 5-6-7 e o valete (5 + J = 15) e descarte o rei e o 2.",
        },
      ],
    },
    {
      heading: "2. A carta de corte (e His Heels)",
      blocks: [{ type: "p", text: "Quem não distribuiu corta o baralho e quem distribuiu vira a carta de cima: a **carta de corte**. Ela não é jogada, mas conta como quinta carta para as duas mãos e para o crib na contagem. **Se a carta de corte for um valete, quem distribuiu marca 2 na hora**: é o **His Heels**." }],
    },
    {
      heading: "3. O jogo até 31",
      blocks: [
        { type: "p", text: "Quem não distribuiu baixa a primeira carta virada para cima e diz o valor. Em turnos, cada um baixa uma carta e diz a **contagem acumulada**. Você marca pelo que sua carta faz:" },
        {
          type: "table",
          head: ["Você joga uma carta que…", "Pontos"],
          rows: [
            ["deixa a contagem em exatamente **15**", "2"],
            ["deixa a contagem em exatamente **31**", "2"],
            ["faz **par** com a carta anterior", "2"],
            ["faz **trinca** em sequência", "6"],
            ["faz **quadra** em sequência", "12"],
            ["completa uma **sequência** de 3 ou mais com as últimas cartas (em qualquer ordem)", "1 por carta"],
            ["é a **última carta** antes de um Go ou do fim do jogo", "1"],
          ],
          caption: "Pontos do jogo. Exatamente 31 vale 2 no total, não 2 mais 1.",
        },
        { type: "p", text: "**A contagem nunca pode passar de 31.** Se você não consegue jogar sem passar de 31, diga **Go**. O adversário continua jogando cartas enquanto puder e marca 1 pelo go (ou 2 se chegar a exatamente 31). A contagem recomeça do 0 com o próximo jogador e o jogo segue até as duas mãos ficarem vazias. A última carta do jogo marca 1." },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["7♣"] }, { up: ["8♥"] }, { up: ["6♦"] }, { up: ["9♠"] }], ring: ["c1", "c3"], note: "7 → 15, depois 21, depois 30" },
          alt: "Quatro cartas em fila: 7 de paus, 8 de copas, 6 de ouros e 9 de espadas. O 8 e o 9 estão marcados.",
          caption: "7 e depois 8 fazem 15: 2 pontos. O 6 faz 21 e a sequência 6-7-8: 3. O 9 faz 30 e uma sequência de quatro, 6-7-8-9: 4.",
        },
      ],
    },
    {
      heading: "4. A contagem das mãos",
      blocks: [
        { type: "p", text: "Depois do jogo, cada um pega de volta suas quatro cartas e conta **com a carta de corte**. **Quem não distribuiu conta primeiro**, depois quem distribuiu, e por fim quem distribuiu conta o crib. Contar primeiro faz diferença no fim: se quem não distribuiu chega a 121, a mão de quem distribuiu nem é contada." },
        {
          type: "ul",
          items: [
            "**Quinzes:** cada combinação diferente de cartas que soma 15 vale 2.",
            "**Pares:** cada par vale 2 (uma trinca vale 6 e uma quadra, 12).",
            "**Sequências:** 1 ponto por carta em cada sequência de 3 ou mais.",
            "**Naipe (flush):** quatro cartas do mesmo naipe na mão valem 4, ou 5 se a carta de corte também for desse naipe. O crib só marca naipe se as cinco cartas forem iguais.",
            "**His Nobs:** o valete do mesmo naipe da carta de corte vale 1.",
          ],
        },
        { type: "p", text: "Nosso [guia de pontuação do cribbage](/pt/guias/pontuacao-cribbage/) mostra passo a passo como contar uma mão, com a tabela completa." },
      ],
    },
    {
      heading: "5. Vencer a partida",
      blocks: [
        { type: "p", text: "Cada jogador move dois pinos: o de trás pula à frente do outro tantos furos quanto os pontos que acabou de marcar, assim a distância mostra a última pontuação. **O primeiro a chegar a 121 vence na hora**, mesmo no meio do jogo ou da contagem. Se o perdedor não chegou a 91 é um **skunk** (muitas vezes vale vitória dupla), e antes de 61, um **skunk duplo**." },
        { type: "tip", text: "No [cribbage do GameLake](/pt/jogos/cribbage/) o Hops conta cada mão em voz alta (quinze dois, quinze quatro…) para você aprender a contar jogando, e o Me ensina mostra as duas melhores cartas para descartar." },
      ],
    },
  ],
  faq: [
    ["Quantas cartas cada um recebe no cribbage?", "Com dois jogadores, 6 cartas para cada um: 2 vão para o crib e ficam 4. Com três, 5 cartas cada um e mais uma do baralho para o crib; com quatro, 5 cada um, em duplas."],
    ["Quem conta primeiro no cribbage?", "Quem não distribuiu conta primeiro, depois quem distribuiu conta sua mão e então o crib. O jogo também começa por quem não distribuiu."],
    ["O que quem distribui ganha no cribbage?", "O crib, uma segunda mão de quatro cartas formada pelas duas que cada jogador descartou, contada com a carta de corte. Também marca 2 se a carta de corte for um valete (His Heels)."],
    ["O que acontece se você não pode jogar no cribbage?", "Diga Go. O outro continua jogando as cartas que cabem até 31 e marca 1 pelo go, ou 2 se chegar a exatamente 31. Depois a contagem volta a zero."],
    ["O que é um skunk no cribbage?", "Vencer chegando a 121 antes de o perdedor chegar a 91 pontos. Antes de 61 é um skunk duplo. Muitos jogadores contam um skunk como duas partidas ganhas."],
    ["Quanto tempo dura uma partida de cribbage?", "Normalmente de 15 a 25 minutos com dois jogadores. Online, com a contagem automática, uma partida até 121 costuma levar uns 10 minutos."],
  ],
  related: ["cribbage-scoring", "best-cribbage-hand-and-strategy", "how-to-play-pinochle"],
};

export default article;
