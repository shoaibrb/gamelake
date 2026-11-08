import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "missionaries-and-cannibals-solution",
  slug: "missionarios-e-canibais-solucao",
  game: "rivercrossing",
  title: "Missionários e canibais: a solução em 11 travessias, passo a passo",
  seoTitle: "Missionários e canibais: solução em 11 passos | GameLake",
  description:
    "A solução de missionários e canibais em 11 travessias, passo a passo e com imagens. Veja também o enigma da raposa, da galinha e do milho e versões com barcos maiores.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "No enigma clássico, **três missionários e três canibais** precisam atravessar um rio em um **barco que leva duas pessoas**. Os canibais **nunca podem ser mais que os missionários** em uma margem onde haja pelo menos um missionário. A solução mais curta tem **11 travessias**: mande dois canibais, traga um de volta, mande dois canibais de novo, traga um de volta, depois mande dois missionários, traga de volta um de cada, e assim por diante. A lista completa, com uma imagem de cada travessia, está logo abaixo.",
  sections: [
    {
      heading: "O enigma e a sua única regra",
      blocks: [
        {
          type: "p",
          text: "Três missionários e três canibais estão em uma margem de um rio. Há um só barco, e ele leva **no máximo duas pessoas**. Alguém precisa remar, então o barco nunca atravessa vazio. O objetivo é levar os seis para a outra margem.",
        },
        {
          type: "p",
          text: "A regra: **se os canibais forem mais que os missionários em uma margem, os missionários dali são comidos**. Uma margem sem missionários é sempre segura, e o barco em si também, enquanto navega. Essa única regra é o que deixa o enigma difícil, porque os momentos perigosos acontecem nas *margens*, depois que o barco parte.",
        },
        {
          type: "p",
          text: "As imagens abaixo usam o mesmo enigma na versão mais simpática, a que você joga em [Travessia do Rio](/pt/jogos/travessia-do-rio/): **as galinhas são os missionários e as raposas são os canibais**. As raposas nunca podem ser mais que as galinhas em uma margem que tenha galinhas.",
        },
      ],
    },
    {
      heading: "A solução, travessia por travessia",
      blocks: [
        {
          type: "p",
          text: "Cada linha mostra quem está em cada margem enquanto o barco navega, quem está no barco e para que lado ele vai. São 11 travessias. As seis primeiras estão aqui:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Margem de partida",
            safe: "Outra margem",
            rows: [
              { l: [3, 1, 0], r: [0, 0, 0], load: [0, 2, 0], dir: "r" },
              { l: [3, 1, 0], r: [0, 1, 0], load: [0, 1, 0], dir: "l" },
              { l: [3, 0, 0], r: [0, 1, 0], load: [0, 2, 0], dir: "r" },
              { l: [3, 0, 0], r: [0, 2, 0], load: [0, 1, 0], dir: "l" },
              { l: [1, 1, 0], r: [0, 2, 0], load: [2, 0, 0], dir: "r", ring: "lime" },
              { l: [1, 1, 0], r: [1, 1, 0], load: [1, 1, 0], dir: "l", ring: "lime" },
            ],
          },
          alt: "Seis linhas, uma por travessia. Linha 1: três galinhas e uma raposa na margem de partida, duas raposas no barco indo para a direita. Linha 2: uma raposa na outra margem volta sozinha, uma raposa no barco indo para a esquerda. Linha 3: duas raposas vão de novo para a direita. Linha 4: uma raposa volta para a esquerda. Linha 5: duas galinhas vão para a direita, destacadas em verde-limão. Linha 6: uma galinha e uma raposa voltam juntas para a esquerda, destacadas em verde-limão.",
          caption: "Travessias 1 a 6: as raposas vão primeiro, depois as galinhas vão atrás, e então uma galinha e uma raposa voltam juntas.",
        },
        {
          type: "p",
          text: "E as cinco últimas. Depois da travessia 11, todos estão na outra margem:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Margem de partida",
            safe: "Outra margem",
            rows: [
              { l: [0, 2, 0], r: [1, 1, 0], load: [2, 0, 0], dir: "r" },
              { l: [0, 2, 0], r: [3, 0, 0], load: [0, 1, 0], dir: "l" },
              { l: [0, 1, 0], r: [3, 0, 0], load: [0, 2, 0], dir: "r" },
              { l: [0, 1, 0], r: [3, 1, 0], load: [0, 1, 0], dir: "l" },
              { l: [0, 0, 0], r: [3, 1, 0], load: [0, 2, 0], dir: "r" },
              { l: [0, 0, 0], r: [3, 3, 0], load: [0, 0, 0], ring: "lime" },
            ],
          },
          alt: "Seis linhas. Linha 1: duas galinhas vão para a direita. Linha 2: uma raposa volta para a esquerda. Linha 3: duas raposas vão para a direita. Linha 4: uma raposa volta para a esquerda. Linha 5: as duas últimas raposas vão para a direita. Linha 6: as três galinhas e as três raposas estão na outra margem, destacadas em verde-limão.",
          caption: "Travessias 7 a 11, e o enigma resolvido.",
        },
        {
          type: "p",
          text: "A mesma solução em forma de lista (M = missionário, C = canibal):",
        },
        {
          type: "ol",
          items: [
            "Dois **C** atravessam para a outra margem.",
            "Um **C** volta remando.",
            "Dois **C** atravessam de novo. Os três canibais já estão na outra margem.",
            "Um **C** volta remando.",
            "Dois **M** atravessam. Na outra margem há agora dois missionários e dois canibais; na margem de partida, um de cada.",
            "Um **M** e um **C** voltam juntos.",
            "Dois **M** atravessam. Os três missionários já estão na outra margem, e na margem de partida ficam dois canibais.",
            "Um **C** volta remando.",
            "Dois **C** atravessam.",
            "Um **C** volta remando.",
            "Os dois últimos **C** atravessam. Todos estão do outro lado.",
          ],
        },
        {
          type: "tip",
          text: "11 é o **mínimo possível** de travessias. Existem quatro soluções diferentes com 11 travessias (duas delas começam mandando um missionário e um canibal juntos), mas nenhuma é mais curta, e as estrelas de Travessia do Rio comparam as suas travessias com esse par.",
        },
      ],
    },
    {
      heading: "Como pensar no problema",
      blocks: [
        {
          type: "p",
          text: "Quase todo erro neste enigma vem de olhar só para o barco. Confira **as duas margens depois de cada travessia**, a que o barco acabou de deixar e a que ele acabou de alcançar.",
        },
        {
          type: "ul",
          items: [
            "**Levar os canibais primeiro é seguro**, porque uma margem sem missionários aguenta qualquer número de canibais. Por isso a solução começa com três travessias de canibais.",
            "**A troca no meio é o coração do enigma.** A travessia 6 traz de volta um missionário e um canibal juntos, para que nenhuma margem fique com os canibais na frente.",
            "**Trazer alguém de volta não é erro.** Toda solução tem travessias de volta. Elas servem para manter as duas margens seguras, não para avançar.",
            "**Travou? Desfaça.** Conte os animais de cada margem. Se são as raposas que estão na frente em uma margem com galinhas, volte uma travessia e tente outra dupla.",
          ],
        },
      ],
    },
    {
      heading: "Outras versões do enigma",
      blocks: [
        {
          type: "h3",
          text: "A raposa, a galinha e o milho",
        },
        {
          type: "p",
          text: "Um enigma mais antigo, com o mesmo formato: um fazendeiro precisa levar **uma raposa, uma galinha e um saco de milho** para o outro lado de um rio, em um barco que leva o fazendeiro e **um** passageiro. Sozinhas, a raposa come a galinha e a galinha come o milho. São **7 travessias**: a galinha vai, volta sozinho, o milho vai, **a galinha volta**, a raposa vai, volta sozinho, a galinha vai.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Margem de partida",
            safe: "Outra margem",
            rows: [
              { l: [0, 1, 1], r: [0, 0, 0], load: [1, 0, 0], dir: "r" },
              { l: [0, 1, 1], r: [1, 0, 0], load: [0, 0, 0], dir: "l" },
              { l: [0, 1, 0], r: [1, 0, 0], load: [0, 0, 1], dir: "r" },
              { l: [0, 1, 0], r: [0, 0, 1], load: [1, 0, 0], dir: "l", ring: "lime" },
              { l: [1, 0, 0], r: [0, 0, 1], load: [0, 1, 0], dir: "r" },
              { l: [1, 0, 0], r: [0, 1, 1], load: [0, 0, 0], dir: "l" },
              { l: [0, 0, 0], r: [0, 1, 1], load: [1, 0, 0], dir: "r" },
              { l: [0, 0, 0], r: [1, 1, 1], load: [0, 0, 0] },
            ],
          },
          alt: "Oito linhas. A galinha atravessa primeiro, o fazendeiro volta sozinho, o milho atravessa, a galinha é trazida de volta (destacada em verde-limão), a raposa atravessa, o fazendeiro volta sozinho e a galinha atravessa por último. Na última linha, a raposa, a galinha e o milho estão todos na outra margem.",
          caption: "Raposa, galinha e milho: trazer a galinha de volta na travessia 4 é o truque.",
        },
        {
          type: "h3",
          text: "Grupos maiores pedem barcos maiores",
        },
        {
          type: "p",
          text: "Com **dois pares** e um barco de duas vagas, o enigma tem só 5 travessias. Com **três pares**, são 11. Com **quatro pares ou mais** e um barco de duas vagas, **não existe solução**: por isso as fases mais difíceis dão um barco maior. Quatro pares pedem um barco para três (9 travessias), cinco pares um barco para três (11), seis pares um barco para quatro (9).",
        },
        {
          type: "table",
          head: ["Pares", "Vagas no barco", "Mínimo de travessias"],
          rows: [
            ["2", "2", "5"],
            ["3", "2", "11"],
            ["4", "2", "Sem solução"],
            ["4", "3", "9"],
            ["5", "3", "11"],
            ["6", "4", "9"],
          ],
          caption: "Mínimo de travessias na regra clássica (os canibais não podem ser mais que os missionários em uma margem com missionários).",
        },
      ],
    },
    {
      heading: "Tente você mesmo",
      blocks: [
        {
          type: "p",
          text: "[Travessia do Rio](/pt/jogos/travessia-do-rio/) tem sete fases, do fazendeiro e da raposa até seis pares, um rio diário igual para todos e um botão **Me ensina** que mostra a próxima travessia quando você trava. Três estrelas significam igualar o mínimo de travessias acima.",
        },
      ],
    },
  ],
  faq: [
    [
      "Qual é a solução do enigma dos missionários e canibais?",
      "Onze travessias: dois canibais vão, um volta, dois canibais vão, um volta, dois missionários vão, um missionário e um canibal voltam, dois missionários vão, um canibal volta, dois canibais vão, um volta, dois canibais vão. Todas as travessias aparecem com imagens acima.",
    ],
    [
      "Qual é o número mínimo de travessias?",
      "Onze, para três missionários, três canibais e um barco que leva duas pessoas. Nenhuma solução é mais curta.",
    ],
    [
      "Por que os canibais não podem ser mais que os missionários?",
      "Essa é a regra do enigma: em qualquer margem com pelo menos um missionário, os canibais não podem ser mais que os missionários, ou os missionários são comidos. Uma margem sem missionários é sempre segura.",
    ],
    [
      "O barco pode atravessar sem ninguém?",
      "No enigma clássico, não. Alguém precisa remar, então toda travessia leva uma ou duas pessoas. Na versão do fazendeiro, ele rema e pode atravessar sozinho.",
    ],
    [
      "Existe solução com quatro missionários e quatro canibais?",
      "Não com um barco de duas vagas. Com quatro pares o barco precisa levar três, e a solução mais curta tem 9 travessias.",
    ],
    [
      "Quantas travessias tem o enigma da raposa, da galinha e do milho?",
      "Sete: leve a galinha, volte sozinho, leve o milho, traga a galinha de volta, leve a raposa, volte sozinho e leve a galinha de novo.",
    ],
    [
      "Dá para jogar online de graça?",
      "Dá. Travessia do Rio no GameLake é grátis no navegador, com sete fases, um rio diário e um botão Me ensina. Sem download e sem cadastro.",
    ],
  ],
  related: ["how-to-play-water-sort-puzzle", "how-to-solve-nonograms", "how-to-win-minesweeper"],
};

export default article;
