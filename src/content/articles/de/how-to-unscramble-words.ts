import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-unscramble-words",
  slug: "buchstabensalat-loesen",
  game: "scramble",
  title: "Buchstabensalat lösen: 9 Tricks, die funktionieren",
  seoTitle: "Buchstabensalat lösen: 9 Tricks | GameLake",
  description:
    "So ordnest du Buchstaben im Kopf: der erste Buchstabe, typische deutsche Buchstabengruppen und Endungen, Vokale und Konsonanten, und der Hinweis.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Um einen Buchstabensalat zu lösen, **such zuerst nach typischen Buchstabengruppen**: SCH, CH, CK, EI und IE, und Endungen wie -UNG, -HEIT, -KEIT, -CHEN oder -LICH. Leg sie beiseite und probier die übrigen Buchstaben drumherum, **beginnend mit einem wahrscheinlichen ersten Buchstaben**. Vokale und Konsonanten trennen, den Hinweis oder das Thema nutzen und **die Buchstaben neu ordnen** (oder im Kreis schreiben) hilft, das Wort zu sehen.",
  sections: [
    {
      heading: "1. Leg die Endungen beiseite",
      blocks: [
        {
          type: "p",
          text: "Viele lange deutsche Wörter enden auf wenige Arten. Siehst du die Buchstaben von **-UNG, -HEIT, -KEIT, -CHEN, -LICH, -ER oder -EN**, leg sie als Block beiseite. Übrig bleibt ein viel kürzeres Rätsel.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "GNUTIEZ", highlight: [0, 1, 2], slots: "____UNG" },
          alt: "Die durcheinandergewürfelten Buchstaben G N U T I E Z auf cremefarbenen Kacheln, G, N und U gelb hervorgehoben. Darunter endet die Lösungszeile auf U N G, mit vier leeren Feldern davor.",
          caption: "U, N und G ergeben -UNG. Übrig bleiben Z, E, I und T: ZEIT + UNG = ZEITUNG.",
        },
      ],
    },
    {
      heading: "2. Such Buchstaben, die zusammengehören",
      blocks: [
        {
          type: "p",
          text: "Manche Buchstaben stehen fast immer zusammen. Wenn du sie findest, schrumpft das Rätsel weiter:",
        },
        {
          type: "table",
          head: ["Such nach", "Beispiele"],
          rows: [
            ["SCH, CH, CK", "SCHULE, BUCH, BRÜCKE"],
            ["EI, IE, AU, EU", "EIS, LIEBE, HAUS, FEUER"],
            ["QU (Q steht fast immer mit U)", "QUELLE, QUARK"],
            ["Typische Anfänge: ST, SP, SCHW, BR, GR", "STADT, SPIEL, SCHWAN, BROT, GRAS"],
            ["Doppelbuchstaben: LL, SS, TT, NN, MM", "BALL, WASSER, BETT, SONNE, ZIMMER"],
          ],
          caption: "Häufige Buchstabengruppen im Deutschen.",
        },
      ],
    },
    {
      heading: "3. Rate den ersten Buchstaben",
      blocks: [
        {
          type: "p",
          text: "Wörter erkennt man viel leichter, wenn der erste Buchstabe feststeht. Setz der Reihe nach jeden Konsonanten an den Anfang und sprich den Wortanfang laut: „S … SCH … SCHW …“. Buchstaben wie X, Y oder Q stehen selten am Wortanfang, und mit CK oder ß fängt kein Wort an.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "NAWHCS", slots: "SCH___", highlight: [3, 4, 5] },
          alt: "Die durcheinandergewürfelten Buchstaben N A W H C S, H, C und S gelb hervorgehoben. Darunter beginnt die Lösungszeile mit S C H und hat drei leere Felder.",
          caption: "SCH steht oft am Anfang: SCH + W + A + N = SCHWAN.",
        },
      ],
    },
    {
      heading: "4. Trenne Vokale und Konsonanten",
      blocks: [
        {
          type: "p",
          text: "Schreib die Vokale (A, E, I, O, U, Ä, Ö, Ü) in eine Zeile und die Konsonanten in eine andere. Deutsche Wörter stapeln oft mehrere Konsonanten (STR, SCHW, NGS), aber fast jede Silbe braucht einen Vokal: Zähl die Vokale, und du weißt ungefähr, wie viele Silben das Wort hat.",
        },
      ],
    },
    {
      heading: "5. Nutz den Hinweis oder das Thema",
      blocks: [
        {
          type: "p",
          text: "Das Thema ist die beste Hilfe, die du bekommst. Lautet es **Obst**, denk an ein paar Obstsorten und vergleiche sie mit den Buchstaben: APFEL, BIRNE, KIRSCHE … Die meisten Rätsel, auch [Buchstabensalat auf GameLake](/de/spiele/buchstabensalat/), geben genau deshalb ein Thema vor.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", theme: "Obst", tiles: "RICHESK", slots: "KIRSCHE", solved: true },
          alt: "Das Thema Obst über den durcheinandergewürfelten Buchstaben R I C H E S K. Darunter die Lösung KIRSCHE auf grünen Kacheln.",
          caption: "Mit dem Thema Obst ist RICHESK schnell gelöst: KIRSCHE. Und ergeben die Buchstaben ein anderes Wort aus der Liste, nimmt das Spiel das auch an.",
        },
      ],
    },
    {
      heading: "6. Schreib die Buchstaben neu",
      blocks: [
        {
          type: "p",
          text: "Das Gehirn bleibt an der ersten Reihenfolge hängen. Schreib die Buchstaben neu: **im Kreis**, alphabetisch oder rückwärts. Im Online-Spiel tippst du auf **Mischen**. Eine neue Anordnung lässt das Wort oft sofort ins Auge springen.",
        },
      ],
    },
    {
      heading: "7. Zähl die Buchstaben",
      blocks: [
        {
          type: "p",
          text: "Hast du ein Wort gefunden, aber ein Buchstabe bleibt übrig, ist es nicht die Lösung. Zähl, wie oft jeder Buchstabe vorkommt, vor allem doppelte: SONNE hat zwei N, und KAFFEE zwei F und zwei E.",
        },
      ],
    },
    {
      heading: "8. Such kürzere Wörter darin",
      blocks: [
        {
          type: "p",
          text: "Deutsch liebt zusammengesetzte Wörter, und lange Lösungen bestehen oft aus kurzen. Such kleine Wörter in den Buchstaben, etwa HAUS und TÜR in HAUSTÜR oder SCHNEE und MANN in SCHNEEMANN. Findest du einen Teil, ist der Rest meist schnell geordnet.",
        },
      ],
    },
    {
      heading: "9. Übe jeden Tag ein bisschen",
      blocks: [
        {
          type: "p",
          text: "Buchstaben ordnen geht mit Übung schneller, weil du Muster irgendwann ohne Nachdenken erkennst. Ein Tagesrätsel ist die einfachste Gewohnheit: Das [Buchstabensalat-Tagesrätsel](/de/spiele/buchstabensalat/) auf GameLake bringt jeden Tag ein neues Thema, für alle gleich. Zum saisonalen Üben probier unsere Buchstabensalate zu [Weihnachten](/de/ratgeber/buchstabensalat-weihnachten/), [Thanksgiving](/de/ratgeber/buchstabensalat-thanksgiving/) und [Halloween](/de/ratgeber/buchstabensalat-halloween/), mit Lösungen.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie löst man einen Buchstabensalat am schnellsten?",
      "Leg Endungen wie -UNG oder -HEIT beiseite, such Gruppen wie SCH, CH oder EI und probier einen wahrscheinlichen ersten Buchstaben. Ein Thema oder Hinweis grenzt alles sofort ein.",
    ],
    [
      "Können dieselben Buchstaben mehrere Wörter ergeben?",
      "Oft ja: LAGER und REGAL, oder NEBEL und LEBEN. Bei Buchstabensalat auf GameLake zählt jedes Wort aus der Liste, das genau dieselben Buchstaben nutzt.",
    ],
    [
      "Ist Buchstabensalat gut fürs Gehirn?",
      "Es ist eine gute Übung für Rechtschreibung, Wortschatz und Mustererkennung, und viele nutzen Worträtsel als kleine tägliche Denkübung.",
    ],
    [
      "Mit welchen Buchstaben beginnen deutsche Wörter am häufigsten?",
      "S, B, A, G und V beginnen sehr viele Wörter. X, Y und Q kaum, und mit CK oder ß fängt kein Wort an.",
    ],
  ],
  related: ["christmas-word-scramble", "halloween-word-scramble", "best-starting-words", "how-to-find-words-in-a-word-search"],
};

export default article;
