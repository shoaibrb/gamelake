import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-nine-mens-morris",
  slug: "como-jogar-trilha",
  game: "morris",
  title: "Como jogar Trilha: regras e tabuleiro",
  seoTitle: "Como jogar Trilha: regras para iniciantes | GameLake",
  description: "Regras da Trilha (moinho) para iniciantes: o tabuleiro, colocar e mover peças, formar trilhas, tirar peças, voar com três e como ganhar.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Na Trilha cada jogador tem **9 peças**. Primeiro vocês **colocam** as peças, uma por vez, nos 24 pontos do tabuleiro; depois **deslizam** as peças pelas linhas até um ponto vizinho livre. Três peças suas em linha formam uma **trilha** (ou moinho), que deixa você **tirar uma peça do adversário**. Você ganha quando o adversário fica com **duas peças** ou **não consegue mover**.",
  sections: [
    {
      heading: "O tabuleiro",
      blocks: [
        { type: "p", text: "O tabuleiro tem três quadrados, um dentro do outro, ligados por quatro linhas que passam pelo meio dos lados: **24 pontos** onde ficam as peças. Os pontos no meio dos lados têm até quatro vizinhos; os cantos, só dois." },
        {
          type: "ul",
          items: [
            "Dois jogadores: Brancas e Pretas, 9 peças cada.",
            "As brancas começam.",
            "[Jogue Trilha online](/pt/jogos/trilha/) contra o Hops ou contra um amigo.",
          ],
        },
      ],
    },
    {
      heading: "Fase 1: colocar",
      blocks: [{ type: "p", text: "Revezem-se colocando uma peça em qualquer ponto livre até as 18 peças estarem no tabuleiro. Mesmo nessa fase, três em linha já formam uma trilha." }],
    },
    {
      heading: "Fase 2: mover",
      blocks: [{ type: "p", text: "Agora, na sua vez, deslize uma das suas peças por uma linha até um **ponto vizinho livre**. Não dá para pular peças. Se na sua vez você não tiver nenhum movimento possível, perde." }],
    },
    {
      heading: "Trilhas e tirar peças",
      blocks: [
        {
          type: "ul",
          items: [
            "Uma **trilha** são três peças suas em linha numa mesma linha (na horizontal ou na vertical, nunca na diagonal).",
            "Quando você **fecha** uma trilha, tira uma peça do adversário do tabuleiro.",
            "Não pode tirar uma peça que esteja **numa trilha**, a não ser que todas as peças dele estejam em trilhas.",
            "Abrir uma trilha e fechá-la de novo numa jogada seguinte conta como trilha nova.",
          ],
        },
      ],
    },
    {
      heading: "Voar",
      blocks: [{ type: "p", text: "Quando um jogador fica com **três peças**, ele pode **voar**: levar uma peça para qualquer ponto livre, não só para um vizinho. Voar torna o final bem mais difícil de ganhar, por isso muita gente joga sem essa regra (o GameLake tem a opção Sem voar)." }],
    },
    {
      heading: "Como a partida termina",
      blocks: [
        {
          type: "table",
          head: ["Final", "Resultado"],
          rows: [
            ["O adversário tem 2 peças", "Você ganha"],
            ["O adversário não tem movimentos", "Você ganha"],
            ["A mesma posição três vezes", "Empate"],
            ["50 jogadas sem trilha", "Empate"],
          ],
        },
      ],
    },
  ],
  faq: [
    ["Quantas peças cada jogador tem?", "Nove cada um; em inglês o jogo se chama Nine Men's Morris por isso. A Trilha de doze usa doze peças num tabuleiro com diagonais."],
    ["Dá para tirar uma peça que está numa trilha?", "Só se todas as peças do adversário estiverem em trilhas."],
    ["O que é voar na Trilha?", "Com só três peças, o jogador pode mover uma peça para qualquer ponto livre. Muitos jogadores desligam essa regra."],
    ["Quem começa?", "As brancas. No GameLake você joga de brancas contra o Hops; online as cores trocam a cada partida."],
  ],
  related: ["nine-mens-morris-strategy", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
