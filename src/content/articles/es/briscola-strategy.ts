import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "como-ganar-briscola",
  "source": "briscola-strategy",
  "game": "briscola",
  "title": "Cómo ganar a la Briscola: consejos de estrategia",
  "seoTitle": "Cómo ganar a la Briscola: 6 consejos de estrategia | GameLake",
  "description": "Cómo ganar a la Briscola: sal con cartas bajas, guarda triunfos para los Ases y los Tres, cuenta los puntos, ayuda a tu compañero y cuida las últimas bazas.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Para ganar a la Briscola (como en la brisca) no gastes tus Ases, tus Tres ni tus triunfos en bazas pequeñas: usa un triunfo bajo para llevarte un As o un Tres y sal con cartas baratas sin puntos.** Cuenta los Ases y los Tres que ya han salido y reserva los últimos triunfos para el final. Por parejas, pasa puntos a tu compañero cuando va ganando la baza.",
  "sections": [
    {
      "heading": "1. Sal con cartas bajas",
      "blocks": [
        {
          "type": "p",
          "text": "Cuando salgas, juega una carta **sin puntos** y que no sea triunfo (2, 4, 5, 6 o 7). Si el rival se la lleva, gana casi nada; si tiene que responder con una carta barata, tú conservas tus cartas fuertes para más tarde."
        }
      ]
    },
    {
      "heading": "2. Un triunfo pequeño para un premio grande",
      "blocks": [
        {
          "type": "p",
          "text": "Una baza con un **As (11) o un Tres (10)** merece un triunfo pequeño. Una baza con un Rey o menos rara vez merece tus triunfos."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "sale"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "se la lleva"
              }
            ],
            "trump": "7d",
            "note": "Un triunfo pequeño gana al As de otro palo"
          },
          "alt": "El As de copas con el que se sale se lo lleva un 2 de oros, que es triunfo.",
          "caption": "Un 2 de triunfo gana 11 puntos: un cambio estupendo."
        }
      ]
    },
    {
      "heading": "3. No pierdas tu As por nada",
      "blocks": [
        {
          "type": "p",
          "text": "Un As de un palo normal solo lo puede ganar un triunfo, así que juégalo cuando queden pocos triunfos. Guarda un As del palo de triunfo para el final: nada lo gana."
        }
      ]
    },
    {
      "heading": "4. Cuenta los Ases y los Tres",
      "blocks": [
        {
          "type": "p",
          "text": "Solo hay **8 cartas pesadas** (cuatro Ases y cuatro Tres) y valen **84 de los 120 puntos**. Fijarte en cuáles han salido te dice lo que puede tener la otra mano, sobre todo cerca del final."
        }
      ]
    },
    {
      "heading": "5. Ayuda a tu compañero",
      "blocks": [
        {
          "type": "p",
          "text": "En el 2 contra 2, cuando tu compañero ya va ganando la baza y tú juegas el último, añade una carta **con puntos** (un As o un Tres si lo tienes). Si va ganando un rival, llévate la baza con la carta más barata que gane."
        }
      ]
    },
    {
      "heading": "6. Juega con cuidado las tres últimas bazas",
      "blocks": [
        {
          "type": "p",
          "text": "Cuando el mazo está vacío, todo se sabe: tu mano y las cartas jugadas te dicen cuál es la otra mano. Cuenta los puntos que quedan y piensa dos bazas por delante."
        },
        {
          "type": "p",
          "text": "Practica en la [Briscola](/es/juegos/briscola/) con **Enséñame** y repasa antes las [reglas](/es/guias/reglas-briscola/) o [cómo se juega](/es/guias/como-jugar-briscola/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cómo gano a la Briscola?",
      "Sal con cartas baratas, usa triunfos pequeños para llevarte Ases y Tres, fíjate en qué cartas pesadas han salido y juega con cuidado las tres últimas bazas."
    ],
    [
      "¿Cuándo debo usar un triunfo?",
      "Cuando la baza tenga un As, un Tres o varios puntos. Evita gastar un triunfo en una baza que no vale nada."
    ],
    [
      "¿Cuál es la mejor carta para salir?",
      "Una carta sin puntos que no sea triunfo: un 2, 4, 5, 6 o 7."
    ],
    [
      "¿Cómo se juega con compañero?",
      "Dale puntos a tu compañero cuando va ganando la baza y llévate la baza con tu carta ganadora más barata cuando los rivales vayan por delante."
    ],
    [
      "¿Se pueden contar las cartas en la Briscola?",
      "Sí, y conviene hacerlo: solo 8 cartas pesadas (Ases y Tres) deciden la mayoría de las partidas."
    ]
  ],
  "related": [
    "briscola-rules",
    "how-to-play-briscola"
  ]
};

export default article;
