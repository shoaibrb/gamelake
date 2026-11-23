import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-categories-game",
  slug: "como-jugar-stop",
  game: "stop",
  title: "Cómo jugar al Stop: reglas y consejos",
  seoTitle: "Cómo jugar al Stop: reglas y puntos | GameLake",
  description: "Cómo se juega al Stop (Basta, Tutti Frutti): la letra, las ocho categorías, gritar STOP, los puntos 10 y 5 y consejos para ganar.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "En el Stop sale una **letra** y cada jugador escribe **una respuesta por categoría** que empiece por ella: un país, una ciudad, un animal, un nombre, etc. El primero que rellena **todas las categorías** grita **STOP** y todos sueltan el lápiz. Una respuesta que **nadie más puso vale 10**, una respuesta que **pusieron dos o más vale 5**, y una vacía o incorrecta vale 0. Gana quien tenga más puntos tras cinco letras.",
  sections: [
    {
      "heading": "El objetivo: una palabra en cada categoría",
      "blocks": [
        {
          "type": "p",
          "text": "Cada ronda tiene una letra y ocho categorías. Tienes que rellenar las ocho con respuestas reales que empiecen por esa letra, más rápido que los demás y con palabras que a los otros no se les ocurran. El juego tiene muchos nombres: Stop, Basta o Tutti Frutti, Stadt Land Fluss en Alemania, Petit Bac en Francia, Nomi Cose Città en Italia, İsim Şehir en Turquía y Adedonha en Brasil. El juego de mesa Scattergories nació de la misma idea."
        },
        {
          "type": "ul",
          "items": [
            "Cada ronda sortea **8 de 10 categorías**: país, ciudad, animal, fruta o verdura, nombre, profesión, comida, ropa, cosa de casa y color.",
            "Una ronda dura hasta **90 segundos**. Cuando alguien grita STOP, los demás tienen **3 segundos** para terminar la palabra que están escribiendo.",
            "Una partida son **5 letras** contra Hops, y 3 o 5 letras online.",
            "[Juega al Stop](/es/juegos/juego-stop/) gratis y sin descargas."
          ]
        }
      ]
    },
    {
      "heading": "Gritar STOP",
      "blocks": [
        {
          "type": "p",
          "text": "Solo puedes gritar STOP cuando tus ocho respuestas empiezan por la letra (al lado de cada una aparece una marca verde). Gritarlo pronto es la mayor arma del juego: los demás pierden las respuestas que aún no habían escrito. Si nadie grita STOP, los lápices se sueltan cuando se acaba el tiempo."
        }
      ]
    },
    {
      "heading": "Los puntos",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**10 puntos**: una respuesta buena que nadie más dio.",
            "**5 puntos**: una respuesta buena que otro también dio (México y México).",
            "**0 puntos**: una línea vacía, una respuesta con otra letra o una que la mesa tachó.",
            "Las tildes no importan (é vale como e), y las mayúsculas tampoco."
          ]
        },
        {
          "type": "p",
          "text": "Hops comprueba las respuestas con su libreta de palabras. Si escribes una respuesta real que él no conoce, toca Que cuente: suma puntos, y esa partida queda como práctica para que las clasificaciones sigan siendo justas. Online, las respuestas que la libreta no conoce cuentan salvo que al menos la mitad de los demás jugadores las tachen."
        }
      ]
    },
    {
      "heading": "Consejos para ganar",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Rellena primero las fáciles.** Nombres, países y animales salen rápido; deja colores y cosas de casa para el final.",
            "**Busca lo raro.** Una respuesta rara vale el doble que una común. Si todos ponen México con la M, Malta vale el doble.",
            "**Mira la mesa.** Cuando alguien está cerca de las ocho, escribe *algo* en cada línea en vez de buscar la palabra perfecta.",
            "**Los tonos y los tipos cuentan.** Magenta y menta son colores; mapache y morsa son animales tanto como mono.",
            "**Grita STOP en cuanto puedas.** Salvo que vayas muy atrás, terminar primero quita puntos a todos los demás."
          ]
        }
      ]
    },
    {
      "heading": "Jugar online con amigos",
      "blocks": [
        {
          "type": "p",
          "text": "Pulsa Online en la tarjeta de inicio, crea una mesa y envía el enlace a tus amigos. De 2 a 8 personas reciben la misma letra y nadie ve las palabras de los demás hasta que se sueltan los lápices. Entonces todas las respuestas se muestran juntas, para reírse de las repetidas y tachar las inventadas. Hops ocupa cualquier asiento libre."
        }
      ]
    }
  ],
  related: ["best-starting-words"],
  faq: [["¿Cuántos jugadores pueden jugar al Stop?", "Los que quieras. Contra Hops sois tú y él; online, de 2 a 8 personas en una mesa."], ["¿Qué categorías se usan?", "País, ciudad, animal, fruta o verdura, nombre, profesión, comida, ropa, cosa de casa y color. Cada letra usa ocho de ellas."], ["¿Qué letras salen?", "Solo letras con las que empiezan muchas palabras, para que todas las categorías tengan respuesta. Letras difíciles como K, Ñ, Q, X, Y o Z no salen."], ["¿Hay un Stop diario?", "Sí. Cada día todos tienen la misma letra y las mismas categorías, con 90 segundos para rellenarlas."]],
};

export default article;
