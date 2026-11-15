import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-ragdoll-physics",
  "slug": "fizyka-ragdoll",
  "game": "stickragdoll",
  "title": "Fizyka ragdoll: czym jest i jak używają jej gry",
  "seoTitle": "Czym jest fizyka ragdoll i jak działa | GameLake",
  "description": "Fizyka ragdoll sprawia, że postacie padają i koziołkują jak szmaciane lalki. Czym jest, jak działa (punkty połączone patykami), historia i dlaczego bawi.",
  "answer": "**Fizyka ragdoll** porusza postacie symulacją fizyczną zamiast ręcznie robionych animacji: ciało to zestaw **punktów (stawów) połączonych patykami (kośćmi)**, a po trafieniu pada, składa się i koziołkuje jak szmaciana lalka. Używa się jej przy upadkach i nokautach w wielu grach, także w bijatyce stickmanów [Ragdoll Ruckus](/pl/gry/gra-stickman-walka/).",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Czym jest fizyka ragdoll",
      "blocks": [
        {
          "type": "p",
          "text": "Zwykle postać porusza się za pomocą przygotowanych wcześniej animacji. Przy fizyce ragdoll komputer symuluje ciało jak przegubową lalkę z grawitacją i zderzeniami, więc każdy upadek jest inny: ręce się dyndają, nogi się składają, a ciało sunie po podłodze zależnie od tego, jak oberwało. Zaczęło się od pokazywania znokautowanych postaci, a dziś służy do potknięć, rzutów i całych gier o wiotkich ciałach."
        }
      ]
    },
    {
      "heading": "2. Jak to działa: punkty i patyki",
      "blocks": [
        {
          "type": "p",
          "text": "Prosty ragdoll to szkielet z punktów połączonych patykami o stałej długości. W każdym kroku gry:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Kuro",
                "b": null,
                "steps": [
                  {
                    "s": 0.2
                  }
                ],
                "skeleton": true,
                "tag": "1",
                "label": "Szkielet"
              },
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  },
                  {
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3,
                    "ghost": true
                  },
                  {
                    "s": 0.15,
                    "ghost": true
                  },
                  {
                    "s": 0.15
                  }
                ],
                "tag": "2",
                "label": "Ragdoll przy rzucie"
              }
            ]
          },
          "alt": "Dwa obrazki z Ragdoll Ruckus. 1: Kuro z narysowanym na nim limonkowym szkieletem: 11 stawów (głowa, szyja, biodro, łokcie, dłonie, kolana, stopy) połączonych 10 patykami. 2: Juno rzuca Roninem, a smugi pokazują jego bezwładne ciało koziołkujące w powietrzu.",
          "caption": "Wojownicy z Ragdoll Ruckus to 11 punktów i 10 patyków; przy rzucie albo nokaucie stają się pełnym ragdollem."
        },
        {
          "type": "ol",
          "items": [
            "**Przesuń każdy punkt.** Każdy punkt zachowuje swoją prędkość, a grawitacja ciągnie go w dół (to tak zwana integracja Verleta).",
            "**Popraw patyki.** Punkty, które za bardzo się rozjechały albo zbliżyły, wracają na właściwą odległość, kilka razy z rzędu, żeby ciało się trzymało.",
            "**Zderz ze światem.** Punkty, które weszły w podłogę lub ścianę, są wypychane z powrotem, z odrobiną tarcia.",
            "**Narysuj.** Kształt postaci rysuje się wokół punktów."
          ]
        }
      ]
    },
    {
      "heading": "3. Krótka historia",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Rok",
            "Kamień milowy"
          ],
          "rows": [
            [
              "1998",
              "Jurassic Park: Trespasser często nazywa się pierwszą grą z fizyką ragdoll"
            ],
            [
              "2000",
              "Hitman: Codename 47 używa punktów i patyków z integracją Verleta"
            ],
            [
              "2001",
              "Thomas Jakobsen opisuje technikę w wykładzie „Advanced Character Physics”"
            ],
            [
              "Lata 2000.",
              "Silniki fizyki robią z ragdolla standard przy nokautach w grach akcji"
            ],
            [
              "2008",
              "Animacja łączy się z fizyką: postacie próbują zamortyzować upadek („aktywne ragdolle”)"
            ],
            [
              "Dziś",
              "Całe gry opierają się na wiotkich, zabawnych ragdollach, od bijatyk stickmanów po gry imprezowe"
            ]
          ]
        }
      ]
    },
    {
      "heading": "4. Ragdolle w Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "[Ragdoll Ruckus](/pl/gry/gra-stickman-walka/) łączy oba rodzaje ruchu:"
        },
        {
          "type": "ul",
          "items": [
            "**Ruchy walki są ustawione.** Dłonie i stopy są ustawiane przy każdym ciosie i kopnięciu, a kolana i łokcie liczą się same, więc ataki są szybkie i czytelne.",
            "**Trafienia to fizyka.** Odrzuty, odbicia od ścian i rzuty pchają punkty, więc żaden upadek nie wygląda tak samo.",
            "**Nokauty i rzuty to pełny ragdoll.** 11 punktów i 10 patyków symuluje się 120 razy na sekundę, w pięciu przejściach na krok, aż ciało znieruchomieje."
          ]
        }
      ]
    },
    {
      "heading": "5. Dlaczego ragdolle są takie śmieszne",
      "blocks": [
        {
          "type": "p",
          "text": "Ragdolle są nieprzewidywalne: ten sam cios może sprawić, że ciało zrobi gwiazdę albo złoży się na pół. To zaskoczenie i przesadny odrzut sprawiają, że gry stickman ragdoll są tak popularne. Sprawdź sam: rzuć kimś o ścianę w [Ragdoll Ruckus](/pl/gry/gra-stickman-walka/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Co znaczy ragdoll w grach?",
      "Ragdoll to postać, której ciało porusza symulacja fizyczna zamiast animacji, więc przy upadku albo nokaucie robi się bezwładna i koziołkuje jak szmaciana lalka."
    ],
    [
      "Która gra jako pierwsza miała fizykę ragdoll?",
      "Ragdolle pojawiły się pod koniec lat 90.: przygodówkę z dinozaurami z 1998 roku często nazywa się pierwszą, a gra skradankowa z 2000 roku spopularyzowała metodę punktów i patyków. Obie są w tabeli historii."
    ],
    [
      "Co to jest aktywny ragdoll?",
      "Ragdoll wciąż napędzany fizyką, który próbuje też ruszać się sam, na przykład utrzymać równowagę albo wystawić ręce przy upadku."
    ],
    [
      "Czy Ragdoll Ruckus jest darmowy?",
      "Tak. Graj za darmo w przeglądarce na telefonie, tablecie lub komputerze, bez pobierania i bez konta."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-a-parry",
    "what-is-drifting"
  ]
};

export default article;
