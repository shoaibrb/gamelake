import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinochle-scoring-and-meld",
  slug: "puntuacion-y-cantos-pinochle",
  game: "pinochle",
  title: "Puntuación del Pinochle y tabla de cantos",
  seoTitle: "Pinochle: puntuación y tabla de cantos | GameLake",
  description: "La puntuación del Pinochle explicada: la tabla de cantos con dobles, cómo cuentan las bazas, cuándo no se cumple la puja y una mano de ejemplo resuelta.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "En el Pinochle cada mano puntúa **cantos + bazas**. Los cantos se cuentan con las cartas de tu mano una vez elegido el triunfo (una escalera A-10-K-Q-J de triunfo son **150**, un pinochle **40**, cuatro ases **100**). Las bazas dan puntos: cada **as, diez y rey que ganas vale 10**, más **10 por la última baza**, 250 en total. El equipo que ganó la subasta tiene que cumplir su puja o **pierde lo pujado**.",
  sections: [
    {
      heading: "La tabla de cantos",
      blocks: [
        {
          type: "table",
          head: ["Clase", "Canto", "Simple", "Doble"],
          rows: [
            ["Triunfo", "Escalera (A 10 K Q J de triunfo)", "150", "1.500"],
            ["Triunfo", "Matrimonio real (K Q de triunfo)", "40", "80"],
            ["Triunfo", "Dix (9 de triunfo)", "10 cada uno", "20"],
            ["De cuatro", "Cuatro ases", "100", "1.000"],
            ["De cuatro", "Cuatro reyes", "80", "800"],
            ["De cuatro", "Cuatro damas", "60", "600"],
            ["De cuatro", "Cuatro jotas", "40", "400"],
            ["Pinochle", "Q♠ + J♦", "40", "300"],
            ["Matrimonio", "K Q de un palo que no es triunfo", "20", "40"],
          ],
          caption: "Valores habituales en EE. UU. Una carta puede puntuar en clases distintas, pero no dos veces en la misma clase.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["A♥", "10♥", "K♥", "Q♥", "J♥"] }] },
          alt: "As, diez, rey, dama y jota de corazones.",
          caption: "Una escalera de corazones cuando los corazones son triunfo: 150. Su rey y su dama no cuentan además como matrimonio real.",
        },
      ],
    },
    {
      heading: "Las bazas",
      blocks: [{ type: "p", text: "Tras jugar las bazas, cuenta **10 puntos por cada as, diez y rey** que ganó tu equipo. Hay 24 cartas que puntúan (240) más **10 por la última baza**, así que los dos equipos se reparten 250 en cada mano." }],
    },
    {
      heading: "Cumplir o no cumplir la puja",
      blocks: [
        {
          type: "table",
          head: ["Situación", "Equipo de la puja", "El otro equipo"],
          rows: [
            ["Cantos + bazas ≥ puja", "Se anota cantos + bazas", "Se anota sus cantos + bazas"],
            ["Cantos + bazas < puja", "Pierde la puja (−puja)", "Se anota sus cantos + bazas"],
            ["Un equipo no gana ninguna baza", "Pierde también sus cantos", "—"],
          ],
        },
      ],
    },
    {
      heading: "Un ejemplo resuelto",
      blocks: [
        { type: "p", text: "Tu equipo puja **300** con corazones de triunfo. Tú cantas una escalera (150) y tu compañera un pinochle (40): **190 de cantos**. En las bazas ganáis 13 cartas que puntúan más la última baza: **140**. Total 330 ≥ 300, así que os anotáis 330. Si solo hubierais hecho 100 en bazas (290 en total), no habríais cumplido y os anotaríais **−300**." },
        { type: "tip", text: "Antes de pujar, suma tus cantos y cuenta con que tu compañero aporte entre 20 y 40 más. Entre equipos parejos, las bazas suelen repartirse más o menos 125–125." },
      ],
    },
  ],
  faq: [
    ["¿Cuánto vale una escalera en el Pinochle?", "150 puntos: as, diez, rey, dama y jota de triunfo. Dos escaleras (doble escalera) son 1.500."],
    ["¿Cuánto vale un pinochle?", "La dama de picas con la jota de diamantes vale 40; un pinochle doble, 300."],
    ["¿Qué significa no cumplir la puja?", "El equipo que ganó la subasta no llegó a su puja, así que pierde lo pujado y no se anota nada más en esa mano."],
    ["¿Cuántas cartas puntúan en las bazas?", "Veinticuatro ases, dieces y reyes que valen 10 cada uno, más 10 por la última baza: 250 por mano."],
  ],
  related: ["how-to-play-pinochle", "pinochle-bidding-strategy", "spades-scoring"],
};

export default article;
