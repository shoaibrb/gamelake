import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-well-do-you-know-your-partner",
  slug: "wie-gut-kennst-du-deinen-partner",
  game: "thisorthat",
  title: "Wie gut kennst du deinen Partner? Ein kostenloses Spiel zum Testen",
  seoTitle: "Wie gut kennst du deinen Partner? Gratis-Spiel | GameLake",
  description:
    "Teste, wie gut du deinen Partner kennst: ein kostenloses Spiel zu zweit, bei dem ihr wählt, ratet und Punkte sammelt. Mit 12 Beispielfragen und Auswertung.",
  published: "2026-11-07",
  updated: "2026-11-07",
  answer:
    "Um herauszufinden, **wie gut du deinen Partner kennst**, stellt euch Fragen mit zwei Antworten und ratet, welche der andere wählt. In [Dies oder Das auf GameLake](/de/spiele/dies-oder-das/) wählt ihr beide, ratet beide, und am Ende gibt es einen Punktestand, ohne Konto und ohne Download. Spielt auf einem Handy oder online, auch auf Distanz.",
  sections: [
    {
      heading: "So funktioniert das Spiel",
      blocks: [
        {
          type: "ol",
          items: [
            "Jede Runde zeigt eine Frage mit zwei Antworten, zum Beispiel **Süß oder salzig?**",
            "Du wählst, was **dir** besser gefällt. Deine Wahl bleibt geheim.",
            "Dann rätst du, was **die andere Person** gewählt hat.",
            "Beide Antworten werden gleichzeitig aufgedeckt. Jeder richtige Tipp bringt dem, der richtig geraten hat, einen Punkt.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "thisorthat", a: { pic: "candy", text: "Süß" }, b: { pic: "pretzel", text: "Salzig" }, chips: [["Du: getippt"], ["Partner: gewählt"]], ring: ["b"], note: "Richtig getippt: +1" },
          alt: "Zwei Antwortkarten, Süß und Salzig. Salzig ist eingekreist, weil dein Partner es gewählt und du es geraten hast.",
          caption: "Du hast auf Salzig getippt, und dein Partner hat Salzig gewählt. Ein Punkt für dich.",
        },
        {
          type: "p",
          text: "Acht Runden dauern etwa fünf Minuten. Jede Runde zeigt außerdem, ob ihr **dasselbe gewählt** habt, und das ist eine ganz eigene Art von Punktestand.",
        },
      ],
    },
    {
      heading: "Was dein Ergebnis bedeutet",
      blocks: [
        {
          type: "table",
          head: ["Ergebnis", "Was es aussagt"],
          rows: [
            ["Fast alles richtig", "Ihr beendet gegenseitig eure Sätze. Spielt weiter: Es gibt 100 Fragen und jeden Tag neue „Tages-5“-Fragen."],
            ["Mehr als die Hälfte", "Ihr kennt euch gut, und ein paar Antworten haben euch überrascht. Bester Gesprächsstoff fürs Abendessen."],
            ["Weniger als die Hälfte", "Ihr habt noch viel zu entdecken, und das ist etwas Gutes. Sucht euch die Antwort aus, die euch am meisten überrascht hat, und fragt nach."],
          ],
          caption: "Durchfallen kann man in diesem Spiel nicht: Hops zeigt euch am Ende immer ein Thema, über das sich das Reden lohnt.",
        },
        {
          type: "tip",
          text: "Nutzt den Punktestand nicht, um etwas zu beweisen. Das wertvollste Ergebnis ist ein falscher Tipp, denn er zeigt euch etwas, das ihr noch nicht wusstet.",
        },
      ],
    },
    {
      heading: "12 Fragen zum Ausprobieren",
      blocks: [
        {
          type: "p",
          text: "Eine Auswahl aus den fünf Paketen des Spiels (Alltag, Date-Abend, Reisen, Essen und Träume). Das ganze Set steht in unserer Liste mit [100 Dies-oder-Das-Fragen](/de/ratgeber/dies-oder-das-fragen/).",
        },
        {
          type: "ul",
          items: [
            "Tee **oder** Kaffee?",
            "Frühaufsteher sein **oder** Nachtmensch sein?",
            "Alles planen **oder** sich treiben lassen?",
            "Ein handgeschriebener Zettel **oder** eine Sprachnachricht?",
            "Eine Überraschungsparty **oder** eine ruhige Feier?",
            "Essen gehen **oder** zusammen kochen?",
            "Sterne beobachten **oder** Stadtlichter?",
            "Eine Woche am Strand **oder** eine Woche in einer Großstadt?",
            "Mit dem Zug reisen **oder** mit dem Flugzeug reisen?",
            "Pizza **oder** Burger?",
            "Süß **oder** salzig?",
            "Fliegen können **oder** unsichtbar sein?",
          ],
        },
      ],
    },
    {
      heading: "Spielt gemeinsam, wo auch immer ihr seid",
      blocks: [
        {
          type: "p",
          text: "Auf demselben Sofa wählt ihr **Ein Handy** und reicht es pro Runde einmal weiter. Seid ihr weit voneinander entfernt, wählt **Online**, erstellt einen Tisch und schickt der anderen Person den Link. So oder so könnt ihr auch die **Tages-5** ausprobieren. Mehr Ideen findet ihr bei den [Spielen für Paare](/de/spiele-fuer-paare/) und den [Kartenspielen für Paare](/de/ratgeber/kartenspiele-fuer-paare/).",
        },
      ],
    },
  ],
  faq: [
    ["Wie kann ich testen, wie gut ich meinen Partner kenne?", "Stellt euch Fragen mit zwei Antworten und ratet die Wahl des anderen. „Dies oder Das“ auf GameLake übernimmt das für euch: Ihr wählt beide, ratet beide und seht am Ende einen Punktestand."],
    ["Gibt es ein kostenloses „Wie gut kennst du mich?“-Spiel?", "Ja. „Dies oder Das“ auf GameLake ist kostenlos, braucht keinen Download und kein Konto und funktioniert auf einem Handy oder online per Link."],
    ["Welche Fragen eignen sich für „Wie gut kennst du deinen Partner?“", "Am besten funktionieren Fragen mit zwei knappen Antworten, etwa süß oder salzig, Zug oder Flugzeug, alles planen oder sich treiben lassen, Überraschungsparty oder ruhige Feier."],
    ["Können wir „Wie gut kennst du mich?“ auf Distanz spielen?", "Ja. Wählt „Online“, erstellt einen Tisch und schickt den Link. Ihr wählt und ratet beide auf dem eigenen Bildschirm, und die Antworten erscheinen gleichzeitig."],
    ["Was ist ein gutes Ergebnis?", "Jedes Ergebnis ist in Ordnung. Viele Punkte heißen, dass ihr euch gut kennt, wenige, dass ihr euch noch viel zu erzählen habt. Das Spiel wertet nichts als Niederlage."],
  ],
  related: ["this-or-that-questions", "this-or-that-questions-for-couples", "card-games-for-couples"],
};

export default article;
