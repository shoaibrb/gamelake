import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-categories-game",
  slug: "como-jogar-stop",
  game: "stop",
  title: "Como jogar Stop (Adedonha): regras e dicas",
  seoTitle: "Como jogar Stop (Adedonha): regras | GameLake",
  description: "Como jogar Stop, também chamado Adedonha ou Adedanha: a letra, os oito temas, gritar STOP, os pontos 10 e 5 e dicas para vencer.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "No Stop sai uma **letra** e cada jogador escreve **uma resposta por tema** começando com ela: um país, uma cidade, um animal, um nome e assim por diante. O primeiro a preencher **todos os temas** grita **STOP** e todos largam a caneta. Uma resposta que **ninguém mais deu vale 10**, uma resposta que **duas ou mais pessoas deram vale 5**, e uma vazia ou errada vale 0. Ganha quem tiver mais pontos depois de cinco letras.",
  sections: [
    {
      "heading": "O objetivo: uma palavra para cada tema",
      "blocks": [
        {
          "type": "p",
          "text": "Cada rodada tem uma letra e oito temas. Você precisa preencher os oito com respostas de verdade que começam com essa letra, mais rápido que os outros e com palavras em que ninguém pensou. O jogo tem vários nomes: Stop e Adedonha no Brasil, Stadt Land Fluss na Alemanha, Petit Bac na França, Nomi Cose Città na Itália e İsim Şehir na Turquia. O jogo de tabuleiro Scattergories nasceu da mesma ideia."
        },
        {
          "type": "ul",
          "items": [
            "Cada rodada sorteia **8 de 10 temas**: país, cidade, animal, fruta ou legume, nome, profissão, comida, roupa, objeto de casa e cor.",
            "Uma rodada dura até **90 segundos**. Quando alguém grita STOP, os outros têm **3 segundos** para terminar a palavra que estão escrevendo.",
            "Uma partida tem **5 letras** contra o Hops, e 3 ou 5 letras online.",
            "[Jogue Stop online](/pt/jogos/stop-online/) grátis, sem baixar nada."
          ]
        }
      ]
    },
    {
      "heading": "Gritar STOP",
      "blocks": [
        {
          "type": "p",
          "text": "Você só pode gritar STOP quando as oito respostas começam com a letra (aparece um sinal verde ao lado de cada uma). Gritar cedo é a maior arma do jogo: os outros perdem as respostas que ainda não tinham escrito. Se ninguém gritar STOP, as canetas param quando o tempo acaba."
        }
      ]
    },
    {
      "heading": "Os pontos",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**10 pontos**: uma resposta certa que ninguém mais deu.",
            "**5 pontos**: uma resposta certa que outra pessoa também deu (México e México).",
            "**0 pontos**: uma linha vazia, uma resposta com outra letra ou uma que a roda riscou.",
            "Acentos não importam (é vale como e), e maiúsculas também não."
          ]
        },
        {
          "type": "p",
          "text": "O Hops confere as respostas no caderno de palavras dele. Se você escrever uma resposta real que ele não conhece, toque em Vale: ela pontua, e essa partida fica marcada como treino para os rankings continuarem justos. Online, respostas que o caderno não conhece valem, a não ser que pelo menos metade dos outros jogadores as risque."
        }
      ]
    },
    {
      "heading": "Dicas para vencer",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Preencha primeiro as fáceis.** Nomes, países e animais saem rápido; deixe cores e objetos de casa para o fim.",
            "**Vá no diferente.** Uma resposta rara vale o dobro de uma comum. Se todo mundo escreve México no M, Malta vale o dobro.",
            "**Olhe a roda.** Quando alguém está perto de fechar as oito, escreva *alguma coisa* em cada linha em vez de caçar a palavra perfeita.",
            "**Tons e tipos contam.** Magenta e menta são cores; morsa e marmota são animais tanto quanto macaco.",
            "**Grite STOP assim que puder.** A não ser que esteja muito atrás, terminar primeiro tira pontos de todos os outros."
          ]
        }
      ]
    },
    {
      "heading": "Jogar online com amigos",
      "blocks": [
        {
          "type": "p",
          "text": "Toque em Online no cartão inicial, crie uma mesa e mande o link para os amigos. De 2 a 8 pessoas recebem a mesma letra, e ninguém vê as palavras dos outros até as canetas pararem. Aí todas as respostas aparecem lado a lado, para rir das repetidas e riscar as inventadas. O Hops ocupa qualquer lugar vazio."
        }
      ]
    }
  ],
  related: ["best-starting-words"],
  faq: [["Quantos jogadores podem jogar Stop?", "Quantos quiserem. Contra o Hops são você e ele; online, de 2 a 8 pessoas numa mesa."], ["Quais temas são usados?", "País, cidade, animal, fruta ou legume, nome, profissão, comida, roupa, objeto de casa e cor. Cada letra usa oito deles."], ["Quais letras saem?", "Só letras com que muitas palavras começam, para todos os temas terem resposta. Letras difíceis como K, Q, U, W, X, Y e Z ficam de fora."], ["Existe um Stop diário?", "Sim. Todo dia todos recebem a mesma letra e os mesmos temas, com 90 segundos para preencher sozinhos."]],
};

export default article;
