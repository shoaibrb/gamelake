import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "bubble-shooter-tips",
  slug: "dicas-bubble-shooter",
  game: "bubbleshooter",
  title: "Dicas de Bubble Shooter: como passar de todas as fases",
  seoTitle: "Dicas de Bubble Shooter: como passar de fase | GameLake",
  description:
    "Passe das fases do Bubble Shooter com menos tiros: derrube cachos pendurados, use tabelas nas paredes, troque de bolinha e não deixe o teto alcançar você.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para limpar uma fase do Bubble Shooter, **mire nas bolinhas que seguram cachos grandes**: estoure-as e tudo o que está pendurado embaixo cai de uma vez, valendo o dobro. **Quique os tiros nas paredes** para alcançar buracos que você não acerta de frente, **troque** para a próxima bolinha quando a cor atual não servir e não deixe as bolinhas do meio descerem demais, porque **o teto desce uma fileira a cada poucos tiros**.",
  sections: [
    {
      heading: "Como funciona uma fase",
      blocks: [
        {
          type: "p",
          text: "Você mira o lançador lá embaixo e atira uma bolinha por vez. Ela gruda onde encosta em outra bolinha ou no teto. Se ela se juntar a um grupo de **três ou mais da mesma cor**, o grupo inteiro estoura. Todas as bolinhas que ficarem sem ligação com o teto também caem. Estoure todas as bolinhas para vencer; se uma bolinha passar da linha tracejada lá embaixo, acabou.",
        },
        {
          type: "p",
          text: "No GameLake cada cor também tem o seu próprio símbolo (coração, estrela, folha, gota, lua e flor), então dá para combinar pela forma, além da cor.",
        },
      ],
    },
    {
      heading: "1. Derrube cachos em vez de só estourar",
      blocks: [
        {
          type: "p",
          text: "Estourar três bolinhas tira três. Estourar as três de onde um cacho inteiro está **pendurado** pode tirar quinze. Antes de cada tiro, procure grupinhos de uma cor perto do alto dos quais tudo o que está embaixo depende. Esses são os seus melhores alvos, mesmo que um grupo maior da mesma cor seja mais fácil de acertar lá embaixo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "aab..dd..",
              "ab...bff",
              "cc...eecc",
              "d....ab.",
              "......a..",
            ],
            shooter: "d",
            next: "e",
            target: "0,4",
            pop: ["0,4", "0,5", "0,6"],
            fall: [
              "1,5",
              "1,6",
              "1,7",
              "2,5",
              "2,6",
              "2,7",
              "2,8",
              "3,5",
              "3,6",
              "4,6",
            ],
          },
          alt: "Um campo de Bubble Shooter. Uma bolinha azul é atirada reto para cima, até o teto, ao lado de duas bolinhas azuis. Um cacho de dez bolinhas de outras cores está pendurado nesses dois azuis, à direita.",
          caption:
            "Atire o azul reto para cima, ao lado dos dois azuis do teto. Três estouram (verde-limão) e as dez bolinhas penduradas nelas (laranja) caem.",
        },
        {
          type: "p",
          text: "E vale mais pontos também. No GameLake cada bolinha estourada vale 10 e cada bolinha derrubada vale 20, e derrubar seis ou mais num só tiro soma um bônus de mais 10 por bolinha. O tiro acima vale 330 pontos antes do multiplicador de dificuldade; estourar três bolinhas soltas em outro lugar valeria 30.",
        },
      ],
    },
    {
      heading: "2. Use tabelas nas paredes",
      blocks: [
        {
          type: "p",
          text: "As paredes laterais são suas melhores amigas. Uma bolinha que quica na parede chega inclinada, então consegue alcançar buracos escondidos atrás de outras bolinhas ou embaixo de uma saliência. A linha de mira do GameLake mostra o quique, então alinhe, veja onde a linha pontilhada termina e atire.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "bbcceeddf",
              "bcceedfd",
              "baaedeff.",
              "..dfeb..",
              "..edfe...",
              "..ce.d..",
            ],
            shooter: "a",
            next: "c",
            target: "3,1",
            bounce: "left",
            pop: ["2,1", "2,2", "3,1"],
          },
          alt: "Uma bolinha rosa quica na parede esquerda e sobe até um buraquinho embaixo de duas bolinhas rosa, do lado esquerdo. Um tiro reto até esse buraco bateria nas bolinhas penduradas no meio.",
          caption:
            "O buraco embaixo das duas rosa está escondido atrás das bolinhas do meio. Pela parede esquerda, a rosa entra de lado e três estouram.",
        },
        {
          type: "tip",
          text: "Quanto mais perto da parede estiver o alvo, mais alto na parede o quique precisa ser. Para um alvo mais para dentro, quique mais embaixo.",
        },
      ],
    },
    {
      heading: "3. Use a troca e planeje duas bolinhas à frente",
      blocks: [
        {
          type: "p",
          text: "Você sempre vê a próxima bolinha ao lado do lançador. Toque no lançador (ou no botão Trocar) para atirar essa primeiro. Antes de atirar, olhe as duas: se a cor atual não tem um bom lugar, mas a próxima tem, troque. Se as duas servem, jogue a que prepara a outra, por exemplo colocando um azul agora para que o próximo azul estoure um grupo.",
        },
      ],
    },
    {
      heading: "4. Estacione as bolinhas chatas onde não atrapalham",
      blocks: [
        {
          type: "p",
          text: "Às vezes nenhuma das duas bolinhas serve. Não atire no meio do campo, onde ela vira uma cor perdida que bloqueia tiros futuros e fica pendurada mais embaixo. Coloque-a ao lado de bolinhas da mesma cor, formando um par que vai estourar depois, ou encostada nas laterais, fora dos caminhos principais.",
        },
      ],
    },
    {
      heading: "5. Fique à frente do teto",
      blocks: [
        {
          type: "p",
          text: "A cada poucos tiros, o campo inteiro desce uma fileira. Os pontinhos embaixo do lançador fazem a contagem dos tiros que faltam até a próxima descida. No GameLake, **todo tiro conta**, inclusive os que estouram alguma coisa, então a descida sempre chega uma hora:",
        },
        {
          type: "table",
          head: [
            "Modo",
            "Cores",
            "O teto desce a cada",
            "Linha de mira",
            "Pontos",
          ],
          rows: [
            ["Fácil", "4", "10 tiros", "Completa", "×1"],
            ["Médio", "5", "7 tiros", "Mais curta", "×2"],
            ["Difícil", "6", "6 tiros", "Curta", "×3"],
            ["Diário", "5", "7 tiros", "Mais curta", "×2"],
          ],
          caption:
            "Como os modos se diferenciam. Menos cores significa grupos maiores da mesma cor.",
        },
        {
          type: "p",
          text: "Fique de olho nas bolinhas **mais baixas**, não na média. Um único fio comprido pendurado no meio chega à linha muito antes do resto do campo. Quando a contagem estiver baixa, gaste um tiro derrubando o que estiver mais embaixo, mesmo que não seja o tiro que dá mais pontos.",
        },
      ],
    },
    {
      heading: "6. Acabe com as cores",
      blocks: [
        {
          type: "p",
          text: "O lançador só carrega cores que ainda estão no tabuleiro. Quando você limpa a última bolinha de uma cor, ela para de vir, então cada tiro tem mais chance de combinar com alguma coisa. No fim de uma fase, vá atrás das cores que têm só poucas bolinhas: tirá-las do jogo deixa o resto da fase mais fácil.",
        },
      ],
    },
    {
      heading: "7. Menos tiros, mais estrelas",
      blocks: [
        {
          type: "p",
          text: "Quando você limpa o tabuleiro, ganha um bônus de 500 pontos (vezes o multiplicador do modo) e até três estrelas. As estrelas dependem de quantos tiros você usou em comparação com quantas bolinhas havia no começo, então são as grandes derrubadas de cachos que dão a terceira estrela. Tiros que só acrescentam bolinhas ao campo custam duas vezes: uma em estrelas e outra em tempo até o teto descer.",
        },
      ],
    },
    {
      heading: "Erros comuns",
      blocks: [
        {
          type: "ul",
          items: [
            "**Estourar o grupo mais fácil** em vez do que segura um cacho.",
            "**Atirar reto pelo meio toda vez,** o que empilha bolinhas no centro e as leva até a linha mais rápido.",
            "**Esquecer de olhar a próxima bolinha** antes de atirar a atual.",
            "**Ignorar a contagem** e deixar a descida do teto empurrar um fio baixo para além da linha.",
          ],
        },
        {
          type: "p",
          text: "Comece no Fácil, em que a linha de mira mostra exatamente onde a bolinha vai grudar, para treinar as tabelas. Depois passe para o Médio e o Difícil, em que a linha fica mais curta e você precisa calcular o quique sozinho. Se você curte esse tipo de quebra-cabeça, veja em seguida as nossas [dicas do Jogo de Blocos](/pt/guias/dicas-jogo-de-blocos/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Como ganhar no Bubble Shooter?",
      "Estoure todas as bolinhas do tabuleiro antes que alguma passe da linha lá embaixo. Mire nas bolinhas que seguram grupos grandes para que cachos inteiros caiam de uma vez.",
    ],
    [
      "Qual é a melhor estratégia no Bubble Shooter?",
      "Derrube cachos estourando as bolinhas de onde eles estão pendurados, use quiques nas paredes para alcançar buracos escondidos, troque quando a cor atual não servir e mantenha as bolinhas mais baixas longe da linha.",
    ],
    [
      "Como fazer tabela no Bubble Shooter?",
      "Mire numa parede lateral em vez das bolinhas. A bolinha quica no mesmo ângulo, o que deixa ela alcançar buracos atrás de outras bolinhas. A linha de mira pontilhada do GameLake mostra o quique.",
    ],
    [
      "As bolinhas que caem valem mais?",
      "Valem. No GameLake uma bolinha derrubada vale 20 pontos, o dobro de uma estourada, e derrubar seis ou mais num só tiro soma um bônus de 10 por bolinha.",
    ],
    [
      "Quando o teto desce?",
      "A cada 10 tiros no Fácil, 7 no Médio e no Diário, e 6 no Difícil. Os pontinhos embaixo do lançador mostram quantos tiros faltam.",
    ],
    [
      "Dá para jogar Bubble Shooter sem depender das cores?",
      "Dá. Cada cor tem o seu próprio símbolo, então daltônicos podem combinar as bolinhas pela forma.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
