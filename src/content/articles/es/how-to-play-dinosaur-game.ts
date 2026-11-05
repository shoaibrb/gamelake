import type { TranslatedArticle } from "../types";

/*
 * Numbers and diagrams copied from the English guide (checked there against src/games/dinorun/engine.ts).
 */
const article: TranslatedArticle = {
  source: "how-to-play-dinosaur-game",
  slug: "como-jugar-juego-del-dinosaurio",
  game: "dinorun",
  title: "Cómo jugar al juego del dinosaurio: saltar, agacharse y correr",
  seoTitle: "Cómo jugar al juego del dinosaurio | GameLake",
  description:
    "Cómo funciona el juego del dinosaurio: toca para saltar, mantén para saltar más alto y desliza abajo para agacharte. Obstáculos, puntos y si tiene final.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "En el juego del dinosaurio tu dino corre solo y tú solo haces dos cosas: **saltar** (toca la pantalla o pulsa Espacio o ↑) y **agacharte** (desliza hacia abajo o pulsa ↓). Salta todo lo que haya en el suelo, agáchate bajo lo que vuele a la altura de la cabeza y aguanta mientras el juego se acelera. Tu puntuación sube con cada metro que corres, y la carrera termina cuando chocas con algo.",
  sections: [
    {
      heading: "El objetivo: correr lo más lejos posible",
      blocks: [
        {
          type: "p",
          text: "El juego del dinosaurio es un **juego de correr infinito**. No hay niveles ni línea de meta: la orilla no se acaba nunca y lo único que importa es hasta dónde llegas. En la versión de GameLake, el [juego del dinosaurio](/es/juegos/juego-del-dinosaurio/), un dino de color coral muy simpático corre por la orilla de un lago entre juncos, rocas, troncos y libélulas. Está inspirado en el famoso juego del dinosaurio sin conexión que aparece en los navegadores cuando se cae internet, y se juega igual, así que todo lo que lees aquí también sirve allí.",
        },
        {
          type: "p",
          text: "Tu **puntuación** es la distancia que has corrido en metros, más **10 puntos por cada baya** que recoges por el camino. Tu mejor puntuación en cada nivel se guarda en tu dispositivo.",
        },
      ],
    },
    {
      heading: "Los controles",
      blocks: [
        {
          type: "table",
          head: ["Para…", "En el móvil o la tableta", "Con teclado"],
          rows: [
            ["Empezar a correr", "Toca la orilla", "Espacio"],
            ["Saltar", "Toca", "Espacio, ↑ o W"],
            ["Saltar más alto", "Deja el dedo apoyado", "Mantén Espacio"],
            [
              "Agacharte",
              "Desliza hacia abajo o mantén el botón ↓",
              "Mantén ↓ o S",
            ],
            ["Bajar rápido de un salto", "Desliza hacia abajo en el aire", "↓ en el aire"],
            ["Pausa", "El botón de pausa", "P o Esc"],
          ],
          caption: "Con ratón, también puedes hacer clic en la orilla para saltar.",
        },
        {
          type: "p",
          text: "No hay nada más: no se corre a izquierda ni a derecha y no hay ataques. Todo el juego consiste en **calcular bien el momento** de esos dos movimientos.",
        },
      ],
    },
    {
      heading: "Saltar: un toque para saltos cortos, mantén para los grandes",
      blocks: [
        {
          type: "p",
          text: "Un **toque** rápido da un salto corto: el dino se queda en el aire algo más de medio segundo y sube hasta una vez y media su propia altura. Basta para juncos, rocas y troncos cortos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [20, 330],
            obstacles: [{ kind: "reed", x: 120, n: 2, ring: "lime" }],
            jumps: [{ x: 40, v: 5.6 }],
            ghosts: [
              { x: 40, h: 0, pose: "run" },
              { x: 90, h: 67 },
              { x: 186, h: 62 },
            ],
            dino: { x: 135, h: 87, pose: "air" },
          },
          alt: "Vista lateral de la orilla. El dino despega un poco antes de un grupo de dos juncos, sigue un arco de puntos por encima de ellos y aterriza bastante más allá.",
          caption:
            "Un salto con un toque por encima de dos juncos. La línea de puntos es el camino de los pies del dino, calculado con la física de salto real del juego.",
        },
        {
          type: "p",
          text: "Si **mantienes** el salto (dejas el dedo en la pantalla o mantienes Espacio), el dino sigue subiendo un momento más: un salto mantenido llega a una vez y media la altura y dura en el aire un tercio más, aproximadamente. Lo necesitas para los **troncos largos** y, más adelante en la carrera, para **dos obstáculos muy juntos** que tiene que pasar un solo salto.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dinorun",
            window: [30, 360],
            obstacles: [{ kind: "log", x: 170, w: 92 }],
            jumps: [
              { x: 60, v: 5.6, color: "orange" },
              { x: 60, v: 5.6, hold: 14, color: "lime" },
            ],
            dino: { x: 60, h: 0, pose: "run" },
          },
          alt: "Dos arcos de salto de puntos salen del mismo sitio antes de un tronco largo. El arco naranja, más bajo, cae sobre el extremo del tronco; el arco verde lima, más alto, aterriza más allá.",
          caption:
            "Mismo punto de despegue y misma velocidad: un toque (naranja) cae en el extremo del tronco largo y un salto mantenido (lima) lo pasa.",
        },
        {
          type: "tip",
          text: "El momento importa más que la altura. Si saltas **demasiado pronto**, caes encima del obstáculo; un salto rápido funciona hasta el último instante antes de llegar a él. Si pulsas saltar justo antes de aterrizar de un salto anterior, el dino vuelve a saltar en cuanto toca el suelo.",
        },
      ],
    },
    {
      heading: "Agacharse: solo ante libélulas a la altura de la cabeza",
      blocks: [
        {
          type: "p",
          text: "Pasado el primer tramo de orilla empiezan a llegar **libélulas**, un poco más rápidas que el suelo. Vuelan a tres alturas, y cada una pide algo distinto:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 140, y: 6, ring: "lime" }],
                jumps: [{ x: 70, v: 5.6 }],
                dino: { x: 70, h: 0, pose: "run" },
              },
              alt: "Una libélula que vuela justo por encima del suelo, con un arco de salto de puntos por encima.",
              caption: "Baja: sáltala, como una roca.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 34, ring: "lime" }],
                dino: { x: 62, h: 0, pose: "duck" },
              },
              alt: "Un dino agachado con una libélula que pasa justo por encima de su espalda.",
              caption: "A la altura de la cabeza: agáchate.",
            },
            {
              diagram: {
                kind: "dinorun",
                window: [30, 230],
                obstacles: [{ kind: "fly", x: 112, y: 66 }],
                dino: { x: 62, h: 0, pose: "run" },
              },
              alt: "Un dino de pie con una libélula que vuela muy por encima de su cabeza.",
              caption: "Alta: sigue corriendo.",
            },
          ],
        },
        {
          type: "p",
          text: "Agacharse en el aire también es útil: hace que el dino **baje rápido**, así que si saltaste demasiado pronto puedes volver al suelo a tiempo para el siguiente obstáculo.",
        },
      ],
    },
    {
      heading: "Todo lo que hay en la orilla y qué hacer",
      blocks: [
        {
          type: "table",
          head: ["Obstáculo", "Cómo es", "Qué hacer"],
          rows: [
            ["Juncos", "De 1 a 3 espadañas con la punta marrón", "Toca para saltar"],
            ["Roca", "Una piedra gris pequeña o grande", "Toca para saltar"],
            [
              "Tronco",
              "Un tronco caído y largo, a veces con una seta",
              "Mantén en los largos",
            ],
            [
              "Dos seguidos",
              "Una roca pequeña justo detrás de otra cosa",
              "Un salto mantenido pasa los dos",
            ],
            ["Libélula baja", "Vuela justo por encima del suelo", "Salta"],
            [
              "Libélula a la altura de la cabeza",
              "A la altura de la cabeza del dino",
              "Agáchate",
            ],
            ["Libélula alta", "Muy por encima del dino", "Nada: pasa por debajo"],
            [
              "Bayas",
              "Racimos azules o rosas, algunos flotando en lo alto",
              "Atraviésalas corriendo o saltando: 10 puntos cada una",
            ],
          ],
        },
      ],
    },
    {
      heading: "La velocidad, la noche y ¿se acaba alguna vez?",
      blocks: [
        {
          type: "p",
          text: "La carrera **se acelera** todo el rato hasta llegar a su velocidad máxima, más o menos al minuto y medio en Medio. Más velocidad significa menos tiempo para reaccionar, pero también saltos más largos, así que el momento justo va cambiando.",
        },
        {
          type: "p",
          text: "Cada **700 metros** atardece y la orilla se hace de noche durante un rato, con estrellas, la luna y colores más oscuros; luego vuelve el sol. Por la noche no cambia nada más, pero es un momento clásico para despistarse.",
        },
        {
          type: "p",
          text: "Y no, el juego **no se acaba nunca** por sí solo: el recorrido sigue para siempre. Una carrera solo termina cuando chocas con algo (en Fácil tienes tres corazones, así que hacen falta tres golpes).",
        },
      ],
    },
    {
      heading: "Modos, Enséñame y el Aspecto clásico",
      blocks: [
        {
          type: "ul",
          items: [
            "**Fácil** empieza más despacio, te da 3 corazones y tarda más en traer libélulas. Ideal para niños y primeras carreras.",
            "En **Medio** y **Difícil** la carrera acaba con el primer golpe; Difícil es más rápido desde el principio, con más libélulas y huecos más justos.",
            "El **Diario** es el mismo recorrido para todos los jugadores ese día, así que puedes comparar distancias con tus amigos.",
            "**Carrera** te pone en el mismo recorrido que otro jugador al mismo tiempo. Su dino fantasma corre a tu lado y gana quien llegue más lejos.",
            "Con **Enséñame**, Hops la tortuga marca el siguiente obstáculo y te dice «salta» o «agáchate» en el momento justo, con el motivo. Las carreras con ayuda no cuentan para tu récord.",
            "El **Aspecto clásico** cambia a píxeles grises sobre blanco, como el juego del navegador sin conexión, y los colores se invierten de noche.",
          ],
        },
        {
          type: "p",
          text: "¿Listo para batir tu récord? Lee nuestros [trucos del juego del dinosaurio para hacer un récord](/es/guias/trucos-juego-del-dinosaurio/), o [juega ya al juego del dinosaurio](/es/juegos/juego-del-dinosaurio/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega al juego del dinosaurio?",
      "Toca la pantalla o pulsa Espacio para saltar, y desliza hacia abajo o pulsa ↓ para agacharte. Salta todo lo que haya en el suelo, agáchate bajo las libélulas que vuelan a la altura de la cabeza y corre lo más lejos que puedas.",
    ],
    [
      "¿Cómo se salta más alto en el juego del dinosaurio?",
      "Mantén el salto en lugar de dar un toque: deja el dedo en la pantalla o mantén Espacio. Un salto mantenido llega a una vez y media la altura y dura más en el aire.",
    ],
    [
      "¿El juego del dinosaurio tiene final?",
      "No. Es un juego de correr infinito: el recorrido nunca se acaba. Se acelera hasta una velocidad máxima y la carrera termina cuando chocas con algo.",
    ],
    [
      "¿Cómo se agacha uno en el móvil?",
      "Desliza hacia abajo sobre el juego, o mantén pulsado el botón redondo ↓ de la esquina de abajo. Suelta para volver a ponerte de pie.",
    ],
    [
      "¿Puedo jugar al juego del dinosaurio sin que se caiga internet?",
      "Sí. El juego del dinosaurio de GameLake se juega igual en cualquier navegador, en el móvil o el ordenador, cuando quieras. Es gratis y no necesita descargas ni cuenta.",
    ],
  ],
  related: [
    "dinosaur-game-high-score-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
