import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinball",
  slug: "como-jugar-pinball",
  game: "pinball",
  title: "Cómo jugar al pinball: reglas, controles y puntuación",
  seoTitle: "Cómo jugar al pinball: reglas y controles | GameLake",
  description: "Cómo jugar al pinball: lanza con el lanzador, mantén la bola con los flippers, suma en bumpers, carriles y blancos, y logra el multibola. Gratis online.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer: "Para jugar al pinball, **lanza la bola con el lanzador** y mantenla en juego con los **dos flippers** de abajo. Todo lo que toca la bola (bumpers, dianas, carriles, órbitas o agujeros) suma puntos. Si la bola cae por detrás de los flippers, **se pierde**; normalmente tienes **tres bolas**, y la partida termina cuando cae la última. El objetivo es conseguir la puntuación más alta.",
  sections: [
    {
      heading: "¿Qué es el pinball?",
      blocks: [
        {
          type: "p",
          text: "El pinball se juega en una mesa inclinada con una bola de acero. La gravedad tira de la bola hacia ti, y la única forma de devolverla arriba son dos palas planas llamadas **flippers**. Por la mesa hay cosas a las que darles, cada una con sus puntos, y casi todas las mesas tienen una serie de objetivos (encender estos carriles, tumbar aquellas dianas, acertar ese tiro) que desbloquean premios mayores.",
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
          text: "Cada mesa es distinta, pero casi todas comparten las mismas partes básicas. Aquí las tienes en la mesa Cielo de medianoche de GameLake:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            labels: [
              "lanes",
              "bumpers",
              "bay",
              "whirlpool",
              "light",
              "orbits",
              "scoops",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "La mesa de pinball Cielo de medianoche de GameLake vista desde arriba. Arriba, cuatro carriles marcados con S, T, A y R, con tres bumpers con forma de planeta debajo. A la izquierda, la Bahía del Cometa: una cámara con paredes, tres bumpers pequeños dentro y una boca ancha que mira al flipper derecho. Por cada lado de la mesa sube un carril que da la vuelta por arriba: la órbita izquierda, con un molinete, y a la derecha el carril del telescopio, cada uno con un hoyo lanzador al pie. A la derecha del centro, el agujero redondo del Remolino Estelar, con cuatro dianas marcadas con M, O, O y N en la pared de al lado. En el centro, una fila de tres dianas abatibles. Cerca de abajo, las luces del multiplicador, dos gomas sobre dos flippers de marfil, un carril interior y otro exterior a cada lado, y el desagüe entre los flippers.",
          caption: "Las partes principales de la mesa. El carril de salida con el lanzador sube por el lado derecho.",
        },
        {
          type: "ul",
          items: [
            "**Lanzador y carril de salida:** el muelle de la derecha que lanza cada bola nueva.",
            "**Flippers:** tus controles. Cada uno sube cuando pulsas su botón.",
            "**Bumpers:** postes redondos que despiden la bola cuando la tocan. Aquí hay tres planetas brillantes bajo los carriles de arriba y tres pequeños dentro de la Bahía del Cometa.",
            "**Gomas (slingshots):** los triángulos que hay sobre los flippers. Sus lados de goma lanzan la bola de un lado a otro de la mesa.",
            "**Carriles:** canales estrechos por los que rueda la bola. Aquí, los cuatro carriles S-T-A-R de arriba.",
            "**Órbitas:** carriles que suben por los lados de la mesa y dan la vuelta por arriba. La órbita izquierda tiene un molinete; la derecha es el carril del telescopio. Al pie de cada una hay un **hoyo lanzador**: una bola que rueda sobre su placa discontinua cae dentro y sale disparada carril arriba. Una bola que sube por una órbita baja por la otra y pasa por encima del hoyo de ese carril.",
            "**Bahía del Cometa:** un hueco con paredes a la izquierda, con tres bumpers pequeños dentro. Su boca ancha mira al flipper derecho, y un tiro dentro vale mucho.",
            "**Dianas:** cosas a las que darles. Las fijas (M, O, O y N, a la derecha) se quedan en su sitio; las abatibles (las tres del centro) se tumban al golpearlas.",
            "**Agujero de captura:** un hueco que retiene la bola. En esta mesa es el Remolino Estelar, a la derecha del centro. Atrapa la bola siempre, la retiene un momento y la devuelve al flipper izquierdo; con las tres dianas abatibles tumbadas, en cambio, la retiene para el multibola.",
            "**Molinete:** la paleta que cruza la órbita izquierda. Gira al pasar la bola y puntúa por cada vuelta.",
            "**Carriles interiores, exteriores y desagüe:** los canales de abajo. Los interiores devuelven la bola a un flipper; los carriles exteriores de los lados y el hueco entre los flippers la pierden.",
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
          head: [
            "Dispositivo",
            "Cómo lanzar en GameLake",
          ],
          rows: [
            [
              "Móvil o tableta",
              "Arrastra hacia abajo en cualquier punto de la mesa y suelta (o toca el carril de salida para un lanzamiento medio).",
            ],
            [
              "Ordenador",
              "Mantén Espacio (o ↓) y suelta. Cuanto más lo mantienes, más tiras.",
            ],
          ],
        },
        {
          type: "tip",
          text: "Muchas mesas premian un lanzamiento perfecto con un **tiro de habilidad**. En GameLake, uno de los cuatro carriles de arriba parpadea mientras la bola espera. Lanza con la fuerza justa para que caiga por ese carril y ganarás **5.000 puntos**.",
        },
      ],
    },
    {
      heading: "Usar los flippers",
      blocks: [
        {
          type: "p",
          text: "El botón izquierdo mueve el flipper izquierdo y el derecho, el derecho. Un flipper solo se queda arriba mientras mantienes su botón: un toque rápido da un golpe rápido y mantenerlo deja el flipper levantado.",
        },
        {
          type: "table",
          head: [
            "Dispositivo",
            "Flipper izquierdo",
            "Flipper derecho",
          ],
          rows: [
            [
              "Móvil o tableta",
              "Toca la mitad izquierda de la mesa",
              "Toca la mitad derecha",
            ],
            [
              "Ordenador",
              "← o Z",
              "→ o M",
            ],
          ],
        },
        {
          type: "p",
          text: "¿No sabes qué hacer? Pulsa **Enséñame** y Hops marca el próximo tiro y el punto del flipper desde el que darle (las partidas con ayuda no cuentan para el récord). Dos cosas que conviene saber desde el principio. Primero, un flipper levantado **atrapa** la bola: deja que ruede sobre un flipper que mantienes arriba y se para en la base, así puedes tomarte tu tiempo. Segundo, el **punto** del flipper donde está la bola decide adónde va, como explica con diagramas la [guía de trucos de pinball](/es/guias/trucos-pinball/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: [
              "up",
              "down",
            ],
            balls: [
              { x: 155, y: 898 },
            ],
            labels: [
              "inlanes",
              "outlanes",
              "slings",
            ],
          },
          alt: "La parte de abajo de la mesa de pinball. El flipper izquierdo está levantado y la bola descansa donde el flipper se junta con el carril interior que tiene encima. Las etiquetas señalan el carril interior izquierdo, el carril exterior de la derecha junto al carril de salida y las gomas.",
          caption: "Mantener el flipper izquierdo arriba atrapa la bola donde el flipper se junta con el carril interior.",
        },
      ],
    },
    {
      heading: "Cómo se puntúa",
      blocks: [
        {
          type: "p",
          text: "Todo lo que toca la bola da puntos, pero las puntuaciones grandes llegan al completar objetivos. Esto es lo que vale cada cosa en la mesa de GameLake, antes del multiplicador:",
        },
        {
          type: "table",
          head: [
            "Qué golpeas",
            "Puntos",
          ],
          rows: [
            [
              "Goma",
              "30",
            ],
            [
              "Molinete",
              "50 por cada vuelta",
            ],
            [
              "Bumper planeta",
              "100, 50 o 25 (cada planeta paga lo suyo)",
            ],
            [
              "Bumper de la Bahía del Cometa",
              "50",
            ],
            [
              "Diana abatible",
              "400 (las tres: +2.000 y se enciende la captura del Remolino Estelar)",
            ],
            [
              "Diana M, O, O o N",
              "500 al encenderse (las cuatro: +2.500 y se encienden los dos rebotes)",
            ],
            [
              "Carril S-T-A-R de arriba",
              "500 al encenderse (los cuatro: +1.500 y sube el multiplicador)",
            ],
            [
              "Órbita izquierda",
              "1.000 (3.000 durante el multibola)",
            ],
            [
              "Tiro a la Bahía del Cometa",
              "1.500 (3.000 durante el multibola)",
            ],
            [
              "Carril del telescopio",
              "2.000 (4.000 durante el multibola)",
            ],
            [
              "Remolino Estelar",
              "1.000; con la captura encendida, 1.500 por bola retenida y 5.000 al empezar el multibola; 7.500 por jackpot",
            ],
            [
              "Tiro de habilidad",
              "5.000",
            ],
            [
              "Combo (tiros grandes en menos de 4 segundos)",
              "500 × el número del combo",
            ],
          ],
          caption: "Toda puntuación se multiplica por el multiplicador del momento (de ×1 a ×5).",
        },
        {
          type: "p",
          text: "El **multiplicador** es el número más importante de la mesa. Cada vez que enciendes los cuatro carriles de arriba sube un punto, hasta un máximo de **×5**, y lo multiplica todo, jackpots incluidos. Vuelve a ×1 cuando se pierde la bola, así que súbelo pronto con cada bola. Además, cada golpe de flipper desplaza los carriles encendidos, así que puedes mover un carril apagado bajo una bola que cae.",
        },
        {
          type: "p",
          text: "Cuando se pierde una bola también recibes un **bonus de fin de bola**: un poco por cada carril, diana y tiro que hiciste con esa bola, por el multiplicador.",
        },
      ],
    },
    {
      heading: "Misiones",
      blocks: [
        {
          type: "p",
          text: "La barra de encima de la mesa muestra siempre tu **misión** actual. Complétala para ganar un buen bonus y empieza la siguiente. Van en este orden:",
        },
        {
          type: "table",
          head: [
            "Misión",
            "Qué hacer",
            "Bonus",
          ],
          rows: [
            [
              "1",
              "Enciende los cuatro carriles S-T-A-R",
              "5.000",
            ],
            [
              "2",
              "Rebota 25 veces en los bumpers de la Bahía del Cometa",
              "7.500",
            ],
            [
              "3",
              "Retén 3 bolas en el Remolino Estelar",
              "10.000",
            ],
            [
              "4",
              "Haz 5 veces el carril del telescopio",
              "15.000",
            ],
            [
              "5",
              "Completa M-O-O-N con las dianas de la derecha",
              "20.000",
            ],
            [
              "6",
              "Cielo de medianoche: 3 tiros grandes (las órbitas, la Bahía del Cometa o el Remolino Estelar) en 40 segundos, de 10.000 cada uno",
              "50.000",
            ],
          ],
          caption: "Los bonus de misión también se multiplican. Tras la sexta, las misiones vuelven a empezar y pagan el doble, luego el triple, y así sucesivamente.",
        },
        {
          type: "p",
          text: "Las misiones siguen de una bola a otra, así que perder una bola no te quita lo que llevas. Solo los carriles de arriba se borran al perder una bola.",
        },
      ],
    },
    {
      heading: "Perder la bola, bola salvada y rebote",
      blocks: [
        {
          type: "p",
          text: "Una bola se pierde cuando cae entre los flippers (por el centro) o por un **carril exterior**, el canal de fuera de cada lado: junto a la pared del mueble a la izquierda y junto al carril de salida a la derecha. Los canales de dentro, los **carriles interiores**, son seguros: devuelven la bola a un flipper. Una bola que baja por una órbita rueda por una guía hasta el carril interior, no hasta el exterior.",
        },
        {
          type: "ul",
          items: [
            "**Bola salvada:** durante los primeros segundos tras cada lanzamiento, una bola perdida vuelve directamente al juego. La luz entre los flippers parpadea mientras está activa (15 segundos en Fácil, 8 en Medio, 4 en Difícil).",
            "**Rebote (kickback):** cada carril exterior tiene uno. Cuando la luz al pie de un carril exterior está encendida, una bola que cae por ahí sale disparada hacia arriba. Completa M-O-O-N para encender los dos. En Fácil empiezan encendidos y se vuelven a encender solos.",
          ],
        },
      ],
    },
    {
      heading: "Multibola y jackpots",
      blocks: [
        {
          type: "p",
          text: "El multibola significa más de una bola en la mesa a la vez, y es donde están las puntuaciones más altas. Tumba las **tres dianas abatibles** para encender la captura del **Remolino Estelar** y mete la bola para retenerla. Las dianas vuelven a levantarse tras cada bola retenida. Retén una tercera y salen dos bolas más, con 12 segundos de bola salvada para que te acomodes.",
        },
        {
          type: "p",
          text: "El multibola empieza con el **jackpot** encendido: mete la bola en el Remolino Estelar para ganar 7.500 puntos (por tu multiplicador). Tras un jackpot, haz una órbita o un tiro a la Bahía del Cometa para volver a encenderlo. Mientras dura el multibola, esos tiros también pagan más. Termina cuando te queda una sola bola.",
        },
      ],
    },
    {
      heading: "Modos, la mesa del día y la carrera online",
      blocks: [
        {
          type: "table",
          head: [
            "Modo",
            "Bolas",
            "Bola salvada",
            "Qué cambia",
          ],
          rows: [
            [
              "Fácil",
              "5",
              "15 s",
              "Pendiente más suave, rebote siempre activo",
            ],
            [
              "Medio",
              "3",
              "8 s",
              "La mesa estándar",
            ],
            [
              "Difícil",
              "3",
              "4 s",
              "Mesa más inclinada y rápida",
            ],
            [
              "Del día",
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
      "¿Cómo se juega al pinball para principiantes?",
      "Lanza la bola con el lanzador y pulsa el flipper del lado por el que baja la bola. No muevas los dos flippers cada vez; mueve solo aquel hacia el que va la bola. Mantén un flipper arriba para atrapar la bola cuando necesites un momento para pensar.",
    ],
    [
      "¿Cuál es el objetivo del pinball?",
      "Sumar todos los puntos posibles antes de que caiga tu última bola. No hay un nivel que terminar: la puntuación es el resultado, así que juegas para batir tu récord o el de otra persona.",
    ],
    [
      "¿Cuántas bolas tienes en el pinball?",
      "Casi todos los juegos dan tres bolas. En GameLake tienes tres en Medio y Difícil, y cinco en Fácil. La bola salvada y el rebote pueden devolverte una bola perdida.",
    ],
    [
      "¿Qué es el desagüe en el pinball?",
      "Es cuando la bola cae por la parte de abajo de la mesa, entre los flippers o por un carril exterior del lado, y esa bola se acaba.",
    ],
    [
      "¿Qué es el multibola en el pinball?",
      "Es un modo con dos o más bolas en juego a la vez, normalmente con jackpots que valen mucho más que los tiros normales. En GameLake se empieza reteniendo tres bolas en el Remolino Estelar, que las retiene mientras las tres dianas abatibles están tumbadas.",
    ],
    [
      "¿Puedo jugar al pinball en el móvil?",
      "Sí. El pinball de GameLake está hecho para móvil: toca la mitad izquierda o derecha de la mesa para mover los flippers y arrastra hacia abajo para lanzar. Es gratis en el navegador, sin descargas.",
    ],
  ],
  related: [
    "pinball-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
