import type { TranslatedArticle } from "../types";

/*
 * Localized, not just translated: every number, word family and example game below was
 * recomputed on the Portuguese lists (src/games/wordguess/words/pt.*.json: 419 answers,
 * 11,967 allowed guesses) with the game's own scoring and Hard-mode rule, opening with COLAR.
 */
const article: TranslatedArticle = {
  source: "5-letter-word-game-strategy",
  slug: "estrategia-jogo-de-5-letras",
  game: "wordguess",
  title: "Estratégia para jogos de 5 letras: acerte em 3 tentativas",
  seoTitle: "Estratégia para jogos de 5 letras: acerte em 3 | GameLake",
  description:
    "Acerte jogos de 5 letras em 3 tentativas: quando seguir as pistas ou dividir, verbos em -AR, letras repetidas e modo Difícil. Testado em 419 palavras.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para resolver um jogo de 5 letras em 3 tentativas, use o segundo palpite para **dividir as palavras que sobraram**, e não só para seguir as pistas. Quando várias respostas diferem em poucas letras, como os verbos PISAR, TIRAR, VIRAR e GIRAR, gaste um palpite numa palavra que teste essas letras de uma vez. E leia as letras repetidas com atenção: uma letra que acende uma vez e fica escura na outra está na palavra exatamente uma vez. Testado nas 419 respostas do Adivinhe a Palavra em português, esse jeito de jogar resolve cerca de **94% das partidas em 3 tentativas** e nunca precisa de mais de 4.",
  sections: [
    {
      heading: "Por que os palpites 2 a 4 decidem a partida",
      blocks: [
        {
          type: "p",
          text: "Uma primeira palavra forte, como COLAR ou CORAL, deixa umas 11 respostas possíveis em média (o nosso guia de [melhores palavras para começar](/pt/guias/melhores-palavras-para-comecar/) tem o teste completo). Tudo o que vem depois é cortar essas palavras até sobrar uma, o mais rápido possível. Essas ideias valem para o Termo e para qualquer jogo com as mesmas pistas de cores; os números vêm da lista em português do Adivinhe a Palavra do GameLake.",
        },
        {
          type: "p",
          text: "Para ver quanto os palpites do meio importam, colocamos um solucionador simples de computador para jogar cada uma das 419 respostas, sempre abrindo com COLAR, com três regras diferentes para o que ele pode chutar depois:",
        },
        {
          type: "table",
          head: [
            "Depois de COLAR, o solucionador pode chutar…",
            "Resolvidas em 3 ou menos",
            "Pior partida",
          ],
          rows: [
            ["**Qualquer palavra aceita** (11.967 delas)", "94%", "4 palpites"],
            ["Qualquer palavra permitida no **modo Difícil**", "87%", "5 palpites"],
            [
              "**Só palavras que podem ser a resposta**",
              "84%",
              "5 palpites",
            ],
          ],
          caption:
            "A cada vez, o solucionador escolheu o palpite que deixava menos respostas em média. Calculado com a lista de respostas em português do GameLake.",
        },
        {
          type: "p",
          text: "A diferença está toda nos casos difíceis. Quando o solucionador pode chutar uma palavra que não pode ser a resposta, ele testa várias letras de uma vez e nunca empaca. Quando só pode chutar respostas possíveis, às vezes precisa testá-las uma por uma.",
        },
      ],
    },
    {
      heading: "Seguir ou dividir? Escolhendo o segundo palpite",
      blocks: [
        {
          type: "p",
          text: "Depois do primeiro palpite, conte mais ou menos quantas palavras ainda combinam. Aí escolha:",
        },
        {
          type: "ul",
          items: [
            "**Uma ou duas palavras combinam**: chute uma delas. Você pode ganhar agora, e com certeza vai saber a resposta na próxima vez.",
            "**Algumas combinam e diferem em vários lugares**: uma palavra que segue as pistas normalmente também as divide bem. Chute uma.",
            "**Muitas combinam, ou diferem num lugar só**: chute uma palavra que teste as letras que elas **não** têm em comum, mesmo que ela não possa ser a resposta.",
          ],
        },
        {
          type: "p",
          text: "Uma boa palavra para dividir reaproveita o mínimo de letras conhecidas e junta as letras que separariam as candidatas. Ela também pode fazer dois trabalhos ao mesmo tempo, como nesta partida:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "DIETA",
            guesses: ["COLAR", "SADIA", "DIETA"],
            blank: 3,
          },
          alt: "Três palpites contra a resposta DIETA. COLAR: só o A turquesa, o resto escuro. SADIA: S e o primeiro A escuros, D e I turquesa, o último A laranja. DIETA: tudo laranja.",
          caption:
            "COLAR deixa 24 palavras com um A fora da quarta posição. SADIA testa D, I e S e ainda o A duas vezes: mostra que a palavra termina em A e tem só um A. Só sobra DIETA.",
        },
      ],
    },
    {
      heading: "Cuidado com as famílias de palavras",
      blocks: [
        {
          type: "p",
          text: "O jeito clássico de perder é achar quatro letras no segundo ou no terceiro palpite e ficar sem tentativas para a quinta. Isso acontece com as **famílias de palavras**: respostas que dividem quatro letras nos mesmos lugares. Em português elas são menores que em inglês, mas existem, e quase todas terminam do mesmo jeito:",
        },
        {
          type: "table",
          head: ["Padrão", "Respostas", "Quantas"],
          rows: [
            ["_OLAR", "COLAR, SOLAR, DOLAR, ROLAR, POLAR", "5"],
            ["_IRAR", "TIRAR, VIRAR, GIRAR", "3"],
            ["_OMAR", "TOMAR, SOMAR, POMAR", "3"],
            ["LU_AR", "LUGAR, LUTAR, LUNAR", "3"],
            ["P_LAR", "PULAR, PILAR, POLAR", "3"],
            ["_ORTE", "NORTE, FORTE, CORTE", "3"],
            ["_OBRE", "SOBRE, POBRE, NOBRE", "3"],
            ["G_STO", "GOSTO, GESTO, GASTO", "3"],
            ["PRA_O", "PRAZO, PRATO, PRADO", "3"],
            ["_ENSO", "SENSO, TENSO, DENSO", "3"],
          ],
          caption:
            "Famílias de três respostas ou mais que diferem num lugar só, entre as 419 respostas em português do GameLake.",
        },
        {
          type: "p",
          text: "O perigo maior em português é mais largo: os **verbos no infinitivo**. Se COLAR mostrar o A e o R laranja no fim, sobram 22 verbos em -AR, como PISAR, TIRAR, PARAR, PAGAR, NADAR e MUDAR. A regra: **se mais palavras combinam do que tentativas restam, pare de chutá-las uma por uma.** Ache uma palavra com o máximo possível das letras que faltam.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "PISAR",
            guesses: ["COLAR", "PEDIU", "PISAR"],
            blank: 3,
          },
          alt: "Três palpites contra a resposta PISAR. COLAR: A e R laranja no fim, o resto escuro. PEDIU: P laranja, I turquesa, E, D e U escuros. PISAR: tudo laranja.",
          caption:
            "COLAR deixa 22 verbos em -AR. PEDIU não pode ser a resposta, mas testa P, E, D, I e U de uma vez, e o P no lugar com o I em outro lugar só deixam PISAR.",
        },
      ],
    },
    {
      heading: "Como ler as letras repetidas",
      blocks: [
        {
          type: "p",
          text: "Mais de 1 em cada 3 respostas em português repete uma letra, e as repetidas confundem mais que qualquer outra coisa. Duas regras cobrem todos os casos, porque cada cópia de uma letra é colorida separadamente:",
        },
        {
          type: "ul",
          items: [
            "**Todas as cópias acendem** (laranja ou turquesa): a palavra tem **pelo menos** essa quantidade.",
            "**Uma cópia acende e a outra fica escura**: a palavra tem **exatamente** essa quantidade. Na partida com SADIA acima, um A ficou laranja e o outro escuro, então DIETA tem exatamente um A.",
          ],
        },
        {
          type: "p",
          text: "Quais letras mais se repetem? Nas respostas do GameLake, o **A** aparece duas vezes em 58 palavras, depois vêm O (30), E (17), R (17) e S (6). Só 7 respostas têm a letra repetida lado a lado, como ASSIM, MASSA, ARROZ, BURRO, NOSSO, PIZZA e HOBBY, e nenhuma resposta usa a mesma letra três vezes.",
        },
        {
          type: "tip",
          text: "Desconfie de uma repetida quando as pistas pararem de fazer sentido: você já colocou três ou quatro letras, o resto do alfabeto está quase todo escuro e nenhuma palavra parece servir. Tente repetir uma letra que você já tem, principalmente A, O ou E.",
        },
      ],
    },
    {
      heading: "Modo Difícil: planeje um palpite a mais",
      blocks: [
        {
          type: "p",
          text: "No modo **Difícil** do GameLake, cada letra laranja precisa ficar no seu lugar e cada letra turquesa precisa ser usada de novo. As letras escuras não são proibidas, mas usá-las desperdiça espaço. Isso tira de você o palpite que divide assim que você acha algumas letras, e é por isso que a pior partida do solucionador no modo Difícil leva 5 palpites (com VIRAR e ROLAR) em vez de 4.",
        },
        {
          type: "ul",
          items: [
            "**Encha o segundo palpite de letras novas.** Você precisa reaproveitar o que o primeiro achou, mas preencha todos os outros lugares com letras novas e comuns. Cada palpite seguinte tem menos lugares livres.",
            "**Use os lugares que sobram.** Se só três lugares estão fixos, preencha os outros dois com letras que separem as palavras restantes, não com letras que você já eliminou.",
            "**Mude as letras turquesa de lugar.** O modo Difícil só confere se a letra turquesa foi usada. Coloque-a num lugar novo a cada vez, ou você não aprende nada novo sobre ela.",
            "**Antecipe as famílias.** Quando um -AR no fim ou um _OLAR fica travado, o modo Difícil deixa você chutando as palavras uma por uma. Letras de família comuns como P, T, D, M e S nos dois primeiros palpites diminuem essa chance.",
          ],
        },
      ],
    },
    {
      heading: "Um plano de 3 palpites",
      blocks: [
        {
          type: "ol",
          items: [
            "Abra com uma palavra forte de cinco letras comuns, como COLAR, CORAL ou TOCAR.",
            "Conte o que sobrou. Se muitas palavras combinam, chute cinco letras novas ou uma palavra que divida. Se poucas combinam, chute uma que sirva.",
            "Antes do terceiro palpite, procure uma família. Se mais palavras combinam do que tentativas restam, jogue uma palavra que teste as diferenças entre elas.",
            "Confira as repetidas: uma cópia acesa mais uma escura quer dizer exatamente uma.",
            "No Fácil, aposte em palavras do dia a dia: a resposta sempre vem das 150 palavras mais comuns da lista. No Médio, no Difícil e no Diário, qualquer uma das 419 respostas pode aparecer.",
          ],
        },
      ],
    },
    {
      heading: "Confira o seu raciocínio com o Me ensina",
      blocks: [
        {
          type: "p",
          text: "No [Adivinhe a Palavra](/pt/jogos/adivinhe-a-palavra/), toque em **Me ensina** no Fácil ou no Médio e o Hops resume o que você já sabe e sugere uma palavra que combina com todas as pistas e testa as letras novas mais úteis (ou avisa quando só uma palavra serve). Ele sempre sugere uma resposta possível, então é a escolha de \"seguir as pistas\". Se você consegue pensar em várias outras palavras que combinam e diferem num lugar só, é a sua deixa para pensar numa palavra que divida. O Fácil também deixa você revelar uma letra. A palavra do **Diário** é a mesma para todo mundo e muda à meia-noite, no seu horário.",
        },
      ],
    },
  ],
  faq: [
    [
      "Como resolver um jogo de 5 letras em 3 tentativas?",
      "Abra com cinco letras comuns e use o segundo palpite para dividir as palavras que sobraram. Se várias respostas dividem quatro letras, chute uma palavra que teste as letras diferentes de uma vez, em vez de tentar uma por uma.",
    ],
    [
      "O segundo palpite deve ter letras novas ou seguir as pistas?",
      "Se muitas palavras ainda combinam, cinco letras novas ou uma palavra que divida normalmente ensinam mais. Se só algumas combinam e diferem em vários lugares, chute uma que sirva.",
    ],
    [
      "O que significa quando uma cópia da letra fica colorida e a outra escura?",
      "A palavra tem exatamente tantas cópias quantas acenderam. Se um A ficou laranja e outro escuro, a palavra tem exatamente um A.",
    ],
    [
      "Quais são as palavras de 5 letras mais difíceis de adivinhar?",
      "As que pertencem a famílias, como COLAR, SOLAR, DOLAR, ROLAR e POLAR, e principalmente os verbos em -AR, porque achar quatro letras ainda deixa muitas opções.",
    ],
    [
      "O modo Difícil é mais difícil?",
      "É. Você precisa manter as letras laranja no lugar e reaproveitar as turquesa, então não dá para gastar um palpite testando letras novas depois de achar algumas. O nosso solucionador nunca precisou de mais de 4 palpites no modo normal, mas precisou de até 5 no Difícil.",
    ],
    [
      "Quantas respostas têm letras repetidas?",
      "Na lista em português do GameLake, 152 das 419 respostas (mais de 1 em cada 3) repetem uma letra. O A é a repetida mais comum.",
    ],
  ],
  related: [
    "best-starting-words",
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
  ],
};

export default article;
