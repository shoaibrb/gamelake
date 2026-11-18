import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-pangram",
  "slug": "pangrama",
  "game": "wordhive",
  "title": "¿Qué es un pangrama? Ejemplos y pangramas en juegos de palabras",
  "seoTitle": "¿Qué es un pangrama? Significado y ejemplos | GameLake",
  "description": "Un pangrama es una frase que usa todas las letras del abecedario. Ejemplos famosos en español y qué es un pangrama en los juegos de colmena.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Un **pangrama** es una frase que usa **todas las letras del abecedario** al menos una vez, como **«El veloz murciélago hindú comía feliz cardillo y kiwi»**. En los juegos de palabras donde formas palabras con siete letras (como [Colmena de palabras](/es/juegos/colmena-de-palabras/)), un pangrama es una **palabra que usa las siete letras**, y es la que más puntos da.",
  "sections": [
    {
      "heading": "Pangramas famosos en español",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**El veloz murciélago hindú comía feliz cardillo y kiwi. La cigüeña tocaba el saxofón detrás del palenque de paja**: el más conocido, con la ñ incluida; se usa para probar teclados y tipografías.",
            "**Jovencillo emponzoñado de whisky, ¡qué figurota exhibe!**: corto y muy citado.",
            "**Benjamín pidió una bebida de kiwi y fresa; Noé, sin vergüenza, la más exquisita champaña del menú**: otro clásico de las imprentas.",
            "**El pingüino Wenceslao hizo kilómetros bajo exhaustiva lluvia y frío; añoraba a su querido cachorro**: largo, pero fácil de recordar."
          ]
        },
        {
          "type": "p",
          "text": "La palabra viene del griego **pan gramma**, «todas las letras». Un **pangrama perfecto** usa cada una de las 27 letras exactamente una vez; solo existen con palabras rarísimas, así que casi todos los pangramas repiten alguna letra."
        }
      ]
    },
    {
      "heading": "¿Qué es un pangrama en un juego de colmena?",
      "blocks": [
        {
          "type": "p",
          "text": "En los juegos de colmena tienes **siete letras**, una en el centro, y todas las palabras deben llevar la letra central. Aquí un **pangrama** es una palabra que usa **las siete letras** (se pueden repetir). Cada colmena tiene al menos uno."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "SEFILPR",
            "word": "PERFILES",
            "pangram": true
          },
          "alt": "Un panal de siete letras con la S en el centro dorado y E, F, I, L, P, R alrededor; debajo, la palabra PERFILES en dorado usa las siete.",
          "caption": "PERFILES usa las siete letras: es el pangrama."
        }
      ]
    },
    {
      "heading": "Cuánto vale un pangrama en Colmena de palabras",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Palabras de 4 letras: **1 punto**.",
            "Palabras más largas: **1 punto por letra**.",
            "Un pangrama: su longitud **más 7 puntos extra**. PERFILES vale 8 + 7 = **15**."
          ]
        },
        {
          "type": "p",
          "text": "Así que un pangrama puede valer tanto como quince palabras cortas. Encontrarlo pronto es la forma más rápida de subir de **Recién llegada** a **Reina de la colmena**."
        }
      ]
    },
    {
      "heading": "Cómo encontrar el pangrama",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Junta primero las **letras raras** (aquí F y P): FI, PR, PL.",
            "Prueba terminaciones comunes: **-ES, -ER, -IR, -IS** o el plural con S.",
            "Pulsa **Mezclar**: ver las letras en otro orden suele revelar la palabra.",
            "Las palabras que ya usan muchas letras, como PIELES o RIFLES, suelen estar a un paso."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "SEFILPR",
            "word": "PIELES"
          },
          "alt": "El mismo panal con la palabra PIELES debajo; sus letras P, I, E, L, S están encendidas y las demás apagadas.",
          "caption": "PIELES vale 6: cinco de las siete letras encendidas."
        },
        {
          "type": "tip",
          "text": "Más formas de encontrar palabras en los [trucos de Colmena de palabras](/es/guias/colmena-de-palabras-trucos/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuál es el pangrama más corto en español?",
      "Con 27 letras distintas (incluida la ñ), los pangramas cortos necesitan palabras raras. Entre las frases normales, «Jovencillo emponzoñado de whisky, ¡qué figurota exhibe!» es de los más breves y conocidos."
    ],
    [
      "¿Qué es un pangrama en Spelling Bee?",
      "En los juegos de colmena como el Spelling Bee del New York Times o Colmena de palabras de GameLake, un pangrama es una palabra que usa las siete letras al menos una vez."
    ],
    [
      "¿Qué es un pangrama perfecto?",
      "Un pangrama que usa cada letra exactamente una vez, así que tiene tantas letras como el abecedario."
    ],
    [
      "¿Por qué se usa tanto «El veloz murciélago hindú»?",
      "Es fácil de leer y reúne todas las letras, así que diseñadores de tipografías y quienes prueban teclados lo usan para mostrar cada letra."
    ]
  ],
  "related": [
    "word-hive-tips",
    "how-to-unscramble-words",
    "best-starting-words"
  ]
};

export default article;
