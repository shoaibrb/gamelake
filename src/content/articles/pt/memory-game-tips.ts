import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "memory-game-tips",
  slug: "dicas-jogo-da-memoria",
  game: "memory",
  title: "Dicas para o jogo da memória: como ganhar nos pares",
  seoTitle: "Dicas para ganhar no jogo da memória | GameLake",
  description: "Dicas de jogo da memória para crianças e adultos: como lembrar onde estão as cartas, qual carta virar primeiro e truques que vencem o jogo de pares.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para ganhar no jogo da memória, **vire primeiro uma carta nova** em toda rodada, assim você sempre aprende algo, e só depois busque uma que já viu. **Percorra o tabuleiro em ordem** (fileira por fileira), **diga para si mesmo cada figura com o lugar** (\"coruja, canto de cima à esquerda\") e **preste atenção em todas as rodadas do adversário**: as cartas dele são informação de graça para você.",
  sections: [
    {
      heading: "1. Primeiro uma carta nova, depois uma conhecida",
      blocks: [
        { type: "p", text: "Essa ordem simples vence mais partidas do que qualquer outra coisa. **Vire uma carta que você ainda não viu.** Se a gêmea dela for uma que você já viu, vá buscá-la: é par. Se não, você acabou de descobrir onde está mais uma figura." },
        {
          type: "diagram",
          diagram: { kind: "memory", cells: [["?", "?", "?", "?"], ["3", "?", "?", "?"], ["?", "?", "3", "?"]], ring: ["2,2"], warn: [] },
          alt: "Um tabuleiro do jogo da memória com 12 cartas. Uma carta de carpa koi na fileira do meio, à esquerda, foi vista antes, e a carta nova que acabou de ser virada na fileira de baixo também é uma koi, marcada em verde-limão.",
          caption: "A carta nova é uma koi, e você lembra da outra koi de uma rodada anterior: vá buscar o par.",
        },
        { type: "p", text: "Por que não ao contrário? Se você vira primeiro uma carta conhecida e depois chuta, quando erra quase não aprende nada." },
      ],
    },
    {
      heading: "2. Vá em ordem",
      blocks: [
        {
          type: "ul",
          items: [
            "**Comece por um canto** e vire cartas novas fileira por fileira. Lugares em ordem são muito mais fáceis de lembrar do que espalhados.",
            "**Divida tabuleiros grandes** em zonas na cabeça: metade de cima e de baixo, ou quatro cantos.",
            "**Mantenha os olhos no tabuleiro** entre as rodadas, não no placar.",
          ],
        },
      ],
    },
    {
      heading: "3. Dê nome ao que você vê",
      blocks: [{ type: "p", text: "Falar, mesmo em silêncio, usa um segundo tipo de memória. Dê a cada carta **uma figura e um lugar**: \"pato, canto\", \"coruja, segunda fileira\". Ligações engraçadas grudam melhor: \"a joaninha está sentada na cabeça da coruja\"." }],
    },
    {
      heading: "4. Use as rodadas do adversário",
      blocks: [
        { type: "p", text: "Cada carta que outra pessoa vira é informação que não custou uma rodada sua. Preste toda a atenção nas rodadas dela, principalmente quando erra: acabou de mostrar dois lugares de graça." },
        { type: "tip", text: "Contra alguém bom, no fim da partida não vire uma carta nova que você não consiga completar: você pode estar deixando um par pronto para ele." },
      ],
    },
    {
      heading: "Dicas para crianças e para adultos",
      blocks: [
        {
          type: "table",
          head: ["Para crianças", "Para adultos"],
          rows: [
            ["Comece com 6 pares e aumente conforme melhoram", "Jogue com 18 pares ou mais"],
            ["Digam as figuras em voz alta juntos", "Use ligações de lugar e história"],
            ["Comemore lembrar, não só os pares", "Conte suas rodadas e bata seu recorde"],
            ["Partidas curtas, várias vezes", "Tente o tabuleiro do dia e compare com amigos"],
          ],
        },
        { type: "p", text: "Jogos da memória são um jeito divertido de manter a mente ativa também para adultos. Poucos minutos por dia bastam, e jogando sozinho você acompanha seu progresso rodada a rodada." },
        { type: "tip", text: "No [Jogo da Memória do GameLake](/pt/jogos/jogo-da-memoria/), o Me ensina aponta um par que você já viu ou diz qual carta tentar agora, e o Hops no Difícil nunca esquece uma carta. Novo no jogo? Comece por [como jogar o jogo da memória](/pt/guias/como-jogar-jogo-da-memoria/)." },
      ],
    },
  ],
  faq: [
    ["Qual é o truque do jogo da memória?", "Virar primeiro uma carta que você não viu. Se lembrar da gêmea, leve o par; se não, você aprendeu um lugar novo. Depois percorra o tabuleiro em ordem e dê nome a cada figura com seu lugar."],
    ["Como melhorar no jogo da memória?", "Jogue sempre com alguns pares a mais a cada vez, vá fileira por fileira, diga as figuras e os lugares para si mesmo e conte suas rodadas para ver a evolução."],
    ["Qual é uma boa pontuação no jogo da memória?", "Sozinho com 12 pares, menos de 20 rodadas é muito bom e menos de 16 é excelente. Com 18 pares, menos de 30 rodadas é ótimo."],
    ["Jogos da memória fazem bem para adultos?", "Sim. São um jeito rápido e relaxante de treinar a atenção e a memória de curto prazo, e jogando sozinho você tem uma marca para bater."],
    ["Qual carta virar primeiro no jogo da memória?", "Uma que você não viu. Virar primeiro uma conhecida e chutar a segunda costuma ensinar menos."],
  ],
  related: ["how-to-play-memory-card-game", "hard-hangman-words", "word-ladder-tips"],
};

export default article;
