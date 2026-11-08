import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "air-hockey-tips",
  slug: "trucos-air-hockey",
  game: "airhockey",
  title: "Trucos de air hockey: cómo ganar más partidos",
  seoTitle: "Trucos de air hockey y estrategia para ganar | GameLake",
  description:
    "Trucos de air hockey para ganar: defiende desde el buen sitio, controla el disco antes de tirar, apunta al lado libre y usa carambolas contra el portero.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Para ganar al air hockey, **primero defiende**: mantén el mazo en la línea entre el disco y el centro de tu portería, un poco adelantado. Después **controla el disco antes de tirar** y apunta al lado de la portería que tu rival no cubre, o **haz una carambola en una banda** cuando te tape el centro. Tira y vuelve enseguida a tu sitio de defensa.",
  sections: [
    {
      heading: "1. Defiende desde el sitio correcto",
      blocks: [
        {
          type: "p",
          text: "En las partidas entre amigos, la mayoría de los goles llegan por un mazo mal colocado, no por un tiro imparable. Los buenos jugadores pasan casi todo el partido en el mismo sitio: **en la línea que va del centro de su portería al disco**, a uno o dos mazos de la portería. Desde ahí, un tiro recto choca con tu mazo y solo tienes que deslizarte un poco para parar una carambola.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [276, 688],
            hop: [400, 214],
            puck: [372, 270],
            guardLine: true,
            spots: [[276, 688]],
            window: [160, 800],
            maxWidth: 320,
          },
          alt: "Hops está a punto de tirar desde la derecha. Una línea discontinua va del centro de tu portería a la perla, y tu mazo verde lima espera sobre esa línea, un poco por delante de tu portería.",
          caption:
            "Cuando el disco se mueve, deslízate para seguir en la línea entre él y el centro de tu portería.",
        },
        {
          type: "ul",
          items: [
            "**Muévete con el disco.** Si se va hacia la izquierda, deslízate a la izquierda; la línea se mueve con él.",
            "**No te quedes en la línea de gol.** Demasiado atrás no te da tiempo a reaccionar; demasiado adelante, una carambola se te cuela por detrás.",
            "**Cuando llega un tiro rápido, bloquea, no golpees.** Un mazo quieto en el sitio correcto para más tiros que un manotazo a lo loco.",
          ],
        },
      ],
    },
    {
      heading: "2. Controla el disco y luego tira",
      blocks: [
        {
          type: "p",
          text: "Golpear cada disco en cuanto te llega da sensación de estar haciendo mucho, pero rara vez marca. Un disco que sale rebotado de tu mazo a toda velocidad va adonde lo mande el rebote. En lugar de eso, **deja que frene en tu lado**, colócate detrás y tira con intención. Según el reglamento oficial tienes siete segundos para devolverlo al otro lado, que es tiempo de sobra.",
        },
        {
          type: "p",
          text: "Para preparar el tiro, lleva el mazo al lado del disco contrario a donde quieres mandarlo y golpea a través del disco hacia el objetivo. El disco se lleva la velocidad y la dirección de tu mazo, así que un golpe recto y rápido da un tiro recto y rápido.",
        },
      ],
    },
    {
      heading: "3. Apunta al lado libre de la portería",
      blocks: [
        {
          type: "p",
          text: "Tu rival no puede tapar toda la portería. Mira dónde tiene el mazo y tira **por el lado en el que no está**. Un tiro recto es el camino más rápido a la portería, así que es la mejor opción siempre que el camino esté despejado.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [168, 640],
            hop: [318, 112],
            puck: [184, 570],
            shot: { aim: [205, 0], speed: 1300 },
            window: [0, 700],
            maxWidth: 320,
          },
          alt: "Hops protege el lado derecho de su portería. Una línea de puntos verde lima va recta desde la perla, en tu lado, hasta la parte izquierda de la portería de Hops.",
          caption:
            "Trazado con la física del juego: Hops está a la derecha, así que un tiro recto al lado izquierdo entra.",
        },
      ],
    },
    {
      heading: "4. Usa carambolas cuando te tapen el centro",
      blocks: [
        {
          type: "p",
          text: "Cuando tu rival se planta justo delante de su portería, haz rebotar el disco en una **banda lateral**. Llega a la portería en diagonal y desde un lado, y eso es mucho más difícil de parar que un tiro recto por el centro.",
        },
        {
          type: "p",
          text: "El truco para apuntar una carambola: imagina la portería **reflejada al otro lado de la banda**, como en un espejo. Apunta a esa portería del espejo y el disco rebotará en la banda hacia la de verdad. (En una mesa real la banda frena un poco el rebote, así que apunta un pelín más allá del centro de la portería del espejo.)",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [232, 640],
            hop: [250, 116],
            puck: [250, 560],
            shot: { aim: [706, 0], speed: 1300 },
            mirror: "right",
            window: [-30, 700],
            maxWidth: 420,
          },
          alt: "Hops tapa el centro de su portería. Una línea discontinua de color crema va de la perla a una copia de la portería dibujada más allá de la banda derecha. El camino de puntos verde lima de la perla choca con la banda derecha a media mesa y rebota hacia la portería real de Hops, pasando junto a su mazo rosa.",
          caption:
            "Apunta a la imagen reflejada de la portería al otro lado de la banda: el rebote lleva el disco a la portería real (trazado con la física del juego).",
        },
        {
          type: "tip",
          text: "Las carambolas son más lentas que los tiros rectos porque el disco recorre más distancia, así que un buen portero puede leerlas. Mezcla las dos: unas cuantas carambolas llevan a tu rival hacia un lado, y entonces el tiro recto queda libre.",
        },
      ],
    },
    {
      heading: "5. Curva el disco con efecto",
      blocks: [
        {
          type: "p",
          text: "En una mesa real, un disco con efecto apenas se curva, pero en el [Air Hockey de GameLake](/es/juegos/air-hockey/) el efecto es un arma. **Golpea con un movimiento lateral** y ese barrido hace girar la perla, que se curva por el camino. Un tiro que sale hacia el mazo del rival puede rodearlo y entrar en la portería.",
        },
        {
          type: "ul",
          items: [
            "**Tira desde más cerca.** El efecto se va perdiendo mientras la perla avanza, así que la curva es más fuerte justo después del golpe.",
            "**Las bandas quitan el efecto.** Una carambola rebota recta; después de la banda ya no conserva la curva.",
            "**Barre de lado, no solo hacia delante.** Cuanto más lateral es el movimiento del mazo en el momento del golpe, más efecto consigues.",
            "**Mézclalo.** Un portero que ha visto dos tiros rectos se inclina hacia el lado equivocado cuando el tercero hace una curva.",
          ],
        },
      ],
    },
    {
      heading: "6. Guarda los tiros potentes para una esquina libre",
      blocks: [
        {
          type: "p",
          text: "Si golpeas la perla muy fuerte, se convierte en un **tiro potente**: brilla en ámbar, deja una estela y su velocidad aparece en km/h, mientras el medidor de la banda derecha muestra la fuerza del golpe. Los tiros potentes son muy difíciles de parar, pero tienen trampa: si uno choca con el mazo del rival, vuelve hacia ti igual de rápido.",
        },
        {
          type: "ul",
          items: [
            "**Tira fuerte cuando el camino esté libre**, al lado de la portería que tu rival no cubre.",
            "**Tira con control cuando esté en medio.** Una carambola o una curva más suave es mejor que un cañonazo contra su mazo.",
            "**Vuelve atrás después de un golpe fuerte.** Cuanto más rápido es el tiro, antes llega cualquier rebote a tu portería.",
          ],
        },
        {
          type: "tip",
          text: "Para aprender cuánta fuerza hace falta, mira el medidor de velocidad de la banda derecha al golpear: cuando casi se llena, la perla se ilumina como tiro potente.",
        },
      ],
    },
    {
      heading: "7. No te lances demasiado",
      blocks: [
        {
          type: "p",
          text: "Después de tirar, el disco puede volver directo hacia ti. La forma más habitual de encajar un gol es seguir tu tiro mesa arriba y dejar la portería vacía. **Tira y vuelve enseguida** a tu sitio de defensa antes de que regrese el disco.",
        },
        {
          type: "p",
          text: "Tampoco empujes nunca el disco desde delante hacia tu propia portería. Si se te queda detrás del mazo, rodéalo primero. Muchos goles en propia puerta llegan cuando un jugador intenta sacar un disco que está entre él y su portería.",
        },
      ],
    },
    {
      heading: "8. Practica contra Hops",
      blocks: [
        {
          type: "p",
          text: "El [Air Hockey de GameLake](/es/juegos/air-hockey/) es un buen sitio para practicar estos hábitos. Hops juega distinto en cada nivel:",
        },
        {
          type: "table",
          head: ["Nivel", "Cómo juega Hops", "Qué le gana"],
          rows: [
            [
              "Fácil",
              "Lento, llega un poco tarde y no sabe leer las carambolas",
              "Tiros tranquilos al lado libre; cualquier carambola",
            ],
            [
              "Medio",
              "Más rápido, lee un rebote y apunta mejor",
              "Tiros controlados y carambolas bien apuntadas",
            ],
            [
              "Difícil",
              "Rápido, lee las carambolas y también las usa",
              "Primero buena defensa, luego mezclar tiros rectos y carambolas",
            ],
          ],
          caption:
            "Cómo juega Hops la tortuga en cada nivel del Air Hockey de GameLake.",
        },
        {
          type: "p",
          text: "Activa **Enséñame** y Hops te muestra, mientras juegas, dónde ponerte y qué tiro hacer, recto o por banda, con una línea de puntos para la perla y una frase que explica por qué. El juego va un poco más lento mientras te enseña, y los partidos con ayuda son práctica, así que no cuentan en tu historial.",
        },
        {
          type: "p",
          text: "Cuando quieras otro reto, prueba el modo **Fiesta**, donde las fichas de poderes de la mesa te dan una segunda perla, una portería más grande a la que apuntar o un escudo para la tuya, o elige **En línea** para jugar contra otra persona en tiempo real.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia en el air hockey?",
      "Defiende primero y tira con control. Mantén el mazo en la línea entre el disco y el centro de tu portería, deja que el disco frene en tu lado y luego tira al lado de la portería que tu rival no cubre o haz una carambola en una banda.",
    ],
    [
      "¿Cómo se hace una carambola en el air hockey?",
      "Golpea el disco hacia una banda lateral para que rebote hacia la portería. Para apuntar, imagina la portería reflejada al otro lado de la banda y apunta a ese reflejo; el rebote lleva el disco a la portería de verdad.",
    ],
    [
      "¿Dónde pongo el mazo para defender?",
      "En la línea que va del centro de tu portería al disco, un poco por delante de tu portería. Muévete con el disco para seguir en esa línea.",
    ],
    [
      "¿Cómo se golpea el disco más fuerte?",
      "Golpea a través de él. El disco se lleva la velocidad de tu mazo, así que un movimiento rápido y recto por el centro del disco da un tiro rápido, mientras que un toque suave solo lo empuja un poco.",
    ],
    [
      "¿Por qué me meto tantos goles en propia puerta?",
      "Normalmente porque el disco se te quedó detrás del mazo y lo empujaste desde delante. Cuando el disco esté entre tú y tu portería, rodéalo antes de golpearlo.",
    ],
    [
      "¿Cómo se hace una curva con el disco en el air hockey?",
      "Mueve el mazo hacia un lado mientras golpeas. En el juego de GameLake eso le da efecto a la perla y se curva por el camino. El efecto se pierde con la distancia y una banda lo quita casi del todo, así que las curvas funcionan mejor desde cerca.",
    ],
    [
      "¿Qué es un tiro potente?",
      "Un golpe cerca de la velocidad máxima. La perla brilla en ámbar, deja una estela y muestra su velocidad en km/h. Es muy difícil de parar, pero rebota igual de rápido si choca con un mazo, así que guárdalo para una esquina libre.",
    ],
  ],
  related: [
    "how-to-play-air-hockey",
    "air-hockey-history",
    "brick-breaker-tips",
    "mini-golf-tips",
  ],
};

export default article;
