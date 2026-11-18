import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "word-hive-tips",
  "slug": "colmeia-de-palavras-dicas",
  "game": "wordhive",
  "title": "Dicas da Colmeia de Palavras: ache mais palavras e chegue a Rainha",
  "seoTitle": "Colmeia de Palavras: dicas para achar palavras | GameLake",
  "description": "Dicas para jogos de colmeia de letras: comece pelo pangrama, use terminações, plurais e letras dobradas, embaralhe sempre e chegue a Rainha.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Para achar mais palavras numa colmeia, **procure primeiro o pangrama** (é o que vale mais), depois **acrescente terminações** como -EM, -EMOS e -ES às palavras que você já tem, **repita letras** (ESSE, MEME) e **toque em Embaralhar** quando travar. Vá **letra por letra**: tente todas as palavras que começam com cada uma das sete letras.",
  "sections": [
    {
      "heading": "Como o jogo funciona",
      "blocks": [
        {
          "type": "p",
          "text": "Você recebe sete letras num favo. Toda palavra precisa ter **4 letras ou mais** e usar a **letra do meio**; as letras podem se repetir. Palavras de 4 letras valem 1 ponto, as maiores 1 ponto por letra, e um **pangrama** (as sete letras) soma mais 7."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "EAFMOSZ"
          },
          "alt": "Um favo de sete letras: E no centro dourado e A, F, M, O, S e Z em volta.",
          "caption": "Toda palavra precisa da letra dourada do meio, o E."
        }
      ]
    },
    {
      "heading": "1. Ache primeiro o pangrama",
      "blocks": [
        {
          "type": "p",
          "text": "O pangrama é a palavra que vale mais, e encontrá-lo mostra quais combinações de letras funcionam. Aqui é **FAZEMOS**. Veja [o que é um pangrama](/pt/guias/pangrama/) para mais jeitos de enxergá-lo."
        }
      ]
    },
    {
      "heading": "2. Monte famílias de palavras",
      "blocks": [
        {
          "type": "p",
          "text": "Quando tiver uma palavra, tente as parentes. De **FAZE**: FAZEM, FAZEMOS. De **MESA**: MESAS. De **MESMO**: MESMOS. Só valem palavras de verdade, então teste e veja."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "EAFMOSZ",
            "word": "FOSSEMOS"
          },
          "alt": "O favo com FOSSEMOS embaixo; F, O, S, E, M acesas e A e Z apagadas.",
          "caption": "FOSSEMOS: 8 pontos, FOSSE mais uma terminação."
        }
      ]
    },
    {
      "heading": "3. Terminações e letras repetidas",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Terminações com as letras que você tem: **-EM, -EMOS, -ES, -S** (se essas letras estiverem na colmeia).",
            "**Letras repetidas** valem: ESSE, ESSA, MESSE, MEME.",
            "Palavras curtas também contam: as de quatro letras vão somando."
          ]
        },
        {
          "type": "tip",
          "text": "Nem precisa anotar: fale em voz alta os pares de letras (FA, ZE, MO, SE) e coloque vogais em volta."
        }
      ]
    },
    {
      "heading": "4. Vá letra por letra",
      "blocks": [
        {
          "type": "p",
          "text": "Pegue cada letra de fora e pergunte “o que começa com ela e usa E?”: **F**: FOME, FASE, FAZEM. **M**: MESA, MESMO, MEME. **S**: SOME, SESAMO. **A**: AMES, AMASSE. **O**: OSMOSE. Um método vale mais que esperar a inspiração."
        }
      ]
    },
    {
      "heading": "5. Embaralhe e peça uma dica",
      "blocks": [
        {
          "type": "p",
          "text": "**Embaralhar** troca as letras de fora de lugar, e os novos vizinhos sugerem palavras novas. Se ainda travar, **Me ensina** na [Colmeia de Palavras](/pt/jogos/colmeia-de-palavras/) mostra como começa e quantas letras tem uma palavra que você ainda não achou."
        },
        {
          "type": "p",
          "text": "Os níveis vão de **Chegando**, Operária, Caçadora de néctar, Construtora, Produtora de mel, **Abelha operária** (a rodada conta como feita), Heroína da colmeia até **Rainha da colmeia** (todas as palavras)."
        }
      ]
    }
  ],
  "faq": [
    [
      "A Colmeia de Palavras é igual ao Spelling Bee?",
      "Funciona do mesmo jeito que o Spelling Bee do New York Times (sete letras, uma letra central obrigatória, pangramas), com listas de palavras em português e níveis próprios do GameLake. É grátis e tem uma colmeia nova todo dia."
    ],
    [
      "Dá para repetir letras?",
      "Sim. Qualquer letra pode ser usada quantas vezes quiser, desde que toda palavra use a letra do meio."
    ],
    [
      "Por que minha palavra não foi aceita?",
      "Ela pode ter menos de 4 letras, não usar a letra do meio ou não estar na lista: nomes próprios, palavrões e palavras muito raras ficam de fora."
    ],
    [
      "Quantas palavras tem cada colmeia?",
      "Normalmente de 20 a 50, com pelo menos um pangrama."
    ]
  ],
  "related": [
    "what-is-a-pangram",
    "how-to-unscramble-words",
    "word-ladder-tips"
  ]
};

export default article;
