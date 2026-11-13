import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "ping-pong-tips",
  slug: "trucos-ping-pong",
  game: "tabletennis",
  title: "Trucos de ping pong: cómo ganar más puntos",
  seoTitle: "Trucos de ping pong: ángulos, efecto y estrategia | GameLake",
  description:
    "Trucos de ping pong para ganar puntos: el centro seguro de la pala, el borde para ganar, liftado y cortado, el remate y cómo ganar a cada rival de la Gira.",
  published: "2026-11-01",
  updated: "2026-11-13",
  answer:
    "La forma más rápida de ganar más puntos al ping pong es **mantener primero la bola en la mesa y buscar el golpe ganador después**. Usa el centro de la pala para devoluciones seguras y el borde solo cuando quieras mandar la bola abierta, apunta al lado que tu rival no cubre y vuelve al centro después de cada golpe. Mezcla **liftado y cortado**, y guarda el remate para una bola en la que estés bien colocado.",
  sections: [
    {
      heading: "1. Juega con el centro y usa el borde a propósito",
      blocks: [
        {
          type: "p",
          text: "En el [juego de tenis de mesa de GameLake](/es/juegos/tenis-de-mesa/) importa dónde toca la bola en tu pala. El centro es una devolución segura que cae tranquila en la mesa. El borde manda la bola abierta, que es como se ganan puntos, pero también como acaba fuera de la mesa. Usa el centro cuando vayas forzado o bajo presión, y el borde cuando estés bien colocado.",
        },
        {
          type: "p",
          text: "¿Solo quieres peloteos rápidos, sin reglas que aprender? Juega a [Ping Pong](/es/juegos/ping-pong-online/), nuestro juego arcade: desliza la pala, abre el ángulo con el borde y juega contra Hops, con un amigo en el mismo dispositivo o con alguien online.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            you: { x: 10 },
            rival: -45,
            shots: [{ u: 0.75, color: "lime" }],
            maxWidth: 360,
          },
          alt: "La vista 3D del juego: tu pala un poco a la derecha del centro y la del rival a la izquierda del todo. Un tiro punteado verde lima sale de la parte derecha de tu pala y cae profundo en el extremo derecho del campo rival, lejos de él, con un anillo donde bota.",
          caption:
            "Trazado con la física del juego: una bola que sale de la parte derecha de tu pala va abierta y profunda, lejos de un rival que está a la izquierda.",
        },
        {
          type: "p",
          text: "Para usar el borde a propósito, llega pronto a la bola y colócate un poco a un lado, para que toque la parte de la pala que tú elijas. Si persigues la bola en el último momento, le das con la parte de la pala que pille.",
        },
      ],
    },
    {
      heading: "2. Apunta lejos de tu rival",
      blocks: [
        {
          type: "p",
          text: "Mira la otra pala antes de golpear. Si está a la izquierda, manda la bola a la derecha, y al revés. Así tu rival tiene que recorrer todo el ancho de la mesa, y cuanto más rápido va el peloteo, menos tiempo tiene para hacerlo.",
        },
        {
          type: "p",
          text: "En la Gira, quien más lo pone a prueba es Hoot el búho: lo devuelve todo, así que ten paciencia y mueve la bola de un lado a otro hasta que se abra un hueco.",
        },
      ],
    },
    {
      heading: "3. Lee el bote",
      blocks: [
        {
          type: "p",
          text: "La bola tiene altura y bota en tu lado antes de que la golpees, así que no persigas dónde está ahora: mira dónde va a botar y por dónde subirá hasta tu pala. Dos botes en tu lado pierden el punto, así que muévete pronto en vez de esperar. Tampoco tienes que esperarla al fondo: adelántate y tómala pronto, justo después del bote, para dejarle menos tiempo a tu rival. El liftado llega rápido y profundo; el cortado se queda corto.",
        },
        {
          type: "tip",
          text: "Activa **Enséñame** y Hops te muestra dónde botará la bola y un anillo brillante donde poner la pala. Tras unos cuantos peloteos empezarás a leer el bote tú solo.",
        },
      ],
    },
    {
      heading: "4. Usa el efecto: liftado, cortado y lateral",
      blocks: [
        {
          type: "p",
          text: "En el tenis de mesa de verdad, rozar la bola la hace girar, y el giro cambia cómo vuela y cómo bota. En el juego, el efecto sale de tu movimiento: empuja la pala hacia delante contra la bola al golpear (desliza hacia arriba, mantén ↑ o sube el ratón) para **liftado**: la bola va más rápida, baja y profunda. Tira hacia atrás al golpear (↓) para **cortado**: más lenta, con más parábola, y cae más corta. Si mueves la pala de lado al golpear, le das **efecto lateral** y la bola se curva.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            view: "side",
            shots: [
              { u: 0, top: 1, color: "pink", label: "Liftado" },
              { u: 0, top: 0, color: "cyan", label: "Plano" },
              { u: 0, top: -1, color: "lime", label: "Cortado" },
            ],
            maxWidth: 440,
          },
          alt: "La mesa vista de lado, con la red en medio. Salen tres tiros de tu pala, a la izquierda: el liftado (rosa) vuela más bajo y cae más profundo, el plano (cian) queda en medio y el cortado (verde lima) hace la parábola más alta y cae más corto, justo pasada la red.",
          caption:
            "Trazado con la física del juego: el liftado pasa bajo y cae profundo; el cortado sube más y se queda corto.",
        },
        {
          type: "ul",
          items: [
            "Mézclalos: un liftado profundo seguido de un cortado corto obliga a tu rival a moverse adelante y atrás, además de a los lados.",
            "El efecto lateral funciona mejor con un golpe que parece recto: tu rival va hacia donde apunta la bola, y la bola se le escapa.",
            "Contra Pinch el cangrejo, que curva todos sus golpes, no te quedes en la línea recta de la bola: mira hacia dónde se tuerce y recíbela allí.",
          ],
        },
      ],
    },
    {
      heading: "5. Vuelve al centro",
      blocks: [
        {
          type: "p",
          text: "Después de cada golpe, lleva la pala de vuelta al centro de tu lado. Desde el centro llegas a una bola mandada a cualquier lado; desde una esquina, una sola bola abierta te gana. En el móvil, desliza el pulgar por la franja bajo la mesa, así nunca tapas la bola.",
        },
      ],
    },
    {
      heading: "6. Conoce a tu rival",
      blocks: [
        {
          type: "p",
          text: "Cada rival de la Gira tiene su estilo, y los rivales mejoran a medida que subes. Si reconoces el estilo, sabes qué hacer:",
        },
        {
          type: "table",
          head: ["Rival", "Estilo", "Qué hacer"],
          rows: [
            ["Pip el pingüino", "Un poco de todo", "Calienta: practica devoluciones seguras y efectos."],
            ["Pinch el cangrejo", "Curva todos sus golpes", "Mira hacia dónde se tuerce la bola, no su línea recta."],
            ["Hoot el búho", "Lo devuelve todo", "Ten paciencia y juega abierto."],
            ["Zap la rana", "Remata las bolas altas", "Mantén tus golpes bajos."],
            ["Dash el zorro (más adelante)", "Dejadas cortas", "Estate atento a las bolas que caen cerca de la red."],
            ["DJ Octo (cada 5 partidos)", "El jefe, al mejor de 3 juegos", "Dosifícate: perder un juego no es perder el partido."],
          ],
        },
      ],
    },
    {
      heading: "7. Llena el medidor y remata",
      blocks: [
        {
          type: "p",
          text: "Cada devolución que haces en un peloteo llena tu medidor de potencia. Cuando esté lleno, toca **REMATE** (o pulsa S) y tu siguiente golpe será un remate rápido y profundo, muy difícil de devolver. No lo malgastes: mantén vivo el peloteo, elige una bola en la que estés bien colocado y mándala lejos de tu rival.",
        },
        {
          type: "p",
          text: "Cada victoria en la Gira da de 1 a 3 estrellas: 3 si tu rival hace de media 3 puntos o menos por juego, 2 si hace 6 o menos. Con el mapa de la Gira puedes repetir cualquier partido al que hayas llegado para conseguirlas. Para las reglas y la puntuación, mira [cómo jugar al ping pong](/es/guias/reglas-del-ping-pong/).",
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
      "¿Cómo mejorar rápido al ping pong?",
      "Mantén la bola en la mesa con el centro de la pala, apunta lejos de tu rival, vuelve al centro después de cada golpe y empieza a mezclar liftado y cortado. Practicar contra Hops en Fácil o Medio crea estos hábitos muy rápido.",
    ],
    [
      "¿Cómo se le da efecto a una pelota de ping pong?",
      "En el tenis de mesa de verdad se roza la bola con la pala en vez de golpearla de plano. En el juego de GameLake el efecto sale de tu movimiento: empujas la pala hacia delante contra la bola para liftado, tiras hacia atrás para cortado y mueves la pala de lado para el efecto lateral, que curva la bola.",
    ],
    [
      "¿Cómo se consiguen 3 estrellas en la Gira?",
      "Gana mientras tu rival hace de media 3 puntos o menos por juego. Si lo dejas en 6 o menos, consigues 2 estrellas, y cualquier victoria da al menos 1. Puedes repetir cualquier partido al que hayas llegado desde el mapa de la Gira.",
    ],
    [
      "¿Qué es el medidor de remate?",
      "Un medidor de potencia que se llena con tus devoluciones en un peloteo. Cuando está lleno, toca REMATE (o pulsa S) y tu siguiente golpe es un remate rápido y profundo, muy difícil de devolver.",
    ],
    [
      "¿Cuentan las partidas con ayuda?",
      "No. Con Enséñame activado, Hops te muestra dónde botará la bola y dónde poner la pala, así que esas partidas son de práctica y no cuentan para la clasificación.",
    ],
  ],
  related: [
    "how-to-play-ping-pong",
    "ping-pong-vs-table-tennis",
    "brick-breaker-tips",
    "asteroid-game-tips",
  ],
};

export default article;
