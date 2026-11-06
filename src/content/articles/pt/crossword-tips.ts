import type { TranslatedArticle } from "../types";

/** DURA across, DOCE and ALMA down, CALM_ waiting for its A. */
const grid = ["DURA#", "O##L#", "CALM.", "E##A#"];

const article: TranslatedArticle = {
  source: "crossword-tips",
  slug: "dicas-palavras-cruzadas",
  game: "crossword",
  title: "Dicas de palavras cruzadas: resolva mais rápido e destrave",
  seoTitle: "Dicas para resolver palavras cruzadas | GameLake",
  description: "Dicas práticas de palavras cruzadas: por onde começar, como destravar, plural e tempo verbal, dicas de completar e o hábito das cruzadinhas diárias.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "As melhores dicas de palavras cruzadas são **começar pelas dicas de completar a frase**, **escrever os finais** de que você tem certeza (um S se a dica está no plural, um -OU se está no passado), **avançar a partir de cada resposta** pelas palavras que a cruzam e **passar logo para outra dica quando travar**, em vez de ficar olhando para uma só. Uma **cruzadinha diária** é o jeito mais rápido de melhorar: alguns minutos por dia ensinam o vocabulário das cruzadas.",
  sections: [
    {
      heading: "Por onde começar",
      blocks: [
        {
          type: "ol",
          items: [
            "**Primeiro, as dicas de completar.** \"Água mole em pedra ___\" (DURA) costuma ser a dica mais fácil do quadro.",
            "**Depois, as respostas curtas.** Palavras de três e quatro letras têm poucas opções e dão letras para as longas.",
            "**Leia todas as dicas uma vez** antes de travar em alguma. Algo no canto de baixo pode ser óbvio.",
            "**Avance a partir do que você tem.** Cada resposta nova dá letras às palavras que a cruzam.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "crossword", rows: grid, blocks: true, active: ["2,0", "2,1", "2,2", "2,3", "2,4"], cursor: "2,4" },
          alt: "Uma palavra cruzada pequena. DURA está escrita na horizontal no alto, DOCE e ALMA descem na vertical, e a terceira linha horizontal diz CALM com um quadrado vazio no fim, destacado e com o cursor.",
          caption: "Comece por DURA, e DOCE e ALMA saem rápido. Agora CALM_ só precisa de uma letra.",
        },
      ],
    },
    {
      heading: "Os sinais da dica",
      blocks: [
        {
          type: "ul",
          items: [
            "**Dica no plural, resposta no plural:** \"Aves\" termina em S (POMBAS, GARÇAS).",
            "**O tempo verbal bate:** se a dica está no passado (\"Escreveu\"), a resposta também (ANOTOU, não ANOTA).",
            "**Gênero:** \"Branca\" pede uma resposta no feminino (ALVA, não ALVO).",
            "**Abreviações:** \"abrev.\" ou uma forma curta na dica (\"Senhor, abrev.\") indica resposta abreviada (SR).",
            "**Outras línguas:** \"em francês\" ou \"em inglês\" quer dizer que a resposta também está (\"Amigo, em francês\" = AMI).",
          ],
        },
      ],
    },
    {
      heading: "Como destravar",
      blocks: [
        {
          type: "ol",
          items: [
            "**Deixe para depois e volte.** A cabeça continua trabalhando; quase toda dica travada cai na segunda olhada.",
            "**Tente outro sentido.** \"Manga\" pode ser uma fruta ou a parte da camisa.",
            "**Leia a dica em voz alta.** Ajuda a perceber trocadilhos e duplos sentidos.",
            "**Chute uma letra de que tem certeza** (muitas vezes a última) e veja se alguma palavra que cruza se encaixa.",
            "**Use Verificar antes de Revelar.** Achar uma letra errada é melhor do que receber a resposta inteira.",
          ],
        },
      ],
    },
    {
      heading: "Dicas para cruzadinhas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Todo quadrado é cruzado**: cada letra faz parte de uma horizontal e de uma vertical, então uma resposta sempre ajuda outra.",
            "**A velocidade vem de não parar.** Pule para a próxima dica assim que hesitar.",
            "**Digite a linha inteira** quando tiver quase certeza: as palavras que a cruzam vão confirmar.",
            "**Olhe o formato.** Numa cruzadinha de 5 × 5, as respostas que terminam na borda direita ou de baixo costumam acabar em vogal (A, O, E) ou em S.",
          ],
        },
      ],
    },
    {
      heading: "Como melhorar nas palavras cruzadas",
      blocks: [
        { type: "p", text: "Faça uma cruzadinha por dia. As palavras cruzadas repetem sempre as mesmas palavras úteis (ASA, OCA, ERA, ANO, ARA), e o hábito diário ensina essas palavras rápido. Leia as respostas das dicas que você errou: na semana seguinte elas virão na hora. Nosso [guia passo a passo de palavras cruzadas](/pt/guias/como-fazer-palavras-cruzadas/) reúne as palavras curtas que todo jogador acaba aprendendo." },
        { type: "tip", text: "As [palavras cruzadas diárias do GameLake](/pt/jogos/palavras-cruzadas/) trazem um quadro novo por dia, o mesmo para todo mundo. Verificar marca as letras erradas, Revelar preenche uma letra (três por quadro), e menos revelações e menos tempo valem mais estrelas." },
      ],
    },
  ],
  faq: [
    ["Como melhorar nas palavras cruzadas?", "Faça uma cruzadinha por dia, comece pelas dicas de completar, aprenda as palavras curtas que se repetem (como ASA, OCA e ERA) e leia as respostas das dicas que você errou."],
    ["O que fazer primeiro numa palavra cruzada?", "Ler as dicas e preencher as de completar a frase e as respostas curtas. Depois, avançar a partir dessas letras pelas palavras que as cruzam."],
    ["O que significa um ponto de interrogação na dica?", "Trocadilho: a dica não é literal. Pense em duplos sentidos e expressões. \"Tem dentes mas não morde?\" pode ser PENTE."],
    ["É trapaça procurar as respostas das palavras cruzadas?", "A cruzada é sua. Procurar ensina palavras novas, mas tente Verificar antes, que só marca as letras erradas, para manter mais da graça."],
    ["Quanto tempo leva uma cruzadinha?", "Iniciantes costumam levar de 3 a 5 minutos; quem joga sempre termina uma de 5 × 5 em mais ou menos um minuto."],
  ],
  related: ["how-to-do-a-crossword-puzzle", "hard-hangman-words", "word-ladder-tips"],
};

export default article;
