import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mini-golf",
  slug: "como-jogar-mini-golf",
  game: "minigolf",
  title: "Como jogar mini golf: regras, par e pontuação",
  seoTitle: "Como jogar mini golf: regras, par e pontuação | GameLake",
  description:
    "Regras do mini golf (minigolfe) sem complicação: como tacar, o que é par, como marcar pontos, água, limite de tacadas, birdie, bogey e o hole in one.",
  published: "2026-11-01",
  updated: "2026-11-15",
  answer:
    "No mini golf você leva a bola do ponto de saída até o buraco com o menor número de tacadas possível. Cada buraco tem um **par**, o número de tacadas que um bom jogador precisa (normalmente 2 ou 3). Conte todas as tacadas, some **uma tacada de penalidade** se a bola cair na água e, depois de todos os buracos, **vence o menor total**.",
  sections: [
    {
      heading: "As regras básicas",
      blocks: [
        {
          type: "p",
          text: "O mini golf (ou minigolfe) é golfe só com o putt. Cada buraco é uma pista curta com uma borda em volta, a saída numa ponta e o buraco na outra, e obstáculos no meio: morros, batentes, pontes, areia, água e o famoso moinho.",
        },
        {
          type: "ol",
          items: [
            "Coloque a bola na saída (o tapetinho de início) e taque em direção ao buraco.",
            "Jogue a bola de onde ela parar. Cada tacada conta como uma **tacada**, mesmo um toquinho.",
            "Continue tacando até a bola cair no buraco. Buraco terminado.",
            "Anote suas tacadas naquele buraco e todo mundo passa para o próximo.",
            "Depois do último buraco (normalmente o 9 ou o 18), some as tacadas. **Vence o menor total**.",
          ],
        },
        {
          type: "p",
          text: "Os campos de verdade têm algumas regras da casa, que mudam de lugar para lugar. As mais comuns: espere a bola parar antes de tacar de novo, joga primeiro quem está mais longe do buraco, uma bola encostada na borda pode ser afastada um palmo, e existe um **máximo de tacadas por buraco** (muitas vezes 6) para um buraco difícil não segurar todo mundo.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "garden", hole: 2, shots: [{ angle: 89, power: 78 }] },
          alt: "Buraco 2 do Parque das Sebes, Portão do moinho, visto de cima: um gramado listrado dividido no meio por uma sebe com um portão de moinho vermelho no centro, canteiros cor-de-rosa dos dois lados do buraco e alguns batentes. O tee fica embaixo e o buraco com a bandeira vermelha em cima. Uma linha pontilhada verde-limão vai reta da bola no tee, pelo portão, até o buraco.",
          caption:
            "Buraco 2, Portão do moinho: tee embaixo, buraco em cima. Uma tacada reta com a força certa passa pelo portão enquanto ele está aberto: hole in one.",
        },
      ],
    },
    {
      heading: "O que significa par no mini golf?",
      blocks: [
        {
          type: "p",
          text: "**Par** é o número de tacadas que se espera que um bom jogador precise num buraco. No mini golf costuma ser 2 ou 3, com um par 4 de vez em quando num buraco longo ou difícil. Somando o par de todos os buracos, você tem o par do percurso inteiro.",
        },
        {
          type: "p",
          text: "A pontuação costuma ser dada em relação ao par: \"E\" (even, empatado) quer dizer que você igualou, \"+3\" três tacadas a mais, \"−2\" duas a menos. O golfe também tem um nome para cada resultado num buraco:",
        },
        {
          type: "table",
          head: ["Nome", "Tacadas no buraco", "Exemplo num par 3"],
          rows: [
            ["Hole in one (ace)", "1", "1"],
            ["Eagle", "2 abaixo do par", "1"],
            ["Birdie", "1 abaixo do par", "2"],
            ["Par", "Exatamente o par", "3"],
            ["Bogey", "1 acima do par", "4"],
            ["Duplo bogey", "2 acima do par", "5"],
          ],
          caption:
            "Num par 3, um hole in one também é um eagle; quase todo mundo chama só de hole in one.",
        },
        {
          type: "p",
          text: "No GameLake cada par foi definido por um verificador que joga o buraco com a física real do jogo: o par é o menor número de tacadas usando tacadas que ainda funcionam quando a mira ou a força saem um pouco do ponto, não um tiro de um em mil. Os 9 buracos do Parque das Sebes são par 29.",
        },
      ],
    },
    {
      heading: "Como marcar os pontos",
      blocks: [
        {
          type: "p",
          text: "Use um cartão com uma linha por jogador e uma coluna por buraco. Depois de cada buraco, anote quantas tacadas foram, contando as penalidades. No fim, some cada linha. Ajuda escrever o par de cada buraco no topo, para todos verem como estão indo.",
        },
        {
          type: "table",
          head: ["Buraco", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Total"],
          rows: [["Par", "3", "2", "4", "3", "3", "3", "4", "3", "4", "29"], ["Ana", "3", "2", "4", "3", "3", "2", "4", "3", "5", "29"], ["Ben", "4", "1", "4", "3", "4", "3", "5", "3", "4", "31"]],
          caption:
            "Um cartão preenchido do Parque das Sebes. Ana vence com 29, no par, mesmo com Ben fazendo hole in one no buraco 2.",
        },
        {
          type: "p",
          text: "No jogo você não precisa de lápis: a barra acima do campo mostra o buraco, o par, suas tacadas nele e seu total em relação ao par. No fim da rodada você ganha até três estrelas: três se terminar no par ou abaixo.",
        },
      ],
    },
    {
      heading: "Penalidades: água e limite de tacadas",
      blocks: [
        {
          type: "p",
          text: "Se a bola cair na água, você **soma uma tacada de penalidade** e joga de novo de onde tacou (alguns campos deixam soltar a bola perto de onde ela caiu). Então um tchibum custa duas tacadas no total: a tacada e a penalidade.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 3, shots: [{ angle: 0, power: 95 }, { angle: 3, power: 90, tone: "bad" }] },
          alt: "Buraco 3 das Mesas do Cânion, Arcos gêmeos, visto de cima: um green largo com um grande buraco escuro no meio, uma ponte de tábuas por cima, buracos pequenos nos cantos e uma hélice na frente do buraco, à direita. Duas linhas pontilhadas saem do tee, à esquerda. A verde-limão segue pela ponte e para do outro lado. A laranja sai um pouco mais acima, escorrega da beira da ponte e termina no buraco, marcada com um anel laranja.",
          caption:
            "Buraco 3, Arcos gêmeos. A tacada verde-limão fica na ponte de tábuas. Desviada uns graus, a laranja cai no buraco, que funciona como água: a tacada mais uma de penalidade, jogando de novo de onde você tacou.",
        },
        {
          type: "ul",
          items: [
            "**Água:** +1 tacada, jogue de novo de onde tacou.",
            "**Limite de tacadas:** a maioria dos campos tem um máximo por buraco, muitas vezes 6. No GameLake, o Hops pega a bola depois de 8 tacadas no Fácil, no Médio e no Diário, e depois de 6 no Difícil, e esse número vai para o buraco.",
            "**Obstáculos que se movem:** se um moinho, uma hélice, um cortador de grama ou uma bola de neve tirar sua bola do lugar, não há penalidade. É só jogar de onde ela parar.",
          ],
        },
      ],
    },
    {
      heading: "Como funciona o hole in one",
      blocks: [
        {
          type: "p",
          text: "Hole in one (ou ace) é colocar a bola no buraco logo na primeira tacada. No mini golf é muito mais comum que no golfe de verdade, porque os buracos são curtos e as bordas ajudam a guiar a bola. A velocidade importa tanto quanto a mira: uma bola que chega rápida demais pode bater na borda do buraco e passar direto.",
        },
        {
          type: "p",
          text: "Alguns campos dão prêmio para um hole in one no último buraco. No GameLake é o resultado que vale mais pontos, e o Hops comemora com você.",
        },
      ],
    },
    {
      heading: "Mini golf no GameLake",
      blocks: [
        {
          type: "p",
          text: "O [Mini Golf](/pt/jogos/mini-golf/) do GameLake é em 3D e tem quatro percursos de 9 buracos: o **Parque das Sebes** (gramados e labirintos de sebes), a **Cidade Neon** (labirintos sobre uma cidade à noite), as **Mesas do Cânion** (buracos de quebra-cabeça em rocha vermelha que descem em degraus) e o **Pico Gelado** (morros nevados). Escolha um no mapa dos campos que abre antes de cada partida (o botão Menu volta a abri-lo). Quando a bola cai, a câmera segue para o próximo buraco; cada buraco começa com a vista completa e depois a câmera desce até a sua bola. As regras são as mesmas: ganha quem dá menos tacadas, buracos no chão e quedas custam uma tacada e cada buraco tem seu par.",
        },
        {
          type: "ul",
          items: [
            "**Tacar:** arraste para trás a partir da sua bola, como um estilingue. Quanto mais você puxa, mais forte a tacada; solte para tacar. No computador, as setas miram e escolhem a força, e Espaço dá a tacada.",
            "**Câmera:** arraste em qualquer outro lugar para girar a câmera e faça pinça (ou use a rodinha do mouse) para o zoom. 🔭 olha à frente, até o próximo buraco, e ⟲ traz a câmera de volta para a sua bola.",
            "**Fácil, Médio e Difícil** jogam os 9 buracos. No Fácil, pontos mostram por onde a bola vai rolar e os buracos a puxam de mais longe. No Fácil e no Médio a cor da seta mostra a força (verde fraca, amarela média, vermelha forte); no Difícil ela é branca, os moinhos e obstáculos móveis são mais rápidos e a bola é recolhida depois de 6 tacadas em vez de 8.",
            "**Diário:** seis buracos do Parque das Sebes, iguais para todos a cada dia, para você comparar pontuações.",
            "**Festa:** escolha Online e compartilhe o link para jogar o mesmo buraco com até 8 jogadores ao mesmo tempo em qualquer percurso, com tempo em cada buraco (o Hops ocupa os lugares vazios), ou Festa contra o Hops para jogar o mesmo offline. As bolas se batem e as caixas ? trazem sabotagens: Congelar, Rajada, Neblina, Troca, Lama e Buraco mini.",
            "**Me ensina:** o Hops planeja uma tacada com a física real, desenha a linha no campo e explica. Rodadas em que o Me ensina ajudou contam como treino.",
          ],
        },
        {
          type: "p",
          text: "Cada percurso tem seus truques: labirintos de sebes, portões de moinho, cortadores de grama e canteiros no Parque das Sebes; pás girando, barras laser deslizantes, aceleradores e gosma lenta na Cidade Neon; quedas de um degrau, rampas de salto, buracos, vagonetes e pedras rolando nas Mesas do Cânion; ladeiras, gelo, montes de neve, bolas de neve rolando e bonecos de neve andando no Pico Gelado. Alguns buracos têm uma **caixa ?**: passe por ela para ganhar um item (sua bolsa guarda três). A **Bola fantasma** atravessa batentes, moinhos e obstáculos móveis por uma tacada, o **Buraco ímã** puxa a bola de mais longe, a **Bola grudenta** para antes e o **Mulligan** repete sua última tacada. Toque num item para ativá-lo na próxima tacada.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", course: "canyon", hole: 6, shots: [{ angle: 180, power: 82 }] },
          alt: "Buraco 6 das Mesas do Cânion, Salto de mesa, visto de cima: um green cortado ao meio por um cânion fundo, com uma ponte de tábuas estreita em cima e uma rampa de salto no meio apontando para o outro lado. O tee fica à direita com um acelerador na frente, e o buraco à esquerda. Uma linha pontilhada verde-limão passa pelo acelerador e pela rampa, cruza o cânion pelo ar e rola até o buraco.",
          caption:
            "Buraco 6, Salto de mesa. Em vez da ponte estreita, uma tacada firme pelo acelerador e pela rampa voa sobre o cânion e cai no buraco.",
        },
        {
          type: "p",
          text: "Pronto para baixar a sua pontuação? Leia as nossas [dicas de mini golf](/pt/guias/dicas-de-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Quais são as regras básicas do mini golf?",
      "Leve a bola da saída até o buraco com o menor número de tacadas possível, jogando sempre de onde ela parar. Cada tacada conta, água soma uma tacada de penalidade e, depois de todos os buracos, vence o menor total.",
    ],
    [
      "O que é par no mini golf?",
      "Par é o número de tacadas que um bom jogador deve precisar num buraco, normalmente de 2 a 4 no minigolfe. Um abaixo do par é birdie e um acima é bogey. No Parque das Sebes do GameLake os 9 buracos são par 29.",
    ],
    [
      "Existe um número máximo de tacadas no mini golf?",
      "A maioria dos campos tem, muitas vezes 6 tacadas por buraco, para os buracos lentos não atrasarem o grupo. No GameLake a bola é recolhida depois de 8 tacadas no Fácil, no Médio e no Diário, e depois de 6 no Difícil.",
    ],
    [
      "O que acontece se a bola cair na água no mini golf?",
      "Você soma uma tacada de penalidade e joga de novo do lugar de onde tacou, então o tchibum custa duas tacadas no total.",
    ],
    [
      "O que é uma boa pontuação no mini golf?",
      "Terminar no par do percurso ou perto dele é uma rodada muito boa. Para a maioria dos jogadores casuais, algumas tacadas acima do par é normal, e um único hole in one já deixa qualquer rodada boa. No GameLake, terminar no par ou abaixo dá três estrelas.",
    ],
    [
      "Quantos buracos tem um campo de mini golf?",
      "A maioria dos percursos tem 18 buracos e os menores têm 9. O GameLake tem quatro percursos em 3D de 9 buracos (Parque das Sebes, Cidade Neon, Mesas do Cânion e Pico Gelado), e o Diário são seis buracos seguidos.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
