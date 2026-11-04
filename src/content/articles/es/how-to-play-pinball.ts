import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinball",
  slug: "como-jugar-pinball",
  game: "pinball",
  title: "Cómo jugar al pinball: reglas, controles y puntuación",
  seoTitle: "Cómo jugar al pinball: reglas y controles | GameLake",
  description:
    "Cómo jugar al pinball: lanza con el lanzador, mantén la bola con los flippers, suma en bumpers, carriles y blancos, y logra el multibola. Gratis online.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para jugar al pinball, **lanza la bola con el lanzador** y mantenla en juego con los **dos flippers** de abajo. Todo lo que toca la bola (bumpers, blancos, carriles, rampas o agujeros) suma puntos. Si la bola cae por detrás de los flippers, **se pierde**; normalmente tienes **tres bolas**, y la partida termina cuando cae la última. El objetivo es conseguir la puntuación más alta.",
  sections: [
    {
      heading: "¿Qué es el pinball?",
      blocks: [
        {
          type: "p",
          text: "El pinball se juega en una mesa inclinada con una bola de acero. La gravedad tira de la bola hacia ti, y la única forma de devolverla arriba son dos palas planas llamadas **flippers**. Por la mesa hay cosas a las que darles, cada una con sus puntos, y casi todas las mesas tienen una serie de objetivos (encender estos carriles, tumbar aquellos blancos) que desbloquean premios mayores.",
        },
        {
          type: "p",
          text: "No hay línea de meta. Cada partida es una carrera contra el desagüe: cuanto más tiempo mantengas la bola viva y mejor apuntes, más alta será tu puntuación. Por eso una partida puede durar 30 segundos y la siguiente, diez minutos.",
        },
      ],
    },
    {
      heading: "Las partes de una mesa de pinball",
      blocks: [
        {
          type: "p",
          text: "Cada mesa es distinta, pero casi todas comparten las mismas partes básicas. Aquí las tienes en la mesa del lago de GameLake:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            labels: [
              "lanes",
              "bumpers",
              "hop",
              "drops",
              "saucer",
              "orbits",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "La mesa de pinball de GameLake vista desde arriba. Arriba, tres carriles entre cuatro postes. Debajo, tres bumpers rosas de loto. En la pared izquierda, tres blancos rosas marcados con H, O y P. En el centro, una fila de cuatro blancos de nenúfar. A la derecha, el agujero redondo de un tronco. Dos canales laterales suben por las paredes izquierda y derecha. Cerca de abajo, dos gomas triangulares sobre dos flippers verde lima, con el desagüe entre los flippers.",
          caption:
            "Las partes principales de la mesa. El carril de salida con el lanzador sube por el lado derecho.",
        },
        {
          type: "ul",
          items: [
            "**Lanzador y carril de salida:** el muelle de la derecha que lanza cada bola nueva.",
            "**Flippers:** tus controles. Cada uno sube cuando pulsas su botón.",
            "**Bumpers:** postes redondos que despiden la bola cuando la tocan. En GameLake son flores de loto.",
            "**Gomas (slingshots):** los triángulos que hay sobre los flippers. Sus lados de goma lanzan la bola de un lado a otro de la mesa.",
            "**Carriles:** canales estrechos por los que rueda la bola. Aquí, los tres carriles de nenúfar de arriba.",
            "**Blancos:** cosas a las que darles. Los blancos fijos (H, O y P) se quedan en su sitio; los abatibles (los nenúfares) se tumban al golpearlos.",
            "**Agujero:** un hueco que atrapa la bola un momento y la vuelve a expulsar. En esta mesa es el tronco hueco de Hops.",
            "**Órbitas:** bucles largos alrededor de la parte de arriba de la mesa, con entrada por la izquierda o por la derecha.",
            "**Carriles interiores, exteriores y desagüe:** los canales de abajo. Los carriles interiores devuelven la bola a un flipper; los exteriores y el hueco entre los flippers la pierden.",
          ],
        },
      ],
    },
    {
      heading: "Lanzar la bola",
      blocks: [
        {
          type: "p",
          text: "Cada bola empieza sobre el lanzador, en el carril de salida. Tira del lanzador hacia atrás y suelta: cuanto más tiras, más fuerte sube la bola por el carril y da la vuelta por la parte de arriba de la mesa.",
        },
        {
          type: "table",
          head: ["Dispositivo", "Cómo lanzar en GameLake"],
          rows: [
            [
              "Móvil o tableta",
              "Arrastra hacia abajo en cualquier parte de la mesa y suelta (o toca el carril de salida para un tiro medio).",
            ],
            [
              "Ordenador",
              "Mantén Espacio (o ↓) y suelta. Cuanto más tiempo lo mantienes, más tiras.",
            ],
          ],
        },
        {
          type: "tip",
          text: "Muchas mesas premian un lanzamiento perfecto con un **tiro de habilidad**. En GameLake, uno de los tres carriles de arriba parpadea en naranja mientras la bola espera. Lanza con la fuerza justa para que la bola pase por ese carril y ganarás **3.000 puntos**.",
        },
      ],
    },
    {
      heading: "Usar los flippers",
      blocks: [
        {
          type: "p",
          text: "El botón izquierdo mueve el flipper izquierdo y el derecho, el derecho. Un flipper solo se queda arriba mientras mantienes su botón, así que un toque rápido da un golpe rápido y mantenerlo deja el flipper levantado.",
        },
        {
          type: "table",
          head: ["Dispositivo", "Flipper izquierdo", "Flipper derecho"],
          rows: [
            [
              "Móvil o tableta",
              "Toca la mitad izquierda de la mesa",
              "Toca la mitad derecha",
            ],
            ["Ordenador", "← o Z", "→ o M"],
          ],
        },
        {
          type: "p",
          text: "¿No sabes qué hacer? Pulsa **Enséñame** y Hops marca el próximo tiro y el punto del flipper desde el que golpear (las partidas con ayuda no cuentan para el récord). Dos cosas que conviene saber desde el principio. Primero, un flipper levantado **atrapa** la bola: si la dejas rodar sobre un flipper que mantienes arriba, se para al pie del flipper y puedes tomarte tu tiempo. Segundo, el **punto** del flipper donde está la bola decide adónde va, algo que los [trucos de pinball](/es/guias/trucos-pinball/) explican con diagramas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: ["up", "down"],
            balls: [{ x: 116, y: 609 }],
            labels: ["inlanes", "outlanes", "slings"],
          },
          alt: "La parte de abajo de la mesa de pinball. El flipper izquierdo está levantado y la bola descansa donde el flipper se junta con el carril interior de encima. Las etiquetas señalan el carril interior izquierdo, el carril exterior izquierdo junto a la pared y las gomas.",
          caption:
            "Mantener arriba el flipper izquierdo atrapa la bola donde el flipper se junta con el carril interior.",
        },
      ],
    },
    {
      heading: "Cómo se puntúa",
      blocks: [
        {
          type: "p",
          text: "Todo lo que golpea la bola da puntos, pero las puntuaciones grandes llegan al completar objetivos. Esto es lo que vale cada cosa en la mesa de GameLake, antes del multiplicador:",
        },
        {
          type: "table",
          head: ["Lo que golpeas", "Puntos"],
          rows: [
            ["Goma", "30"],
            ["Bumper de loto", "100"],
            ["Blanco abatible de nenúfar", "400 (los cuatro: +2.000)"],
            [
              "Blanco H, O o P",
              "500 al encenderse (los tres: +1.500 y se enciende el multibola)",
            ],
            [
              "Carril de nenúfar de arriba",
              "500 al encenderse (los tres: +1.000 y sube el multiplicador)",
            ],
            [
              "Órbita (bucle izquierdo o derecho)",
              "1.000 (3.000 durante el multibola)",
            ],
            [
              "Tronco de Hops",
              "750 (2.500 cuando empieza el multibola, 5.000 por un jackpot durante el multibola)",
            ],
            ["Tiro de habilidad", "3.000"],
            [
              "Combo (dos tiros grandes en menos de 4 segundos)",
              "500 × el número del combo",
            ],
          ],
          caption:
            "Cada puntuación se multiplica por el multiplicador del momento (de ×1 a ×5).",
        },
        {
          type: "p",
          text: "El **multiplicador** es el número más importante de la mesa. Cada vez que enciendes los tres carriles de arriba sube uno, hasta un máximo de **×5**, y multiplica todo, jackpots incluidos. Vuelve a ×1 cuando se pierde la bola, así que súbelo pronto con cada bola. Además, al mover los flippers cambian los carriles encendidos de arriba, así que puedes poner el carril apagado bajo una bola que cae.",
        },
        {
          type: "p",
          text: "Cuando pierdes una bola también recibes un **bonus de fin de bola**: un poco por cada carril, blanco y tiro que hiciste con esa bola, por el multiplicador.",
        },
      ],
    },
    {
      heading: "Perder la bola, bola salvada y rebotes",
      blocks: [
        {
          type: "p",
          text: "Una bola se pierde cuando cae entre los flippers (por el centro) o por un **carril exterior**, el canal de fuera junto a cada pared lateral. El canal de dentro que está a su lado, el **carril interior**, es seguro: devuelve la bola rodando a un flipper.",
        },
        {
          type: "ul",
          items: [
            "**Bola salvada:** durante los primeros segundos después de cada lanzamiento, una bola perdida vuelve directamente al juego. El nenúfar entre los flippers parpadea mientras está activa (15 segundos en Fácil, 8 en Medio, 4 en Difícil).",
            "**Rebotes:** cuando la flecha al pie de un carril exterior está encendida, una bola que cae por él sale disparada de nuevo hacia arriba. Tumba los cuatro nenúfares para encender los dos. En Fácil están siempre encendidos y se vuelven a encender solos.",
          ],
        },
      ],
    },
    {
      heading: "Multibola y jackpots",
      blocks: [
        {
          type: "p",
          text: "El multibola es tener más de una bola en la mesa a la vez, y es donde están las puntuaciones más grandes. Golpea los blancos **H, O y P** de la izquierda para encenderlo y luego mete la bola en el **tronco de Hops**, a la derecha. Hops la retiene un momento mientras salen dos bolas más, y tienes 12 segundos de bola salvada para situarte.",
        },
        {
          type: "p",
          text: "Mientras haya al menos dos bolas en juego, el tronco paga un **jackpot** de 5.000 puntos (por tu multiplicador). Después de un jackpot, haz una órbita para volver a encenderlo. El multibola termina cuando te queda una sola bola.",
        },
      ],
    },
    {
      heading: "Modos, la mesa del día y la carrera online",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Bolas", "Bola salvada", "Qué cambia"],
          rows: [
            ["Fácil", "5", "15 s", "Menos inclinación, rebotes siempre activos"],
            ["Medio", "3", "8 s", "La mesa estándar"],
            ["Difícil", "3", "4 s", "Mesa más inclinada y más rápida"],
            [
              "Diario",
              "3",
              "8 s",
              "Medio, con la misma suerte de mesa para todos ese día",
            ],
            [
              "Carrera (online)",
              "3",
              "8 s",
              "3 minutos contra otro jugador en la misma mesa; gana la puntuación más alta",
            ],
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega al pinball si eres principiante?",
      "Lanza la bola con el lanzador y luego pulsa el flipper del lado por el que baja la bola. No muevas los dos flippers cada vez; mueve solo aquel hacia el que va la bola. Mantén un flipper arriba para atrapar la bola cuando necesites un momento para pensar.",
    ],
    [
      "¿Cuál es el objetivo del pinball?",
      "Sumar todos los puntos que puedas antes de que caiga tu última bola. No hay nivel que terminar: el resultado es la puntuación, así que juegas para superar tu récord o el de otra persona.",
    ],
    [
      "¿Cuántas bolas tienes en el pinball?",
      "Casi todos los juegos te dan tres bolas. En GameLake tienes tres en Medio y Difícil, y cinco en Fácil. La bola salvada y los rebotes pueden devolverte una bola perdida.",
    ],
    [
      "¿Qué es el desagüe en el pinball?",
      "El desagüe es la salida por la que la bola cae de la parte de abajo de la mesa, ya sea entre los flippers o por un carril exterior lateral; esa bola se ha acabado.",
    ],
    [
      "¿Qué es el multibola en el pinball?",
      "El multibola es un modo con dos o más bolas en juego a la vez, normalmente con jackpots que valen mucho más que los tiros normales. En GameLake se enciende con los blancos H-O-P y empieza en el tronco de Hops.",
    ],
    [
      "¿Puedo jugar al pinball en el móvil?",
      "Sí. El pinball de GameLake está hecho para móviles: toca la mitad izquierda o derecha de la mesa para mover los flippers y arrastra hacia abajo para lanzar. Es gratis en el navegador, sin descargas.",
    ],
  ],
  related: [
    "pinball-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
