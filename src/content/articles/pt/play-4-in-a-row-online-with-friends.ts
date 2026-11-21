import { C4_BLOCK, C4_CENTRE, C4_DOUBLE } from "../en/play-4-in-a-row-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-4-in-a-row-online-with-friends",
  slug: "4-em-linha-online-com-amigos",
  game: "connect4",
  title: "Como jogar 4 em linha online com amigos",
  seoTitle: "Como jogar 4 em linha online com um amigo | GameLake",
  description:
    "Jogue 4 em linha online com um amigo: mande um link e a partida abre no celular ou computador dele. Partida rápida, relógio de 45 segundos e dicas.",
  published: "2026-11-04",
  updated: "2026-11-04",
  answer:
    "Para jogar 4 em linha online com um amigo, abra o [4 em Linha](/pt/jogos/4-em-linha/) no GameLake, toque em **Online**, escolha **Jogar com um amigo** e mande o link. A partida começa assim que ele abrir, em qualquer celular ou computador. Vocês se revezam soltando peças, cada um com um relógio de **45 segundos** por jogada, e vence quem alinhar quatro primeiro. É grátis e ninguém precisa criar conta.",
  sections: [
    {
      heading: "Convide um amigo, passo a passo",
      blocks: [
        {
          type: "p",
          text: "O 4 em linha é o clássico jogo de soltar peças na grade que muita gente conhece como Lig 4. No GameLake você pode jogar contra o Hops, contra um amigo na mesma tela ou contra um amigo que está longe, numa mesa online:",
        },
        {
          type: "ol",
          items: [
            "Abra o [4 em Linha](/pt/jogos/4-em-linha/) e toque em **Online**, ao lado de Fácil, Médio, Difícil e 2 jogadores.",
            "Escolha **Jogar com um amigo**. O GameLake abre uma mesa só para vocês e mostra um link.",
            "Toque em **Compartilhar** para mandar pelo WhatsApp ou outro app de mensagem, ou em **Copiar link**. A prévia que seu amigo vê é mais ou menos assim: \"Pebble204 convidou você para jogar 4 em Linha\".",
            "Seu amigo toca no link e chega direto na sua mesa, no navegador.",
            "A partida começa na hora. Você faz a primeira jogada, e depois quem começa troca a cada partida.",
          ],
        },
        {
          type: "tip",
          text: "Estão um do lado do outro? Nem precisa de internet: escolha **2 jogadores** e passem o celular a cada jogada.",
        },
      ],
    },
    {
      heading: "Como funciona o 4 em linha online",
      blocks: [
        {
          type: "table",
          head: ["", "4 em Linha online"],
          rows: [
            ["Tabuleiro", "7 colunas × 6 linhas, a grade padrão"],
            ["Tempo por jogada", "45 segundos"],
            ["Se o tempo acabar", "A partida vai para o outro jogador"],
            ["Se cair a conexão", "30 segundos para voltar"],
            ["Depois da partida", "Os dois tocam em Revanche; a mesa guarda o placar"],
            ["Ranking", "As vitórias contra pessoas entram na aba Online"],
          ],
          caption: "As regras são exatamente as mesmas de quando você joga contra o Hops; a única novidade é o relógio.",
        },
        {
          type: "p",
          text: "Nenhum amigo livre agora? Escolha **Partida rápida** e o GameLake junta você com a próxima pessoa que estiver procurando uma partida. Se ninguém aparecer em **20 segundos**, o Hops senta no lugar e você joga do mesmo jeito.",
        },
      ],
    },
    {
      heading: "Três hábitos que ganham partidas contra pessoas",
      blocks: [
        {
          type: "p",
          text: "Os amigos erram de um jeito diferente do computador, mas os mesmos três hábitos vencem quase todo mundo.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: C4_CENTRE,
              alt: "Um tabuleiro de 4 em linha vazio, a não ser por uma peça vermelha no fundo da coluna do meio, com uma seta acima dessa coluna.",
              caption: "1. Comece pelo meio. A coluna central faz parte de mais linhas de quatro do que qualquer outra.",
            },
            {
              diagram: C4_BLOCK,
              alt: "O amarelo tem três peças em linha embaixo, da quarta à sexta coluna, e o espaço no fim dessa linha, na sétima coluna, ainda está vazio. Uma seta acima da sétima coluna mostra onde o vermelho precisa jogar.",
              caption: "2. Procure ameaças antes de cada jogada. Falta uma para o amarelo: bloqueie agora.",
            },
            {
              diagram: C4_DOUBLE,
              alt: "O vermelho tem três peças em linha embaixo, com um espaço vazio em cada ponta, os dois marcados como espaços da vitória, e setas acima da primeira e da quinta colunas.",
              caption: "3. Faça duas ameaças ao mesmo tempo. O vermelho vence por qualquer uma das pontas; o amarelo só consegue bloquear uma.",
            },
          ],
        },
        {
          type: "p",
          text: "Quer ir além? [Como ganhar no 4 em linha](/pt/guias/como-ganhar-no-4-em-linha/) explica as ameaças em linhas ímpares e pares, e as [regras para iniciantes](/pt/guias/como-jogar-4-em-linha/) respondem todas as dúvidas sobre diagonais, empates e quem começa.",
        },
      ],
    },
    {
      heading: "Grátis, sem cadastro e seguro para crianças",
      blocks: [
        {
          type: "p",
          text: "As partidas online são grátis e não têm cadastro: o GameLake dá um nome de convidado para cada jogador na primeira vez que ele joga. Não há chat aberto, só seis emojis amigáveis como \"👋 Oi!\", \"👍 Boa jogada!\" e \"🤝 Boa partida!\", então é um jeito seguro de uma criança jogar com os avós ou com um colega da escola. Dá para criar uma conta depois para guardar o progresso em outro aparelho.",
        },
      ],
    },
  ],
  faq: [
    [
      "Dá para jogar 4 em linha online com um amigo?",
      "Dá. Abra o 4 em Linha no GameLake, escolha Online, depois Jogar com um amigo, e mande o link. A partida começa quando seu amigo abrir.",
    ],
    [
      "O 4 em linha online é grátis?",
      "Sim. É grátis no navegador do celular, do tablet ou do computador, sem baixar nada e sem criar conta.",
    ],
    [
      "Quanto tempo tenho para cada jogada?",
      "45 segundos. Os segundos que faltam vão diminuindo ao lado de quem está na vez. Se o relógio zerar, a partida vai para o outro jogador.",
    ],
    [
      "Dá para jogar com alguém aleatório?",
      "Dá. Escolha Partida rápida para jogar com a próxima pessoa que estiver procurando. Se ninguém aparecer em 20 segundos, o Hops joga com você.",
    ],
    [
      "Quem começa no 4 em linha online?",
      "Quem mandou o convite começa a primeira partida, e depois quem começa troca a cada partida, para as revanches serem justas.",
    ],
  ],
  related: ["how-to-play-four-in-a-row", "how-to-win-connect-4", "play-sea-battle-online-with-friends"],
};

export default article;
