import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-by-number",
  slug: "como-pintar-por-numeros",
  game: "colorbynumber",
  title: "Como pintar por números: regras e dicas",
  seoTitle: "Como pintar por números: regras | GameLake",
  description: "Como funciona o jogo de pintar por números: escolher uma cor, pintar os quadrados numerados, arrastar, dar zoom, o desenho do dia e pintar com amigos.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "No pintar por números, cada quadrado do desenho tem um **número**, e cada número é uma **cor** da lista. Escolha uma cor e pinte **todos os quadrados com o número dela**: toque um de cada vez ou **arraste por uma área** para preencher de uma vez. Só os quadrados com o número certo recebem a cor, então você não estraga o desenho. Quando todos estão pintados, o desenho está pronto.",
  sections: [
    {
      "heading": "O objetivo: cada quadrado na sua cor",
      "blocks": [
        {
          "type": "p",
          "text": "Um desenho de pintar por números começa como uma grade de quadrados claros, cada um com um numerozinho. A lista de cores ao lado (ou embaixo) diz qual cor é cada número. Pinte todos e o desenho aparece: um balão, um farol ao entardecer, um gato dormindo e mais 22, todos desenhados para o GameLake."
        },
        {
          "type": "ul",
          "items": [
            "Os desenhos têm **três tamanhos**: Fácil tem 20 × 20 quadrados, Normal 32 × 32 e Difícil 48 × 48.",
            "O mesmo desenho é igual em todos os tamanhos; quanto maior, mais detalhes (e mais tempo).",
            "Seu progresso **fica salvo em cada desenho**, então dá para parar no meio e voltar depois.",
            "[Jogue o jogo de pintar](/pt/jogos/jogo-de-pintar/) grátis, sem baixar nada."
          ]
        }
      ]
    },
    {
      "heading": "Como pintar",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Escolha uma cor.** Os quadrados dela ganham um tom suave para você achá-los de relance.",
            "**Toque num quadrado** com esse número para pintar. Se tocar outro número, o jogo diz qual é o número daquele quadrado.",
            "**Arraste** por linhas e áreas: uma passada pinta todos os quadrados certos sob o dedo e pula os outros.",
            "Quando uma cor termina, **a próxima é escolhida** para você."
          ]
        }
      ]
    },
    {
      "heading": "Zoom nos desenhos grandes",
      "blocks": [
        {
          "type": "p",
          "text": "No celular, faça pinça com dois dedos para dar zoom e deslize com dois dedos para mover. No computador, gire a roda do mouse para dar zoom onde está o ponteiro, arraste com o botão direito para mover ou aperte + e - (0 mostra o desenho inteiro). Os números aparecem assim que os quadrados ficam grandes o bastante para ler. As teclas 1 a 9 escolhem cores."
        }
      ]
    },
    {
      "heading": "Dicas",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Comece pelas cores grandes.** Fundos como céu e grama vão rápido com passadas longas e fazem o desenho aparecer cedo.",
            "**Termine uma cor antes de trocar.** O número ao lado de cada cor mostra quantos quadrados faltam.",
            "**Perdeu um quadrado?** Toque no Hops: ele aponta o quadrado mais próximo da sua cor e o traz para a tela. (Um desenho terminado com a ajuda dele não entra no ranking.)",
            "**Tente o Difícil no computador** ou com zoom no celular: 2.304 quadrados fazem os desenhos mais detalhados."
          ]
        }
      ]
    },
    {
      "heading": "O desenho do dia e pintar juntos",
      "blocks": [
        {
          "type": "p",
          "text": "Todo dia todos recebem o mesmo desenho no tamanho Normal, e terminá-lo mantém sua sequência diária. Com Pintar juntos, até quatro pessoas pintam o mesmo desenho ao mesmo tempo, cada uma no seu celular ou computador: mande o link, escolha as cores e veja os cursores dos outros se movendo. O Hops pinta em qualquer lugar vazio."
        }
      ]
    }
  ],
  related: ["how-to-play-categories-game"],
  faq: [["Posso pintar um quadrado com a cor errada?", "Não. Cada quadrado só aceita a cor do próprio número, então o desenho sempre fica certo."], ["Quanto tempo leva um desenho?", "Um desenho de 20 × 20 leva alguns minutos; um de 48 × 48 pode levar meia hora ou mais. O relógio só corre enquanto você pinta."], ["O jogo de pintar por números é grátis?", "Sim. Os 25 desenhos nos três tamanhos são grátis, sem conta e sem baixar nada."], ["Dá para jogar com amigos?", "Sim. Escolha Pintar juntos no cartão inicial, mande o link e até quatro pessoas pintam o mesmo desenho juntas."]],
};

export default article;
