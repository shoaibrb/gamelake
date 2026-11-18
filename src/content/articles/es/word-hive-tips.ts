import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "word-hive-tips",
  "slug": "colmena-de-palabras-trucos",
  "game": "wordhive",
  "title": "Trucos para Colmena de palabras: encuentra más palabras y llega a Reina",
  "seoTitle": "Colmena de palabras: trucos para más palabras | GameLake",
  "description": "Trucos para los juegos de colmena de letras: empieza por el pangrama, usa terminaciones, plurales y letras dobles, mezcla a menudo y llega a Reina.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Para encontrar más palabras en una colmena, **busca primero el pangrama** (es el que más vale), luego **añade terminaciones** como -ES, -IS o -IRSE a las palabras que ya tienes, **repite letras** (SERES, LEES) y **pulsa Mezclar** cuando te atasques. Trabaja **letra por letra**: prueba todas las palabras que empiezan por cada una de las siete letras.",
  "sections": [
    {
      "heading": "Cómo funciona el juego",
      "blocks": [
        {
          "type": "p",
          "text": "Tienes siete letras en un panal. Cada palabra debe tener **4 letras o más** y llevar la **letra del centro**; las letras se pueden repetir. Las palabras de 4 letras valen 1 punto, las más largas 1 punto por letra, y un **pangrama** (las siete letras) suma 7 más."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "SEFILPR"
          },
          "alt": "Un panal de siete letras: la S en el centro dorado y E, F, I, L, P y R alrededor.",
          "caption": "Todas las palabras necesitan la letra dorada del centro, la S."
        }
      ]
    },
    {
      "heading": "1. Busca primero el pangrama",
      "blocks": [
        {
          "type": "p",
          "text": "El pangrama es la palabra que más vale, y encontrarlo te enseña qué combinaciones de letras funcionan. Aquí es **PERFILES**. Mira [qué es un pangrama](/es/guias/pangrama/) para más formas de verlo."
        }
      ]
    },
    {
      "heading": "2. Forma familias de palabras",
      "blocks": [
        {
          "type": "p",
          "text": "Cuando tengas una palabra, prueba con sus parientes. De **SERIE**: SERIES. De **ESPERE**: ESPERES. De **PISE**: PISES. Solo cuentan las palabras reales, así que prueba y verás."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "SEFILPR",
            "word": "RESPIRES"
          },
          "alt": "El panal con RESPIRES debajo; R, E, S, P, I encendidas y F y L apagadas.",
          "caption": "RESPIRES: 8 puntos, RESPIRE más una S."
        }
      ]
    },
    {
      "heading": "3. Terminaciones y letras repetidas",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Terminaciones con las letras que tienes: **-ES, -IS, -IRSE, -ERSE** (si esas letras están en la colmena).",
            "Las **letras repetidas** valen: SERES, LEES, PREFIERES.",
            "Las palabras cortas también cuentan: las de cuatro letras suman."
          ]
        },
        {
          "type": "tip",
          "text": "No hace falta apuntar nada: di en voz alta las parejas de letras (PR, PL, FI, RI) y añade vocales alrededor."
        }
      ]
    },
    {
      "heading": "4. Ve letra por letra",
      "blocks": [
        {
          "type": "p",
          "text": "Toma cada letra de fuera por turnos y pregúntate «¿qué empieza por ella y lleva S?»: **P**: PIES, PIELES, PREFIERES. **F**: FIELES, FILES. **R**: RIFLES, RESPIRE. **L**: LEES, LEERSE. Un método gana a esperar la inspiración."
        }
      ]
    },
    {
      "heading": "5. Mezcla y pide una pista",
      "blocks": [
        {
          "type": "p",
          "text": "**Mezclar** cambia de sitio las letras de fuera, y los nuevos vecinos sugieren palabras nuevas. Si sigues atascado, **Enséñame** en [Colmena de palabras](/es/juegos/colmena-de-palabras/) te da cómo empieza y cuántas letras tiene una palabra que aún no has encontrado."
        },
        {
          "type": "p",
          "text": "Los rangos van de **Recién llegada**, Obrera, Buscanéctar, Constructora, Mielera, **Abeja obrera** (la ronda cuenta como hecha), Heroína de la colmena a **Reina de la colmena** (todas las palabras)."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Colmena de palabras es lo mismo que Spelling Bee?",
      "Se juega igual que el Spelling Bee del New York Times (siete letras, una letra central obligatoria, pangramas), con listas de palabras en español y rangos propios de GameLake. Es gratis y tiene una colmena nueva cada día."
    ],
    [
      "¿Se pueden repetir letras?",
      "Sí. Puedes usar cualquier letra tantas veces como quieras, siempre que cada palabra lleve la letra del centro."
    ],
    [
      "¿Por qué no me acepta una palabra?",
      "Puede que tenga menos de 4 letras, que no lleve la letra del centro o que no esté en la lista: no se incluyen nombres propios, palabrotas ni palabras muy raras."
    ],
    [
      "¿Cuántas palabras tiene cada colmena?",
      "Normalmente entre 20 y 50, con al menos un pangrama."
    ]
  ],
  "related": [
    "what-is-a-pangram",
    "how-to-unscramble-words",
    "word-ladder-tips"
  ]
};

export default article;
