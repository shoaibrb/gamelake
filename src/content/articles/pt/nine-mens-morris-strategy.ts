import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "nine-mens-morris-strategy",
  slug: "estrategia-trilha",
  game: "morris",
  title: "Estratégia da Trilha: como ganhar",
  seoTitle: "Estratégia da Trilha: como ganhar | GameLake",
  description: "Como ganhar na Trilha: ocupe os cruzamentos, bloqueie em vez de correr atrás de trilhas, monte uma trilha dupla e mantenha suas peças com espaço.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para ganhar na Trilha, **ocupe os cruzamentos ao colocar** (o meio dos lados liga quatro linhas), **bloqueie as duplas do adversário** em vez de correr atrás das suas trilhas e busque uma **trilha dupla**: uma peça que vai e volta entre duas trilhas tira uma peça a cada jogada. Acima de tudo, **mantenha suas peças com movimento**: quem não consegue mover perde.",
  sections: [
    {
      heading: "Colocar: posição vale mais que trilhas",
      blocks: [
        { type: "p", text: "Na fase de colocar dá vontade de fazer uma trilha logo, mas uma trilha rápida costuma deixar suas peças amontoadas e presas. Os bons jogadores colocam pensando em **mobilidade**: os pontos no meio dos lados tocam quatro vizinhos; os cantos, só dois." },
        {
          type: "table",
          head: ["Tipo de ponto", "Vizinhos", "Valor ao colocar"],
          rows: [
            ["Meio dos lados do quadrado do meio", "4", "O melhor"],
            ["Meio dos lados de fora ou de dentro", "3", "Bom"],
            ["Cantos", "2", "O mais fraco"],
          ],
        },
        { type: "tip", text: "Sempre que o adversário tiver duas em linha com o terceiro ponto livre, bloqueie, a não ser que você consiga fechar uma trilha sua antes." },
      ],
    },
    {
      heading: "A trilha dupla",
      blocks: [
        { type: "p", text: "Uma **trilha dupla** (também chamada de moinho corrido) é uma formação em que uma peça sai de uma trilha e entra em outra. Assim, cada jogada fecha uma trilha e tira uma peça, e o adversário raramente consegue impedir. Montar uma na fase de mover costuma ganhar a partida." },
        {
          type: "ol",
          items: [
            "Prepare duas linhas que dividam um ponto, cada uma com duas peças suas.",
            "Mova a peça do ponto comum para lá e para cá.",
            "Tire uma peça a cada jogada; mire nas que poderiam bloquear você.",
          ],
        },
      ],
    },
    {
      heading: "Mover: guarde espaço",
      blocks: [
        {
          type: "ul",
          items: [
            "Conte seus movimentos possíveis: se estiver quase bloqueado, abra espaço antes de buscar trilhas.",
            "Prenda peças: cerque as peças do adversário até ele ficar sem movimentos; isso ganha mesmo com menos peças.",
            "Tire primeiro quem bloqueia: ao fechar uma trilha, tire a peça que impede sua próxima trilha.",
          ],
        },
      ],
    },
    {
      heading: "Final com voo",
      blocks: [
        { type: "p", text: "Quando o adversário pode voar, ele bloqueia qualquer trilha em qualquer lugar, então você precisa de **duas ameaças ao mesmo tempo**: duas linhas a uma jogada de virar trilha. Ele só bloqueia uma. Sem voo, prender peças vira a arma principal." },
        { type: "p", text: "Treine contra o Hops no Difícil na [Trilha](/pt/jogos/trilha/) e toque em **Me ensina** para ver a jogada dele e o motivo." },
      ],
    },
  ],
  faq: [
    ["Qual é a melhor abertura na Trilha?", "Não existe uma única melhor jogada, mas colocar no meio dos lados, principalmente do quadrado do meio, mantém mais opções abertas."],
    ["A Trilha é um jogo resolvido?", "Sim: com jogo perfeito dos dois lados a partida termina empatada, como os computadores mostraram nos anos 1990."],
    ["Como impedir uma trilha dupla?", "Bloqueie antes que ela se forme: repare em duas linhas com duas peças que dividem um ponto livre e coloque uma peça ali."],
    ["Vale sempre fazer trilha quando dá?", "Na fase de mover, quase sempre. Na de colocar, bloquear o adversário ou ocupar um bom ponto costuma ser melhor."],
  ],
  related: ["how-to-play-nine-mens-morris", "how-to-win-checkers", "how-to-win-at-reversi"],
};

export default article;
