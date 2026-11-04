import { CHESS_OPENING, CHESS_START } from "../en/play-chess-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-chess-online-with-friends",
  slug: "xadrez-online-com-amigos",
  game: "chess",
  title: "Como jogar xadrez online com amigos",
  seoTitle: "Como jogar xadrez online com um amigo | GameLake",
  description:
    "Jogue xadrez online com um amigo de graça: mande um link, jogue com 90 segundos por lance e troque de cor a cada partida. Sem cadastro e sem download.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para jogar xadrez online com um amigo, abra o [Xadrez](/pt/jogos/xadrez/) no GameLake, toque em **Online**, escolha **Jogar com um amigo** e mande o link. A partida começa assim que ele abrir. Cada lance tem um relógio de **90 segundos**, as cores se alternam a cada partida e todas as regras (roque, en passant, promoção) são conferidas pelo jogo. É grátis e ninguém precisa criar conta.",
  sections: [
    {
      heading: "Convide um amigo, passo a passo",
      blocks: [
        {
          type: "ol",
          items: [
            "Abra o [Xadrez](/pt/jogos/xadrez/) e toque em **Online**, ao lado de Fácil, Médio, Difícil e 2 jogadores.",
            "Escolha **Jogar com um amigo**. O GameLake abre uma mesa só para vocês e mostra um link.",
            "Toque em **Compartilhar** para mandar pelo WhatsApp ou outro app, ou em **Copiar link**. A prévia aparece mais ou menos assim: \"Comet562 convidou você para jogar Xadrez\".",
            "Seu amigo toca no link e chega direto na sua mesa, no navegador do celular ou do computador.",
            "A partida começa na hora. O Hops avisa com que cor você está nesta partida, e o tabuleiro gira para as suas peças ficarem sempre embaixo.",
          ],
        },
        {
          type: "diagram",
          diagram: CHESS_START,
          alt: "Um tabuleiro de xadrez na posição inicial, com a dama branca em d1 e o rei branco em e1 destacados.",
          caption: "A posição inicial: a dama na casa da sua cor (d1), o rei ao lado. As brancas começam.",
        },
      ],
    },
    {
      heading: "Como funciona o xadrez online",
      blocks: [
        {
          type: "table",
          head: ["", "Xadrez online"],
          rows: [
            ["Tempo por lance", "90 segundos"],
            ["Se o tempo acabar", "A partida vai para o outro jogador"],
            ["Cores", "Alternam a cada partida, para a revanche ser justa"],
            ["Regras", "Completas: roque, en passant, promoção, afogamento"],
            ["Empates", "Afogamento, repetição tripla, regra dos 50 lances, material insuficiente"],
            ["Se cair a conexão", "30 segundos para voltar"],
            ["Depois da partida", "Os dois tocam em Revanche; a mesa guarda o placar"],
          ],
          caption: "É um relógio por lance, não pela partida inteira: 90 segundos a cada lance, por mais longa que seja a partida.",
        },
        {
          type: "p",
          text: "Nenhum amigo livre agora? A **Partida rápida** junta você com a próxima pessoa que estiver procurando uma partida de xadrez. Se ninguém aparecer em **20 segundos**, o sapo Hops senta no lugar. As vitórias contra pessoas de verdade entram na aba **Online** do ranking, embaixo do tabuleiro.",
        },
        {
          type: "tip",
          text: "Estão na mesma mesa? Escolha **2 jogadores**: vocês dividem um tabuleiro na mesma tela, sem relógio.",
        },
      ],
    },
    {
      heading: "Uma abertura simples para começar",
      blocks: [
        {
          type: "p",
          text: "Se você e seu amigo ainda estão aprendendo, estes primeiros lances tiram as peças rápido e são difíceis de errar: um peão no centro, um cavalo em direção ao centro e um bispo mirando a casa fraca f7.",
        },
        {
          type: "diagram",
          diagram: CHESS_OPENING,
          alt: "Um tabuleiro depois de 1. e4 e5 2. Cf3 Cc6 3. Bc4. O peão branco em e4, o cavalo em f3 e o bispo em c4 estão destacados, com uma seta do bispo em c4 até o peão preto em f7.",
          caption: "Depois de 1. e4 e5 2. Cf3 Cc6 3. Bc4: peão, cavalo e bispo em jogo, e o bispo de olho em f7.",
        },
        {
          type: "p",
          text: "Cuidado com a armadilha de quatro lances em f7, explicada em [como ganhar no xadrez em 4 jogadas](/pt/guias/como-ganhar-no-xadrez-em-4-jogadas/), e confira o [movimento das peças de xadrez](/pt/guias/movimento-das-pecas-de-xadrez/) se alguém precisar relembrar.",
        },
      ],
    },
    {
      heading: "Grátis, sem cadastro e seguro para crianças",
      blocks: [
        {
          type: "p",
          text: "O xadrez online do GameLake é grátis e não tem cadastro: cada jogador recebe um nome de convidado automaticamente na primeira vez que joga. Não há chat aberto, só seis emojis amigáveis como \"👋 Oi!\", \"👍 Boa jogada!\" e \"🤝 Boa partida!\", então é um jeito seguro de uma criança jogar com os avós ou com um colega da escola. Dá para criar uma conta depois para guardar o progresso em outro aparelho.",
        },
      ],
    },
  ],
  faq: [
    [
      "Dá para jogar xadrez online com amigos de graça?",
      "Sim. Abra o Xadrez no GameLake, escolha Online, depois Jogar com um amigo, e mande o link. A partida começa quando seu amigo abrir.",
    ],
    [
      "Precisa criar conta?",
      "Não. O GameLake dá um nome de convidado para cada jogador automaticamente. Você pode criar uma conta depois para guardar o progresso em outro aparelho.",
    ],
    [
      "Quanto tempo tenho para cada lance?",
      "90 segundos por lance. Se o relógio zerar, a partida vai para o outro jogador.",
    ],
    [
      "Quem joga de brancas?",
      "As cores se alternam a cada partida. O Hops avisa no começo se você está de brancas ou de pretas, e as brancas sempre começam.",
    ],
    [
      "Dá para desfazer um lance online?",
      "Não. Desfazer só existe contra o Hops no Fácil e no Médio. Contra uma pessoa, todo lance vale.",
    ],
  ],
  related: ["how-chess-pieces-move", "how-to-set-up-a-chess-board", "how-to-win-chess-in-4-moves"],
};

export default article;
