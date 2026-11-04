import type { TranslatedArticle, WaterSortDiagram } from "../types";

/* Same walkthrough level as the English file (checked with the game engine). */
const steps: { jars: number[][]; pour?: [number, number]; good?: number[] }[] =
  [
    { jars: [[0, 2, 2, 1], [0, 1, 0, 0], [2, 1, 1, 2], [], []], pour: [0, 3] },
    { jars: [[0, 2, 2], [0, 1, 0, 0], [2, 1, 1, 2], [1], []], pour: [2, 0] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2, 1, 1], [1], []], pour: [2, 3] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2], [1, 1, 1], []], pour: [0, 2] },
    { jars: [[0], [0, 1, 0, 0], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 0] },
    { jars: [[0, 0, 0], [0, 1], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 3] },
    { jars: [[0, 0, 0], [0], [2, 2, 2, 2], [1, 1, 1, 1], []], pour: [1, 0] },
    {
      jars: [[0, 0, 0, 0], [], [2, 2, 2, 2], [1, 1, 1, 1], []],
      good: [0, 2, 3],
    },
  ];
const step = (i: number): WaterSortDiagram => ({
  kind: "watersort",
  ...steps[i],
});

const article: TranslatedArticle = {
  source: "how-to-play-water-sort-puzzle",
  slug: "como-jogar-water-sort",
  game: "watersort",
  title: "Como jogar Water Sort: regras e primeiras fases",
  seoTitle: "Como jogar Water Sort: regras e primeiras fases | GameLake",
  description:
    "Aprenda Water Sort em cinco minutos: as regras do despejo, quanta água se move e uma fase pequena resolvida despejo a despejo pelo solucionador.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "No Water Sort você despeja água colorida entre potes até **cada pote ter uma só cor**. Toque num pote e depois em outro para despejar: a água só cai **sobre a mesma cor ou num pote vazio**, e cada pote tem 4 camadas. Todas as camadas iguais de cima são despejadas juntas, quantas couberem.",
  sections: [
    {
      heading: "As regras",
      blocks: [
        {
          type: "ul",
          items: [
            "**Objetivo:** organizar a água para que cada pote fique cheio de uma cor só (ou vazio). Um pote pronto ganha uma tampa de vitória-régia.",
            "**Despejar:** toque no pote de onde quer despejar e depois no pote que vai receber.",
            "**Combinar:** a água só cai sobre a **mesma cor** ou num **pote vazio**. Um pote cheio não recebe nada.",
            "**Capacidade:** cada pote tem **4 camadas**.",
            "**Ordem:** só a cor de cima se move. As camadas de baixo esperam até tudo o que está em cima sair.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[3, 1], [2, 3, 0], [0, 0, 0, 0], []],
            good: [3],
            bad: [1, 2],
          },
          alt: "Quatro potes. O primeiro tem verde com amarelo em cima. O segundo tem azul, verde e vermelho em cima. O terceiro está cheio de vermelho. O quarto está vazio e marcado em verde-limão; o segundo e o terceiro estão marcados em laranja.",
          caption:
            "Para onde o amarelo pode ir? Para o pote vazio (verde-limão). Não sobre o vermelho, nem para o pote cheio (laranja).",
        },
        {
          type: "p",
          text: "Cada cor tem o seu próprio símbolo em cada camada (um coração no vermelho, uma estrela no amarelo, uma gota no azul e assim por diante), então dá para jogar pela forma se as cores forem difíceis de distinguir.",
        },
      ],
    },
    {
      heading: "Quanta água se move",
      blocks: [
        {
          type: "p",
          text: "Um despejo move **todas as camadas da cor de cima que estão juntas**, desde que haja espaço. Se o pote de destino tiver menos espaço que isso, só passa o que couber, e o resto fica para trás.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[2, 1, 1, 1], [0, 0, 1], []],
            pour: [0, 1],
          },
          alt: "O primeiro pote tem azul com três camadas amarelas em cima. O segundo tem dois vermelhos e um amarelo, com um espaço livre. Uma seta mostra um despejo do primeiro pote para o segundo.",
          caption:
            "Três amarelos em cima, mas só um espaço: um amarelo cai e dois ficam para trás.",
        },
        {
          type: "p",
          text: "Um despejo parcial assim é permitido, mas divide o amarelo entre dois potes, o que normalmente custa despejos depois. Vale a pena contar o espaço livre antes de tocar.",
        },
      ],
    },
    {
      heading: "Passo a passo: um aquecimento com três cores",
      blocks: [
        {
          type: "p",
          text: "Aqui está uma fase pequena resolvida despejo a despejo, com vermelho, amarelo e azul e dois potes vazios. Numere os potes de 1 a 5 a partir da esquerda. Ela é menor que qualquer fase de verdade do GameLake, mas todas as ideias valem para as fases grandes. Conferimos com o solucionador do jogo: não dá para resolvê-la em menos de 7 despejos.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: step(0),
              alt: "Começo. Pote 1: vermelho, azul, azul e amarelo em cima. Pote 2: vermelho, amarelo, vermelho, vermelho. Pote 3: azul, amarelo, amarelo, azul. Os potes 4 e 5 estão vazios. Seta do pote 1 para o pote 4.",
              caption:
                "1. Nada combina ainda, então estacione o amarelo do pote 1 num pote vazio. Isso revela dois azuis.",
            },
            {
              diagram: step(1),
              alt: "Agora o pote 1 tem azul em cima, e o pote 4 tem um amarelo. Seta do pote 3 para o pote 1.",
              caption:
                "2. Despeje o azul de cima do pote 3 sobre os azuis do pote 1. Isso revela os amarelos do pote 3.",
            },
            {
              diagram: step(2),
              alt: "O pote 3 agora tem dois amarelos em cima. Seta do pote 3 para o pote 4.",
              caption:
                "3. Os dois amarelos caem juntos sobre o amarelo do pote 4.",
            },
            {
              diagram: step(3),
              alt: "O pote 3 tem um azul só, e o pote 1 tem três azuis sobre um vermelho. Seta do pote 1 para o pote 3.",
              caption:
                "4. Os três azuis caem sobre o azul do pote 3. O pote azul está pronto.",
            },
            {
              diagram: step(4),
              alt: "O pote 1 tem um vermelho, e o pote 3 está cheio de azul, com tampa. Seta do pote 2 para o pote 1.",
              caption: "5. Os dois vermelhos de cima do pote 2 se juntam ao vermelho que sobrou no pote 1.",
            },
            {
              diagram: step(5),
              alt: "O pote 2 agora tem amarelo em cima. Seta do pote 2 para o pote 4.",
              caption: "6. O amarelo completa o pote 4.",
            },
            {
              diagram: step(6),
              alt: "O pote 2 tem um vermelho. Seta do pote 2 para o pote 1.",
              caption: "7. O último vermelho completa o pote 1.",
            },
            {
              diagram: step(7),
              alt: "Organizado: pote 1 cheio de vermelho, pote 3 cheio de azul e pote 4 cheio de amarelo, cada um com tampa, e os potes 2 e 5 vazios.",
              caption:
                "Organizado em 7 despejos, e o segundo pote vazio nunca foi necessário.",
            },
          ],
        },
        {
          type: "p",
          text: "Três hábitos fizeram o trabalho: o único despejo num pote vazio foi o que **revelou algo útil** (os azuis), todos os outros despejos foram **sobre uma cor igual**, e cada pote foi **terminado assim que deu**. Manter o pote 5 vazio o tempo todo garantiu que sempre houvesse uma saída.",
        },
      ],
    },
    {
      heading: "Quatro erros de iniciante",
      blocks: [
        {
          type: "ol",
          items: [
            "**Encher os dois potes vazios cedo.** Sem pote vazio, uma cor enterrada só pode ir sobre uma cor igual em cima, e muitas vezes não há nenhuma. Tente manter um pote vazio pelo máximo de tempo possível.",
            "**Despejar sem olhar embaixo.** Antes de cada despejo, veja o que ele revela. Se essa cor não tiver para onde ir, o despejo talvez só mude o problema de pote.",
            "**Dividir uma cor.** Despejos parciais e despejar a mesma cor em dois potes diferentes espalham a cor. Juntá-la de novo depois custa despejos, e despejos custam estrelas.",
            "**Explorar com o Desfazer.** Os desfazer são limitados, então pense um ou dois despejos à frente em vez de ficar testando. Se uma fase deu errado, o **Reiniciar** volta tudo ao começo e devolve os seus desfazer.",
          ],
        },
      ],
    },
    {
      heading: "Suas primeiras fases no GameLake",
      blocks: [
        {
          type: "p",
          text: "Cada fase é distribuída ao acaso e depois conferida por um solucionador, então sempre existe um jeito de organizá-la. Toda fase começa com **dois potes vazios**, e o número de cores aumenta conforme você avança:",
        },
        {
          type: "table",
          head: ["Modo", "Cores", "Desfazer por fase", "+ Pote"],
          rows: [
            ["Fácil", "4 (fases 1–3), depois 5", "5", "Uma vez por fase"],
            ["Médio", "7 (fases 1–5), depois 8", "3", "Uma vez por fase"],
            ["Difícil", "10, subindo até 12", "1", "Não"],
            ["Diário", "9", "2", "Não"],
          ],
        },
        {
          type: "ul",
          items: [
            "O **par** é o número de despejos da melhor linha do Hops. Iguale-o para três estrelas; alguns despejos a mais ainda dão duas.",
            "O **Desfazer** volta um despejo, o **+ Pote** acrescenta um pote vazio extra e o **Reiniciar** devolve a fase e os seus desfazer.",
            "O **Me ensina** calcula uma linha vencedora a partir de onde você está e explica o próximo despejo, por exemplo: \"Use o pote vazio para liberar o azul que está embaixo: despeje o amarelo nele.\" Se não houver mais linha vencedora, ele avisa.",
            "O **Diário** é o mesmo quebra-cabeça para todos os jogadores, então dá para comparar despejos com os amigos.",
          ],
        },
        {
          type: "p",
          text: "Pronto para mais? As [dicas de Water Sort](/pt/guias/dicas-water-sort/) mostram como guardar os potes vazios, planejar alguns despejos à frente e sair de um aperto.",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se joga Water Sort?",
      "Toque num pote e depois em outro para despejar. A água só cai sobre a mesma cor ou num pote vazio, e cada pote tem 4 camadas. Coloque cada cor no seu próprio pote para vencer.",
    ],
    [
      "Dá para despejar água sobre uma cor diferente?",
      "Não. Um despejo só é permitido sobre a mesma cor em cima ou num pote vazio.",
    ],
    [
      "O que acontece se o pote não tiver espaço suficiente?",
      "Só são despejadas as camadas que cabem; o resto fica no primeiro pote.",
    ],
    [
      "Quantos potes vazios você ganha?",
      "Toda fase do GameLake começa com dois. No Fácil e no Médio dá para acrescentar mais um por fase com o + Pote.",
    ],
    [
      "Toda fase tem solução?",
      "Tem. Cada fase é conferida por um solucionador antes de você jogar, e o par vem da melhor linha do solucionador.",
    ],
  ],
  related: [
    "water-sort-puzzle-tips",
    "how-to-play-block-puzzle",
    "how-to-solve-nonograms",
  ],
};

export default article;
