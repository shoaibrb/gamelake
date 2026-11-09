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
  updated: "2026-11-09",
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
          diagram: { kind: "lakegolf", hole: 3, shots: [{ angle: 90, power: 87 }] },
          alt: "O buraco 3 do percurso Lago das Vitórias-régias visto de cima: dois greens redondos com bordas creme, ligados por uma ponte estreita de tábuas sobre a água azul, com uma caixa ? laranja na ponte. A saída fica embaixo e o buraco com bandeira vermelha em cima. Uma linha pontilhada verde-limão vai reta da bola na saída, atravessa a ponte e entra no buraco.",
          caption:
            "Buraco 3, Ponte de tábuas: saída embaixo, buraco em cima. Uma tacada reta com a força certa atravessa a ponte (e a caixa ?) e é hole in one.",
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
          text: "No GameLake, cada par foi definido por um programa que joga o buraco com a física real do jogo: o par é o menor número de tacadas usando tacadas que ainda funcionam quando a mira ou a força saem um pouco erradas, não um lance de sorte em mil. Os 9 primeiros buracos do Lago das Vitórias-régias são par 19, e os 18, par 42.",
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
          rows: [
            ["Par", "2", "2", "2", "3", "2", "2", "2", "2", "2", "19"],
            ["Ana", "2", "3", "1", "3", "2", "2", "2", "2", "3", "20"],
            ["Ben", "3", "2", "2", "4", "1", "3", "2", "2", "2", "21"],
          ],
          caption:
            "Um cartão preenchido dos 9 primeiros buracos do Lago das Vitórias-régias. Ana vence com 20, um acima do par, mesmo com o hole in one do Ben no buraco 5.",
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
          diagram: {
            kind: "lakegolf",
            hole: 9,
            shots: [
              { angle: 87, power: 88 },
              { angle: 84, power: 80, tone: "bad" },
            ],
          },
          alt: "O buraco 9 do Lago das Vitórias-régias visto de cima: um green largo com três lagoas redondas e uma caixa ? à esquerda. Duas linhas pontilhadas saem da saída. A verde-limão passa entre as lagoas até o buraco em cima. A laranja sai um pouco mais para a direita e termina na lagoa do meio, marcada com um anel laranja.",
          caption:
            "Buraco 9, Lagoa. A tacada verde passa entre as lagoas e cai. Mirada um tiquinho mais para a direita, a laranja cai na água: é a tacada mais uma de penalidade, jogando de novo da saída.",
        },
        {
          type: "ul",
          items: [
            "**Água:** +1 tacada, jogue de novo de onde tacou.",
            "**Limite de tacadas:** a maioria dos campos tem um máximo por buraco, muitas vezes 6. No GameLake, o Hops pega a bola depois de 8 tacadas no Fácil, no Médio e no Diário, e depois de 6 no Difícil, e esse número vai para o buraco.",
            "**Obstáculos em movimento:** se uma pá do moinho ou um tronco deslizante devolver a bola, não há penalidade. É só jogar de onde ela parar.",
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
          text: "O [Mini Golf](/pt/jogos/mini-golf/) do GameLake é um percurso em 3D chamado **Lago das Vitórias-régias**: 18 buracos em sequência sobre um lago, com greens, pontes de madeira e cais. Quando você acerta o buraco, o próximo está logo ali e a câmera desliza até ele. Cada buraco novo começa com uma vista do buraco inteiro, e depois a câmera desce até a sua bola. As regras são as mesmas: vence quem usar menos tacadas, água custa uma tacada e cada buraco tem um par.",
        },
        {
          type: "ul",
          items: [
            "**Tacar:** arraste para trás a partir da sua bola, como um estilingue. Quanto mais você puxa, mais forte a tacada; solte para tacar. No computador, as setas miram e escolhem a força, e Espaço dá a tacada.",
            "**Câmera:** arraste em qualquer outro lugar para girar a câmera e faça pinça (ou use a rodinha do mouse) para o zoom. 🔭 olha à frente, até o próximo buraco, e ⟲ traz a câmera de volta para a sua bola.",
            "**Fácil** são os 9 primeiros buracos (do 1 ao 9), e ao terminar você pode continuar nos buracos 10–18. **Médio** são os 18 buracos. **Difícil** são os 18, e a bola é recolhida depois de 6 tacadas em vez de 8. No Fácil, pontinhos também mostram por onde a bola vai rolar e os buracos a puxam de mais longe. No Fácil e no Médio a cor da seta mostra a força (verde fraca, amarelo média, vermelho no máximo); no Difícil ela é branca, e os moinhos e troncos andam mais rápido.",
            "**Diário:** seis buracos em sequência do percurso, os mesmos para todo mundo a cada dia, para comparar pontuações.",
            "**Festa:** escolha Online e compartilhe o link para jogar o mesmo buraco com até 8 jogadores ao mesmo tempo, com tempo por buraco (o Hops ocupa os lugares vazios), ou Festa com o Hops para jogar o mesmo offline. As bolas batem umas nas outras e as caixas ? trazem sabotagens: Congelar, Rajada, Neblina e Troca.",
            "**Me ensina:** o Hops planeja uma tacada com a física real, desenha a linha no campo e explica. Rodadas em que o Me ensina ajudou contam como treino.",
          ],
        },
        {
          type: "p",
          text: "Os buracos trazem uma ideia de cada vez: primeiro pontes e curvas, depois batentes, morros, areia, um moinho, um tronco oco, lagoas, aceleradores que levam a bola rampa acima, dois moinhos fora de compasso, tábuas molhadas escorregadias e troncos que deslizam. Alguns buracos têm uma **caixa ?**: passe por ela para ganhar um item (sua bolsa leva três). A **Bola fantasma** atravessa batentes, moinhos e troncos por uma tacada, o **Buraco ímã** puxa a bola de mais longe, a **Bola grudenta** ignora as rampas e para mais cedo, e o **Mulligan** deixa você repetir a última tacada. Toque num item para ativá-lo na próxima tacada.",
        },
        {
          type: "diagram",
          diagram: { kind: "lakegolf", hole: 8, shots: [{ angle: 104, power: 85 }] },
          alt: "O buraco 8 do Lago das Vitórias-régias visto de cima: um green em forma de U com água no meio, a saída embaixo no braço esquerdo e o buraco embaixo no braço direito. Uma pista curta à esquerda termina na boca escura de um tronco oco. Uma linha pontilhada verde-limão vai da saída até o tronco, um arco pontilhado mostra a passagem por dentro, e a bola sai pela saída do tronco no braço direito, rolando até um anel verde logo acima do buraco.",
          caption:
            "Buraco 8, Túnel do tronco. Em vez de dar a volta toda no U, uma tacada com força máxima no tronco oco da esquerda faz a bola sair do outro lado, a um toquinho do buraco.",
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
      "Par é o número de tacadas que um bom jogador deveria precisar num buraco, normalmente 2 ou 3 no mini golf. Uma abaixo do par é um birdie, uma acima é um bogey. No Lago das Vitórias-régias do GameLake, os 9 primeiros buracos são par 19 e os 18, par 42.",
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
      "A maioria tem 18 buracos, e os menores têm 9. O Lago das Vitórias-régias do GameLake tem 18: o Fácil joga os 9 primeiros, o Médio e o Difícil os 18, e o Diário são seis buracos em sequência.",
    ],
  ],
  related: [
    "mini-golf-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
