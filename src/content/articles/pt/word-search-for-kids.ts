import type { TranslatedArticle } from "../types";

/*
 * Localized, not just translated: the example grid is a real Portuguese Easy "Animais" puzzle
 * from GameLake's own generator (generate("pt", "easy", mulberry32(1), 1)).
 */
const article: TranslatedArticle = {
  source: "word-search-for-kids",
  slug: "caca-palavras-infantil",
  game: "wordsearch",
  title: "Caça-palavras infantil: dicas para pais e professores",
  seoTitle: "Caça-palavras infantil: dicas para pais e escola | GameLake",
  description:
    "Como usar o caça-palavras com crianças: o que elas treinam, qual nível serve para cada leitor, como ajudar sem dar a resposta e ideias para a sala de aula.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "O caça-palavras dá às crianças um treino sem pressão para **reconhecer letras**, perceber como as palavras são **escritas**, **procurar com atenção** e não desistir de uma tarefa. Escolha o jogo de acordo com a criança: comece com grades pequenas em que as palavras só vão na horizontal e na vertical, e depois acrescente diagonais e palavras de trás para frente conforme ela ganha confiança. Converse também sobre as palavras, para o jogo ajudar no vocabulário, e não só a combinar letras.",
  sections: [
    {
      heading: "O que as crianças treinam no caça-palavras",
      blocks: [
        {
          type: "ul",
          items: [
            "**Reconhecer letras.** Achar um G numa grade de letras é diferenciá-lo do C, do O e do Q, de novo e de novo.",
            "**Padrões de escrita.** Para achar uma palavra, a criança precisa guardar as letras em ordem e conferir uma por uma. Fazer isso com frequência deixa mais familiares os padrões comuns, como o LH, o NH, o CH ou o Ç.",
            "**Olhar com cuidado.** Varrer a grade linha por linha é um treino de procurar de forma organizada, em vez de olhar para todo lado.",
            "**Persistência.** A última palavra é sempre a mais difícil. Achá-la depois de alguns minutos procurando é uma pequena conquista de verdade.",
            "**Vocabulário,** se você acrescentar conversa. Uma lista temática (animais, tempo, frutas) é um ótimo motivo para falar sobre o que cada palavra significa.",
          ],
        },
        {
          type: "p",
          text: "Vale a pena ser sincero sobre os limites. Uma criança pode achar uma palavra combinando o formato das letras sem conseguir lê-la ou sem saber o que ela significa. O caça-palavras apoia o treino de leitura e escrita; ele não substitui ler junto, a alfabetização nem a escrita. As ideias abaixo são para tirar mais aprendizado de cada jogo.",
        },
      ],
    },
    {
      heading: "Escolhendo o nível certo",
      blocks: [
        {
          type: "p",
          text: "Escolha o nível pelo que a criança consegue fazer, e não só pela idade. Um jogo difícil demais vira frustração em poucos minutos; um um pouco fácil dá confiança.",
        },
        {
          type: "table",
          head: ["A criança está...", "Tente", "Por quê"],
          rows: [
            [
              "Ainda aprendendo as letras",
              "Fácil, jogado junto",
              "Grade pequena de 8×8, 6 palavras, só na horizontal e na vertical. Leia cada palavra em voz alta antes.",
            ],
            [
              "Lendo palavras curtas",
              "Fácil, sozinha",
              "As palavras vão no sentido em que ela lê (da esquerda para a direita, de cima para baixo).",
            ],
            [
              "Lendo com confiança",
              "Médio",
              "Grade de 10×10 com 8 palavras e diagonais. Um bom próximo passo.",
            ],
            [
              "Pronta para um desafio de verdade",
              "Difícil",
              "Grade de 12×12 com 11 palavras nas oito direções, inclusive de trás para frente.",
            ],
          ],
          caption: "Os três níveis do GameLake.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: [
              "GGHTAOLC",
              "OIMACACO",
              "LRLRCOPE",
              "FAEEALAL",
              "IFORVLNH",
              "NAVDATDO",
              "HRDCLAAE",
              "OAEROGMA",
            ],
            found: [
              ["1,2", "1,7"],
              ["0,1", "5,1"],
              ["0,0", "7,0"],
            ],
          },
          alt: "Um caça-palavras Fácil de 8 por 8 com o tema Animais. MACACO está destacado na horizontal, na segunda linha, e GIRAFA e GOLFINHO estão destacados na vertical. CAVALO, COELHO e PANDA ainda estão escondidos, também na vertical.",
          caption:
            "Um jogo Fácil de Animais: MACACO, GIRAFA e GOLFINHO achados; faltam CAVALO, COELHO e PANDA. No Fácil, as palavras só vão na horizontal ou na vertical.",
        },
      ],
    },
    {
      heading: "Como ajudar sem dar a resposta",
      blocks: [
        {
          type: "p",
          text: "O objetivo é a criança achar sozinha. Dê o menor empurrãozinho que faça ela voltar a andar:",
        },
        {
          type: "ol",
          items: [
            "**Diga a palavra e soletrem juntos.** \"Coelho: C, O, E, L, H, O.\" Muitas crianças travam porque estão procurando as letras erradas.",
            "**Aponte uma pista na palavra.** \"Coelho tem um L e um H juntinhos. Você consegue achar um L do lado de um H?\"",
            "**Diminua a área.** \"Ela está em algum lugar na metade da direita.\" Depois: \"Está nesta coluna.\"",
            "**Mostre a primeira letra** como último passo. No GameLake o botão **Dica** faz exatamente isso: ele marca a primeira letra de uma palavra que ainda não foi achada. São três por jogo.",
          ],
        },
        {
          type: "tip",
          text: "Na tela de toque, mostre às crianças menores o jeito de tocar: toque na primeira letra e depois na última. É mais fácil para dedinhos pequenos do que arrastar por cima da palavra.",
        },
      ],
    },
    {
      heading: "Ideias para a sala de aula",
      blocks: [
        {
          type: "ul",
          items: [
            "**Aquecimento ou tarefa para quem termina antes.** Um jogo leva poucos minutos, não precisa de explicação depois da primeira vez e é silencioso.",
            "**Leia a lista primeiro.** Antes de procurar, leiam todas as palavras em voz alta com a turma e conversem sobre as que forem novas.",
            "**Continue na escrita.** Peça aos alunos para escrever uma frase usando três das palavras que acharam, ou para separar as palavras pelo número de letras ou de sílabas.",
            "**Duplas.** Uma criança acha, a outra confere a escrita letra por letra, e depois trocam.",
            "**Faça o seu.** Deixe os alunos montarem um caça-palavras em papel quadriculado para um colega usando as palavras de ortografia da semana. Escrever as palavras na grade já é um bom treino de ortografia.",
            "**Quem aprende outra língua.** O caça-palavras do GameLake existe em inglês, espanhol, português, turco, francês e alemão, cada um com as suas próprias listas de palavras, então a mesma atividade funciona numa aula de língua estrangeira.",
          ],
        },
      ],
    },
    {
      heading: "Ideias para casa",
      blocks: [
        {
          type: "ul",
          items: [
            "**Façam o primeiro jogo juntos,** revezando para achar cada palavra, e depois deixe a criança tentar um sozinha.",
            "**Transforme num pequeno hábito diário.** O GameLake tem um jogo Diário, igual para todo mundo, que muda à meia-noite, então dá para compartilhar com um irmão ou com os avós.",
            "**Converse sobre o tema.** Depois de um jogo de Animais, pergunte qual animal ela mais gostaria de ver, ou qual é o maior.",
            "**Elogie o esforço, não a velocidade.** \"Você continuou procurando até achar a última\" significa mais para uma criança pequena do que um tempo.",
          ],
        },
      ],
    },
    {
      heading: "Curto e bom para a tela",
      blocks: [
        {
          type: "p",
          text: "Um jogo Fácil normalmente leva poucos minutos, o que combina com sessões curtas. O caça-palavras do GameLake roda no navegador, sem download e sem conta. Os temas incluem vida no lago, animais, frutas, o tempo, esportes e coisas de casa, e cada jogo é montado na hora, então sempre tem um novo.",
        },
        {
          type: "p",
          text: "Para crianças maiores que querem ficar mais rápidas, compartilhe o nosso guia de [como achar palavras no caça-palavras mais rápido](/pt/guias/como-achar-palavras-no-caca-palavras/).",
        },
      ],
    },
  ],
  faq: [
    [
      "O caça-palavras é bom para as crianças?",
      "É um jeito útil e sem pressão de treinar o reconhecimento das letras, os padrões de escrita, a procura atenta e a persistência. Funciona melhor junto com a leitura e a conversa sobre as palavras, e não no lugar delas.",
    ],
    [
      "Para que idade é o caça-palavras?",
      "Depende mais da leitura da criança do que da idade. Crianças que conhecem as letras conseguem fazer um jogo fácil, na horizontal e na vertical, com ajuda; leitores confiantes podem passar para as diagonais e as palavras de trás para frente.",
    ],
    [
      "O caça-palavras ajuda na ortografia?",
      "Ele treina guardar as letras de uma palavra em ordem e conferir uma por uma, o que pode deixar os padrões de escrita mais familiares. Escrever as palavras depois reforça isso.",
    ],
    [
      "Como deixar um caça-palavras mais fácil para uma criança?",
      "Escolha uma grade pequena com palavras só na horizontal e na vertical, leia as palavras em voz alta antes e dê pistas pequenas, como a região ou a primeira letra.",
    ],
    [
      "O caça-palavras do GameLake é grátis?",
      "É. É grátis no navegador, sem download e sem conta, em seis idiomas, com um jogo Diário novo todo dia.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "how-to-do-a-crossword-puzzle",
    "how-to-do-a-jigsaw-puzzle-faster",
  ],
};

export default article;
