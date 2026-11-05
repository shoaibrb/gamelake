import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "belote-scoring",
  slug: "como-contar-puntos-belote",
  game: "belote",
  title: "Cómo contar los puntos en la Belote: la puntuación explicada",
  seoTitle: "Puntuación de la Belote: cómo contar puntos | GameLake",
  description:
    "Cómo contar los puntos en la Belote: valor de las cartas en triunfo y fuera, última baza, belote-rebelote, dedans, litige, capot y anuncios, con ejemplos.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Para contar los puntos en la Belote, cada equipo suma las cartas de las bazas que ganó: en triunfo la **jota vale 20, el 9 14, el as 11, el 10 10, el rey 4 y la reina 3**; en los otros palos el **as vale 11, el 10 10, el rey 4, la reina 3 y la jota 2**. El equipo que gana la última baza suma **10**. Eso da **162** por mano. La **belote-rebelote** suma 20. Si los tomadores suman menos que los defensores, quedan **dedans** y los defensores se apuntan los 162.",
  sections: [
    {
      heading: "El valor de las cartas",
      blocks: [
        {
          type: "table",
          head: ["Carta", "Triunfo", "Otros palos"],
          rows: [
            ["Jota", "20", "2"],
            ["9", "14", "0"],
            ["As", "11", "11"],
            ["10", "10", "10"],
            ["Rey", "4", "4"],
            ["Reina", "3", "3"],
            ["8 y 7", "0", "0"],
          ],
          caption: "El triunfo suma 62 puntos; cada uno de los otros palos, 30. Con los 10 de la última baza: 62 + 3 × 30 + 10 = 162.",
        },
        {
          type: "tip",
          text: "Un truco para recordarlo: el as, el 10, el rey y la reina valen lo mismo en todos los palos (11, 10, 4, 3). Solo cambian la jota y el 9: 20 y 14 en triunfo, 2 y 0 en los demás.",
        },
      ],
    },
    {
      heading: "Contar una mano, paso a paso",
      blocks: [
        {
          type: "ol",
          items: [
            "Cada equipo **suma las cartas** de las bazas que ganó.",
            "El equipo que ganó la **última baza suma 10** (dix de der).",
            "Suma **20 por belote-rebelote** al equipo que tenía el rey y la reina de triunfo.",
            "Suma los **anuncios**, si juegas con ellos.",
            "Comprueba a los tomadores: ¿sumaron **más que los defensores**?",
          ],
        },
        {
          type: "p",
          text: "Un atajo práctico: cuenta solo las cartas de un equipo y réstalas de 162 para saber las del otro. Muchos jugadores redondean a la decena al final de cada mano, pero GameLake guarda los puntos exactos.",
        },
      ],
    },
    {
      heading: "Cumplido, dedans y litige",
      blocks: [
        {
          type: "table",
          head: ["Tomadores", "Defensores", "Resultado"],
          rows: [
            ["92", "70", "Cumplido: tomadores 92, defensores 70"],
            ["72", "90", "Dedans: tomadores 0, defensores 162"],
            ["81", "81", "Litige: defensores 81; los 81 de los tomadores van al ganador de la mano siguiente"],
            ["92 + belote 20", "70", "Cumplido: tomadores 112, defensores 70"],
          ],
          caption: "Los tomadores deben sumar más que los defensores, con la belote y los anuncios incluidos.",
        },
        {
          type: "p",
          text: "Quedar **dedans** es el gran riesgo de tomar: los defensores se llevan todos los puntos de la mano y, además, todos los anuncios. Solo la belote-rebelote se queda con el equipo que la tenía.",
        },
      ],
    },
    {
      heading: "Capot: las ocho bazas",
      blocks: [
        {
          type: "p",
          text: "El equipo que gana **las 8 bazas** hace **capot** y se apunta **252** en vez de 162. El otro equipo no se apunta nada. Es raro, pero merece la pena buscarlo cuando tienes una mano muy fuerte en triunfos.",
        },
      ],
    },
    {
      heading: "Belote-rebelote",
      blocks: [
        {
          type: "p",
          text: "El jugador que tiene el **rey y la reina de triunfo** suma **20 puntos** a su equipo, y lo anuncia diciendo «belote» con la primera carta y «rebelote» con la segunda. Esos puntos se quedan siempre con el equipo que los tenía, aunque ese equipo quede dedans.",
        },
      ],
    },
    {
      heading: "Anuncios",
      blocks: [
        {
          type: "table",
          head: ["Anuncio", "Puntos"],
          rows: [
            ["Tercera (tierce): 3 cartas seguidas del mismo palo", "20"],
            ["Cincuenta (cinquante): 4 seguidas", "50"],
            ["Cien (cent): 5 seguidas", "100"],
            ["Cuatro jotas", "200"],
            ["Cuatro 9", "150"],
            ["Cuatro ases, 10, reyes o reinas", "100"],
          ],
          caption: "Las escaleras siguen el orden A K Q J 10 9 8 7. Solo el equipo con el mejor anuncio se apunta sus anuncios.",
        },
        {
          type: "p",
          text: "Los anuncios son opcionales. En GameLake puedes activarlos antes de empezar una partida.",
        },
      ],
    },
    {
      heading: "Ganar la partida",
      blocks: [
        {
          type: "p",
          text: "Lleva un total acumulado. Gana el primer equipo que llega a **1000 puntos** al final de una mano; si los dos los pasan en la misma mano, gana el que más tenga. GameLake también te deja jugar a 500 o a 1500 y suma todas las manos por ti. Para las reglas completas, mira [cómo jugar a la Belote](/es/guias/como-jugar-belote/), o [juega a la Belote](/es/juegos/belote/) con Hops de compañero.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántos puntos vale la jota de triunfo en la Belote?",
      "20 puntos, más que ninguna otra carta. Le sigue el 9 de triunfo, con 14.",
    ],
    [
      "¿Cuántos puntos hay en juego en la Belote?",
      "162 por mano: 152 en las cartas y 10 por la última baza. Un capot vale 252.",
    ],
    [
      "¿Qué pasa si los dos equipos hacen 81?",
      "Es un litige (empate): los defensores se apuntan sus 81, y los 81 de los tomadores van al equipo que gane la mano siguiente.",
    ],
    [
      "¿Cuenta la belote-rebelote si quedas dedans?",
      "Sí. La belote-rebelote siempre se queda con el equipo que la tenía, aunque el resto de la mano vaya para los defensores.",
    ],
    [
      "¿Cuántos puntos hacen falta para ganar a la Belote?",
      "Normalmente 1000. Las partidas cortas van a 500 y las largas a 1500.",
    ],
  ],
  related: ["how-to-play-belote", "spades-scoring", "how-to-play-hearts"],
};

export default article;
