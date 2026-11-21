import { ONLINE_FLEET, ONLINE_MIDGAME } from "../en/play-sea-battle-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-sea-battle-online-with-friends",
  slug: "hundir-la-flota-online-con-amigos",
  game: "battleship",
  title: "Cómo jugar a Hundir la flota online con amigos",
  seoTitle: "Cómo jugar a Hundir la flota online con amigos | GameLake",
  description:
    "Juega gratis a Hundir la flota online con un amigo: un enlace, los dos esconden sus barcos a la vez y disparan por turnos. Partida rápida, reloj y dudas.",
  published: "2026-11-04",
  updated: "2026-11-04",
  answer:
    "Para jugar a Hundir la flota online con un amigo, abre [Hundir la flota](/es/juegos/hundir-la-flota/) en GameLake, elige **En línea** y después **Jugar con un amigo**, y mándale el enlace que aparece. En cuanto tu amigo lo abre, los dos esconden sus barcos a la vez, pulsan **¡Listo!** y empiezan a disparar por turnos. Es gratis, funciona en móviles y ordenadores, y ninguno de los dos necesita cuenta.",
  sections: [
    {
      heading: "Invita a un amigo, paso a paso",
      blocks: [
        {
          type: "p",
          text: "Hundir la flota es el clásico juego naval de adivinar dónde están los barcos, al que en muchos países llaman batalla naval. En GameLake puedes jugar contra Hops, la tortuga, o contra una persona de verdad en una mesa online. Así se prepara una partida con alguien que conoces:",
        },
        {
          type: "ol",
          items: [
            "Abre [Hundir la flota](/es/juegos/hundir-la-flota/) y toca **En línea**, junto a Fácil, Medio y Difícil.",
            "Elige **Jugar con un amigo**. GameLake abre una mesa privada para los dos y te da un enlace.",
            "Toca **Compartir** para mandarlo por WhatsApp o cualquier app de mensajes, o **Copiar enlace** y pégalo tú. Tu amigo verá una vista previa del estilo de \"Lily557 te invitó a jugar a Hundir la flota\".",
            "Tu amigo toca el enlace: el juego se abre en su navegador y lo sienta en tu mesa, sin descargas ni registros.",
            "La batalla empieza en cuanto llega. Mientras esperas, no cierres la página.",
          ],
        },
        {
          type: "tip",
          text: "El enlace mantiene tu mesa abierta hasta una hora, así que puedes mandarlo ahora y jugar cuando tu amigo llegue a casa. Si cambias de idea, pulsa **Cancelar**.",
        },
      ],
    },
    {
      heading: "Esconder los barcos y disparar por turnos",
      blocks: [
        {
          type: "p",
          text: "Online, los dos jugadores colocan su flota **a la vez**, así que nadie espera al otro. Pulsa **Mezclar barcos** hasta que te guste cómo quedan y luego **¡Listo!**. Tienes más o menos un minuto; si se acaba el tiempo, se coloca por ti una flota válida al azar. Después empiezan los disparos, y quién dispara primero cambia en cada partida.",
        },
        {
          type: "diagram",
          diagram: ONLINE_FLEET,
          alt: "Una carta náutica de 10 por 10 con letras de la A a la J y números del 1 al 10, con cinco barcos de madera de 5, 4, 3, 3 y 2 casillas. Ningún barco toca a otro, ni siquiera por las esquinas.",
          caption: "Una flota válida: cinco barcos rectos que nunca se tocan. Mezcla hasta que te guste y pulsa ¡Listo!",
        },
        {
          type: "table",
          head: ["", "Hundir la flota online"],
          rows: [
            ["Jugadores", "2"],
            ["Flota", "5 barcos de 5, 4, 3, 3 y 2 casillas, sin tocarse"],
            ["Tiempo para esconder los barcos", "Unos 60 segundos (flota al azar si se acaba el tiempo)"],
            ["Tiempo por disparo", "30 segundos"],
            ["Después de un tocado o un hundido", "Vuelves a disparar"],
            ["Si se te acaba el tiempo al disparar", "La partida es para el otro jugador"],
            ["Si se cae la conexión", "30 segundos para volver"],
          ],
          caption: "La mesa online sigue las mismas reglas que la partida contra Hops, con un reloj añadido.",
        },
      ],
    },
    {
      heading: "Partida rápida: juega contra alguien nuevo",
      blocks: [
        {
          type: "p",
          text: "¿No tienes ningún amigo a mano? Elige **Partida rápida**. GameLake te empareja con la próxima persona que busque partida de Hundir la flota. Si nadie aparece en **20 segundos**, Hops ocupa el asiento y juegas contra él, así que nunca te quedas mirando un mar vacío.",
        },
        {
          type: "p",
          text: "Las victorias contra personas reales cuentan en la pestaña **En línea** de la clasificación, debajo del juego, en las vistas Hoy, Esta semana e Histórico. Las partidas contra Hops van a las clasificaciones de Fácil, Medio y Difícil.",
        },
      ],
    },
    {
      heading: "Cómo ganar a una persona, no a un bot",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cambia la colocación en cada partida.** Las personas se acuerdan de dónde estaban tus barcos la última vez; Hops, no.",
            "**Busca como en un tablero de ajedrez.** Todos los barcos miden al menos dos casillas, así que disparando a una casilla sí y otra no los encuentras todos.",
            "**Después de un tocado, dispara alrededor,** y en cuanto tengas dos tocados seguidos, sigue esa línea.",
            "**No dispares al agua que rodea un barco hundido.** Los barcos nunca se tocan, así que esas casillas siempre están vacías.",
            "**Vigila el reloj.** Treinta segundos dan de sobra, pero no dejes que pensar demasiado le regale la partida a tu amigo.",
          ],
        },
        {
          type: "diagram",
          diagram: ONLINE_MIDGAME,
          alt: "Las aguas del rival a mitad de partida. Un barco hundido de 3 casillas ocupa de B5 a D5, con las casillas de alrededor tachadas. Hay dos tocados uno encima del otro en I5 e I6, e I4 e I7 llevan un aro como próximos disparos.",
          caption: "Un barco hundido (las casillas tachadas tienen que ser agua) y dos tocados en columna: el siguiente disparo, a I4 o a I7.",
        },
        {
          type: "p",
          text: "Para el plan de búsqueda completo, consulta la [estrategia para Hundir la flota](/es/guias/estrategia-hundir-la-flota/). ¿Nunca has jugado? Empieza por [cómo jugar a Hundir la flota](/es/guias/como-jugar-hundir-la-flota/).",
        },
      ],
    },
    {
      heading: "Gratis, sin cuenta y para toda la familia",
      blocks: [
        {
          type: "p",
          text: "Jugar online no cuesta nada y no hay que registrarse. La primera vez que juegas, GameLake te da un nombre de invitado como Lily557, y ese es el nombre que verá tu amigo. No hay chat abierto: solo se pueden mandar seis emojis amistosos como \"👋 ¡Hola!\", \"👍 ¡Buena jugada!\" y \"🤝 ¡Buena partida!\". Si quieres guardar tu progreso en otro móvil u ordenador, puedes crear una cuenta más adelante, pero nunca es obligatorio.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Se puede jugar a Hundir la flota online con un amigo gratis?",
      "Sí. Abre Hundir la flota, elige En línea y luego Jugar con un amigo, y manda el enlace. Es gratis en móviles, tablets y ordenadores, sin descargas.",
    ],
    [
      "¿Hace falta una cuenta para jugar online?",
      "No. GameLake da a cada jugador un nombre de invitado automáticamente. Si quieres guardar tu progreso en otro dispositivo, puedes crear una cuenta más adelante.",
    ],
    [
      "¿Puede uno jugar desde el móvil y el otro desde el ordenador?",
      "Sí. El juego funciona en cualquier navegador actual, así que un móvil puede jugar contra un portátil, una tablet u otro móvil.",
    ],
    [
      "¿Qué pasa si nadie entra en mi partida?",
      "La mesa de un amigo sigue abierta hasta una hora mientras esperas. En Partida rápida, si nadie aparece en 20 segundos, Hops, la tortuga, ocupa el asiento y juegas contra él.",
    ],
    [
      "¿Se puede jugar otra vez después de una partida?",
      "Sí. Al terminar, los dos jugadores pulsan Revancha. La mesa lleva el marcador entre partidas y quién dispara primero cambia cada vez.",
    ],
  ],
  related: ["how-to-play-sea-battle", "sea-battle-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
