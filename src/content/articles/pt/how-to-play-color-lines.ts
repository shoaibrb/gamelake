import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-lines",
  slug: "como-jogar-linhas-de-cores",
  game: "colorlines",
  title: "Como jogar Linhas de Cores: regras e dicas",
  seoTitle: "Como jogar Linhas de Cores: regras | GameLake",
  description: "Como jogar Linhas de Cores (Color Lines): mover bolas por caminhos livres, juntar cinco de uma cor, as três bolas novas, a pontuação e o desafio.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Em Linhas de Cores você move **uma bola por vez** para qualquer casa livre que ela alcance passando por **casas vazias** (para cima, para baixo, para a esquerda ou para a direita). Junte **cinco ou mais de uma cor** numa linha, coluna ou diagonal e elas **somem e pontuam**. Um movimento que não forma linha deixa entrar **três bolas novas**, e o jogo acaba quando o tabuleiro de 9 × 9 está **cheio**.",
  sections: [
    {
      "heading": "O tabuleiro e as bolas",
      "blocks": [
        {
          "type": "p",
          "text": "O jogo é num tabuleiro de 9 × 9 casas com algumas bolas de vidro espalhadas. Outras três esperam na fila de Próximas: você sempre sabe quais cores entram depois da sua jogada. Fácil joga com cinco cores, Normal com seis e Difícil com sete; com menos cores fica mais fácil completar linhas."
        },
        {
          "type": "ul",
          "items": [
            "Toque numa bola para levantá-la e depois numa casa vazia. A bola rola até lá pelo caminho mais curto.",
            "Ela só vai se **um caminho de casas vazias** ligar as duas. As bolas nunca pulam umas sobre as outras nem andam na diagonal.",
            "[Jogue Linhas de Cores](/pt/jogos/linhas-de-cores/) grátis, sem baixar nada."
          ]
        }
      ]
    },
    {
      "heading": "Fazer linhas e pontuar",
      "blocks": [
        {
          "type": "p",
          "text": "Cinco ou mais bolas de uma cor em linha reta somem de uma vez: na horizontal, na vertical ou em qualquer diagonal. Uma jogada que faz linha não traz bolas novas, então uma boa sequência de linhas mantém o tabuleiro livre."
        },
        {
          "type": "ul",
          "items": [
            "Cinco bolas: **10 pontos**. Seis: 12. Sete: 16. Oito: 22. Nove: 30.",
            "Uma **cruz** (duas linhas pela mesma bola) tira todas as bolas das duas linhas e conta como uma jogada grande.",
            "Se as bolas novas caírem formando uma linha de cinco, ela também some e conta para você."
          ]
        }
      ]
    },
    {
      "heading": "Dicas",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Deixe o meio livre.** Uma bola no centro alcança quase tudo; bolas amontoadas nos cantos ficam presas.",
            "**Monte várias linhas ao mesmo tempo.** Duas ou três linhas que precisam de uma ou duas bolas dão às bolas novas boas chances de ajudar.",
            "**Leia a fila de Próximas.** Se vem uma cor que você está juntando, deixe espaço para ela ao lado da sua linha.",
            "**Não feche seus caminhos.** Antes de mover, veja se as bolas de que vai precisar ainda conseguem sair.",
            "**Pergunte ao Hops.** Toque no rosto dele para ver uma boa jogada (a partida vira treino e fica fora dos rankings)."
          ]
        }
      ]
    },
    {
      "heading": "O tabuleiro do dia e o desafio",
      "blocks": [
        {
          "type": "p",
          "text": "O tabuleiro do dia é igual para todos a cada dia, no nível Normal, e você tem uma tentativa. No desafio, você e um amigo recebem a mesma semente, então as mesmas bolas chegam nos mesmos lugares. Cada um joga 75 movimentos, e vence a maior pontuação. Mande o link ou use a partida rápida."
        }
      ]
    }
  ],
  related: ["how-to-play-color-by-number"],
  faq: [["A bola pode andar na diagonal?", "Não. A bola passa por casas vazias para cima, para baixo, para a esquerda ou para a direita. As linhas que somem podem ser diagonais."], ["As bolas novas são colocadas para dificultar?", "Não. Elas caem em casas vazias ao acaso, pela semente da partida. Nunca olham como você joga."], ["Linhas de Cores é grátis?", "Sim. É grátis no celular e no computador, sem conta e sem baixar nada."], ["Qual é uma boa pontuação?", "No Normal, algumas centenas de pontos já é um bom jogo; passe de 700 para três estrelas. Fácil e Difícil têm marcas próprias."]],
};

export default article;
