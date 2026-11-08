import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "reglas-scopa",
  "source": "scopa-rules",
  "game": "scopa",
  "title": "Reglas de la Scopa: capturas, puntos y cómo ganar",
  "seoTitle": "Reglas de la Scopa: capturas, puntos y victoria | GameLake",
  "description": "Reglas de la Scopa: la baraja italiana de 40 cartas, cómo capturar, qué es una scopa, los puntos por cartas, oros, siete de oros y primiera, y cómo ganar.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**La Scopa es un juego de captura italiano para dos jugadores (o cuatro por parejas) con una baraja de 40 cartas.** Cada jugador tiene 3 cartas y hay 4 boca arriba en la mesa. Juegas una carta y te llevas una carta de la mesa del mismo valor, o cartas de la mesa que sumen ese valor; si no puedes, se queda en la mesa. **Dejar la mesa limpia es una scopa (una escoba). Cada mano puntúa por más cartas, más oros, el siete de oros, la mejor primiera y cada scopa; gana quien llegue primero a 11 puntos.**",
  "sections": [
    {
      "heading": "La baraja italiana y el valor de las cartas",
      "blocks": [
        {
          "type": "p",
          "text": "La Scopa se juega con una **baraja italiana de 40 cartas** y cuatro palos: **oros, copas, espadas y bastos**. Cada palo tiene un As, los números del 2 al 7 y tres figuras. Al sumar, el As vale **1**, los números valen lo que dicen y las figuras son la **Sota 8, el Caballo 9 y el Rey 10**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "8d",
                "tag": "Sota = 8"
              },
              {
                "code": "9d",
                "tag": "Caballo = 9"
              },
              {
                "code": "10d",
                "tag": "Rey = 10"
              },
              {
                "code": "1d",
                "tag": "As = 1"
              }
            ],
            "note": "Las figuras valen 8, 9 y 10 al sumar"
          },
          "alt": "La Sota, el Caballo y el Rey de oros y el As, con sus valores 8, 9, 10 y 1.",
          "caption": "Las figuras valen 8, 9 y 10 cuando sumas."
        },
        {
          "type": "p",
          "text": "Puedes jugarla en GameLake: [Scopa](/es/juegos/scopa/)."
        }
      ]
    },
    {
      "heading": "El reparto",
      "blocks": [
        {
          "type": "p",
          "text": "Cada jugador recibe **3 cartas** y se ponen **4 cartas boca arriba** en la mesa. Cuando todos han jugado sus 3 cartas, se reparten 3 más a cada uno, y así hasta que se acaba el mazo: con dos jugadores son 6 manos. Si al principio salen tres Reyes en la mesa, se vuelve a barajar y repartir."
        }
      ]
    },
    {
      "heading": "Cómo capturar",
      "blocks": [
        {
          "type": "p",
          "text": "En tu turno juegas una carta de tu mano. Hay tres posibilidades."
        },
        {
          "type": "ol",
          "items": [
            "Si una carta de la mesa tiene el **mismo valor**, tienes que llevártela. Si hay dos, eliges una.",
            "Si no, tienes que llevarte **un conjunto de cartas de la mesa que sumen el valor de tu carta** (tú eliges cuáles): un 7 puede llevarse un 3 y un 4, o un 2 y un 5, o un As y un 6.",
            "Si no puedes llevarte nada, la carta se **deja en la mesa** y se queda ahí."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "tu mano"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "se la lleva"
              },
              {
                "code": "2b"
              },
              {
                "code": "9d"
              }
            ],
            "note": "Una carta se lleva una carta de la mesa del mismo valor"
          },
          "alt": "Un 7 de espadas en la mano se lleva el 7 de copas de la mesa.",
          "caption": "Una carta se lleva una carta de la mesa con el mismo valor."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "tu mano"
              },
              {
                "code": "3b",
                "ring": "lime",
                "tag": "3"
              },
              {
                "code": "4c",
                "ring": "lime",
                "tag": "+ 4"
              },
              {
                "code": "10d"
              }
            ],
            "note": "3 + 4 = 7: te llevas las dos con el 7"
          },
          "alt": "Un 7 de espadas se lleva el 3 de bastos y el 4 de copas, que suman 7.",
          "caption": "3 + 4 = 7: te llevas las dos con el 7."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "tu mano"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "te la llevas"
              },
              {
                "code": "3b"
              },
              {
                "code": "4d"
              }
            ],
            "note": "Una carta del mismo valor es obligatoria: no el 3 + 4"
          },
          "alt": "Con un 7 de espadas en la mano y en la mesa un 7 de copas, un 3 y un 4, hay que llevarse el 7 de copas.",
          "caption": "Si en la mesa hay una carta del mismo valor, tienes que llevarte esa, no una suma."
        }
      ]
    },
    {
      "heading": "Scopa: barrer la mesa",
      "blocks": [
        {
          "type": "p",
          "text": "Si tu captura **se lleva todas las cartas de la mesa**, es una **scopa** (en italiano, escoba) y vale **1 punto**. La scopa no cuenta con la **última carta de una mano**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "tu mano"
              },
              {
                "code": "3b",
                "ring": "lime"
              },
              {
                "code": "4c",
                "ring": "lime"
              }
            ],
            "note": "Solo quedan el 3 y el 4: el 7 se lleva las dos y deja la mesa limpia. ¡Scopa!"
          },
          "alt": "Un 7 de oros se lleva las dos últimas cartas de la mesa, un 3 y un 4: una scopa.",
          "caption": "Una scopa: no queda nada en la mesa."
        }
      ]
    },
    {
      "heading": "Qué puntúa en una mano",
      "blocks": [
        {
          "type": "p",
          "text": "Cuando se juegan las últimas cartas, quien **se llevó cartas el último** se queda con las que siguen en la mesa. Después se cuenta, y cada una de estas cosas da **1 punto**:"
        },
        {
          "type": "ul",
          "items": [
            "**Más cartas** (el equipo con más cartas llevadas; si hay empate, no puntúa nadie).",
            "**Más oros** (seis o más de los diez oros).",
            "El **siete de oros** (el settebello).",
            "La **mejor primiera**: la mejor carta que tienes de cada palo, sumadas. 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 y figuras = 10. Necesitas una carta de cada palo.",
            "Cada **scopa** que hiciste."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "21"
              },
              {
                "code": "6d",
                "tag": "18"
              },
              {
                "code": "1d",
                "tag": "16"
              },
              {
                "code": "5d",
                "tag": "15"
              },
              {
                "code": "4d",
                "tag": "14"
              },
              {
                "code": "3d",
                "tag": "13"
              },
              {
                "code": "2d",
                "tag": "12"
              },
              {
                "code": "10d",
                "tag": "10"
              }
            ],
            "note": "Valores de la primiera: 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figuras = 10"
          },
          "alt": "Los oros 7, 6, As, 5, 4, 3, 2 y Rey con sus valores de primiera 21, 18, 16, 15, 14, 13, 12 y 10.",
          "caption": "Valores de la primiera: 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figuras = 10."
        }
      ]
    },
    {
      "heading": "Ganar la partida",
      "blocks": [
        {
          "type": "p",
          "text": "Se juega mano tras mano hasta que un jugador llega a **11 puntos**; si los dos pasan de 11 en la misma mano y hay empate, otra mano decide. En el 2 contra 2 las parejas juntan sus cartas, scope y puntos."
        },
        {
          "type": "p",
          "text": "Pruébalo en [Scopa contra Hops](/es/juegos/scopa/) y pulsa **Enséñame**, o lee [cómo jugar a la scopa](/es/guias/como-jugar-scopa/) y la [guía de estrategia](/es/guias/como-ganar-scopa/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuántas cartas tiene la Scopa?",
      "40: la baraja italiana con cuatro palos (oros, copas, espadas y bastos), cada uno con As, del 2 al 7, Sota, Caballo y Rey."
    ],
    [
      "¿Cuánto vale cada carta en la Scopa?",
      "El As vale 1, los números del 2 al 7 valen su número, y la Sota vale 8, el Caballo 9 y el Rey 10."
    ],
    [
      "¿Qué significa scopa?",
      "Significa escoba. Una scopa es cuando te llevas todas las cartas de la mesa en una sola jugada; vale 1 punto."
    ],
    [
      "¿Qué es el settebello en la Scopa?",
      "El siete de oros. Quien se lo lleva gana 1 punto."
    ],
    [
      "¿A cuántos puntos se juega la Scopa?",
      "A 11 puntos en el juego tal como se juega en GameLake; algunos grupos juegan a 21."
    ]
  ],
  "related": [
    "how-to-play-scopa",
    "scopa-strategy"
  ]
};

export default article;
