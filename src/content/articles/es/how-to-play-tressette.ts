import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "como-jugar-tressette",
  "source": "how-to-play-tressette",
  "game": "tressette",
  "title": "Cómo jugar al Tressette: guía paso a paso",
  "seoTitle": "Cómo jugar al Tressette paso a paso para principiantes | GameLake",
  "description": "Cómo jugar al Tressette paso a paso: el reparto, jugar y ganar bazas, robar del mazo, asistir al palo, contar los puntos y jugar por parejas.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Para jugar al Tressette, reparte 10 cartas a cada jugador, sal con la carta que quieras y gana cada baza con la carta más alta del palo de salida.** El orden es 3, 2, As, Rey, Caballo, Sota, 7, 6, 5, 4 y no hay triunfos. Con dos jugadores, quien gana roba primero del mazo. **Asiste al palo cuando se acabe el mazo, gana los Ases y la última baza, y sé el primero en llegar a 21 puntos.**",
  "sections": [
    {
      "heading": "1. Prepara la partida",
      "blocks": [
        {
          "type": "p",
          "text": "Coge la **baraja italiana de 40 cartas** y da **10 cartas** a cada jugador. Con dos jugadores, las otras 20 cartas se dejan en el centro como mazo; con **cuatro jugadores** se forman dos equipos, con las parejas sentadas enfrente, y se juega repartiendo toda la baraja."
        },
        {
          "type": "p",
          "text": "Elige Fácil, Medio o Difícil en GameLake y pulsa Repartir: [Tressette](/es/juegos/tressette/)."
        }
      ]
    },
    {
      "heading": "2. Juega tu primera baza",
      "blocks": [
        {
          "type": "p",
          "text": "El primer jugador sale con la carta que quiera y luego cada jugador, por turno, juega una. **Gana la carta más alta del palo de salida**: un Tres gana a un As, que gana a un Rey. Una carta de otro palo nunca puede ganar la baza."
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
          "alt": "Sale el As de espadas, luego un Rey, el Tres de espadas y una carta de otro palo. Gana el Tres de espadas.",
          "caption": "Gana la carta más alta del palo de salida."
        }
      ]
    },
    {
      "heading": "3. Roba y sigue jugando",
      "blocks": [
        {
          "type": "p",
          "text": "Con **dos jugadores**, después de cada baza el ganador roba una carta primero y el otro roba después, así que siempre tienes 10 cartas hasta que se acaba el mazo. Quien gana sale en la siguiente baza."
        },
        {
          "type": "p",
          "text": "Mientras queden cartas en el mazo puedes jugar **cualquier** carta, incluso de otro palo. Es el momento de tirar las cartas flojas y guardar las mejores."
        }
      ]
    },
    {
      "heading": "4. Asiste al palo cuando se acabe el mazo",
      "blocks": [
        {
          "type": "p",
          "text": "Cuando el mazo está vacío, **tienes que asistir al palo**: si ha salido una copa y tienes una copa, tienes que jugarla. Si no tienes ninguna, puedes jugar cualquier carta. Con cuatro jugadores no hay mazo, así que esta regla se aplica desde la primera baza."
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
          "alt": "Sale una copa y las únicas respuestas válidas son las copas que tengas en la mano.",
          "caption": "Sin mazo, tienes que asistir al palo."
        }
      ]
    },
    {
      "heading": "5. Cuenta los puntos",
      "blocks": [
        {
          "type": "p",
          "text": "Un **As vale 1 punto**; **3, 2, Rey, Caballo y Sota valen ⅓ cada uno**; la **última baza vale 1 punto**. Al terminar la mano cada bando descarta su fracción, y una mano reparte 11 puntos en total."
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
          "alt": "El As, que vale 1 punto, y las cinco cartas que valen un tercio cada una.",
          "caption": "Cuenta tercios y luego descarta la fracción."
        },
        {
          "type": "p",
          "text": "Se juegan manos hasta que un bando llega a **21 puntos** (u 11 en la partida corta)."
        }
      ]
    },
    {
      "heading": "6. Jugar por parejas",
      "blocks": [
        {
          "type": "p",
          "text": "Con cuatro jugadores, tu pareja y tú ganáis y perdéis juntos. Cuando tu pareja va ganando una baza, puedes **echarle una carta con puntos**. Vuestros puntos se suman al final de la mano."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "sale tu pareja"
              },
              {
                "code": "5c",
                "tag": "rival"
              },
              {
                "code": "10c",
                "ring": "lime",
                "tag": "suma puntos"
              },
              {
                "code": "2d"
              }
            ],
            "note": "Tu pareja va ganando: pon una carta con puntos en su baza"
          },
          "alt": "Tu pareja sale con el As de copas y va ganando; tú echas el Rey de copas en su baza.",
          "caption": "Echa puntos a las bazas ganadoras de tu pareja."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cómo se empieza una partida de Tressette?",
      "Reparte 10 cartas a cada jugador de la baraja italiana de 40. El primer jugador sale con la carta que quiera y los demás siguen por turno; gana la baza la carta más alta del palo de salida."
    ],
    [
      "¿Quién sale en la siguiente baza del Tressette?",
      "Quien ganó la baza anterior. Con dos jugadores, quien gana también roba primero del mazo."
    ],
    [
      "¿Qué pasa cuando se acaba el mazo en el Tressette?",
      "Tienes que asistir al palo si puedes. Hasta entonces, con dos jugadores, vale cualquier carta."
    ],
    [
      "¿Cuántos jugadores pueden jugar al Tressette?",
      "Dos, o cuatro por parejas (2 contra 2). En GameLake no hay reglas para tres jugadores."
    ],
    [
      "¿Cuánto dura una partida de Tressette?",
      "Una mano se acaba en pocos minutos. Una partida a 21 suele durar unas cuatro manos; la partida corta a 11, unas dos."
    ]
  ],
  "related": [
    "tressette-rules",
    "tressette-strategy"
  ]
};

export default article;
