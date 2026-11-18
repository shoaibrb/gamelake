import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-pangram",
  "slug": "pangrama",
  "game": "wordhive",
  "title": "O que é um pangrama? Exemplos e pangramas em jogos de palavras",
  "seoTitle": "O que é um pangrama? Significado e exemplos | GameLake",
  "description": "Pangrama é uma frase que usa todas as letras do alfabeto. Exemplos famosos em português e o que é um pangrama nos jogos de colmeia.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Um **pangrama** é uma frase que usa **todas as letras do alfabeto** pelo menos uma vez, como **“Jane quer LP, fax, CD, giz, TV e bom whisky”**. Nos jogos em que você forma palavras com sete letras (como a [Colmeia de Palavras](/pt/jogos/colmeia-de-palavras/)), um pangrama é uma **palavra que usa as sete letras**, e é a que vale mais pontos.",
  "sections": [
    {
      "heading": "Pangramas famosos em português",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Um pequeno jabuti xereta viu dez cegonhas felizes**: o mais conhecido, criado quando o alfabeto tinha 23 letras (sem K, W e Y).",
            "**Gazeta publica hoje breve nota de faxina na quermesse**: outro clássico das gráficas.",
            "**Jane quer LP, fax, CD, giz, TV e bom whisky**: curto, cheio de siglas e com as 26 letras.",
            "**À noite, vovô Kowalsky vê o ímã cair no pé do pinguim queixoso e vovó põe açúcar no chá de tâmaras do jabuti feliz**: longo, mas usa também todos os acentos."
          ]
        },
        {
          "type": "p",
          "text": "A palavra vem do grego **pan gramma**, “todas as letras”. Um **pangrama perfeito** usa cada uma das 26 letras exatamente uma vez; isso só existe com palavras muito raras, então quase todo pangrama repete algumas letras."
        }
      ]
    },
    {
      "heading": "O que é um pangrama num jogo de colmeia?",
      "blocks": [
        {
          "type": "p",
          "text": "Nos jogos de colmeia você recebe **sete letras**, uma no centro, e toda palavra precisa usar a letra do meio. Aqui um **pangrama** é uma palavra que usa **as sete letras** (elas podem se repetir). Toda colmeia tem pelo menos um."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "EAFMOSZ",
            "word": "FAZEMOS",
            "pangram": true
          },
          "alt": "Um favo de sete letras com o E no centro dourado e A, F, M, O, S, Z em volta; embaixo, a palavra FAZEMOS em dourado usa as sete.",
          "caption": "FAZEMOS usa as sete letras: é o pangrama."
        }
      ]
    },
    {
      "heading": "Quanto vale um pangrama na Colmeia de Palavras",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Palavras de 4 letras: **1 ponto**.",
            "Palavras maiores: **1 ponto por letra**.",
            "Um pangrama: o tamanho dele **mais 7 pontos de bônus**. FAZEMOS vale 7 + 7 = **14**."
          ]
        },
        {
          "type": "p",
          "text": "Ou seja, um pangrama pode valer tanto quanto catorze palavras curtas. Achar cedo é o jeito mais rápido de subir de **Chegando** até **Rainha da colmeia**."
        }
      ]
    },
    {
      "heading": "Como achar o pangrama",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Junte primeiro as **letras raras** (aqui F e Z): FA, ZE, FO.",
            "Teste terminações comuns: **-EMOS, -AM, -EM, -ES** ou o plural com S.",
            "Toque em **Embaralhar**: ver as letras em outra ordem costuma revelar a palavra.",
            "Palavras que já usam muitas letras, como MESMO ou FAZEM, costumam estar a um passo."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "EAFMOSZ",
            "word": "MESMO"
          },
          "alt": "O mesmo favo com a palavra MESMO embaixo; as letras M, E, S, O acesas e as outras apagadas.",
          "caption": "MESMO vale 5: quatro das sete letras acesas."
        },
        {
          "type": "tip",
          "text": "Mais jeitos de achar palavras nas [dicas da Colmeia de Palavras](/pt/guias/colmeia-de-palavras-dicas/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Qual é o menor pangrama em português?",
      "Pangramas com exatamente 26 letras existem, mas usam palavras raras. Entre as frases normais, “Jane quer LP, fax, CD, giz, TV e bom whisky” é um dos mais curtos conhecidos."
    ],
    [
      "O que é um pangrama no Spelling Bee?",
      "Nos jogos de colmeia como o Spelling Bee do New York Times ou a Colmeia de Palavras do GameLake, um pangrama é uma palavra que usa as sete letras pelo menos uma vez."
    ],
    [
      "O que é um pangrama perfeito?",
      "Um pangrama que usa cada letra exatamente uma vez, então tem exatamente 26 letras."
    ],
    [
      "Por que “Um pequeno jabuti xereta” é tão usado?",
      "É curto, fácil de ler e tem todas as 23 letras do alfabeto tradicional, então virou a frase de teste preferida de quem trabalha com fontes e teclados."
    ]
  ],
  "related": [
    "word-hive-tips",
    "how-to-unscramble-words",
    "best-starting-words"
  ]
};

export default article;
