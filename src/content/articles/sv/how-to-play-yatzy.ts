import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-yatzy",
  slug: "yatzy-regler",
  game: "yatzy",
  title: "Yatzy regler: så spelar du och räknar poäng",
  seoTitle: "Yatzy regler: poäng, kåk och bonus | GameLake",
  description: "Yatzy regler enkelt förklarade: fem tärningar, tre kast, alla rutor på blocket, bonusen på 63 poäng, kåk och stege. Klassiskt och skandinaviskt.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "I Yatzy slår du **fem tärningar upp till tre gånger** per tur och sparar de tärningar du vill mellan kasten. Sedan **skriver du resultatet i en tom ruta** på ditt block. Varje ruta används en gång, så efter 13 omgångar (15 i skandinaviskt Yatzy) är blocket fullt och **den som har högst poäng vinner**. Får du **63 poäng eller mer i den övre delen** får du bonus, och fem lika, en **Yatzy, ger 50**.",
  sections: [
    {
      heading: "Det här behöver du",
      blocks: [
        {
          type: "p",
          text: "Fem sexsidiga tärningar, ett block till varje spelare och en penna. Hur många som helst kan vara med. Yatzy är det klassiska sällskapsspelet som också säljs under varumärket Yahtzee, och reglerna är nästan likadana. [Spela Yatzy online](/games/yatzy/) så sköter spelet tärningar, block och addition åt dig.",
        },
      ],
    },
    {
      heading: "En tur, steg för steg",
      blocks: [
        {
          type: "ol",
          items: [
            "Slå alla fem tärningarna.",
            "Lägg undan de tärningar du vill behålla och slå om resten. Du får ändra dig: tärningar du sparade efter första kastet kan slås om i det tredje.",
            "Slå en tredje gång om du vill. Sluta när du är nöjd.",
            "Välj **en tom ruta** och skriv in poängen. Om inget passar måste du ändå fylla i en ruta och får 0 poäng (du stryker den).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Kast 1", dice: [4, 4, 2, 6, 4], keep: [0, 1, 4] },
              { label: "Kast 2", dice: [4, 4, 3, 2, 4], keep: [0, 1, 4] },
              { label: "Kast 3", dice: [4, 4, 4, 4, 4], keep: [0, 1, 2, 3, 4], pts: "Yatzy! 50" },
            ],
          },
          alt: "Tre kast med fem tärningar. Kast 1: 4, 4, 2, 6, 4 där de tre fyrorna sparas. Kast 2: 4, 4, 3, 2, 4 där fyrorna sparas igen. Kast 3: fem fyror, som ger Yatzy för 50 poäng.",
          caption: "Spara de tre fyrorna och slå om de andra två tärningarna: det tredje kastet ger Yatzy.",
        },
      ],
    },
    {
      heading: "Poängblocket (klassiskt Yatzy)",
      blocks: [
        {
          type: "table",
          head: ["Ruta", "Det här krävs", "Poäng"],
          rows: [
            ["Ettor till sexor", "Vilket kast som helst", "Räkna bara ihop tärningarna med just den siffran (tre femmor i Femmor = 15)"],
            ["Bonus i övre delen", "63+ i Ettor till Sexor", "35"],
            ["Tretal", "Minst tre lika", "Alla fem tärningarna adderas"],
            ["Fyrtal", "Minst fyra lika", "Alla fem tärningarna adderas"],
            ["Kåk", "Tre av en siffra och två av en annan", "25"],
            ["Liten stege", "Fyra i följd (1-2-3-4, 2-3-4-5 eller 3-4-5-6)", "30"],
            ["Stor stege", "Fem i följd (1-2-3-4-5 eller 2-3-4-5-6)", "40"],
            ["Yatzy", "Fem lika", "50"],
            ["Chans", "Vad som helst", "Alla fem tärningarna adderas"],
          ],
          caption: "Varje extra Yatzy efter en nedskriven 50 ger +100 och räknas som joker.",
        },
      ],
    },
    {
      heading: "Vad är en kåk i Yatzy?",
      blocks: [
        {
          type: "p",
          text: "En **kåk är tre tärningar med en siffra och två med en annan**, till exempel 3-3-3-6-6. I klassiskt Yatzy ger den alltid **25 poäng**, oavsett siffror. Fem lika räknas inte som kåk i de flesta regler (det finns ingen andra siffra), om den inte spelas som joker.",
        },
        {
          type: "diagram",
          diagram: { kind: "dice", rows: [{ label: "Kåk", dice: [3, 3, 3, 6, 6], keep: [0, 1, 2, 3, 4], pts: "25" }] },
          alt: "Fem tärningar: 3, 3, 3, 6, 6, en kåk värd 25 poäng.",
          caption: "Tre treor och två sexor: en kåk.",
        },
      ],
    },
    {
      heading: "Bonusen i övre delen",
      blocks: [
        {
          type: "p",
          text: "Addera Ettor till Sexor. Om summan är **63 eller mer** får du en **bonus på 35 poäng** (50 i skandinaviskt Yatzy). 63 är precis **tre av varje siffra** (3 + 6 + 9 + 12 + 15 + 18), så sikta på minst tre tärningar i varje ruta i övre delen. Fyra femmor eller sexor väger upp en svag ruta någon annanstans.",
        },
      ],
    },
    {
      heading: "Skandinaviskt Yatzy",
      blocks: [
        {
          type: "p",
          text: "I Sverige, Danmark, Norge och Finland har Yatzy 15 rutor, och bara de tärningar som bildar kombinationen räknas:",
        },
        {
          type: "table",
          head: ["Ruta", "Poäng"],
          rows: [
            ["Ett par / Två par", "Bara de tärningar som ingår i paren (två sexor = 12)"],
            ["Tretal / Fyrtal", "Bara de lika tärningarna"],
            ["Liten stege 1-2-3-4-5", "15"],
            ["Stor stege 2-3-4-5-6", "20"],
            ["Kåk", "Alla fem tärningarna adderas"],
            ["Chans", "Alla fem tärningarna adderas"],
            ["Yatzy", "50"],
            ["Bonus (63+ i övre delen)", "50"],
          ],
          caption: "Inga jokrar och ingen extra Yatzy-bonus i det skandinaviska spelet.",
        },
        {
          type: "tip",
          text: "I [Yatzy-spelet på GameLake](/games/yatzy/) finns båda blocken: välj Klassisk eller Skandinavisk innan du börjar. De öppna rutorna visar alltid vad dina tärningar skulle ge, så du slipper räkna själv. Vill du bli bättre? Läs vår [Yatzy-strategi](/guides/yatzy-strategy/).",
        },
      ],
    },
  ],
  faq: [
    ["Hur många tärningar används i Yatzy?", "Fem tärningar. Du slår alla fem och kan sedan slå om vilka du vill upp till två gånger till under din tur."],
    ["Hur många kast får man i Yatzy?", "Upp till tre per tur: det första kastet och två omslag. Du kan sluta efter vilket som helst av dem."],
    ["Vad är en kåk i Yatzy?", "Tre tärningar med en siffra och två med en annan, till exempel 2-2-2-5-5. Den ger 25 poäng i klassiskt Yatzy, eller summan av tärningarna i skandinaviskt Yatzy."],
    ["Vad är en liten stege i Yatzy?", "Fyra tärningar i följd (1-2-3-4, 2-3-4-5 eller 3-4-5-6), värd 30 poäng i klassiskt Yatzy. I skandinaviskt Yatzy måste det vara exakt 1-2-3-4-5, vilket ger 15."],
    ["Måste man fylla i en ruta varje tur?", "Ja. Om inget passar väljer du en ruta att stryka för 0 poäng. Ta en som inte är värd mycket för dig, till exempel Ettor."],
  ],
  related: ["yatzy-strategy", "farkle-rules", "how-to-play-shut-the-box"],
};

export default article;
