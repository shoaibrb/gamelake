import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-belote",
  slug: "como-jugar-belote",
  game: "belote",
  title: "Cómo jugar a la Belote: reglas del juego de cartas francés",
  seoTitle: "Cómo jugar a la Belote: reglas básicas | GameLake",
  description:
    "Reglas de la Belote: baraja de 32 cartas, reparto, tomar el triunfo, valor de las cartas, seguir el palo y fallar, belote-rebelote, dedans y capot.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "La Belote es un juego de cartas francés para **cuatro jugadores en dos equipos** de compañeros sentados frente a frente, con **32 cartas** (del 7 al as). Tras el reparto se vuelve una carta boca arriba y los jugadores deciden quién **toma su palo como triunfo**. Se juegan **8 bazas**: sigue el palo, falla con triunfo si no puedes y sobrefalla a un rival si puedes. Las cartas valen puntos (la **jota de triunfo 20, el 9 de triunfo 14**), 162 por mano. El equipo que toma debe sumar **más que los defensores**; si no, queda **dedans** («dentro», en francés) y los defensores se lo llevan todo.",
  sections: [
    {
      heading: "Jugadores y cartas",
      blocks: [
        {
          type: "p",
          text: "La Belote usa una **baraja de 32 cartas**: 7, 8, 9, 10, jota, reina, rey y as de cada palo. Cuatro jugadores forman **dos equipos**, con los compañeros sentados uno frente a otro. El juego gira hacia la **derecha** (en sentido contrario a las agujas del reloj), como en Francia.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", tags: ["", "", "compañero", ""] },
          alt: "Una mesa de cartas verde y redonda vista desde arriba. Tú abajo, Shelly a la izquierda, Hops arriba marcado como tu compañero y Pip a la derecha.",
          caption: "Tú y Hops contra Shelly y Pip, como en la Belote de GameLake.",
        },
      ],
    },
    {
      heading: "El reparto y la carta vuelta",
      blocks: [
        {
          type: "p",
          text: "El que reparte da **5 cartas** a cada jugador (3 y luego 2) y pone la siguiente carta **boca arriba** en el centro. Esa carta propone un palo de triunfo.",
        },
      ],
    },
    {
      heading: "Tomar el triunfo (la subasta)",
      blocks: [
        {
          type: "ol",
          items: [
            "**Primera vuelta:** empezando por el jugador a la derecha del que reparte, cada uno **toma** (acepta el palo de la carta vuelta como triunfo) o **pasa**.",
            "**Segunda vuelta:** si todos han pasado, cada jugador puede **elegir otro palo** como triunfo, o volver a pasar.",
            "Si los cuatro pasan dos veces, se recogen las cartas y reparte el siguiente jugador.",
          ],
        },
        {
          type: "p",
          text: "El que toma recibe la **carta vuelta y 2 más**; los demás reciben **3 más**. Ahora todos tienen 8 cartas. El equipo del que toma son los **tomadores**, y el otro equipo, los **defensores**.",
        },
      ],
    },
    {
      heading: "Orden y valor de las cartas",
      blocks: [
        {
          type: "table",
          head: ["Carta", "En triunfo", "En otros palos"],
          rows: [
            ["Jota", "20 (la más alta)", "2"],
            ["9", "14", "0"],
            ["As", "11", "11 (la más alta)"],
            ["10", "10", "10"],
            ["Rey", "4", "4"],
            ["Reina", "3", "3"],
            ["8", "0", "0"],
            ["7", "0", "0"],
          ],
          caption: "Los triunfos van J, 9, A, 10, K, Q, 8, 7. Los demás palos van A, 10, K, Q, J, 9, 8, 7.",
        },
        {
          type: "p",
          text: "Todas las cartas suman **152 puntos**, y la última baza da **10 más** (dix de der, «diez de la última»): **162 puntos** en cada mano.",
        },
      ],
    },
    {
      heading: "Cómo se juegan las bazas",
      blocks: [
        {
          type: "p",
          text: "Sale el jugador a la derecha del que reparte. Las reglas del juego:",
        },
        {
          type: "ul",
          items: [
            "**Sigue el palo** si puedes.",
            "Cuando **salen triunfos**, tienes que poner un **triunfo más alto** que el mejor de la mesa si puedes.",
            "**¿No tienes del palo?** Tienes que **fallar con triunfo**, salvo que tu **compañero vaya ganando** la baza (entonces puedes jugar lo que quieras).",
            "Si un rival ya ha fallado, tienes que **sobrefallar** (poner un triunfo más alto) si puedes; si no puedes, igualmente tienes que jugar un triunfo (**infrafallar**).",
            "Sin cartas del palo ni triunfos, juega cualquier carta.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", trick: ["9s", "7s", "10h", "Kh"], lead: 2, winner: 0, ring: ["9s"], warn: ["7s"] },
          alt: "Una baza con picas de triunfo. Hops, arriba, salió con el 10 de corazones; Shelly, a la izquierda, falló con el 7 de picas (rodeado en naranja); tú sobrefallaste con el 9 de picas (rodeado en verde lima) y Pip, a la derecha, jugó el rey de corazones. Una flecha te señala.",
          caption: "Las picas son triunfo. Hops sale con el 10 de corazones y Shelly falla con el 7. Tú tampoco tienes corazones, así que debes sobrefallar: tu 9 de picas gana la baza.",
        },
        {
          type: "p",
          text: "Gana la baza el **triunfo más alto** o, si no se jugó ninguno, la **carta más alta del palo de salida**.",
        },
      ],
    },
    {
      heading: "Belote y rebelote",
      blocks: [
        {
          type: "p",
          text: "Si tienes el **rey y la reina de triunfo**, sumas **20 puntos**. Di «belote» al jugar la primera de las dos y «rebelote» con la segunda. En GameLake se anuncia por ti.",
        },
      ],
    },
    {
      heading: "La puntuación de una mano: cumplido, dedans o capot",
      blocks: [
        {
          type: "ul",
          items: [
            "**Los tomadores cumplen** si suman **más** que los defensores (belote incluida). Entonces cada equipo se apunta sus propios puntos.",
            "**Dedans** («dentro»): si los tomadores suman menos, los defensores se llevan **los 162 puntos** y todos los anuncios (la belote-rebelote se queda con quien la tenía).",
            "**Litige** («litigio»): un empate. Los defensores se apuntan sus puntos, y los de los tomadores van para quien gane la mano siguiente.",
            "**Capot:** el equipo que gana **las 8 bazas** se apunta **252** en vez de 162.",
          ],
        },
        {
          type: "p",
          text: "Gana el primer equipo que llega a **1000 puntos** al final de una mano (GameLake también ofrece 500 y 1500). El recuento se explica paso a paso en [cómo contar los puntos en la Belote](/es/guias/como-contar-puntos-belote/).",
        },
      ],
    },
    {
      heading: "Anuncios (opcionales)",
      blocks: [
        {
          type: "p",
          text: "Muchas mesas añaden **anuncios** (annonces): puntos extra por escaleras y por cuatro cartas iguales en tu mano, que se declaran con tu primera carta. La tercera (tierce, 3 seguidas) vale 20, la cincuenta (4) 50 y la cien (5) 100; cuatro jotas valen 200, cuatro 9 150, y cuatro ases, 10, reyes o reinas 100. Solo el equipo con el mejor anuncio se apunta los suyos. En GameLake vienen desactivados de serie, como en la mayoría de salas en línea.",
        },
        {
          type: "p",
          text: "¿Listo para jugar? La [Belote de GameLake](/es/juegos/belote/) te pone de pareja con Hops la tortuga, con **Enséñame** para saber si tomar y qué carta jugar.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántas cartas se usan en la Belote?",
      "32: el 7, 8, 9, 10, jota, reina, rey y as de cada palo. Cada jugador recibe 8.",
    ],
    [
      "¿Cuál es la carta más alta en la Belote?",
      "La jota de triunfo (20 puntos), seguida del 9 de triunfo (14). En los demás palos, la más alta es el as.",
    ],
    [
      "¿Cuántos puntos hay en una mano de Belote?",
      "162: 152 en las cartas y 10 por la última baza. Un capot (las 8 bazas) vale 252.",
    ],
    [
      "¿Qué significa dedans en la Belote?",
      "Que el equipo que tomó sumó menos puntos que los defensores, así que los defensores se apuntan los 162 puntos de la mano.",
    ],
    [
      "¿Es obligatorio fallar en la Belote?",
      "Sí, cuando no puedes seguir el palo, salvo que tu compañero ya vaya ganando la baza.",
    ],
    [
      "¿Qué es belote-rebelote?",
      "Tener el rey y la reina de triunfo. Vale 20 puntos y se anuncia al jugar cada una de las dos cartas.",
    ],
  ],
  related: ["belote-scoring", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
