import { ONLINE_FLEET, ONLINE_MIDGAME } from "../en/play-sea-battle-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-sea-battle-online-with-friends",
  slug: "batalha-naval-online",
  game: "battleship",
  title: "Batalha naval online: como jogar com um amigo",
  seoTitle: "Como jogar Batalha Naval online com amigos | GameLake",
  description:
    "Jogue batalha naval online com um amigo: mande um link, escondam os barcos ao mesmo tempo e atirem na sua vez. Partida rápida, relógio e dúvidas comuns.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para jogar batalha naval online com um amigo, abra a [Batalha Naval](/pt/jogos/batalha-naval/) no GameLake, escolha **Online**, depois **Jogar com um amigo**, e mande o link. Assim que ele abrir, vocês dois escondem os barcos ao mesmo tempo, tocam em **Pronto!** e atiram um de cada vez. É grátis, funciona no celular e no computador e ninguém precisa criar conta.",
  sections: [
    {
      heading: "Convide um amigo, passo a passo",
      blocks: [
        {
          type: "p",
          text: "A batalha naval é aquele clássico de afundar os navios do outro adivinhando as casas. No GameLake você joga contra o Hops ou contra uma pessoa de verdade numa mesa online. Veja como começar uma partida com alguém que você conhece:",
        },
        {
          type: "ol",
          items: [
            "Abra a [Batalha Naval](/pt/jogos/batalha-naval/) e toque em **Online**, ao lado de Fácil, Médio e Difícil.",
            "Escolha **Jogar com um amigo**. O GameLake abre uma mesa só para vocês dois e mostra um link.",
            "Toque em **Compartilhar** para mandar pelo WhatsApp ou qualquer app de mensagem, ou em **Copiar link**. A prévia que seu amigo vê é mais ou menos assim: \"Lily557 convidou você para jogar Batalha Naval\".",
            "Seu amigo toca no link. O jogo abre no navegador dele e ele senta na sua mesa, sem baixar nada e sem cadastro.",
            "A batalha começa assim que ele chega. Deixe a página aberta enquanto espera.",
          ],
        },
        {
          type: "tip",
          text: "A mesa fica aberta por até uma hora, então dá para mandar o link agora e jogar quando seu amigo chegar em casa. Toque em **Cancelar** se mudar de ideia.",
        },
      ],
    },
    {
      heading: "Esconder os barcos e atirar online",
      blocks: [
        {
          type: "p",
          text: "Online, os dois jogadores posicionam a frota **ao mesmo tempo**, ninguém espera ninguém. Toque em **Embaralhar barcos** até gostar da posição e depois em **Pronto!**. Você tem mais ou menos um minuto; se o tempo acabar, uma frota válida é colocada ao acaso para você. Aí começam os tiros, e quem atira primeiro muda a cada partida.",
        },
        {
          type: "diagram",
          diagram: ONLINE_FLEET,
          alt: "Uma carta náutica de 10 por 10 com letras de A a J e números de 1 a 10, com cinco barcos de madeira de 5, 4, 3, 3 e 2 casas. Nenhum barco encosta em outro, nem pelas pontas.",
          caption: "Uma frota válida: cinco barcos retos que nunca se encostam. Embaralhe até gostar e toque em Pronto!",
        },
        {
          type: "table",
          head: ["", "Batalha naval online"],
          rows: [
            ["Jogadores", "2"],
            ["Frota", "5 barcos: 5, 4, 3, 3 e 2 casas, que nunca se encostam"],
            ["Tempo para esconder os barcos", "Uns 60 segundos (frota aleatória se o tempo acabar)"],
            ["Tempo por tiro", "30 segundos"],
            ["Depois de acertar ou afundar", "Você atira de novo"],
            ["Se o tempo do tiro acabar", "A partida vai para o outro jogador"],
            ["Se cair a conexão", "30 segundos para voltar"],
          ],
          caption: "A mesa online segue as mesmas regras do jogo contra o Hops, com um relógio a mais.",
        },
      ],
    },
    {
      heading: "Partida rápida: jogue com alguém novo",
      blocks: [
        {
          type: "p",
          text: "Sem amigo por perto? Escolha **Partida rápida**. O GameLake junta você com a próxima pessoa que estiver procurando uma partida de batalha naval. Se ninguém aparecer em **20 segundos**, o Hops senta no lugar e você joga contra ele, então nunca fica olhando para um mar vazio.",
        },
        {
          type: "p",
          text: "As vitórias contra pessoas de verdade contam na aba **Online** do ranking, embaixo do jogo, para hoje, a semana e desde sempre. As partidas contra o Hops ficam nos rankings Fácil, Médio e Difícil.",
        },
      ],
    },
    {
      heading: "Como ganhar de uma pessoa, não de um robô",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mude a posição dos barcos toda partida.** Um amigo lembra onde estavam seus barcos da última vez; o Hops, não.",
            "**Procure em xadrez.** Todo barco tem pelo menos duas casas, então atirando em uma casa sim, outra não, você acha todos.",
            "**Depois de um acerto, atire em volta,** e siga a linha quando tiver dois acertos lado a lado.",
            "**Não atire na água em volta de um barco afundado.** Os barcos nunca se encostam, então essas casas estão sempre vazias.",
            "**Fique de olho no relógio.** Trinta segundos sobram, mas pensar demais pode entregar a partida para o seu amigo.",
          ],
        },
        {
          type: "diagram",
          diagram: ONLINE_MIDGAME,
          alt: "As águas do adversário no meio da partida. Um barco de 3 casas afundado de B5 a D5, com as casas em volta riscadas. Dois acertos empilhados em I5 e I6, com I4 e I7 marcadas como próximos tiros.",
          caption: "Um barco afundado (as casas riscadas só podem ser água) e dois acertos numa coluna: atire em I4 ou I7.",
        },
        {
          type: "p",
          text: "Para o plano completo, veja [como ganhar na batalha naval](/pt/guias/como-ganhar-na-batalha-naval/). Está começando? Leia antes [como jogar batalha naval](/pt/guias/como-jogar-batalha-naval/).",
        },
      ],
    },
    {
      heading: "Grátis, sem cadastro e tranquilo para crianças",
      blocks: [
        {
          type: "p",
          text: "Jogar online não custa nada e não tem cadastro. Na primeira vez que você joga, o GameLake dá um nome de convidado como Lily557, e é esse nome que seu amigo vê. Não há chat aberto: dá para mandar só seis emojis amigáveis como \"👋 Oi!\", \"👍 Boa jogada!\" e \"🤝 Boa partida!\". Se quiser guardar seu progresso em outro celular ou computador, você pode criar uma conta depois, mas nunca é obrigatório.",
        },
      ],
    },
  ],
  faq: [
    [
      "Dá para jogar batalha naval online com um amigo de graça?",
      "Sim. Abra a Batalha Naval, escolha Online, depois Jogar com um amigo, e mande o link. O jogo é grátis no celular, tablet e computador, sem download.",
    ],
    [
      "Precisa criar conta para jogar online?",
      "Não. O GameLake dá um nome de convidado para cada jogador automaticamente. Você pode criar uma conta depois para guardar o progresso em outro aparelho.",
    ],
    [
      "Um pode jogar no celular e o outro no computador?",
      "Sim. O jogo roda em qualquer navegador atual, então um celular pode jogar contra um notebook, um tablet ou outro celular.",
    ],
    [
      "E se ninguém entrar na minha partida?",
      "A mesa de um amigo fica aberta por até uma hora. Na Partida rápida, se ninguém aparecer em 20 segundos, o Hops senta no lugar e você joga contra ele.",
    ],
    [
      "Dá para jogar de novo depois?",
      "Sim. No fim, os dois tocam em Revanche. A mesa guarda o placar entre as partidas, e quem atira primeiro muda a cada vez.",
    ],
  ],
  related: ["how-to-play-sea-battle", "sea-battle-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
