import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "castling-en-passant-stalemate",
  slug: "rockad-en-passant-patt",
  game: "chess",
  title: "Rockad, en passant och patt i schack förklarat",
  seoTitle: "Rockad, en passant och patt i schack – regler | GameLake",
  description:
    "De tre schackreglerna som nybörjare grälar mest om: hur och när du rockerar, hur en passant fungerar och varför patt är remi, inte vinst.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "**Rockad** flyttar kungen två rutor mot ett torn, och tornet hoppar över till rutan som kungen passerade. **En passant** låter en bonde slå en fientlig bonde som precis har gått två rutor och hamnat bredvid, som om den bara hade gått en. **Patt** är när spelaren som står på tur inte står i schack men saknar lagliga drag: partiet slutar remi.",
  sections: [
    {
      heading: "Vad är rockad?",
      blocks: [
        {
          type: "p",
          text: "Rockad är det enda draget i schack där du flyttar två pjäser på en gång: kungen och ett av dina torn. Du får två nyttigheter i ett drag. Kungen kommer i säkerhet bakom sina bönder, och tornet flyttas närmare mitten.",
        },
        {
          type: "h3",
          text: "Så gör du rockad",
        },
        {
          type: "ul",
          items: [
            "**Kort rockad (kungsflygeln):** kungen går två rutor mot h-tornet (e1 till g1 för vit), och tornet hoppar över till rutan bredvid kungen (h1 till f1). Skrivs **O-O**.",
            "**Lång rockad (damflygeln):** kungen går två rutor mot a-tornet (e1 till c1), och tornet hoppar till d1. Skrivs **O-O-O**.",
          ],
        },
        {
          type: "p",
          text: "Svart rockerar på samma sätt på åttonde raden: kungen går till g8 eller c8, tornet till f8 eller d8. I turneringsspel flyttar du kungen först och sedan tornet, med en och samma hand.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Ke1", "Rh1"],
                ranks: [1],
              },
              alt: "Vits första rad före rockad: torn på a1, kung på e1, torn på h1, med tomma rutor emellan.",
              caption:
                "Före: kung på e1, torn på a1 och h1 och inget emellan.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Kg1", "Rf1"],
                ranks: [1],
                highlight: ["e1", "h1"],
              },
              alt: "Vits första rad efter kort rockad: kung på g1, torn på f1, och tornet på a1 står kvar. Kungens och tornets startrutor e1 och h1 är markerade.",
              caption:
                "Efter kort rockad (O-O): kungen e1 till g1, tornet h1 till f1. Startrutorna är markerade.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Kc1", "Rd1", "Rh1"],
                ranks: [1],
                highlight: ["a1", "e1"],
              },
              alt: "Vits första rad efter lång rockad: kung på c1, torn på d1, och tornet på h1 står kvar. Startrutorna a1 och e1 är markerade.",
              caption:
                "Efter lång rockad (O-O-O): kungen e1 till c1, tornet a1 till d1.",
            },
          ],
        },
        {
          type: "h3",
          text: "När du inte får rockera",
        },
        {
          type: "p",
          text: "Du får bara rockera om **alla** dessa punkter stämmer:",
        },
        {
          type: "ol",
          items: [
            "Din kung har **aldrig flyttats** under partiet.",
            "Tornet du rockerar med har **aldrig flyttats**.",
            "Det står **inga pjäser mellan** kungen och tornet.",
            "Din kung **står inte i schack** just nu.",
            "Kungen **passerar inte** en ruta som en fientlig pjäs hotar.",
            "Kungen **hamnar inte i schack**.",
          ],
        },
        {
          type: "p",
          text: "Några saker som många tror är förbjudna men inte är det: **tornet** får vara hotat, och vid lång rockad får tornet passera en hotad ruta (b1 eller b8), eftersom det bara är kungens väg som räknas. Du kan också rockera senare även om du stod i schack tidigare, så länge du tog dig ur schacken utan att flytta kungen.",
        },
      ],
    },
    {
      heading: "Vad är en passant?",
      blocks: [
        {
          type: "p",
          text: "En passant är franska för ”i förbigående”. Regeln finns på grund av bondens dubbelsteg i första draget. Utan den kunde en bonde smita förbi en fientlig bonde som annars hade kunnat slå den om den bara hade gått en ruta.",
        },
        {
          type: "p",
          text: "Så här fungerar det. Om en fientlig bonde går **två rutor** från sin startruta och hamnar **precis bredvid** din bonde, får din bonde slå den **som om den bara hade gått en ruta**: du flyttar diagonalt till rutan den hoppade över, och den fientliga bonden tas bort.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe5", "pd5"],
            files: "abcdefgh",
            ranks: [4, 5, 6, 7],
            arrows: [["d7", "d5"]],
            dots: ["d6"],
            captures: ["d5"],
          },
          alt: "Svarts bonde har just gått från d7 till d5 och hamnat bredvid vits bonde på e5. Vit kan slå en passant genom att flytta e5-bonden till d6, och då tas den svarta bonden på d5 bort.",
          caption:
            "Svart har just spelat d7 till d5. Vits e5-bonde får ta den en passant genom att gå till d6 (pricken), och d5-bonden (ringen) tas bort.",
        },
        {
          type: "ul",
          items: [
            "Bara **bönder** kan slå en passant, och bara **bönder** kan slås på det sättet.",
            "Din bonde måste stå på sin **femte rad** (rad 5 för vit, rad 4 för svart) för att det ska gå.",
            "Du måste göra det **direkt**, i nästa drag. Spelar du något annat är chansen borta.",
            "Det är frivilligt, utom när det är ditt enda lagliga drag. Då måste du spela det som vilket drag som helst.",
          ],
        },
      ],
    },
    {
      heading: "Vad är patt?",
      blocks: [
        {
          type: "p",
          text: "Patt uppstår när spelaren som står på tur har **inga lagliga drag** men kungen **inte står i schack**. Partiet slutar direkt **remi**. Ingen vinner, hur mycket material den ena spelaren än har.",
        },
        {
          type: "p",
          text: "Det här överraskar många nybörjare som ligger långt före: de tar alla fientliga pjäser och lämnar sedan av misstag den ensamma kungen utan någonstans att gå. Här är det klassiska exemplet:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["kh8", "Qg6", "Kf6"],
            files: "defgh",
            ranks: [5, 6, 7, 8],
            highlight: ["g6"],
          },
          alt: "Svart kung på h8, vit dam på g6, vit kung på f6. Svart står på tur. Den svarta kungen står inte i schack, men g8, g7 och h7 är alla hotade, så svart har inget lagligt drag: patt.",
          caption:
            "Svart på tur: kungen på h8 står inte i schack, men g8, g7 och h7 är alla täckta. Inget lagligt drag, alltså patt och remi. Dg7 i stället för Dg6 hade varit schackmatt.",
        },
        {
          type: "table",
          head: ["", "Kungen i schack?", "Något lagligt drag?", "Resultat"],
          rows: [
            ["Schack", "Ja", "Ja", "Partiet fortsätter; du måste ta dig ur schacken"],
            ["Schackmatt", "Ja", "Nej", "Den anfallande sidan vinner"],
            ["Patt", "Nej", "Nej", "Remi"],
          ],
        },
        {
          type: "tip",
          text: "När du ligger långt före, fråga dig före varje drag: ”Har min motståndare något lagligt drag efter det här?” Om svaret är nej och kungen inte står i schack, välj ett annat drag.",
        },
      ],
    },
    {
      heading: "Andra sätt att få remi i schack",
      blocks: [
        {
          type: "p",
          text: "Patt är bara ett av flera sätt att få remi. De andra du kommer att stöta på:",
        },
        {
          type: "ul",
          items: [
            "**Trefaldig upprepning:** samma ställning uppstår tre gånger med samma spelare på tur.",
            "**50-dragsregeln:** 50 drag av vardera spelare utan att någon pjäs tas eller någon bonde flyttas.",
            "**Otillräckligt material:** ingen sida kan över huvud taget sätta schackmatt, till exempel kung mot kung, eller kung och löpare mot kung.",
            "**Överenskommelse:** båda spelarna går med på remi.",
          ],
        },
        {
          type: "p",
          text: "Schack på GameLake har alla de här reglerna, inklusive rockad, en passant och bondeförvandling, så du kan öva på dem mot Hops eller med en vän. Är du ny på själva pjäserna? Börja med [hur schackpjäserna går](/guides/how-chess-pieces-move/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Får man rockera ur schack?",
      "Nej. Du kan inte rockera medan kungen står i schack, och kungen får inte passera eller landa på en hotad ruta. Du får rockera senare om du tog dig ur schacken utan att flytta kungen.",
    ],
    [
      "Får man rockera om tornet är hotat?",
      "Ja. Bara kungens startruta, rutan den passerar och rutan den hamnar på måste vara säkra.",
    ],
    [
      "Är en passant obligatoriskt?",
      "Nej, det är frivilligt, och det går bara i draget direkt efter att den fientliga bonden har gått två rutor. Det blir obligatoriskt först om det råkar vara ditt enda lagliga drag.",
    ],
    [
      "Är patt vinst eller remi?",
      "Remi. Om spelaren som står på tur inte har några lagliga drag och inte står i schack, slutar partiet remi, även om motståndaren har många fler pjäser.",
    ],
    [
      "Vad är skillnaden mellan schackmatt och patt?",
      "Vid schackmatt står kungen i schack och kan inte undkomma, så anfallaren vinner. Vid patt står kungen inte i schack men spelaren har inget lagligt drag, så partiet blir remi.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "how-to-set-up-a-chess-board",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
