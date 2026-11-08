import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "como-jugar-briscola",
  "source": "how-to-play-briscola",
  "game": "briscola",
  "title": "Cómo jugar a la Briscola: reparto y primeras manos",
  "seoTitle": "Cómo jugar a la Briscola: reparto y primeras manos | GameLake",
  "description": "Cómo jugar a la Briscola paso a paso: cuántas cartas se reparten, qué hace el triunfo, qué jugar primero y cómo jugar online o por parejas.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**En la Briscola, igual que en la brisca española, recibes 3 cartas de una baraja de 40 y juegas una por turno.** Se descubre una carta que fija el palo de triunfo. Gana la baza la carta más alta del palo de salida, salvo que alguien juegue un triunfo. Quien gana se lleva las dos cartas, roba primero y sale. **Reúne 61 de los 120 puntos para ganar**: el As vale 11 y el Tres 10.",
  "sections": [
    {
      "heading": "¿Cuántas cartas se reciben?",
      "blocks": [
        {
          "type": "p",
          "text": "**3 cada uno**, de una baraja italiana de 40 cartas. Después de cada baza roba primero quien ha ganado y luego los demás, así que siempre vuelves a tener 3 hasta que se acaba el mazo. Con 4 jugadores se juega 2 contra 2 y tu compañero se sienta enfrente."
        }
      ]
    },
    {
      "heading": "Tus primeras manos",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Mira la carta descubierta: su palo es el **triunfo**.",
            "Si **sales tú**, juega una carta baja sin puntos y guarda tus triunfos.",
            "Si **respondes**, pregúntate: ¿hay algo que merezca la pena llevarse? Un As o un Tres en la mesa justifican un triunfo pequeño.",
            "Si no vale nada, **déjalo pasar** con tu carta más barata."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "ring": "lime"
              },
              {
                "code": "4b"
              },
              {
                "code": "7s"
              }
            ],
            "trump": "5c",
            "note": "Tu mano: sal con el 4 barato y guarda el As"
          },
          "alt": "Una mano con el As de oros, un 4 de bastos y un 7 de espadas, con el 5 de copas como triunfo.",
          "caption": "Sal con el 4 barato: el As espera un momento mejor."
        }
      ]
    },
    {
      "heading": "Quién gana la baza",
      "blocks": [
        {
          "type": "p",
          "text": "Se juegan las dos cartas y se comparan: gana la **carta más alta del palo de salida**, pero un **triunfo siempre gana** a cualquier otro palo. Si no tienes carta del palo de salida, puedes jugar lo que quieras: un triunfo para ganar o una carta sin valor para perder barato."
        }
      ]
    },
    {
      "heading": "Contar los puntos",
      "blocks": [
        {
          "type": "p",
          "text": "Al final, cuenta lo que hay en tu montón: **As 11, Tres 10, Rey 4, Caballo 3, Sota 2**. Con 61 ganas. En la [Briscola de GameLake](/es/juegos/briscola/) siempre ves los puntos que llevas hasta el momento."
        }
      ]
    },
    {
      "heading": "Jugar a la Briscola online",
      "blocks": [
        {
          "type": "p",
          "text": "En la [Briscola de GameLake](/es/juegos/briscola/) puedes jugar contra Hops en Fácil, Medio o Difícil, o abrir una **mesa online** para un amigo (2 jugadores) o para 4 por parejas: comparte el enlace de invitación y Hops ocupa los asientos vacíos. Toca una carta para jugarla y pulsa **Enséñame** para ver la mejor carta y por qué. Consulta las [reglas](/es/guias/reglas-briscola/) para los detalles."
        }
      ]
    },
    {
      "heading": "Errores frecuentes",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Salir con un As o un Tres demasiado pronto, cuando un triunfo puede llevárselo.",
            "Gastar un triunfo en una baza que no vale nada.",
            "Olvidar qué triunfos han salido ya."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuántas cartas se reparten en la Briscola?",
      "3 a cada jugador, de una baraja de 40 cartas. La siguiente carta se descubre bajo el mazo como triunfo."
    ],
    [
      "¿Quién sale primero en la Briscola?",
      "Normalmente el jugador a la izquierda de quien reparte. Contra Hops sales tú; después sale quien gane cada baza."
    ],
    [
      "¿Puedo jugar a la Briscola online gratis?",
      "Sí. Puedes jugar a la Briscola en GameLake contra Hops o en una mesa online con un amigo."
    ],
    [
      "¿Cuántos pueden jugar a la Briscola?",
      "Dos jugadores, o cuatro en dos equipos de dos."
    ],
    [
      "¿Qué pasa cuando se acaba el mazo?",
      "Nadie roba más y se juegan las tres últimas bazas. El último que roba se queda con la carta de triunfo descubierta."
    ]
  ],
  "related": [
    "briscola-rules",
    "briscola-strategy"
  ]
};

export default article;
