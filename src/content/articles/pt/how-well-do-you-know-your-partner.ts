import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-well-do-you-know-your-partner",
  slug: "o-quanto-voce-conhece-seu-par",
  game: "thisorthat",
  title: "O quanto você conhece seu par? Um jogo grátis para descobrir",
  seoTitle: "O quanto você conhece seu par? Jogo grátis | GameLake",
  description:
    "Teste o quanto você conhece seu par com um jogo grátis para dois: escolha, adivinhe as respostas do outro e veja a pontuação. Com 12 perguntas para testar.",
  published: "2026-11-07",
  updated: "2026-11-07",
  answer:
    "Para descobrir **o quanto você conhece seu par**, façam perguntas com duas respostas e adivinhem qual o outro vai escolher. No [Isto ou Aquilo do GameLake](/pt/jogos/isto-ou-aquilo/) os dois escolhem, os dois adivinham e vocês veem a pontuação no final, sem conta e sem download. Joguem em um só celular ou online, mesmo à distância.",
  sections: [
    {
      heading: "Como o jogo funciona",
      blocks: [
        {
          type: "ol",
          items: [
            "Cada rodada mostra uma pergunta com duas respostas, por exemplo **Doce ou salgado?**",
            "Você escolhe a que **você** mais gosta. Sua escolha fica em segredo.",
            "Depois você adivinha qual **seu par** escolheu.",
            "As duas escolhas aparecem juntas. Cada palpite certo vale um ponto para quem adivinhou.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "thisorthat", a: { pic: "candy", text: "Doce" }, b: { pic: "pretzel", text: "Salgado" }, chips: [["Você: palpite"], ["Seu par: escolha"]], ring: ["b"], note: "Você acertou: +1" },
          alt: "Duas cartas de resposta, Doce e Salgado. Salgado está destacado porque seu par escolheu essa opção e você acertou o palpite.",
          caption: "Você palpitou Salgado e seu par escolheu Salgado. Um ponto para você.",
        },
        {
          type: "p",
          text: "Oito rodadas levam cerca de cinco minutos. Cada rodada também mostra se vocês escolheram **a mesma coisa**, o que é outro tipo de pontuação.",
        },
      ],
    },
    {
      heading: "O que sua pontuação significa",
      blocks: [
        {
          type: "table",
          head: ["Pontuação", "O que ela diz"],
          rows: [
            ["Quase tudo certo", "Vocês completam as frases um do outro. Continuem jogando: são 100 perguntas e Os 5 de hoje muda a cada dia."],
            ["Mais da metade", "Vocês se conhecem bem, e algumas respostas surpreenderam. Ótimo assunto para o jantar."],
            ["Menos da metade", "Muito a descobrir, o que é ótimo. Escolham a resposta que mais surpreendeu e perguntem sobre ela."],
          ],
          caption: "Neste jogo não existe reprovação: o Hops sempre aponta algo que vale uma conversa.",
        },
        {
          type: "tip",
          text: "Não use a pontuação para provar nada. O resultado mais útil é um palpite errado, porque ele mostra algo que você não sabia.",
        },
      ],
    },
    {
      heading: "12 perguntas para experimentar",
      blocks: [
        {
          type: "p",
          text: "Algumas perguntas dos cinco pacotes do jogo (dia a dia, noite a dois, viagens, comida e sonhos). O conjunto completo está na nossa lista de [100 perguntas de Isto ou Aquilo](/pt/guias/perguntas-isto-ou-aquilo/).",
        },
        {
          type: "ul",
          items: [
            "Chá **ou** café?",
            "Acordar cedo **ou** virar a noite?",
            "Planejar tudo **ou** deixar rolar?",
            "Um bilhete escrito à mão **ou** uma mensagem de voz?",
            "Uma festa-surpresa **ou** uma comemoração tranquila?",
            "Jantar fora **ou** cozinhar juntos?",
            "Céu estrelado **ou** luzes da cidade?",
            "Uma semana na praia **ou** uma semana numa cidade grande?",
            "Viajar de trem **ou** de avião?",
            "Pizza **ou** hambúrguer?",
            "Doce **ou** salgado?",
            "Poder voar **ou** ficar invisível?",
          ],
        },
      ],
    },
    {
      heading: "Joguem juntos, onde estiverem",
      blocks: [
        {
          type: "p",
          text: "No mesmo sofá, escolha **Mesmo celular** e passe o aparelho uma vez por rodada. Longe um do outro, escolha **Online**, toque em Jogar com um amigo e mande o link para seu par. Nos dois casos, vocês também podem experimentar **Os 5 de hoje**. Para mais ideias, veja [jogos para casais](/pt/jogos-para-casais/) e [jogos de cartas para casais](/pt/guias/jogos-de-cartas-para-casais/).",
        },
      ],
    },
  ],
  faq: [
    ["Como posso testar o quanto conheço meu par?", "Façam perguntas com duas respostas e adivinhem a escolha do outro. O Isto ou Aquilo do GameLake faz isso por vocês: os dois escolhem, os dois adivinham e vocês veem a pontuação no final."],
    ["Existe um jogo grátis para saber o quanto você conhece seu par?", "Existe. O Isto ou Aquilo do GameLake é grátis, não precisa de download nem de conta, e funciona em um só celular ou online com um link."],
    ["Quais são boas perguntas para saber o quanto você conhece seu par?", "Funcionam melhor perguntas com duas respostas próximas, como doce ou salgado, trem ou avião, planejar tudo ou deixar rolar, uma festa-surpresa ou uma comemoração tranquila."],
    ["Dá para jogar o quanto você me conhece à distância?", "Dá. Escolha Online, toque em Jogar com um amigo e mande o link. Os dois jogadores escolhem e adivinham em suas próprias telas, e as respostas aparecem ao mesmo tempo."],
    ["Qual é uma boa pontuação?", "Qualquer pontuação serve. Uma pontuação alta significa que vocês se conhecem bem; uma baixa, que há muito para conversar. O jogo nunca trata um resultado como derrota."],
  ],
  related: ["this-or-that-questions", "this-or-that-questions-for-couples", "card-games-for-couples"],
};

export default article;
