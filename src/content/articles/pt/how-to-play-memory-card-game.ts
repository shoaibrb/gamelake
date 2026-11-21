import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-memory-card-game",
  slug: "como-jogar-jogo-da-memoria",
  game: "memory",
  title: "Como jogar o jogo da memória (pares de cartas)",
  seoTitle: "Como jogar o jogo da memória: regras | GameLake",
  description: "Regras do jogo da memória em palavras simples: como arrumar as cartas, virar duas por vez, ficar com os pares, jogar sozinho ou em grupo e como vencer.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jogar o jogo da memória, **arrume todas as cartas viradas para baixo** em fileiras. Na sua vez, **vire duas cartas**. Se **forem iguais, fique com o par e jogue de novo**; se não, vire-as de volta e passe a vez. **Lembre onde estava cada figura.** Quando todos os pares forem achados, **vence quem tiver mais pares**, ou, jogando sozinho, tente terminar no menor número de rodadas.",
  sections: [
    {
      heading: "O que você precisa",
      blocks: [{ type: "p", text: "Um conjunto de cartas com figuras em pares (ou um baralho comum, formando pares por número e cor) e uma mesa. Crianças pequenas se dão bem com **6 a 10 pares**; adultos encaram 18 pares ou mais. Em inglês o jogo também se chama **Concentration** ou Pairs. [Jogue o jogo da memória online](/pt/jogos/jogo-da-memoria/) e as cartas são embaralhadas e arrumadas para você." }],
    },
    {
      heading: "As regras",
      blocks: [
        {
          type: "ol",
          items: [
            "Embaralhe as cartas e arrume-as **viradas para baixo** em fileiras.",
            "O jogador mais novo começa (uma regra de casa bem comum).",
            "Vire **duas cartas quaisquer**, uma depois da outra, para todo mundo ver.",
            "**Formou par?** Fique com ele e **vire mais duas**.",
            "**Não formou?** Vire as duas de volta no mesmo lugar. Sua vez acaba.",
            "Joguem até achar todos os pares. **Vence quem tiver mais pares.**",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "memory", cells: [["?", "17", "?", "-"], ["0", "?", "?", "-"], ["?", "?", "17", "?"]], ring: ["0,1", "2,2"] },
          alt: "Um tabuleiro do jogo da memória com 12 lugares. Duas cartas de palmeira estão viradas para cima e marcadas em dourado como par, uma carta de lanterna está virada para cima, dois lugares estão vazios porque um par já foi levado e as outras cartas estão viradas para baixo.",
          caption: "Duas palmeiras: par! Fique com elas e vire mais duas. A gêmea da lanterna ainda está escondida.",
        },
      ],
    },
    {
      heading: "Jogando sozinho",
      blocks: [{ type: "p", text: "O jogo da memória sozinho é um ótimo exercício para a cabeça. Conte suas **rodadas** (duas cartas cada) e tente bater seu recorde. Com 12 pares, terminar em menos de 20 rodadas é muito bom. Não dá para terminar em menos rodadas do que há pares, e isso só acontece com muita sorte." }],
    },
    {
      heading: "Variações fáceis",
      blocks: [
        {
          type: "ul",
          items: [
            "**Para crianças pequenas:** jogue com 6 pares, faça rodadas de treino com as cartas para cima ou deixe cada carta aparecer um pouco mais.",
            "**Para adultos:** use 18 pares ou mais, ou forme pares de baralho só pelo número.",
            "**Em times:** dois times jogam alternando; qualquer um do time pode ajudar a lembrar.",
            "**Desafio diário:** no GameLake o tabuleiro do dia é igual para todos, então dá para comparar rodadas com os amigos.",
          ],
        },
        { type: "tip", text: "No [Jogo da Memória do GameLake](/pt/jogos/jogo-da-memoria/) você escolhe de 6 a 18 pares, joga Solo para ganhar estrelas, enfrenta o Hops ou joga com amigos online. Quer melhorar? Leia nossas [dicas para o jogo da memória](/pt/guias/dicas-jogo-da-memoria/)." },
      ],
    },
  ],
  faq: [
    ["Como se joga o jogo da memória?", "Arrume todas as cartas viradas para baixo. Cada jogador, na sua vez, vira duas cartas. Se forem iguais, fica com elas e joga de novo; se não, vira de volta. Quando todos os pares forem achados, vence quem tiver mais."],
    ["Joga-se de novo ao achar um par?", "Sim, na maioria das regras um par dá direito a outra jogada. Por isso vale a pena lembrar as cartas desde o começo."],
    ["Quantas cartas são necessárias para o jogo da memória?", "Qualquer número par, em pares. De 12 a 24 cartas (6 a 12 pares) servem para crianças pequenas; 36 cartas (18 pares) são um bom desafio para adultos."],
    ["Que outros nomes tem o jogo da memória?", "Concentration ou Pairs em inglês, Pexeso na República Tcheca e Shinkei-suijaku no Japão. As regras são as mesmas."],
    ["Dá para jogar o jogo da memória com baralho comum?", "Sim. Forme pares com cartas do mesmo número e cor (dois 7 vermelhos, duas damas pretas). Um baralho inteiro dá 26 pares, então use só uma parte para uma partida mais curta."],
  ],
  related: ["memory-game-tips", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
