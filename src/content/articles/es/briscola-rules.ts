import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "reglas-briscola",
  "source": "briscola-rules",
  "game": "briscola",
  "title": "Reglas de la Briscola: cartas, puntos y cómo ganar",
  "seoTitle": "Reglas de la Briscola: cartas, puntos y victoria | GameLake",
  "description": "Reglas de la Briscola, prima italiana de la brisca: baraja de 40 cartas, el triunfo, lo que vale cada carta (As 11, Tres 10) y cómo llegar a 61 puntos.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**La Briscola es un juego de bazas italiano, muy parecido a la brisca española, para dos jugadores (o cuatro por parejas) con una baraja de 40 cartas.** Cada jugador tiene 3 cartas y se descubre una más para fijar el palo de triunfo (la “briscola”). Juegas una carta por turno; gana la más alta del palo de salida, salvo que se juegue un triunfo. **Quien gana se lleva las cartas, roba primero y sale. El As (11 puntos) y el Tres (10) son los que más valen, y necesitas 61 de los 120 puntos para ganar.**",
  "sections": [
    {
      "heading": "La baraja italiana",
      "blocks": [
        {
          "type": "p",
          "text": "La Briscola se juega con una **baraja italiana de 40 cartas** y cuatro palos: **oros, copas, espadas y bastos**. Cada palo tiene un As, los números del 2 al 7 y tres figuras: la **Sota (8), el Caballo (9) y el Rey (10)**. Puedes jugarla en GameLake: [Briscola](/es/juegos/briscola/)."
        }
      ]
    },
    {
      "heading": "El reparto y el triunfo",
      "blocks": [
        {
          "type": "p",
          "text": "Cada jugador recibe **3 cartas**. La siguiente carta se pone boca arriba y se desliza bajo el mazo: su palo es el **triunfo (briscola)**. Esa carta se queda ahí hasta el final y se la lleva quien robe el último."
        }
      ]
    },
    {
      "heading": "Lo que vale cada carta",
      "blocks": [
        {
          "type": "p",
          "text": "Solo puntúan cinco rangos. Entre todos suman **120 puntos** en la baraja entera."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "pts": true
              },
              {
                "code": "3d",
                "pts": true
              },
              {
                "code": "10d",
                "pts": true
              },
              {
                "code": "9d",
                "pts": true
              },
              {
                "code": "8d",
                "pts": true
              },
              {
                "code": "7d",
                "pts": true
              }
            ],
            "note": "As 11 · Tres 10 · Rey 4 · Caballo 3 · Sota 2 · el resto 0"
          },
          "alt": "El As de oros, el Tres, el Rey, el Caballo, la Sota y el 7 de oros con sus puntos.",
          "caption": "As 11, Tres 10, Rey 4, Caballo 3, Sota 2, el resto 0."
        },
        {
          "type": "p",
          "text": "El orden de fuerza no coincide con los puntos: **As, 3, Rey, Caballo, Sota, 7, 6, 5, 4, 2**. Así, el Tres gana al Rey y el 7 gana al 6."
        }
      ]
    },
    {
      "heading": "Cómo es una baza",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Quien sale juega la carta que quiera.",
            "Los demás juegan cada uno una carta cualquiera: **no hay obligación de asistir al palo**.",
            "Si nadie juega un triunfo, gana la **carta más alta del palo de salida**. Si se juegan triunfos, gana el **triunfo más alto**.",
            "Quien gana se lleva todas las cartas, **roba primero** (los demás, después, por turno) y sale en la siguiente baza."
          ]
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
          "alt": "El As de copas sale y un 2 de oros, el palo de triunfo, se lleva la baza.",
          "caption": "Un triunfo gana a cualquier carta de otro palo, incluso a un As."
        }
      ]
    },
    {
      "heading": "El final de la partida",
      "blocks": [
        {
          "type": "p",
          "text": "Cuando se acaba el mazo, nadie roba: se juegan las tres últimas bazas con las cartas que tenéis en la mano. Después, cada uno cuenta los puntos de las cartas que se ha llevado. Con **61 o más ganas**; 60 cada uno es empate. En el 2 contra 2 las parejas comparten los puntos."
        },
        {
          "type": "p",
          "text": "Pruébalo en [Briscola contra Hops](/es/juegos/briscola/) y pulsa **Enséñame**, o lee [cómo jugar a la Briscola](/es/guias/como-jugar-briscola/) y la [guía de estrategia](/es/guias/como-ganar-briscola/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuántas cartas tiene la Briscola?",
      "40: la baraja italiana con cuatro palos (oros, copas, espadas y bastos), cada uno con As, del 2 al 7, Sota, Caballo y Rey."
    ],
    [
      "¿Cuál es el orden de las cartas en la Briscola?",
      "De mayor a menor: As, 3, Rey, Caballo, Sota, 7, 6, 5, 4, 2."
    ],
    [
      "¿Cuántos puntos hacen falta para ganar a la Briscola?",
      "61 de los 120 puntos. 60-60 es empate."
    ],
    [
      "¿Hay que asistir al palo en la Briscola?",
      "No. Puedes jugar cualquier carta, pero una carta de otro palo que no sea triunfo nunca gana la baza."
    ],
    [
      "¿Quién roba primero en la Briscola?",
      "Quien gana la baza roba primero y después los demás, por orden. La última carta del mazo es el triunfo descubierto."
    ]
  ],
  "related": [
    "how-to-play-briscola",
    "briscola-strategy"
  ]
};

export default article;
