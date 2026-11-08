import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "reglas-tressette",
  "source": "tressette-rules",
  "game": "tressette",
  "title": "Reglas del Tressette: orden de las cartas, puntos y cómo asistir al palo",
  "seoTitle": "Reglas del Tressette: orden de cartas y puntos | GameLake",
  "description": "Reglas del Tressette: la baraja italiana de 40 cartas, por qué el Tres gana al As, cuánto vale cada carta, cuándo asistir al palo y cómo ganar la partida.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**El Tressette es un juego de bazas italiano para dos jugadores (o cuatro por parejas) con una baraja de 40 cartas y sin triunfos.** Cada jugador tiene 10 cartas. Gana la baza la carta más alta del palo de salida, en este orden: **3, 2, As, Rey, Caballo, Sota, 7, 6, 5, 4**. **Los Ases valen 1 punto, los Tres, los Dos y las figuras ⅓ cada uno, y la última baza 1 punto; gana el primer bando que llegue a 21 puntos.**",
  "sections": [
    {
      "heading": "La baraja y el orden de las cartas",
      "blocks": [
        {
          "type": "p",
          "text": "El Tressette se juega con la **baraja italiana de 40 cartas** y cuatro palos: **oros, copas, espadas y bastos**. Cada palo tiene un As, los números del 2 al 7 y tres figuras: la **Sota, el Caballo y el Rey**."
        },
        {
          "type": "p",
          "text": "Dentro de un palo el orden de fuerza es poco habitual: el **Tres es la carta más alta, luego el Dos, el As**, el Rey, el Caballo, la Sota y el 7, 6, 5 y 4. **No hay triunfos**, así que una carta de otro palo nunca gana la baza."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3s",
                "tag": "la más fuerte"
              },
              {
                "code": "2s"
              },
              {
                "code": "1s"
              },
              {
                "code": "10s"
              },
              {
                "code": "9s"
              },
              {
                "code": "8s"
              },
              {
                "code": "7s"
              },
              {
                "code": "6s"
              },
              {
                "code": "5s"
              },
              {
                "code": "4s",
                "tag": "la más débil"
              }
            ],
            "note": "Orden dentro de un palo: 3, 2, As, Rey, Caballo, Sota, 7, 6, 5, 4"
          },
          "alt": "Las diez espadas ordenados de mayor a menor fuerza: 3, 2, As, Rey, Caballo, Sota, 7, 6, 5, 4.",
          "caption": "El Tres es la carta más fuerte de todos los palos; el As solo es la tercera."
        },
        {
          "type": "p",
          "text": "Puedes jugarlo en GameLake: [Tressette](/es/juegos/tressette/)."
        }
      ]
    },
    {
      "heading": "El reparto",
      "blocks": [
        {
          "type": "p",
          "text": "Cada jugador recibe **10 cartas**. Con **dos jugadores**, las otras 20 cartas forman el mazo. Con **cuatro jugadores** se juega por parejas (2 contra 2) y se reparte toda la baraja, así que no hay mazo."
        },
        {
          "type": "p",
          "text": "El jugador que sale en la primera baza cambia en cada mano."
        }
      ]
    },
    {
      "heading": "Cómo se juega una baza",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Quien sale juega la carta que quiera.",
            "El siguiente jugador juega una carta, y luego el siguiente, hasta que todos han jugado una.",
            "Gana la baza la **carta más alta del palo de salida**. Una carta de otro palo nunca puede ganar.",
            "Quien gana se lleva las cartas y sale en la siguiente baza. Con dos jugadores, además, **roba primero** del mazo y el otro roba después."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "salida"
              },
              {
                "code": "10s",
                "tag": "Rey"
              },
              {
                "code": "3s",
                "ring": "lime",
                "tag": "gana el Tres"
              },
              {
                "code": "7d",
                "tag": "otro palo"
              }
            ],
            "note": "El 3 gana al As y al Rey; una carta de otro palo nunca gana"
          },
          "alt": "Una baza: sale el As de espadas, siguen un Rey y el Tres de espadas y gana el Tres; una carta de otro palo no gana.",
          "caption": "El Tres gana al As y al Rey."
        }
      ]
    },
    {
      "heading": "¿Hay que asistir al palo?",
      "blocks": [
        {
          "type": "p",
          "text": "Depende de si queda mazo. **Mientras haya mazo (dos jugadores), puedes jugar cualquier carta.** **Cuando se acaba el mazo, y siempre con cuatro jugadores, tienes que asistir al palo** si tienes una carta del palo de salida. Si no la tienes, puedes jugar cualquier carta."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "salida"
              },
              {
                "code": "9c",
                "ring": "lime",
                "tag": "tienes que asistir"
              },
              {
                "code": "2d"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Cuando se acaba el mazo, si sale una copa tienes que jugar una copa si la tienes"
          },
          "alt": "Sale una copa. Sin mazo, tienes que jugar una copa si la tienes.",
          "caption": "Sin mazo, tienes que asistir al palo."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "salida"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "permitido"
              },
              {
                "code": "9c"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Mientras queda mazo (dos jugadores) puedes jugar cualquier carta"
          },
          "alt": "Sale una copa, pero mientras quede mazo puedes jugar cualquier carta.",
          "caption": "Con mazo, vale cualquier carta."
        }
      ]
    },
    {
      "heading": "Los puntos",
      "blocks": [
        {
          "type": "p",
          "text": "Los puntos se cuentan en **tercios de punto**. Cada **As vale 1 punto**; cada **3, 2, Rey, Caballo y Sota vale ⅓**; el 7, 6, 5 y 4 no valen nada. Quien gana la **última baza** suma **1 punto**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "1 punto"
              },
              {
                "code": "3s",
                "tag": "⅓"
              },
              {
                "code": "2s",
                "tag": "⅓"
              },
              {
                "code": "10s",
                "tag": "⅓"
              },
              {
                "code": "9s",
                "tag": "⅓"
              },
              {
                "code": "8s",
                "tag": "⅓"
              }
            ],
            "note": "As = 1 punto; 3, 2, Rey, Caballo y Sota = ⅓ cada uno; del 7 al 4 = 0"
          },
          "alt": "El As de espadas, que vale 1 punto, y el 3, el 2, el Rey, el Caballo y la Sota, que valen un tercio de punto cada uno.",
          "caption": "Los puntos están en los Ases y las cartas altas."
        },
        {
          "type": "p",
          "text": "Al terminar cada mano, cada bando **descarta su fracción**: 10⅔ cuenta como 10, por ejemplo. En total, las cartas y la última baza suman 11⅔ puntos, así que una mano reparte 11 puntos entre los bandos."
        }
      ]
    },
    {
      "heading": "Cómo se gana",
      "blocks": [
        {
          "type": "p",
          "text": "Se juegan manos hasta que un bando llega a **21 puntos**. En GameLake también puedes jugar una **partida corta a 11**. Si los dos bandos llegan al objetivo en la misma mano con el mismo total, se juega otra mano."
        },
        {
          "type": "p",
          "text": "Existen variantes: en algunas mesas también puntúa la **napoletana** (el As, el 2 y el 3 del mismo palo en una mano) y en las mesas de cuatro jugadores se usan señas entre compañeros (busso, striscio, volo). GameLake juega con las reglas estándar de arriba, sin esos extras."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuál es el orden de las cartas en el Tressette?",
      "3, 2, As, Rey, Caballo, Sota, 7, 6, 5, 4. El Tres es la carta más fuerte en todos los palos."
    ],
    [
      "¿Cuántos puntos vale cada carta en el Tressette?",
      "El As vale 1 punto; el 3, el 2, el Rey, el Caballo y la Sota valen ⅓ cada uno; el 7, 6, 5 y 4 no valen nada. La última baza vale 1 punto."
    ],
    [
      "¿Hay palo de triunfo en el Tressette?",
      "No. Solo el palo de salida puede ganar la baza, así que una carta de otro palo nunca se la lleva."
    ],
    [
      "¿Cuándo hay que asistir al palo en el Tressette?",
      "Cuando se acaba el mazo, y siempre que juegan cuatro personas. Mientras queda mazo en una partida de dos, puedes jugar cualquier carta."
    ],
    [
      "¿Cómo se gana una partida de Tressette?",
      "Siendo el primer bando que llega a 21 puntos, en todas las manos que hagan falta (11 en la partida corta). Las fracciones de cada mano se descartan."
    ]
  ],
  "related": [
    "how-to-play-tressette",
    "tressette-strategy"
  ]
};

export default article;
