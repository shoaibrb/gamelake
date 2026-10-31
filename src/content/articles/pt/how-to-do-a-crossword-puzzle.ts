import type { TranslatedArticle } from "../types";

/*
 * Localized, not just translated: the mini grid is a new Portuguese 4×4 with the same
 * black squares and numbering as the English one, and the free-form example uses words
 * and clues from the Portuguese crossword list (src/games/crossword/clues.ts).
 */
const mini = ["OCA#", "PATO", "AMOR", "#ASA"];

const article: TranslatedArticle = {
  source: "how-to-do-a-crossword-puzzle",
  slug: "como-fazer-palavras-cruzadas",
  game: "crossword",
  title: "Como fazer palavras cruzadas: guia para iniciantes",
  seoTitle: "Como fazer palavras cruzadas: guia fácil | GameLake",
  description:
    "Como fazer palavras cruzadas: como funciona a grade numerada, horizontais e verticais, os tipos de dica, abreviações comuns e um método passo a passo.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para fazer palavras cruzadas, leia uma dica, conte os quadrados da resposta e escreva uma letra por quadrado, na **horizontal** (da esquerda para a direita) ou na **vertical** (de cima para baixo), a partir do quadrado numerado. Comece pelas dicas de que tem mais certeza, principalmente as de **completar a frase** e as palavras curtas, e depois use as letras que elas dão para resolver as dicas que as cruzam.",
  sections: [
    {
      heading: "Como funciona a grade das palavras cruzadas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Quadrados brancos** guardam uma letra cada. **Quadrados pretos** (ou espaços vazios) separam as palavras.",
            "Os **números** marcam o primeiro quadrado de cada resposta. A lista de dicas se divide em **Horizontais** e **Verticais**, e cada dica começa com o número do seu primeiro quadrado.",
            "As respostas **horizontais** são lidas da esquerda para a direita; as **verticais**, de cima para baixo. Elas nunca vão de trás para frente nem na diagonal.",
            "**A maioria dos quadrados pertence a duas respostas**, uma horizontal e uma vertical. Esse é o coração do jogo: cada resposta que você acha dá letras nas respostas que a cruzam.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "crossword",
                rows: mini.map((r) => r.replace(/[A-ZÇ]/g, ".")),
                blocks: true,
              },
              alt: "Uma grade de palavras cruzadas 4 por 4 vazia, com quadrados pretos nos cantos de cima à direita e de baixo à esquerda. Os quadrados têm os números 1, 2 e 3 na linha de cima, 4 e 5 na segunda linha, 6 no começo da terceira linha e 7 no começo da última linha.",
              caption:
                "A grade vazia: um número marca onde começa cada resposta.",
            },
            {
              diagram: { kind: "crossword", rows: mini, blocks: true },
              alt: "A mesma grade resolvida. Horizontais: OCA, PATO, AMOR, ASA. Verticais: OPA, CAMA, ATOS, ORA.",
              caption: "Resolvida. O quadrado 1 começa a 1 Horizontal e a 1 Vertical.",
            },
          ],
        },
        {
          type: "table",
          head: ["Horizontais", "Verticais"],
          rows: [
            ["**1** Casa indígena (3)", "**1** Interjeição de susto (3)"],
            ["**4** Ave que faz quá-quá (4)", "**2** Móvel para dormir (4)"],
            ["**6** Sentimento do coração (4)", "**3** Partes de uma peça de teatro (4)"],
            [
              "**7** Parte do pássaro que bate para voar (3)",
              "**5** \"___ bolas!\" (3)",
            ],
          ],
          caption:
            "As dicas da minicruzadinha acima. O número entre parênteses é o tamanho da resposta, um hábito que vem das revistas de passatempos.",
        },
        {
          type: "p",
          text: "Repare como os números funcionam. O quadrado 1 começa uma resposta horizontal e uma vertical, então ganha um número só para as duas. O quadrado 5 começa só uma vertical, e o quadrado 4 só uma horizontal. Os números simplesmente seguem a ordem de leitura, da esquerda para a direita e de cima para baixo.",
        },
      ],
    },
    {
      heading: "Um método passo a passo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Leia todas as dicas uma vez** sem parar. Preencha qualquer resposta que você saiba na hora.",
            "**Comece pelas de completar a frase.** Dicas como \"Atirei o pau no ___\" são a porta de entrada mais fácil.",
            "**Conte os quadrados.** O tamanho elimina a maioria dos palpites errados. Uma resposta de cinco letras para \"Felino listrado\" é TIGRE, e não LEÃO.",
            "**Trabalhe a partir das letras que você tem.** Vá para as dicas que cruzam as suas primeiras respostas. Uma palavra com duas ou três letras já preenchidas fica bem mais fácil.",
            "**Escreva os palpites de leve** (a lápis, no papel). Se as palavras que cruzam não encaixarem, repense uma delas.",
            "**Deixe as dicas mais difíceis para o final** e volte a elas depois. Um olhar descansado, e algumas letras a mais cruzando, muitas vezes as deixam óbvias.",
          ],
        },
      ],
    },
    {
      heading: "Os principais tipos de dica",
      blocks: [
        {
          type: "table",
          head: ["Tipo de dica", "Exemplo", "Resposta"],
          rows: [
            ["Definição direta", "Ave que faz quá-quá", "PATO"],
            ["Completar a frase", "Atirei o pau no ___", "GATO"],
            ["Abreviação", "Doutor, abreviado", "DR"],
            ["Plural", "Partes de uma peça de teatro", "ATOS"],
            ["Verbo no passado", "Ganhou a corrida", "VENCEU"],
            ["Trocadilho (com ?)", "Tem teclas, mas não abre portas?", "PIANO"],
            ["Palavra estrangeira", "Amigo, em Paris", "AMI"],
          ],
        },
        {
          type: "p",
          text: "A regra de ouro: **a resposta acompanha a gramática da dica**. Uma dica no plural tem resposta no plural, uma dica no passado tem resposta no passado, e uma dica no feminino pede uma resposta no feminino. Se dá para trocar a dica pela resposta numa frase, você provavelmente acertou.",
        },
      ],
    },
    {
      heading: "Sinais escondidos na dica",
      blocks: [
        {
          type: "ul",
          items: [
            "**\"abreviado\", \"abrev.\" ou \"sigla\"** quer dizer que a resposta também está encurtada: \"Avenida, abreviado\" é AV.",
            "**Um ponto de interrogação** no fim avisa que há um trocadilho ou um sentido brincalhão. Não leia ao pé da letra.",
            "**Aspas** em volta de uma dica querem dizer que a resposta é algo que as pessoas falam: \"Até logo!\" pode ser TCHAU.",
            "**\"em Paris\", \"em Madri\"** e parecidos pedem uma palavra nessa língua.",
            "**\"por exemplo\"** quer dizer que a dica é um exemplo e a resposta é o grupo: \"Sabiá, por exemplo\" é AVE.",
          ],
        },
      ],
    },
    {
      heading: "Respostas curtas que todo jogador aprende",
      blocks: [
        {
          type: "p",
          text: "Palavras curtas e cheias de vogais são úteis para quem monta as cruzadas, então elas aparecem o tempo todo. Aprenda estas e os cantos de muitas grades se resolvem sozinhos:",
        },
        {
          type: "table",
          head: ["Dica", "Resposta"],
          rows: [
            ["Período longo de tempo", "ERA"],
            ["Casa indígena", "OCA"],
            ["Ave grande do cerrado que não voa", "EMA"],
            ["Altar antigo", "ARA"],
            ["Raiva, cólera", "IRA"],
            ["Nota musical (2 letras)", "RÉ, MI, FÁ, LÁ ou SI"],
            ["Carta de maior valor do baralho", "ÁS"],
            ["Planta de gel calmante", "BABOSA"],
          ],
        },
      ],
    },
    {
      heading: "Fazendo as palavras cruzadas diárias do GameLake",
      blocks: [
        {
          type: "p",
          text: "As palavras cruzadas do GameLake são uma minicruzadinha livre e simpática: as palavras se cruzam numa grade aberta, e as dicas são definições diretas e frases para completar, sem pegadinhas. Veja como funciona:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossword",
            rows: [
              "##TIGRE",
              ".###A##",
              "LONTRA#",
              ".###S##",
              ".###A##",
            ],
            active: ["1,0", "2,0", "3,0", "4,0"],
            cursor: "1,0",
            wrong: ["3,4"],
          },
          alt: "Uma grade de palavras cruzadas livre. TIGRE fica na horizontal, em cima, e LONTRA na horizontal, no meio. Os quadrados da 3 Vertical, que cruza o L de LONTRA, estão coloridos, com o quadrado de cima destacado como selecionado. Na 2 Vertical foram digitadas as letras G, A, R, S, A, e o S está marcado como errado em vermelho.",
          caption:
            "A 3 Vertical (\"Terra cercada de água\") está selecionada, e o L de LONTRA já está no lugar. O Verificar marcou o S da 2 Vertical: a ave pernalta que pesca é GARÇA, com Ç, e não GARSA.",
        },
        {
          type: "ul",
          items: [
            "**Toque num quadrado e digite.** Toque de novo no mesmo quadrado para alternar entre Horizontais e Verticais. A dica atual aparece acima do teclado.",
            "**Passe de uma dica para outra** com as setas ao lado da dica, ou com Tab e Enter no teclado.",
            "**Verificar** marca em vermelho as letras erradas sem entregar a resposta. Use antes de Revelar.",
            "**Revelar** preenche uma letra certa. Você tem três por jogo.",
            "**Tamanhos:** o Fácil encaixa 5 palavras numa grade de até 7×7, o Médio 8 palavras em até 9×9, e o Difícil 12 palavras em até 11×11. O **Diário** é um jogo Médio, igual para todo mundo, que muda à meia-noite.",
            "**Estrelas:** três por resolver sem revelar nada dentro do tempo-par (1:30 no Fácil, 3:20 no Médio, 6:00 no Difícil); duas por revelar no máximo duas letras dentro do dobro do tempo-par.",
          ],
        },
        {
          type: "p",
          text: "As dicas são escritas separadamente para cada um dos seis idiomas do GameLake, então as palavras cruzadas em português são um jogo próprio, e não uma tradução.",
        },
      ],
    },
    {
      heading: "De onde vieram as palavras cruzadas",
      blocks: [
        {
          type: "p",
          text: "A primeira palavra cruzada costuma ser atribuída a **Arthur Wynne**, cujo \"Word-Cross\" em forma de losango saiu no jornal New York World em **21 de dezembro de 1913**. As cruzadas se espalharam rápido pelos jornais nos anos 1920 e desde então são um hábito diário de milhões de pessoas, inclusive nas revistinhas de passatempos que muita gente no Brasil carrega na bolsa.",
        },
        {
          type: "p",
          text: "Gosta de jogos de palavras em geral? Veja em seguida as nossas [dicas de caça-palavras](/pt/guias/como-achar-palavras-no-caca-palavras/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Como se lê uma palavra cruzada?",
      "Cada dica tem um número que corresponde a um quadrado numerado da grade. As respostas horizontais vão da esquerda para a direita a partir desse quadrado, e as verticais de cima para baixo.",
    ],
    [
      "Por onde um iniciante deve começar as palavras cruzadas?",
      "Pelas dicas de completar a frase e pelas respostas curtas de que tem certeza. As letras delas depois ajudam nas dicas que as cruzam.",
    ],
    [
      "O que significa um ponto de interrogação no fim da dica?",
      "Que a dica é brincalhona: um trocadilho ou um sentido inesperado. Não leve ao pé da letra.",
    ],
    [
      "O que significa abrev. numa dica de palavras cruzadas?",
      "Significa abreviação: a resposta é uma forma encurtada, como AV para avenida. \"Abreviado\" e \"sigla\" querem dizer o mesmo.",
    ],
    [
      "Tem palavras cruzadas diárias grátis no GameLake?",
      "Tem. A minicruzadinha Diária é grátis, muda à meia-noite e é igual para todos os jogadores. Você também pode jogar Fácil, Médio e Difícil à vontade.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
