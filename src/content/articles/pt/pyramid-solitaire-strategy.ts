import type { TranslatedArticle } from "../types";

const DEAL = [
  ["Qh"],
  ["3s", "8c"],
  ["Kd", "6h", "Jc"],
  ["2d", "10c", "5h", "Ah"],
  ["7s", "4h", "Qs", "9d", "3c"],
  ["Jd", "6c", "9s", "8h", "2c", "10d"],
  ["Kc", "5d", "4s", "7d", "Ad", "Js", "6s"],
];

const article: TranslatedArticle = {
  source: "pyramid-solitaire-strategy",
  slug: "estrategia-paciencia-piramide",
  game: "pyramid",
  title: "Estratégia da Paciência Pirâmide: 8 dicas para vencer mais",
  seoTitle: "Estratégia da Paciência Pirâmide: 8 dicas | GameLake",
  description:
    "Vença mais na Paciência Pirâmide: forme pares dentro da pirâmide, limpe as fileiras de baixo, escolha bem cada par, veja os bloqueios e poupe voltas.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "O segredo para vencer na Paciência Pirâmide é **formar pares entre cartas da pirâmide antes de usar o monte**, porque as cartas do descarte voltam na próxima volta, mas as da pirâmide só saem quando você as combina. Limpe **primeiro as fileiras de baixo**, porque cada carta de baixo cobre duas de cima. Antes de tirar um par, veja **o que ele descobre**, e fique de olho nos **bloqueios**, como um 4 em cima do único 9 que poderia tirá-lo.",
  sections: [
    {
      heading: "1. Forme primeiro os pares da pirâmide",
      blocks: [
        {
          type: "p",
          text: "Cada carta do monte volta a aparecer na próxima volta (enquanto você tiver voltas), mas uma carta da pirâmide só sai quando forma um par. Então, quando uma carta descoberta da pirâmide pode formar par com **outra carta da pirâmide**, essa costuma ser a melhor jogada possível. Guarde o monte para as cartas que não têm par na pirâmide.",
        },
      ],
    },
    {
      heading: "2. Trabalhe de baixo para cima",
      blocks: [
        {
          type: "p",
          text: "Cada carta da pirâmide é coberta por duas cartas da fileira de baixo. Limpar a fileira de baixo libera mais cartas novas, enquanto tirar uma carta perto do topo não libera nada. Se puder escolher entre dois pares iguais, tire o que está mais embaixo.",
        },
      ],
    },
    {
      heading: "3. Veja o que um par descobre",
      blocks: [
        {
          type: "p",
          text: "Antes de tirar um par, veja quais cartas ele vai liberar. Os melhores pares **descobrem novos pares** para cartas que você já tem à mão.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: DEAL,
            stock: 20,
            waste: "Qc",
            labels: ["Monte", "Descarte"],
            ring: ["7d", "6s", "Ad", "Qc", "8h", "5d"],
            pairs: [
              ["7d", "6s"],
              ["Ad", "Qc"],
            ],
          },
          alt: "Uma distribuição de pirâmide com a dama de paus no descarte. O 7 de ouros e o 6 de espadas da fileira de baixo estão ligados por uma linha tracejada verde-limão, assim como o ás de ouros e a dama de paus do descarte. O 8 de copas acima e o 5 de ouros da fileira de baixo têm um anel verde-limão.",
          caption: "Tire 7 + 6 e ás + dama: juntos, eles descobrem o 8 de copas, que forma par com o 5 que já está livre.",
        },
        {
          type: "tip",
          text: "Um par que não descobre nada serve quando não há nada melhor, mas um par que descobre uma carta que você pode jogar na hora vale por duas jogadas.",
        },
      ],
    },
    {
      heading: "4. Veja os bloqueios cedo",
      blocks: [
        {
          type: "p",
          text: "O jeito mais comum de perder: uma carta em cima da carta com que ela formaria par. Um 4 que cobre um 9 nunca vai formar par com esse 9, porque o 9 só fica livre quando o 4 já saiu. Cada um precisa de um par **diferente**, então você tem que guardar os outros 4 e 9 para eles.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: DEAL, warn: ["4s", "9s"], note: "O 4 de espadas cobre o 9 de espadas" },
          alt: "A distribuição de pirâmide com o 4 de espadas da fileira de baixo e o 9 de espadas logo acima marcados com um anel laranja.",
          caption: "O 4 de espadas cobre o 9 de espadas. Guarde outro 9 para o 4 e outro 4 para o 9.",
        },
        {
          type: "p",
          text: "Com os reis isso não acontece: eles saem sozinhos e nunca bloqueiam nada, então os reis da pirâmide nunca são um problema. Mas uma dama que cobre um ás, um valete que cobre um 2 e casos parecidos merecem atenção desde a primeira olhada.",
        },
      ],
    },
    {
      heading: "5. Conte os pares que sobram",
      blocks: [
        {
          type: "p",
          text: "Há quatro cartas de cada número. Se três 9 já saíram e ainda há dois 4 na pirâmide, um desses 4 nunca vai sair e a partida não tem como ser vencida. Manter uma conta aproximada dos pares (principalmente 6–7, 5–8 e 4–9, que são fáceis de gastar no monte) mostra quando **não** usar um par do descarte.",
        },
      ],
    },
    {
      heading: "6. Use as cartas do descarte quando restarem poucas voltas",
      blocks: [
        {
          type: "p",
          text: "Com voltas ilimitadas (o nível Fácil do GameLake) não há pressa: deixe passar uma carta do descarte se a pirâmide puder precisar dela depois. No **Médio e no Difícil** cada volta conta, então uma carta do descarte que encaixa normalmente deve ser usada, principalmente na última volta, quando ela não volta mais.",
        },
      ],
    },
    {
      heading: "7. Não gaste uma carta de que a pirâmide precisa",
      blocks: [
        {
          type: "p",
          text: "Formar par entre uma carta do descarte e outra do descarte ou do monte tira a carta, mas também tira um par de que a pirâmide poderia precisar. Se ainda há muitos 6 e 7 na pirâmide, pense duas vezes antes de tirar juntos um 6 e um 7 do monte.",
        },
      ],
    },
    {
      heading: "8. Quando travar, desfaça e olhe de novo",
      blocks: [
        {
          type: "p",
          text: "A maioria das partidas perdidas vem de um par tirado algumas jogadas cedo demais. No GameLake você pode desfazer, e o **Me ensina** pede ao resolvedor uma jogada que mantém a distribuição vencível: Hops a destaca e diz por quê. Se não sobrar nenhum caminho para a vitória, ele sugere desfazer algumas jogadas.",
        },
        {
          type: "p",
          text: "É novo no jogo? Comece por [como jogar Paciência Pirâmide](/pt/guias/como-jogar-paciencia-piramide/) e depois [experimente uma distribuição](/pt/jogos/paciencia-piramide/). Todas podem ser vencidas.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a melhor estratégia para a Paciência Pirâmide?",
      "Formar pares entre cartas da pirâmide antes de usar o monte, limpar primeiro as fileiras de baixo e ver o que cada par descobre antes de tirá-lo.",
    ],
    [
      "Por que não consigo vencer na Paciência Pirâmide?",
      "Muitas vezes porque uma carta está em cima do seu único par, ou porque os pares foram gastos no monte. Além disso, muitas distribuições aleatórias não têm solução; o GameLake só distribui partidas vencíveis.",
    ],
    [
      "Que porcentagem das partidas de Paciência Pirâmide pode ser vencida?",
      "Com distribuições aleatórias e voltas limitadas, só uma minoria. Permitir mais voltas no monte aumenta muito as chances.",
    ],
    [
      "Deve-se tirar os reis logo?",
      "Sim. O rei sai sozinho e nunca precisa de par, então tirá-lo assim que estiver descoberto não custa nada.",
    ],
  ],
  related: ["how-to-play-pyramid-solitaire", "how-to-win-solitaire", "freecell-strategy", "spider-solitaire-strategy"],
};

export default article;
