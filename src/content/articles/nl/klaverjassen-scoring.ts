import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "klaverjassen-scoring",
  slug: "klaverjassen-punten-telling",
  game: "klaverjassen",
  title: "Klaverjassen puntentelling: punten, roem, nat en pit",
  seoTitle: "Klaverjassen punten en roem tellen | GameLake",
  description:
    "Zo tel je de punten bij klaverjassen: de waarde van de kaarten, de laatste slag, alle soorten roem, wanneer je nat gaat en wat pit oplevert, met voorbeelden.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Bij klaverjassen zijn de kaarten samen **162 punten** per potje waard (152 in de kaarten plus 10 voor de laatste slag). Daar komt **roem** bij: 20 voor drie op een rij, 50 voor vier op een rij, 20 voor stuk, 100 voor vier gelijke en 200 voor vier boeren. Het spelende team moet **meer dan de helft** van alle punten en roem halen, anders is het **nat** en krijgt de tegenpartij alles. Alle 8 slagen is **pit**: 100 roem extra.",
  sections: [
    {
      heading: "De punten van de kaarten",
      blocks: [
        {
          type: "ul",
          items: [
            "**Troef:** boer 20, nel (9) 14, aas 11, tien 10, heer 4, vrouw 3, 8 en 7 niets (samen 62).",
            "**Elke andere kleur:** aas 11, tien 10, heer 4, vrouw 3, boer 2, 9, 8 en 7 niets (30 per kleur, 90 voor alle drie).",
            "**Laatste slag:** +10 voor wie hem haalt.",
          ],
        },
        {
          type: "p",
          text: "Dat is 62 + 90 + 10 = **162 punten** in elk potje. Tel je de slagen van één team, dan heeft het andere team 162 min dat.",
        },
      ],
    },
    {
      heading: "Roem",
      blocks: [
        {
          type: "p",
          text: "Roem krijg je voor combinaties die **in één slag** terechtkomen, voor het team dat de slag haalt, wie de kaarten ook speelde. Rijtjes volgen de gewone volgorde 7 8 9 10 B V H A, in één kleur.",
        },
        {
          type: "ul",
          items: [
            "**Drie op een rij** (bijvoorbeeld schoppen 8 9 10): 20.",
            "**Vier op een rij** (bijvoorbeeld klaveren boer, vrouw, heer en aas): 50.",
            "**Stuk**, heer en vrouw van troef in dezelfde slag: 20, ook bovenop een rijtje (troef boer, vrouw, heer is 20 + 20).",
            "**Vier azen, tienen, heren of vrouwen:** 100. **Vier boeren:** 200. Vier negens, achten of zevens leveren niets op.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", trick: ["Qc", "Jc", "Ac", "Kc"], lead: 1, winner: 2, ring: ["Ac"] },
          alt: "Een slag met klaverenboer, -vrouw, -heer en -aas. Hops bovenaan speelde de aas en haalt de slag.",
          caption: "Klaveren is troef: boer, vrouw, heer en aas van klaveren in één slag is vier op een rij (50) plus stuk (20). Hops haalt de slag, dus jullie krijgen 70 roem.",
        },
      ],
    },
    {
      heading: "Nat: als de spelers tekortkomen",
      blocks: [
        {
          type: "p",
          text: "Aan het eind van het potje tel je per team de kaartpunten en de roem op. Het team dat troef koos moet **meer** hebben dan het andere team. Heeft het evenveel of minder, dan is het **nat**: het krijgt 0, en de verdedigers krijgen alle 162 kaartpunten plus alle roem van beide teams.",
        },
        {
          type: "ul",
          items: [
            "**Gehaald:** de spelers halen 96 kaartpunten en 20 roem (116), de verdedigers 66. Score: 116 tegen 66.",
            "**Nat:** de spelers halen 70 kaartpunten en 20 roem (90), de verdedigers 92 (92). 90 is niet meer dan 92, dus de verdedigers krijgen 162 + 20 = 182 en de spelers 0.",
          ],
        },
      ],
    },
    {
      heading: "Pit: alle acht slagen",
      blocks: [
        {
          type: "p",
          text: "Een team dat alle 8 slagen haalt, maakt **pit** (ook wel *mars*): het krijgt de volle 162 plus 100 roem, plus de andere roem die het maakte. Ook de verdedigers kunnen pit maken; dan zijn de spelers natuurlijk ook nat.",
        },
      ],
    },
    {
      heading: "Het scoreblok bijhouden",
      blocks: [
        {
          type: "p",
          text: "Schrijf elk potje op het scoreblok in twee kolommen, *Wij* en *Zij*, met de roem vaak in een andere kleur onder de punten. Na 16 potjes tel je beide kolommen op: het hoogste totaal wint. In het [Klaverjassen-spel van GameLake](/nl/spelletjes/klaverjassen/) houdt het scoreblok zichzelf bij: tik op de score om elk potje te zien.",
        },
      ],
    },
  ],
  faq: [
    ["Hoeveel punten zijn er bij klaverjassen?", "162 per potje: 152 in de kaarten en 10 voor de laatste slag. Roem komt daar nog bij."],
    ["Wie krijgt de roem in een slag?", "Het team dat de slag haalt, ongeacht wie de kaarten met roem speelde."],
    ["Ben je nat bij gelijkspel?", "Ja. De spelers moeten meer halen dan de verdedigers; bij een gelijke stand zijn ze nat."],
    ["Wat zijn de 10 punten voor de laatste slag?", "Wie de achtste slag haalt, krijgt 10 punten extra. Die horen bij de 162."],
  ],
  related: ["how-to-play-klaverjassen"],
};

export default article;
