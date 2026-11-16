import type { TranslatedArticle } from "../types";

const pad = (rows: string[]) => rows.join("").padEnd(81, ".");

const article: TranslatedArticle = {
  source: "sudoku-when-stuck",
  slug: "sudoku-tips",
  game: "sudoku",
  title: "Fastnat på en sudoku? 6 tekniker för att komma vidare",
  seoTitle: "Lösa sudoku när du fastnat: 6 tekniker | GameLake",
  description:
    "Fastnat på en sudoku? Leta singlar, skriv in kandidater och använd nakna par, dolda par och pekande par. Med diagram och tydliga exempel.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "När en sudoku slutar ge dig enkla siffror: **skriv in alla kandidater** i de tomma rutorna och leta sedan efter mönster i anteckningarna. Det kan vara en **dold singel** (en siffra som bara passar i en ruta i en rad, kolumn eller ett block), ett **naket par** (två rutor som bara kan vara samma två siffror), ett **dolt par** eller ett **pekande par** (en siffra som i ett block bara kan stå på en och samma linje). Varje teknik tar bort kandidater tills det bara finns en kvar.",
  sections: [
    {
      heading: "Först: kolla att du verkligen har fastnat",
      blocks: [
        {
          type: "p",
          text: "De flesta gånger man ”fastnar” har man bara missat ett enkelt drag. Gör en noggrann genomgång innan du tar till avancerade tekniker:",
        },
        {
          type: "ol",
          items: [
            "**Gå igenom alla siffror från 1 till 9** i alla nio block. Det är lätt att hoppa över en siffra man redan har kollat, men nya siffror på brädet ändrar allt.",
            "**Kolla rader, kolumner och block där det saknas två eller tre siffror.** Skriv upp vad som saknas och testa varje tom ruta.",
            "**Titta på siffran som du har placerat flest gånger.** Om det redan står åtta fyror på brädet är den nionde oftast snabb att hitta.",
          ],
        },
        {
          type: "p",
          text: "Spelar du på papper bör du också leta efter misstag: en enda felaktig siffra tidigare kan få hela rutnätet att se omöjligt ut. Är du ny på grunderna (genomgång och singlar) kan du börja med [så spelar du sudoku](/guides/how-to-play-sudoku/).",
        },
      ],
    },
    {
      heading: "1. Skriv in kandidaterna",
      blocks: [
        {
          type: "p",
          text: "Kandidater (även kallade pennanteckningar eller anteckningar) är de små siffrorna som visar vad varje tom ruta fortfarande kan vara. Skriv in alla siffror som inte redan finns i rutans rad, kolumn eller block. Det känns långsamt, men i medelsvåra och svåra sudokun bygger nästan alla tekniker på att hitta mönster i just de här anteckningarna.",
        },
        {
          type: "ul",
          items: [
            "Skriv anteckningarna på samma plats varje gång (1 uppe till vänster, 9 nere till höger) så syns mönstren lättare.",
            "När du placerar en siffra: **sudda ut den direkt** ur anteckningarna i alla rutor i samma rad, kolumn och block. Gamla anteckningar orsakar de flesta misstagen.",
            "På GameLake slår du på **Anteckningar** för att skriva in kandidater.",
          ],
        },
      ],
    },
    {
      heading: "2. Dolda singlar i anteckningarna",
      blocks: [
        {
          type: "p",
          text: "När anteckningarna är på plats går du igenom varje rad, kolumn och block och letar efter en siffra som finns i **bara en enda rutas anteckningar**. Den siffran måste stå just där, även om rutan har andra kandidater. Dolda singlar är ofta osynliga utan anteckningar och uppenbara med dem.",
        },
      ],
    },
    {
      heading: "3. Nakna par",
      blocks: [
        {
          type: "p",
          text: "Om två rutor i samma rad, kolumn eller block båda har **exakt samma två kandidater**, till exempel 2 och 7, måste de två siffrorna stå i just de två rutorna, en var. Du vet inte vilken som är vilken ännu, men du vet att **ingen annan ruta i raden kan vara 2 eller 7**. Stryk dem överallt annars i raden.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["1..5.8..9"]),
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: {
              "0,1": "27",
              "0,2": "27",
              "0,4": "2346",
              "0,6": "367",
              "0,7": "3467",
            },
            strike: { "0,4": "2", "0,6": "7", "0,7": "7" },
            highlight: ["0,1", "0,2"],
          },
          alt: "En rad i en sudoku med kandidater. Två markerade rutor kan bara vara 2 eller 7. I radens övriga tomma rutor är tvåorna och sjuorna överstrukna.",
          caption:
            "De två markerade rutorna rymmer tvåan och sjuan mellan sig, så 2 och 7 kan strykas i resten av raden (överstrukna i orange).",
        },
        {
          type: "p",
          text: "Samma logik fungerar för tre rutor som delar tre kandidater (en **naken trippel**), till exempel {3,4}, {4,7} och {3,7}: tillsammans tar de upp 3, 4 och 7.",
        },
      ],
    },
    {
      heading: "4. Dolda par",
      blocks: [
        {
          type: "p",
          text: "Ett dolt par är spegelbilden. Om två siffror i en rad, kolumn eller ett block bara finns i anteckningarna för **samma två rutor**, måste de rutorna rymma just de två siffrorna. Då kan du **sudda ut alla andra kandidater** ur de två rutorna.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["8.2......", ".5.......", "..9......"]),
            window: { r: 0, c: 0, h: 3, w: 3 },
            notes: {
              "0,1": "1367",
              "1,0": "347",
              "1,2": "347",
              "2,0": "347",
              "2,1": "1467",
            },
            strike: { "0,1": "37", "2,1": "47" },
            highlight: ["0,1", "2,1"],
          },
          alt: "Ett block på 3×3 med fem tomma rutor. Siffrorna 1 och 6 finns bara i två markerade rutor, så deras andra kandidater (3, 7 och 4, 7) är överstrukna och kvar blir 1 och 6 i vardera.",
          caption:
            "I det här blocket kan 1 och 6 bara stå i de två markerade rutorna, så de rutorna kan inte vara något annat.",
        },
      ],
    },
    {
      heading: "5. Pekande par (block och linje)",
      blocks: [
        {
          type: "p",
          text: "Titta i ett block på var en viss siffra kan stå. Om alla möjliga rutor för den ligger i **samma rad** (eller samma kolumn) måste siffran stå i den raden inom det här blocket. Då **kan den inte stå någon annanstans i raden** utanför blocket.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["9..3..1..", ".6..8..2.", ".57...9.."]),
            window: { r: 0, c: 0, h: 3, w: 9 },
            notes: {
              "0,1": "48",
              "0,2": "248",
              "1,0": "13",
              "1,2": "13",
              "2,0": "28",
              "0,4": "456",
              "0,5": "457",
              "0,7": "458",
              "0,8": "5678",
            },
            strike: { "0,4": "4", "0,5": "4", "0,7": "4" },
            highlight: ["0,1", "0,2"],
          },
          alt: "De tre översta raderna i en sudoku med kandidater. I det vänstra blocket är 4 bara kandidat i två rutor i översta raden. Därför är 4 överstruken i översta radens övriga rutor i mittenblocket och högra blocket.",
          caption:
            "I det vänstra blocket kan 4 bara stå i översta raden. Alltså står radens fyra i det blocket, och alla andra fyror i översta raden kan strykas.",
        },
        {
          type: "p",
          text: "Det funkar också åt andra hållet (kallas ibland **claiming** eller ruta–rad-reduktion): om en siffras kandidater i en **rad** alla ligger inom ett block kan du ta bort siffran från resten av blocket.",
        },
      ],
    },
    {
      heading: "6. En rutin för svåra sudokun",
      blocks: [
        {
          type: "ol",
          items: [
            "Fyll först i alla enkla siffror, utan anteckningar.",
            "Skriv in kandidater för varje tom ruta.",
            "Leta efter dolda och nakna singlar i anteckningarna.",
            "Leta efter nakna par och sedan dolda par i varje rad, kolumn och block.",
            "Leta efter pekande par och ruta–rad-reduktioner för varje siffra.",
            "Varje gång något har tagits bort går du tillbaka till steg 3: borttagningar skapar oftast nya singlar.",
          ],
        },
        {
          type: "p",
          text: "Riktigt svåra sudokun kräver ibland mer avancerade mönster, till exempel **X-Wing** (en siffra som i två olika rader bara kan stå i samma två kolumner). Bemästra ändå teknikerna ovan först: de använder du i nästan varje medelsvårt och svårt sudoku.",
        },
        {
          type: "tip",
          text: "Ta en paus. När du kommer tillbaka efter några minuter dyker en missad singel ofta upp av sig själv, eftersom du slutar läsa samma rutor i samma ordning.",
        },
        {
          type: "p",
          text: "På GameLake är sudokun på nivån Medel byggda så att du behöver par, och sudokun på nivån Svår så att du behöver ruta–rad-tekniker som ovan. Då kan du öva varje steg på rätt nivå. Om du verkligen har fastnat förklarar knappen **Ledtråd** nästa logiska steg i stället för att bara fylla i en siffra.",
        },
      ],
    },
  ],
  faq: [
    [
      "Vad gör man när man fastnar på en sudoku?",
      "Gå igenom alla siffror från 1 till 9 igen, skriv sedan in kandidater och leta efter dolda singlar, nakna par, dolda par och pekande par. Varje teknik tar bort alternativ tills en ruta bara har ett kvar.",
    ],
    [
      "Ska man gissa i sudoku när man har fastnat?",
      "Undvik det. En riktig sudoku har en enda lösning som går att hitta med logik. Om du gissar riskerar du ett fel som du inte upptäcker förrän långt senare.",
    ],
    [
      "Vad är ett naket par i sudoku?",
      "Två rutor i samma rad, kolumn eller block som har samma två kandidater och inget annat. De två siffrorna kan tas bort från alla andra rutor i den raden, kolumnen eller det blocket.",
    ],
    [
      "Vad är ett pekande par?",
      "När alla möjliga rutor för en siffra i ett block ligger i samma rad eller kolumn måste siffran stå där. Då kan den tas bort från resten av raden eller kolumnen utanför blocket.",
    ],
    [
      "Hur löser man svåra sudokun?",
      "Använd fullständiga anteckningar och gå systematiskt igenom par, pekande par och ruta–rad-reduktioner. Leta efter nya singlar efter varje borttagning.",
    ],
  ],
  related: [
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
    "how-to-win-solitaire",
  ],
};

export default article;
