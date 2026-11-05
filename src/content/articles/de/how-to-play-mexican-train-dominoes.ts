import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mexican-train-dominoes",
  slug: "mexican-train-regeln",
  game: "dominoes",
  title: "Mexican Train Regeln: So spielst du Domino mit Zügen",
  seoTitle: "Mexican Train Regeln: Domino einfach erklärt | GameLake",
  description:
    "Mexican Train Regeln: das Doppel-12-Set mit 91 Steinen, wie viele Steine jeder bekommt, Züge und Marker, Pasch-Steine und die Wertung über 13 Runden.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Mexican Train wird mit einem **Doppel-12-Set aus 91 Domino-Steinen** gespielt. Bei 2 bis 4 Spielern bekommt jeder **15 Steine**, bei 5 oder 6 Spielern **12** und bei 7 oder 8 Spielern **10 oder 11**, je nach Regelblatt. Der Pasch der Runde liegt in der Mitte, jeder baut von dort seinen eigenen Zug, und alle dürfen am gemeinsamen **Mexican Train** anlegen. Wer Domino macht, bekommt 0 Punkte, und nach 13 Runden gewinnt die **niedrigste Summe**.",
  sections: [
    {
      heading: "Was du brauchst",
      blocks: [
        {
          type: "p",
          text: "Ein **Doppel-12-Set**: 91 Steine mit jedem Zahlenpaar von 0 bis 12, inklusive der 13 Pasch-Steine von 0-0 bis 12-12. Jede Zahl kommt auf 13 Steinen vor, und das ganze Set hat 1.092 Augen. Viele Sets enthalten außerdem einen **Bahnhof** (eine Scheibe mit einer Mulde in der Mitte für den Start-Pasch) und kleine Zug-Marker, aber Münzen tun es genauso: eine pro Spieler und eine für den Mexican Train.",
        },
        {
          type: "tip",
          text: "**Zu GameLake**: Unser [Domino-Spiel](/de/spiele/domino-spiel/) ist klassisches Domino mit Ziehen oder Block-Domino zu zweit mit einem Doppel-Sechs-Set, gegen Hops, die Schildkröte, kein Mexican Train. Anlegen und Zählen funktionieren aber gleich, so kannst du zwischen zwei Spieleabenden schnell üben.",
        },
      ],
    },
    {
      heading: "Wie viele Steine jeder Spieler bekommt",
      blocks: [
        {
          type: "p",
          text: "Dreh alle 91 Steine um und misch sie. Jeder Spieler zieht seine Steine und stellt sie hochkant auf; der Rest bildet den Talon.",
        },
        {
          type: "table",
          head: ["Spieler", "Steine pro Spieler", "Im Talon"],
          rows: [
            ["2", "15", "61"],
            ["3", "15", "46"],
            ["4", "15", "31"],
            ["5", "12", "31"],
            ["6", "12", "19"],
            ["7", "10 oder 11", "21 oder 14"],
            ["8", "10 oder 11", "11 oder 3"],
          ],
          caption:
            "Die Regelblätter sind sich einig: 15 Steine bei bis zu vier Spielern und 12 bei fünf oder sechs. Bei sieben oder acht geben manche 10 und manche 11 aus, schau also in die Regeln deines Sets oder sprecht es vorher ab.",
        },
      ],
    },
    {
      heading: "Eine Runde vorbereiten",
      blocks: [
        {
          type: "p",
          text: "Ein ganzes Spiel hat **13 Runden**, und jede Runde beginnt mit einem anderen Pasch, der **Lok** (engl. „engine“). Runde 1 nutzt die 12-12, Runde 2 die 11-11 und so weiter bis zum leeren Pasch in Runde 13.",
        },
        {
          type: "ol",
          items: [
            "Wer den Pasch der Runde hat, legt ihn in die Mitte (in den Bahnhof, falls ihr einen habt). Hat ihn niemand, zieht reihum jeder einen Stein aus dem Talon, bis er auftaucht. Manche Runden nehmen diesen Pasch auch einfach vor dem Austeilen heraus und legen ihn in die Mitte.",
            "Dieser Spieler beginnt, und es geht im Uhrzeigersinn weiter.",
          ],
        },
      ],
    },
    {
      heading: "Dein Zug, die Züge der anderen und der Mexican Train",
      blocks: [
        {
          type: "p",
          text: "Jeder Spieler baut einen **eigenen Zug**: eine Reihe von Steinen, die von der Lok zu seinem Platz führt. Der erste Stein muss zur Zahl der Lok passen, und jeder weitere Stein zum offenen Ende des Zuges, genau wie bei einer normalen Domino-Kette. Außerdem gibt es einen gemeinsamen **Mexican Train** (Mexikanischer Zug), den jeder beginnen und verlängern darf.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "trains",
            engine: 12,
            trains: [
              {
                label: "Dein Zug",
                tiles: [
                  [12, 5],
                  [5, 9],
                ],
                highlight: true,
              },
              {
                label: "Hops' Zug (mit Marker)",
                tiles: [
                  [12, 3],
                  [3, 8],
                ],
                marker: true,
              },
              { label: "Mexican Train", tiles: [[12, 7]] },
            ],
          },
          alt: "Die Lok 12-12 im Bahnhof mit drei Zügen, die davon ausgehen. Dein Zug: 12-5, dann 5-9, das Ende 9 ist umrandet. Hops' Zug: 12-3, dann 3-8, mit einem orangen Marker am Ende. Der Mexican Train: ein einzelner Stein 12-7.",
          caption:
            "Runde 1 läuft, mit Zahlen statt Augen gezeichnet. Du kannst an deine 9 anlegen, an die 7 des Mexican Train oder an Hops' 8, denn sein Marker zeigt, dass er letztes Mal nicht legen konnte.",
        },
        {
          type: "p",
          text: "Dein eigener Zug ist privat: Nur du darfst an ihm anlegen, bis du deinen Marker daraufsetzt.",
        },
      ],
    },
    {
      heading: "Ein Zug Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "Leg **einen Stein** an deinen eigenen Zug, an den Mexican Train oder an den Zug eines anderen Spielers, auf dem ein Marker steht.",
            "Kannst du nicht legen, **zieh einen Stein** aus dem Talon. Passt er an eine Stelle, an der du legen darfst, leg ihn.",
            "Kannst du immer noch nicht legen, passt du und **setzt deinen Marker** ans Ende deines eigenen Zuges. Jetzt dürfen alle daran anlegen.",
            "Dein Marker kommt weg, sobald du wieder an deinen eigenen Zug anlegst.",
          ],
        },
        {
          type: "p",
          text: "Wenn du legen kannst, musst du, und du darfst nicht ziehen, solange du einen passenden Stein hast. Ist der Talon leer, passt ein Spieler, der nicht legen kann, einfach und setzt seinen Marker.",
        },
        {
          type: "p",
          text: "**Erster Zug**: Viele Runden erlauben jedem Spieler, im ersten Zug so viele Steine an seinen eigenen Zug zu legen, wie er kann. Das macht den Anfang schnell. Andere legen von Beginn an nur einen Stein pro Zug. Beides ist verbreitet, sprecht es also vor dem Austeilen ab.",
        },
      ],
    },
    {
      heading: "Pasch-Steine müssen bedient werden",
      blocks: [
        {
          type: "p",
          text: "Pasch-Steine werden quer gelegt und haben eine eigene Regel. Legst du einen Pasch, musst du **noch einen Stein** legen, entweder an den Pasch oder irgendwo anders, wo du legen darfst. Kannst du das nicht, zieh; klappt es dann immer noch nicht, setz deinen Marker.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "trains",
            engine: 12,
            trains: [
              {
                label: "Dein Zug",
                tiles: [
                  [12, 5],
                  [5, 5],
                ],
                highlight: true,
              },
              { label: "Mexican Train", tiles: [[12, 7]] },
            ],
          },
          alt: "Die Lok 12-12 mit zwei Zügen. Dein Zug endet mit dem Pasch 5-5, grün umrandet. Der Mexican Train besteht aus einem Stein 12-7.",
          caption:
            "Ein offener Pasch, hier die 5-5, muss mit einer 5 bedient werden, bevor irgendwo anders gelegt wird, sogar an deinem privaten Zug.",
        },
        {
          type: "p",
          text: "Ein Pasch, an dem noch nichts liegt, ist „offen“, und jeder Spieler muss ihn der Reihe nach bedienen, bevor er woanders legt, auch wenn er am privaten Zug eines anderen liegt. Wer ihn nicht bedienen kann, zieht, und hilft das nicht, setzt er seinen Marker, und die Pflicht geht an den nächsten Spieler. Manche Regelblätter lockern das, zum Beispiel wenn der Pasch der letzte Stein eines Spielers ist, schau also in deine Regeln.",
        },
      ],
    },
    {
      heading: "Rundenende und Wertung",
      blocks: [
        {
          type: "p",
          text: "Eine Runde endet, wenn jemand seinen letzten Stein legt oder wenn keiner mehr legen kann und der Talon leer ist. Dann zählt jeder die Augen auf den Steinen, die er noch hat. Das sind **Strafpunkte**: Wer Domino gemacht hat, bekommt 0, und alle anderen schreiben sich ihre eigene Summe auf.",
        },
        {
          type: "p",
          text: "Nach allen 13 Runden **gewinnt die niedrigste Summe**. Leere Hälften zählen nach den meisten Regeln 0, manche Regelblätter machen den leeren Pasch aber 50 Punkte wert für den, der mit ihm erwischt wird. Wenig Zeit? Spielt weniger Runden, zum Beispiel nur die Pasch-Steine von 12 bis 6.",
        },
        {
          type: "p",
          text: "Das ist das Gegenteil der klassischen Spiele, bei denen der Sieger die Augen der anderen bekommt und hohe Punktzahlen gewinnen. Mehr dazu in [Domino Punkte zählen](/de/ratgeber/domino-punkte-zaehlen/).",
        },
      ],
    },
    {
      heading: "Mexican Train und klassisches Domino im Vergleich",
      blocks: [
        {
          type: "table",
          head: ["", "Mexican Train", "Klassisch: mit Ziehen / Block"],
          rows: [
            ["Set", "Doppel-12, 91 Steine", "Doppel-Sechs, 28 Steine"],
            ["Spieler", "2 bis 8", "2 bis 4"],
            ["Hand", "10 bis 15 Steine", "7 Steine (zu zweit)"],
            [
              "Wo du legst",
              "Dein Zug, der Mexican Train oder Züge mit Marker",
              "An beide Enden einer gemeinsamen Kette",
            ],
            [
              "Wertung",
              "Deine eigenen übrigen Augen; die niedrigste Summe gewinnt",
              "Der Sieger bekommt die Augen der anderen; wer zuerst 100 hat, gewinnt",
            ],
          ],
        },
      ],
    },
    {
      heading: "Tipps für dein erstes Spiel",
      blocks: [
        {
          type: "ul",
          items: [
            "**Plan deinen Zug.** Bevor der erste Stein liegt, sortier deine Hand zu einer Kette, die mit der Zahl der Lok beginnt. Eine lange Kette, die du Stein für Stein legen kannst, hält deinen Marker fern.",
            "**Heb dir den Mexican Train für den Notfall auf.** Dein eigener Zug ist der einzige, den andere nicht nutzen können. Leg an gemeinsamen Zügen an, wenn ein Stein nicht in deine Kette passt.",
            "**Werd schwere Steine los.** Alles, was auf deiner Hand bleibt, zählt gegen dich, und die 12er und 11er tun am meisten weh.",
            "**Achte auf die Marker.** Ein Zug mit Marker ist eine Chance, einen Stein loszuwerden, der nicht in deine Kette passt.",
            "**Denk nach, bevor du einen Pasch legst.** Hab einen Stein zum Nachlegen bereit, sonst steht am Ende dein Marker draußen.",
          ],
        },
        {
          type: "p",
          text: "Viele Gewohnheiten aus unserer [Domino Strategie](/de/ratgeber/domino-strategie/), etwa Steine zählen und sich merken, wer nicht legen konnte, funktionieren auch beim Mexican Train.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Steine hat ein Mexican-Train-Set?",
      "91. Ein Doppel-12-Set enthält jedes Zahlenpaar von 0 bis 12 genau einmal, inklusive der 13 Pasch-Steine.",
    ],
    [
      "Mit wie vielen Steinen startet man bei Mexican Train?",
      "Mit je 15 bei 2 bis 4 Spielern, 12 bei 5 oder 6 Spielern und 10 oder 11 bei 7 oder 8 Spielern, je nach Regelblatt.",
    ],
    [
      "Welcher Pasch beginnt bei Mexican Train?",
      "Die 12-12 beginnt Runde 1. Jede weitere Runde nutzt den nächstniedrigeren Pasch, bis zum leeren Pasch in Runde 13.",
    ],
    [
      "Wie gewinnt man bei Mexican Train?",
      "Mit der niedrigsten Summe nach allen Runden. In jeder Runde zählst du die Augen auf deiner Hand zu deinem Stand dazu, und wer Domino macht, bekommt 0.",
    ],
    [
      "Was passiert, wenn man bei Mexican Train einen Pasch legt?",
      "Du musst sofort noch einen Stein legen. Ein Pasch, an dem noch nichts liegt, muss dann von den nächsten Spielern bedient werden, bevor irgendwo anders gelegt wird.",
    ],
    [
      "Kann ich auf GameLake Mexican Train spielen?",
      "Nein. Das Domino auf GameLake ist das klassische Spiel mit Ziehen oder Block mit einem Doppel-Sechs-Set, eins gegen eins gegen Hops, die Schildkröte, kostenlos im Browser.",
    ],
  ],
  related: [
    "how-to-play-dominoes",
    "how-to-keep-score-in-dominoes",
    "dominoes-strategy",
  ],
};

export default article;
