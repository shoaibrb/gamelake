import { CHESS_OPENING, CHESS_START } from "../en/play-chess-online-with-friends";
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "play-chess-online-with-friends",
  slug: "ajedrez-online-con-amigos",
  game: "chess",
  title: "Cómo jugar ajedrez online con amigos",
  seoTitle: "Cómo jugar al ajedrez online con un amigo | GameLake",
  description:
    "Juega ajedrez online con un amigo gratis: envíale un enlace, juega con 90 segundos por jugada y cambien de color en cada partida. Sin cuenta ni descargas.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para jugar ajedrez online con un amigo, abre el [Ajedrez](/es/juegos/ajedrez/) de GameLake, toca **En línea**, elige **Jugar con un amigo** y envíale el enlace. La partida empieza en cuanto lo abre. Cada jugada tiene un reloj de **90 segundos**, los colores se alternan en cada partida y el juego revisa todas las reglas (enroque, captura al paso, coronación). Es gratis y nadie necesita crear una cuenta.",
  sections: [
    {
      heading: "Invita a un amigo, paso a paso",
      blocks: [
        {
          type: "ol",
          items: [
            "Abre el [Ajedrez](/es/juegos/ajedrez/) y toca **En línea**, junto a Fácil, Medio, Difícil y 2 jugadores.",
            "Elige **Jugar con un amigo**. GameLake abre una mesa privada y te muestra un enlace.",
            "Toca **Compartir** para mandarlo por WhatsApp o cualquier app de mensajes, o **Copiar enlace**. La vista previa dice algo como \"Comet562 te invitó a jugar al ajedrez\".",
            "Tu amigo toca el enlace y llega directo a tu mesa, en el navegador de su celular o su computadora.",
            "La partida empieza enseguida. Hops te dice con qué color juegas esta vez, y el tablero gira para que tus piezas siempre queden abajo.",
          ],
        },
        {
          type: "diagram",
          diagram: CHESS_START,
          alt: "Un tablero de ajedrez en la posición inicial, con la dama blanca en d1 y el rey blanco en e1 resaltados.",
          caption: "La posición inicial: la dama en la casilla de su color (d1) y el rey a su lado. Empiezan las blancas.",
        },
      ],
    },
    {
      heading: "Cómo funciona el ajedrez online",
      blocks: [
        {
          type: "table",
          head: ["", "Ajedrez online"],
          rows: [
            ["Tiempo por jugada", "90 segundos"],
            ["Si se acaba el tiempo", "La partida es para el otro jugador"],
            ["Colores", "Se alternan en cada partida, para que la revancha sea justa"],
            ["Reglas", "Completas: enroque, captura al paso, coronación, ahogado"],
            ["Tablas", "Ahogado, triple repetición, regla de las 50 jugadas, material insuficiente"],
            ["Si se cae la conexión", "30 segundos para volver"],
            ["Después de la partida", "Los dos tocan Revancha; la mesa lleva el marcador"],
          ],
          caption: "Es un reloj por jugada, no por partida: 90 segundos en cada jugada, dure lo que dure la partida.",
        },
        {
          type: "p",
          text: "¿Ningún amigo libre ahora? **Partida rápida** te junta con la próxima persona que esté buscando una partida de ajedrez. Si nadie aparece en **20 segundos**, Hops, la rana, ocupa el asiento. Tus victorias contra personas de verdad suben a la pestaña **En línea** de la clasificación, debajo del tablero.",
        },
        {
          type: "tip",
          text: "¿Están en la misma mesa? Elige **2 jugadores**: comparten un tablero en una sola pantalla, sin reloj.",
        },
      ],
    },
    {
      heading: "Una apertura sencilla para empezar",
      blocks: [
        {
          type: "p",
          text: "Si tú y tu amigo están aprendiendo, estas primeras jugadas sacan las piezas rápido y es difícil equivocarse con ellas: un peón al centro, un caballo hacia el centro y un alfil que apunta a la casilla débil f7.",
        },
        {
          type: "diagram",
          diagram: CHESS_OPENING,
          alt: "Un tablero después de 1. e4 e5 2. Cf3 Cc6 3. Ac4. Están resaltados el peón blanco en e4, el caballo en f3 y el alfil en c4, con una flecha del alfil en c4 al peón negro en f7.",
          caption: "Después de 1. e4 e5 2. Cf3 Cc6 3. Ac4: peón, caballo y alfil en juego, y el alfil apunta a f7.",
        },
        {
          type: "p",
          text: "Cuidado con la trampa de cuatro jugadas sobre f7 del [mate del pastor](/es/guias/mate-del-pastor/), y repasa los [movimientos de las piezas de ajedrez](/es/guias/movimientos-piezas-ajedrez/) si alguien necesita un recordatorio.",
        },
      ],
    },
    {
      heading: "Gratis, sin cuenta y seguro para niños",
      blocks: [
        {
          type: "p",
          text: "El ajedrez online de GameLake es gratis y no pide registro: cada jugador recibe un nombre de invitado automáticamente la primera vez que juega. No hay chat abierto, solo seis emojis amistosos como \"👋 ¡Hola!\", \"👍 ¡Buena jugada!\" y \"🤝 ¡Buena partida!\", así que es una forma segura de que un niño juegue con sus abuelos o con un compañero de clase. Puedes crear una cuenta más tarde para guardar tu progreso en otro dispositivo.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Puedo jugar ajedrez online con amigos gratis?",
      "Sí. Abre el Ajedrez en GameLake, elige En línea, luego Jugar con un amigo, y envía el enlace. La partida empieza cuando tu amigo lo abre.",
    ],
    [
      "¿Hace falta una cuenta?",
      "No. GameLake da a cada jugador un nombre de invitado automáticamente. Puedes crear una cuenta más tarde si quieres guardar tu progreso en otro dispositivo.",
    ],
    [
      "¿Cuánto tiempo tengo por jugada?",
      "90 segundos por jugada. Si el reloj llega a cero, la partida es para el otro jugador.",
    ],
    [
      "¿Quién juega con blancas?",
      "Los colores se alternan en cada partida. Hops te avisa al empezar si llevas blancas o negras, y las blancas siempre mueven primero.",
    ],
    [
      "¿Puedo deshacer una jugada online?",
      "No. Deshacer solo existe contra Hops en Fácil y Medio. Contra una persona, cada jugada cuenta.",
    ],
  ],
  related: ["how-chess-pieces-move", "how-to-set-up-a-chess-board", "how-to-win-chess-in-4-moves"],
};

export default article;
