import type { TranslatedArticle } from "../types";

const DEAL = [
  ["Qh"],
  ["3s", "8c"],
  ["Kd", "6h", "Jc"],
  ["2d", "10c", "5h", "Ah"],
  ["7s", "4h", "Qs", "9d", "3c"],
  ["Jd", "6c", "9s", "8h", "2c", "10d"],
  ["Kc", "5d", "4s", "7d", "Ad", "Js", "6s"],
];

const article: TranslatedArticle = {
  source: "pyramid-solitaire-strategy",
  slug: "estrategia-solitario-piramide",
  game: "pyramid",
  title: "Estrategia del solitario Pirámide: 8 consejos para ganar más",
  seoTitle: "Estrategia del solitario Pirámide: 8 consejos | GameLake",
  description:
    "Gana más al solitario Pirámide: empareja dentro de la pirámide, despeja las filas de abajo, elige bien cada pareja, detecta bloqueos y ahorra vueltas.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "La clave para ganar al solitario Pirámide es **emparejar cartas de la pirámide entre sí antes de usar el mazo**, porque las cartas del montón vuelven en la siguiente vuelta pero las de la pirámide solo se van cuando las emparejas. Despeja **primero las filas de abajo**, porque cada carta baja tapa dos de encima. Antes de quitar una pareja, mira **qué descubre**, y vigila los **bloqueos**, como un 4 encima del único 9 que podría quitarlo.",
  sections: [
    {
      heading: "1. Empareja primero las cartas de la pirámide",
      blocks: [
        {
          type: "p",
          text: "Cada carta del mazo vuelve a salir en la siguiente vuelta (mientras te queden vueltas), pero una carta de la pirámide solo se va cuando la emparejas. Así que cuando una carta descubierta de la pirámide puede emparejarse con **otra carta de la pirámide**, suele ser la mejor jugada posible. Guarda el mazo para las cartas que no tienen pareja en la pirámide.",
        },
      ],
    },
    {
      heading: "2. Trabaja de abajo arriba",
      blocks: [
        {
          type: "p",
          text: "Cada carta de la pirámide está tapada por dos cartas de la fila de debajo. Despejar la fila de abajo libera más cartas nuevas, mientras que quitar una carta cerca de la cima no libera nada. Si puedes elegir entre dos parejas iguales, quita la que esté más abajo.",
        },
      ],
    },
    {
      heading: "3. Mira qué descubre una pareja",
      blocks: [
        {
          type: "p",
          text: "Antes de quitar una pareja, mira qué cartas va a liberar. Las mejores parejas **descubren nuevas parejas** para cartas que ya tienes a mano.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: DEAL,
            stock: 20,
            waste: "Qc",
            labels: ["Mazo", "Montón"],
            ring: ["7d", "6s", "Ad", "Qc", "8h", "5d"],
            pairs: [
              ["7d", "6s"],
              ["Ad", "Qc"],
            ],
          },
          alt: "Un reparto de pirámide con la reina de tréboles en el montón. El 7 de diamantes y el 6 de picas de la fila de abajo están unidos por una línea lima discontinua, igual que el as de diamantes y la reina de tréboles del montón. El 8 de corazones de encima y el 5 de diamantes de la fila de abajo tienen un aro lima.",
          caption: "Quita 7 + 6 y as + reina: juntas descubren el 8 de corazones, que hace pareja con el 5 que ya está libre.",
        },
        {
          type: "tip",
          text: "Una pareja que no descubre nada está bien cuando no hay nada mejor, pero una pareja que descubre una carta que puedes jugar enseguida vale por dos jugadas.",
        },
      ],
    },
    {
      heading: "4. Detecta pronto los bloqueos",
      blocks: [
        {
          type: "p",
          text: "La forma más habitual de perder: una carta encima de la carta con la que haría pareja. Un 4 que tapa un 9 nunca podrá emparejarse con ese 9, porque el 9 solo queda libre cuando el 4 ya no está. Cada uno necesita una pareja **distinta**, así que tienes que guardarles los otros 4 y 9.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: DEAL, warn: ["4s", "9s"], note: "El 4 de picas tapa el 9 de picas" },
          alt: "El reparto de pirámide con el 4 de picas de la fila de abajo y el 9 de picas justo encima marcados con un aro naranja.",
          caption: "El 4 de picas tapa el 9 de picas. Guarda otro 9 para el 4 y otro 4 para el 9.",
        },
        {
          type: "p",
          text: "Con los reyes no pasa: se van solos y nunca bloquean nada, así que los reyes de la pirámide nunca son un problema. Pero una reina que tapa un as, una J que tapa un 2 y casos parecidos merecen atención desde el primer vistazo.",
        },
      ],
    },
    {
      heading: "5. Cuenta las parejas que te quedan",
      blocks: [
        {
          type: "p",
          text: "Hay cuatro cartas de cada número. Si ya se han ido tres 9 y quedan dos 4 en la pirámide, uno de esos 4 no se quitará nunca y la partida no se puede ganar. Llevar una cuenta aproximada de las parejas (sobre todo 6–7, 5–8 y 4–9, que es fácil gastar en el mazo) te dice cuándo **no** usar una pareja del montón.",
        },
      ],
    },
    {
      heading: "6. Usa las cartas del montón cuando te queden pocas vueltas",
      blocks: [
        {
          type: "p",
          text: "Con vueltas ilimitadas (el nivel Fácil de GameLake) no hay prisa: deja pasar una carta del montón si la pirámide podría necesitarla después. En **Medio y Difícil** cada vuelta cuenta, así que una carta del montón que encaja normalmente debe usarse, sobre todo en la última vuelta, cuando ya no volverá.",
        },
      ],
    },
    {
      heading: "7. No gastes una carta que necesita la pirámide",
      blocks: [
        {
          type: "p",
          text: "Emparejar una carta del montón con otra del montón o del mazo la quita, pero también quita una pareja que la pirámide podría haber necesitado. Si en la pirámide quedan muchos 6 y 7, piénsatelo dos veces antes de quitar juntos un 6 y un 7 del mazo.",
        },
      ],
    },
    {
      heading: "8. Cuando te atasques, deshaz y vuelve a mirar",
      blocks: [
        {
          type: "p",
          text: "La mayoría de las partidas perdidas vienen de una pareja quitada unas jugadas demasiado pronto. En GameLake puedes deshacer, y **Enséñame** pide al solucionador una jugada que mantenga el reparto ganable: Hops la marca y te dice por qué. Si ya no queda ningún camino ganador, te sugerirá deshacer unas jugadas.",
        },
        {
          type: "p",
          text: "¿Eres nuevo en el juego? Empieza por [cómo jugar al solitario Pirámide](/es/guias/como-jugar-solitario-piramide/) y luego [prueba un reparto](/es/juegos/solitario-piramide/). Todos se pueden ganar.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia para el solitario Pirámide?",
      "Emparejar cartas de la pirámide entre sí antes de usar el mazo, despejar primero las filas de abajo y mirar qué descubre cada pareja antes de quitarla.",
    ],
    [
      "¿Por qué no consigo ganar al solitario Pirámide?",
      "A menudo porque una carta está encima de su única pareja, o porque las parejas se gastaron en el mazo. Además, muchos repartos al azar no se pueden ganar; GameLake solo reparte partidas ganables.",
    ],
    [
      "¿Qué porcentaje de partidas del solitario Pirámide se puede ganar?",
      "Con repartos al azar y vueltas limitadas, solo una minoría. Permitir más vueltas al mazo sube mucho las posibilidades.",
    ],
    [
      "¿Hay que quitar los reyes enseguida?",
      "Sí. Un rey se va solo y nunca necesita pareja, así que quitarlo en cuanto está descubierto no cuesta nada.",
    ],
  ],
  related: ["how-to-play-pyramid-solitaire", "how-to-win-solitaire", "freecell-strategy", "spider-solitaire-strategy"],
};

export default article;
