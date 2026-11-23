import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-color-by-number",
  slug: "como-colorear-por-numeros",
  game: "colorbynumber",
  title: "Cómo colorear por números: reglas y consejos",
  seoTitle: "Cómo colorear por números: reglas | GameLake",
  description: "Cómo colorear por números: elegir un color, pintar sus casillas, arrastrar, acercar los dibujos grandes, el dibujo del día y pintar con amigos.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "Al colorear por números, cada casilla del dibujo lleva un **número** y cada número es un **color** de la lista. Elige un color y pinta **todas las casillas con su número**: tócalas una a una o **arrastra por una zona** para llenarla de una pasada. Solo las casillas con el número correcto toman el color, así que no puedes estropear el dibujo. Cuando todas están pintadas, el dibujo está terminado.",
  sections: [
    {
      "heading": "El objetivo: cada casilla con su color",
      "blocks": [
        {
          "type": "p",
          "text": "Un dibujo para colorear por números empieza como una cuadrícula de casillas claras, cada una con un número pequeño. La lista de colores junto al dibujo (o debajo) te dice qué color es cada número. Píntalas todas y aparece el dibujo: un globo aerostático, un faro al atardecer, un gato dormido y 22 más, todos dibujados para GameLake."
        },
        {
          "type": "ul",
          "items": [
            "Los dibujos tienen **tres tamaños**: Fácil son 20 × 20 casillas, Normal 32 × 32 y Difícil 48 × 48.",
            "El mismo dibujo se ve igual en todos los tamaños; cuanto más grande, más detalle tiene (y más se tarda).",
            "Tu avance **se guarda en cada dibujo**, así que puedes parar a medias y volver luego.",
            "[Colorea por números](/es/juegos/colorear-por-numeros/) gratis y sin descargas."
          ]
        }
      ]
    },
    {
      "heading": "Cómo pintar",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Elige un color.** Sus casillas se tiñen un poco para encontrarlas de un vistazo.",
            "**Toca una casilla** con ese número para pintarla. Si tocas otro número, te dice qué número es esa casilla.",
            "**Arrastra** por filas y zonas: una pasada pinta todas las casillas que coinciden bajo tu dedo y se salta las demás.",
            "Cuando terminas un color, **se elige el siguiente** por ti."
          ]
        }
      ]
    },
    {
      "heading": "Acercar los dibujos grandes",
      "blocks": [
        {
          "type": "p",
          "text": "En el móvil, pellizca con dos dedos para acercar y desliza con dos dedos para moverte. En el ordenador, gira la rueda del ratón para acercar donde está el puntero, arrastra con el botón derecho para moverte o pulsa + y - (0 muestra el dibujo entero). Los números aparecen en cuanto las casillas son lo bastante grandes para leerse. Las teclas 1 a 9 eligen colores."
        }
      ]
    },
    {
      "heading": "Consejos",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Empieza por los colores grandes.** Fondos como el cielo o la hierba van rápido con pasadas largas y hacen aparecer el dibujo pronto.",
            "**Termina un color antes de cambiar.** El número junto a cada color dice cuántas casillas quedan.",
            "**¿Se te escapa una casilla?** Toca a Hops: señala la casilla más cercana de tu color y la acerca. (Un dibujo que terminas con su ayuda no entra en la clasificación.)",
            "**Prueba Difícil en el ordenador** o con zoom en el móvil: 2.304 casillas dan los dibujos más detallados."
          ]
        }
      ]
    },
    {
      "heading": "El dibujo del día y pintar juntos",
      "blocks": [
        {
          "type": "p",
          "text": "Cada día todos reciben el mismo dibujo en tamaño Normal, y terminarlo mantiene tu racha diaria. Con Pintar juntos, hasta cuatro personas pintan el mismo dibujo a la vez desde sus móviles u ordenadores: envía el enlace, elige colores y mira cómo se mueven los cursores de los demás. Hops pinta en cualquier asiento libre."
        }
      ]
    }
  ],
  related: ["how-to-play-categories-game"],
  faq: [["¿Puedo pintar una casilla de otro color?", "No. Cada casilla solo acepta el color de su número, así que el dibujo siempre sale bien."], ["¿Cuánto se tarda en un dibujo?", "Un dibujo de 20 × 20 lleva unos minutos; uno de 48 × 48 puede llevar media hora o más. El reloj solo corre mientras pintas."], ["¿Colorear por números es gratis?", "Sí. Los 25 dibujos en los tres tamaños son gratis, sin cuenta y sin descargas."], ["¿Puedo jugar con amigos?", "Sí. Elige Pintar juntos en la tarjeta de inicio, envía el enlace y hasta cuatro personas pintan el mismo dibujo a la vez."]],
};

export default article;
