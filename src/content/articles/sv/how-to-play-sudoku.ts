import type { TranslatedArticle } from "../types";

/** A real puzzle with one solution, used for the examples. */
export const PUZZLE =
  "54.263...7.1...4....2.......9..2..6.31.4.8.92.5..7..1.......8....4...2.3...794.51";

const cells = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) if (pred(r, c)) out.push(`${r},${c}`);
  return out;
};
const empty = (r: number, c: number) => PUZZLE[r * 9 + c] === ".";

const article: TranslatedArticle = {
  source: "how-to-play-sudoku",
  slug: "sudoku-regler",
  game: "sudoku",
  title: "Sudoku regler: så spelar du sudoku som nybörjare",
  seoTitle: "Sudoku regler: så spelar du för nybörjare | GameLake",
  description:
    "Sudokureglerna på en mening, sedan de två teknikerna som löser lätta sudokupussel: skanning och singlar. Med exempel och tips för att bli bättre.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Sudoku är ett rutnät på 9×9 rutor, uppdelat i nio block på 3×3. Fyll i de tomma rutorna så att **varje rad, varje kolumn och varje 3×3-block innehåller siffrorna 1 till 9 exakt en gång**. Du behöver inte räkna och inte gissa: varje siffra går att lista ut från dem som redan står där, med början i de rader, kolumner och block som är nästan fulla.",
  sections: [
    {
      heading: "Reglerna i sudoku",
      blocks: [
        {
          type: "p",
          text: "Den enda regeln räcker. Här är några ord som du kommer att se i alla guider:",
        },
        {
          type: "table",
          head: ["Ord", "Betydelse"],
          rows: [
            ["Ruta", "En enskild ruta i rutnätet. Det finns 81 stycken."],
            ["Rad / kolumn", "En vågrät / lodrät linje med 9 rutor."],
            ["Block", "Ett av de nio 3×3-blocken, markerade med tjockare linjer."],
            [
              "Förifyllda siffror",
              "Siffrorna som står där från början. Du kan inte ändra dem.",
            ],
            [
              "Kandidater (anteckningar)",
              "Små pennanteckningar om vilka siffror en ruta fortfarande kan vara.",
            ],
          ],
        },
        {
          type: "p",
          text: "Ett riktigt sudoku har **exakt en lösning**, och därför behöver du aldrig gissa. Siffrorna är bara symboler: du skulle kunna spela med nio bokstäver eller färger, och ingenting skulle förändras.",
        },
        {
          type: "diagram",
          diagram: { kind: "sudoku", grid: PUZZLE },
          alt: "Ett sudoku på 9×9 rutor med 30 förifyllda siffror. Tjockare linjer delar in det i nio 3×3-block.",
          caption:
            "Exemplet som vi använder i den här guiden. Varje rad, kolumn och block ska till slut innehålla 1 till 9 en gång vardera.",
        },
      ],
    },
    {
      heading: "Teknik 1: skanna ett block efter en siffra",
      blocks: [
        {
          type: "p",
          text: "Den här tekniken löser de flesta lätta sudokun och kallas ofta **skanning**. Välj en siffra och ett block som inte har den ännu. Titta sedan längs de rader och kolumner som går genom blocket: där siffran redan finns är hela linjen utesluten. Om bara en tom ruta i blocket är kvar, är det dit siffran ska.",
        },
        {
          type: "p",
          text: "Ta blocket högst upp i mitten och siffran 7. Det finns en 7 i rad 2 (längst till vänster), så 7:an kan inte stå i den raden i blocket. Det finns en 7 längre ner i mittenkolumnen, och en till längst ner i blockets vänstra kolumn. Då är alla tomma rutor utom en uteslutna.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells((r, c) => r < 3 && c >= 3 && c < 6 && empty(r, c)),
            lines: [
              ["1,0", "1,5"],
              ["5,4", "2,4"],
              ["8,3", "2,3"],
            ],
            highlight: ["2,5"],
            answer: { "2,5": "7" },
          },
          alt: "Blocket högst upp i mitten är skuggat. Linjer från sjuorna i rad 2, kolumn 5 och kolumn 4 utesluter alla tomma rutor i blocket utom den längst ner till höger, där en grön 7 placeras.",
          caption:
            "Skanning efter 7 i blocket högst upp i mitten: tre sjuor som redan finns (streckade linjer) lämnar en ruta, så sjuan hamnar där.",
        },
        {
          type: "tip",
          text: "Gå igenom siffrorna i ordning, 1 till 9, och skanna varje block. Gör sedan om det: varje siffra du placerar kan låsa upp nästa.",
        },
      ],
    },
    {
      heading: "Teknik 2: den sista siffran som passar i en ruta",
      blocks: [
        {
          type: "p",
          text: "Ibland är det lättare att utgå från en ruta i stället för en siffra. Titta på allt i rutans rad, kolumn och block. Om åtta olika siffror redan finns där är den nionde den enda som passar. Det kallas en **naken singel**.",
        },
        {
          type: "p",
          text: "Rutan i mitten av pusslet är ett bra exempel. Dess rad har 1, 2, 3, 4, 8 och 9. Kolumnen lägger till 6 och 7. Bara 5 saknas, så mitten blir 5.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells(
              (r, c) =>
                r === 4 || c === 4 || (r >= 3 && r < 6 && c >= 3 && c < 6),
            ),
            highlight: ["4,4"],
            answer: { "4,4": "5" },
          },
          alt: "Mittenrutans rad, kolumn och block är skuggade. Tillsammans innehåller de alla siffror utom 5, så en grön 5 placeras i mitten.",
          caption:
            "Mittenrutan ser 1, 2, 3, 4, 6, 7, 8 och 9 i sin rad, kolumn och sitt block. Bara 5 kan stå där.",
        },
      ],
    },
    {
      heading: "Teknik 3: vad som saknas i en rad",
      blocks: [
        {
          type: "p",
          text: "När en rad, kolumn eller ett block bara har några få luckor kan du lista vad som saknas och testa varje lucka. I översta raden i exemplet saknas 1, 7, 8 och 9. Skriv in vad varje tom ruta kan vara, så ser du att **1 bara passar i en av dem**. Då hamnar den där, även om rutan har andra möjligheter också. Det kallas en **dold singel**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: { "0,2": "89", "0,6": "179", "0,7": "78", "0,8": "789" },
            highlight: ["0,6"],
          },
          alt: "Pusslets översta rad med kandidater inskrivna: 8 eller 9 i den tredje rutan, 1, 7 eller 9 i den sjunde, 7 eller 8 i den åttonde och 7, 8 eller 9 i den sista. Bara den sjunde rutan kan innehålla en 1:a.",
          caption:
            "Översta raden behöver 1, 7, 8 och 9. Bara den markerade rutan kan ta 1:an.",
        },
      ],
    },
    {
      heading: "En metod steg för steg för nybörjare",
      blocks: [
        {
          type: "ol",
          items: [
            "**Börja där det är fullast.** Hitta raden, kolumnen eller blocket med flest förifyllda siffror. Färre luckor betyder färre alternativ.",
            "**Skanna siffrorna 1 till 9** över alla nio block (teknik 1). Placera varje siffra du är säker på.",
            "**Kolla nästan fulla linjer.** För varje rad, kolumn eller block med två eller tre luckor: lista vad som saknas (teknik 3).",
            "**Kolla enskilda rutor** i fulla områden (teknik 2).",
            "**Upprepa.** Varje siffra du placerar ger ny information, så ta ett varv till.",
            "**När inget mer går att placera:** skriv in kandidater och leta efter par. Där tar [vad du gör när du kört fast](/guides/sudoku-when-stuck/) vid.",
          ],
        },
      ],
    },
    {
      heading: "Så blir du bättre på sudoku",
      blocks: [
        {
          type: "ul",
          items: [
            "**Gissa aldrig.** Om du inte kan bevisa en siffra, låt rutan vara tom. En felgissning kan förstöra resten av rutnätet utan att du märker det.",
            "**Använd anteckningar i svårare pussel,** men först när de enkla siffrorna är på plats. Att fylla i kandidater i varje ruta för tidigt går långsamt och döljer de självklara ddragen.",
            "**Håll anteckningarna rena.** Varje gång du placerar en siffra tar du bort den ur anteckningarna i dess rad, kolumn och block.",
            "**Spela lite varje dag.** Ett dagligt pussel är en bra vana: GameLakes dagliga sudoku under Dagligen är detsamma för alla, med en serie som växer för varje dag du löser det.",
            "**Gå upp en nivå när Lätt går snabbt.** På GameLake kan Lätt lösas med singlar, Medel kräver par och Svår kräver block-linje-tekniker, så varje nivå lär dig nästa idé.",
            "**Använd Ledtråd för att lära dig, inte för att bli klar.** GameLakes ledtrådar förklarar nästa logiska steg i stället för att bara fylla i en siffra.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Vilka är grundreglerna i sudoku?",
      "Fyll i rutnätet på 9×9 rutor så att varje rad, varje kolumn och varje 3×3-block innehåller siffrorna 1 till 9 exakt en gång.",
    ],
    [
      "Måste man vara bra på matte för att spela sudoku?",
      "Nej. Sudoku använder siffror bara som symboler. Du räknar inte ihop något, det är ren logik.",
    ],
    [
      "Var ska en nybörjare börja i sudoku?",
      "I den rad, kolumn eller det block som är fullast. Skanna varje siffra 1 till 9 över blocken och placera de som bara kan stå i en ruta.",
    ],
    [
      "Hur många siffror behövs för att ett sudoku ska ha en enda lösning?",
      "Minst 17 förifyllda siffror. En datorsökning som slutfördes 2012 bevisade att inget vanligt sudoku med 16 eller färre förifyllda siffror har en unik lösning. De flesta pussel du möter har betydligt fler.",
    ],
    [
      "Är det okej att gissa i sudoku?",
      "Försök låta bli. Ett välgjort sudoku går alltid att lösa med logik, och en felgissning kan förstöra rutnätet. På GameLake kostar en felaktig siffra dessutom ett av dina tre liv.",
    ],
  ],
  related: [
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
    "how-to-solve-nonograms",
  ],
};

export default article;
