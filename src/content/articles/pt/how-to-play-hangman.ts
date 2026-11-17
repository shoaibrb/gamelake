import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-hangman",
  slug: "como-jogar-forca",
  game: "hangman",
  title: "Como jogar forca (e ganhar mais vezes)",
  seoTitle: "Como jogar forca: regras e dicas | GameLake",
  description: "Regras do jogo da forca em palavras simples: como montar a palavra, como funcionam os acertos e os erros, e a ordem de letras e os truques para ganhar.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jogar forca, um jogador pensa numa **palavra secreta** e desenha **um traço para cada letra**. O outro chuta **uma letra de cada vez**: se ela está na palavra, é escrita em todos os espaços onde aparece; se não está, ganha **um traço no desenho do enforcado**. Vence quem descobrir a palavra antes de o desenho ficar pronto. Em português, comece pelo **A e pelo E**, depois **O e I**, e então consoantes comuns como **S, R, M e N**.",
  sections: [
    {
      heading: "As regras",
      blocks: [
        {
          type: "ol",
          items: [
            "Quem escolhe pensa numa palavra e desenha um traço (_) para cada letra. Dizer o **tema** (um animal, uma comida) deixa o jogo mais justo.",
            "Quem adivinha chuta uma letra.",
            "Se a letra está na palavra, ela é escrita em **todos** os espaços onde aparece.",
            "Se não está, desenha-se a próxima parte do boneco e a letra é anotada ao lado para ninguém chutar de novo.",
            "Quem adivinha pode chutar a palavra inteira a qualquer momento. Uma palavra errada normalmente conta como um erro.",
            "Quem adivinha vence se completar a palavra; quem escolheu vence se o desenho terminar antes.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "AOES", used: [2, 3], slots: "_A_O", theme: "Animal" },
          alt: "Letras A, O, E e S, com o E e o S apagados como erros, acima do padrão _A_O de um animal.",
          caption: "Animal, 4 letras, dois erros: _A_O pode ser GATO, PATO ou RATO. Três palavras, e uma única letra decide: é aqui que o jogo fica tenso.",
        },
      ],
    },
    {
      heading: "Quantos erros você tem?",
      blocks: [{ type: "p", text: "Depende do detalhe do desenho. O boneco clássico permite **6 erros** (cabeça, corpo, dois braços e duas pernas); desenhando também a forca (base, poste, trave e corda), são 10. No [Jogo da Forca do GameLake](/pt/jogos/jogo-da-forca/) você tem **10 erros no Fácil, 7 no Normal e 5 no Difícil**." }],
    },
    {
      heading: "As melhores letras para começar",
      blocks: [
        {
          type: "table",
          head: ["Ordem", "Letras", "Por quê"],
          rows: [
            ["1.ª", "A, E", "As letras mais comuns do português."],
            ["2.ª", "O, I", "As vogais mostram rápido a forma da palavra."],
            ["3.ª", "S, R, M, N", "As consoantes mais comuns."],
            ["Depois", "D, U, T, C, L, P, G, B", "Meio da tabela: deixe o padrão decidir."],
            ["Por último", "J, Z, X, Q, K, W, Y, H, F, V", "Letras raras: só quando o padrão pedir."],
          ],
        },
        { type: "p", text: "**Fique de olho nos pares.** O Q quase sempre vem com U (QUEIJO, PARQUE), e LH, NH e CH são muito comuns no meio das palavras. No jogo, acentos e cedilha não contam: o Ã de MAMÃO se chuta com A e o Ç de AÇÚCAR com C." },
      ],
    },
    {
      heading: "Truques para ganhar na forca",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pense em padrões, não em letras.** Ao ver _A_O, liste as palavras que cabem (GATO, PATO, RATO, SAPO) e escolha a letra que melhor as separa.",
            "**Olhe as terminações.** -ÇÃO, -ADO, -INHO, -EIRO e -MENTE estão por toda parte; um acerto no C ou no D pode revelar um final inteiro.",
            "**Lembre dos pares.** QU, GU, LH, NH, CH, RR e SS aparecem o tempo todo.",
            "**Use o tema.** Em \"Aves\", _ _ R U _ A é quase com certeza CORUJA.",
            "**Chute a palavra quando tiver certeza.** Chutar cedo poupa erros para a próxima rodada.",
          ],
        },
        { type: "tip", text: "Travou no [Jogo da Forca do GameLake](/pt/jogos/jogo-da-forca/)? Toque em Me ensina e o Hops sugere a letra que aparece em mais palavras que ainda cabem no padrão: o mesmo truque dos melhores jogadores." },
      ],
    },
    {
      heading: "Variações para experimentar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Frases:** adivinhe um ditado em vez de uma palavra, mostrando os espaços. Veja as [palavras e frases para o jogo da forca](/pt/guias/palavras-para-jogo-da-forca/).",
            "**Modo difícil:** palavras curtas com letras raras. Teste as [palavras difíceis para a forca](/pt/guias/palavras-dificeis-forca/).",
            "**Times:** dois times chutam por turnos, cada um com seus próprios erros.",
            "**Palavra do dia:** o GameLake tem uma palavra compartilhada por dia, a mesma para todo mundo.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Como se joga forca?", "Um jogador escolhe uma palavra secreta e desenha um traço para cada letra. O outro chuta letras: as certas preenchem seus espaços e as erradas acrescentam uma parte ao desenho. É preciso descobrir a palavra antes de o desenho terminar."],
    ["Quantas chances você tem na forca?", "Normalmente 6 erros: cabeça, corpo, dois braços e duas pernas, ou mais se a forca também for desenhada. No GameLake são 10 no Fácil, 7 no Normal e 5 no Difícil. Acertos nunca contam contra você."],
    ["Qual é a melhor primeira letra na forca?", "Em português, A ou E: são as letras mais comuns. Depois tente O e I, e as consoantes S, R, M e N."],
    ["Qual é a palavra mais difícil na forca?", "Palavras curtas com letras raras e sem A nem E, como LUZ, KIWI, JUIZ ou CUSCUZ. Veja nossa lista de palavras difíceis para a forca."],
    ["Dá para chutar a palavra inteira na forca?", "Sim, a qualquer momento. Quase sempre uma palavra errada conta como um erro."],
    ["Posso jogar forca online com amigos?", "Sim. No Jogo da Forca do GameLake escolha 2 jogadores para dividir um aparelho, ou Online e Jogar com um amigo para mandar um link para 2 a 6 jogadores."],
  ],
  related: ["hard-hangman-words", "good-hangman-words", "how-to-play-word-ladder"],
};

export default article;
