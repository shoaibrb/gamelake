import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-ping-pong",
  slug: "reglas-del-ping-pong",
  game: "tabletennis",
  title: "Reglas del ping pong: cómo se juega, se puntúa y se saca",
  seoTitle: "Reglas del ping pong: puntos, saque y cómo jugar | GameLake",
  description:
    "Aprende a jugar al ping pong: reglas básicas, cómo se cuenta hasta 11, a quién le toca sacar, cómo hacer un saque válido y cómo funciona el juego online.",
  published: "2026-11-01",
  updated: "2026-11-13",
  answer:
    "Para jugar al ping pong, dos jugadores se pasan una pelota ligera por encima de una red con paletas. Ganas un punto cuando tu rival falla, mete la pelota en la red o la manda fuera de la mesa. Un juego se gana a **11 puntos y con 2 de ventaja**; el saque pasa al otro jugador **cada dos puntos**, y en cada punto cuando el marcador llega a 10–10.",
  sections: [
    {
      heading: "Qué necesitas y cuál es el objetivo",
      blocks: [
        {
          type: "p",
          text: "El ping pong (el deporte oficial se llama tenis de mesa) se juega en una mesa dividida en dos por una red baja. Cada jugador tiene una paleta, también llamada pala o raqueta, y hay una sola pelota pequeña y ligera. El objetivo es sencillo: devolver la pelota una y otra vez al campo de tu rival hasta que no pueda devolverla.",
        },
        {
          type: "p",
          text: "¿Solo quieres peloteos rápidos, sin reglas que aprender? Juega a [Ping Pong](/es/juegos/ping-pong-online/), nuestro juego arcade: desliza la pala, abre el ángulo con el borde y juega contra Hops, con un amigo en el mismo dispositivo o con alguien online.",
        },
        {
          type: "p",
          text: "Una mesa reglamentaria mide 2,74 m de largo y 1,525 m de ancho, la red mide 15,25 cm de alto y la pelota tiene 40 mm de diámetro. Aunque nada de eso hace falta para echar una partida en la mesa de la cocina, y ni siquiera necesitas una mesa para practicar: el [juego de tenis de mesa de GameLake](/es/juegos/tenis-de-mesa/) funciona en el móvil y en el ordenador.",
        },
      ],
    },
    {
      heading: "Las reglas básicas",
      blocks: [
        {
          type: "ol",
          items: [
            "El que saca empieza cada punto. La pelota tiene que botar una vez en el campo del que saca, pasar la red y botar en el campo del que recibe.",
            "Después del saque, cada jugador tiene que dejar que la pelota bote **una vez** en su campo y devolverla para que caiga en el otro. No se puede volear (golpearla antes de que bote).",
            "Ganas el punto si tu rival no llega a la pelota, la deja botar dos veces, la mete en la red o la golpea de forma que no cae en tu campo.",
            "Una pelota que roza la parte de arriba de la red durante un peloteo y aun así cae en el otro campo es buena. Se sigue jugando.",
            "Si un saque toca la red y luego cae bien, es un **let**: nadie puntúa y se repite el saque.",
            "No puedes tocar la mesa con la mano libre ni moverla durante un punto.",
          ],
        },
        {
          type: "tip",
          text: "El juego de GameLake también sigue estas reglas: la bola tiene que botar al otro lado, un golpe a la red o fuera de la mesa pierde el punto, y dos botes en tu lado también. Solo Ping Pong, nuestro juego arcade aparte, mantiene la versión arcade más sencilla, en la que la bola te llega directa y marcas cuando pasa la otra pala.",
        },
      ],
    },
    {
      heading: "Cómo se cuentan los puntos",
      blocks: [
        {
          type: "p",
          text: "Cada peloteo da un punto, saque quien saque. El primer jugador que llega a **11 puntos** gana el juego, pero solo con **dos puntos** de ventaja. A 10–10 (lo que se llama iguales o deuce) se sigue jugando hasta que alguien saque dos puntos de ventaja, así que un juego puede acabar 12–10, 13–11 o incluso más tarde.",
        },
        {
          type: "table",
          head: ["Marcador", "Qué pasa"],
          rows: [
            ["11–9", "Se acaba el juego: 11 puntos con dos de ventaja."],
            ["11–10", "Todavía no se acaba: la ventaja es de un solo punto."],
            ["10–10", "Iguales: gana el siguiente que saque dos puntos de ventaja."],
            ["12–10", "Se acaba el juego después de los iguales."],
          ],
          caption: "Cuándo termina un juego de ping pong.",
        },
        {
          type: "p",
          text: "Los partidos de competición se juegan al mejor de tres, cinco o siete juegos. Las reglas antiguas jugaban a 21 puntos con cinco saques cada uno; el reglamento internacional cambió a 11 puntos en 2001, y es lo que juega casi todo el mundo hoy, GameLake incluido.",
        },
      ],
    },
    {
      heading: "Quién saca y cuándo",
      blocks: [
        {
          type: "p",
          text: "Los jugadores sacan por turnos, **dos puntos cada uno**. Cada dos puntos, el saque pasa al otro jugador, sin importar quién los haya ganado. Cuando el marcador llega a **10–10**, el saque cambia después de **cada** punto, para que nadie tenga dos saques seguidos cuando el juego está en el filo.",
        },
        {
          type: "table",
          head: ["Puntos", "Quién saca"],
          rows: [
            ["1.º y 2.º", "Jugador A"],
            ["3.º y 4.º", "Jugador B"],
            ["5.º y 6.º", "Jugador A"],
            ["… y así sucesivamente …", "dos saques cada uno"],
            ["Desde 10–10", "un saque cada uno, alternando"],
          ],
          caption: "Orden de saque en un juego en el que saca primero el jugador A.",
        },
        {
          type: "p",
          text: "Quien restó primero en un juego saca primero en el siguiente. En GameLake ya viene incluida la misma regla de dos y dos, con un saque cada uno desde el 10–10.",
        },
      ],
    },
    {
      heading: "Cómo hacer un saque reglamentario",
      blocks: [
        {
          type: "ol",
          items: [
            "Colócate detrás de tu fondo de la mesa. Sujeta la pelota quieta sobre la **palma de la mano abierta y plana**, por encima de la altura de la mesa.",
            "Lánzala **hacia arriba, recta, al menos 16 cm**, sin darle efecto con los dedos.",
            "Golpéala cuando baje, desde detrás de tu línea de fondo, para que bote **una vez en tu campo** y luego una vez en el de tu rival.",
            "Deja que tu rival vea la pelota todo el tiempo; no la escondas detrás del cuerpo o del brazo.",
          ],
        },
        {
          type: "p",
          text: "En individuales puedes sacar desde cualquier parte de la mesa y hacia cualquier parte. En dobles el saque tiene que ir en diagonal, de tu mitad derecha a la mitad derecha de tu rival, y para eso sirve la línea central.",
        },
        {
          type: "tip",
          text: "Los principiantes pierden la mayoría de los saques por lanzar la pelota y golpear muy fuerte. Un saque suave y bajo que bota cerca de la red es más difícil de atacar que uno rápido.",
        },
      ],
    },
    {
      heading: "Cómo se juega la versión de GameLake",
      blocks: [
        {
          type: "p",
          text: "En GameLake el ping pong se juega como de verdad, en un club de neón visto en 3D desde detrás de tu pala. Mueves la pala a lo ancho y también hacia delante o hacia atrás (en el móvil, desliza hacia arriba para avanzar y hacia abajo para retroceder; en el ordenador, el ratón o las flechas), y golpea la bola allí donde la encuentra tras el bote, así que puedes adelantarte y tomarla pronto. La bola tiene altura, bota en la mesa, puede tocar la red o irse fuera, y dos botes en tu lado pierden el punto. A 11 puntos, ganando por 2, con el saque cambiando cada dos puntos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            zones: true,
            rival: null,
            maxWidth: 360,
          },
          alt: "La vista 3D del juego desde detrás de tu pala roja: de ella salen cinco tiros punteados. El del centro (verde lima) cae en mitad del campo rival, dos (cian) caen más abiertos y los dos de los extremos (naranja) caen fuera de las bandas, marcados con ✕. Unos anillos marcan dónde cae cada uno.",
          caption:
            "Trazado con la física del juego: con el centro de la pala la devolución es segura; cuanto más hacia fuera toca la bola, más abierta sale, y el borde extremo la saca de la mesa.",
        },
        {
          type: "ul",
          items: [
            "**Pala**: el centro de la pala es una devolución segura; el borde manda la bola abierta y puede sacarla de la mesa.",
            "**Efecto**: empuja la pala hacia delante contra la bola al golpear para liftado, más rápido, bajo y profundo; tira hacia atrás para cortado, más lento, con más parábola y corto. Si mueves la pala de lado al golpear, la bola se curva.",
            "**Remate**: desliza en diagonal (adelante y a un lado) al golpear y rematas. Además, tus devoluciones en un peloteo llenan un medidor de potencia: cuando está lleno, toca REMATE (o pulsa S) y tu siguiente golpe es un remate rápido y profundo.",
            "**Modos**: la Gira, una escalera de rivales con su propio estilo y un jefe cada 5 partidos; Fácil, Medio o Difícil contra Hops.",
          ],
        },
        {
          type: "p",
          text: "¿Eres nuevo? Activa **Enséñame** y Hops te muestra dónde botará la bola y un anillo brillante donde poner la pala, y te explica el centro seguro, el borde y los efectos. Para ganar más puntos, lee nuestros [trucos de ping pong](/es/guias/trucos-ping-pong/).",
        },
        {
          type: "p",
          text: "¿Prefieres algo más rápido? [Ping Pong](/es/juegos/ping-pong-online/) es la versión arcade: sin botes que contar, solo peloteos rápidos vistos desde arriba. Juega contra Hops en fácil, medio o difícil, o con un amigo.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿A cuántos puntos se juega al ping pong?",
      "Un juego se gana a 11 puntos y con dos de ventaja. A 10–10 el juego sigue hasta que un jugador saca dos puntos de ventaja.",
    ],
    [
      "¿Cada cuánto se cambia el saque en ping pong?",
      "Cada dos puntos. A partir del 10–10, el saque cambia después de cada punto.",
    ],
    [
      "¿Hay que ganar por 2 en ping pong?",
      "Sí. Necesitas al menos 11 puntos y dos de ventaja, así que un juego puede acabar 11–9, 12–10, 13–11 y así sucesivamente.",
    ],
    [
      "¿Puede la pelota tocar la red en ping pong?",
      "Durante un peloteo, sí: si roza la red y cae en el otro campo, se sigue jugando. En el saque, una pelota que toca la red y cae bien es un let y se repite el saque.",
    ],
    [
      "¿Se puede jugar al ping pong online con un amigo?",
      "Sí. En GameLake, elige En línea, luego Jugar con un amigo, y envía el enlace. Las partidas en línea usan la versión arcade del juego: los dos juegan a la vez, cada uno en su pantalla, y la mesa arbitra cada golpe.",
    ],
  ],
  related: [
    "ping-pong-tips",
    "ping-pong-vs-table-tennis",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
