import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "chinese-checkers-strategy",
  slug: "chinskie-warcaby-strategia",
  game: "chinesecheckers",
  title: "Chińskie warcaby: strategia i 7 wskazówek, jak wygrywać",
  seoTitle: "Chińskie warcaby: strategia i 7 wskazówek | GameLake",
  description:
    "Wygrywaj częściej w chińskie warcaby: buduj drabinki do długich skoków, ruszaj się całą grupą, nie zostawiaj maruderów i wypełniaj cel od czubka.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Kluczem do wygranej w chińskich warcabach jest **drabinka**: kulki ustawione w linii co jedno pole pozwalają **połączyć długie skoki** przez całą planszę w jednym ruchu. Przesuwaj kulki **grupą**, żeby nawzajem budowały sobie drabinki, nie zostawiaj z tyłu **maruderów**, wykorzystuj **kulki rywali jako stopnie** i wypełniaj docelowy trójkąt **od dalekiego czubka**, żeby ostatnie kulki wciąż miały miejsce.",
  sections: [
    {
      heading: "1. Buduj drabinki",
      blocks: [
        {
          type: "p",
          text: "Drabinka to rząd kulek z **jednym pustym polem między każdą parą**. Kulka na jednym końcu może przeskoczyć po kolei przez wszystkie szczeble, zyskując dwa rzędy na skok. Drabinka z czterema szczeblami przenosi kulkę o osiem rzędów w jednym ruchu, a zwykły krok to tylko jeden rząd.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [{ camp: 3, color: 1 }],
            marbles: ["-2,5:0", "-2,4:0", "-2,2:0", "-2,0:0", "-2,-2:0", "-4,5:0", "-3,5:0", "-1,5:0", "-4,6:0", "-3,6:0"],
            path: ["-2,5", "-2,3", "-2,1", "-2,-1", "-2,-3"],
          },
          alt: "Plansza w kształcie gwiazdy. Czerwone kulki stoją co jedno pole w prostej linii na środku. Czerwona kulka na dole przeskakuje przez każdą z nich po kolei, cztery skoki, pokazane przerywaną linią kończącą się limonkowym kółkiem blisko góry.",
          caption: "Cztery szczeble, cztery skoki: jedna kulka pokonuje większość planszy w jednym ruchu.",
        },
      ],
    },
    {
      heading: "2. Ruszaj się całą grupą",
      blocks: [
        {
          type: "p",
          text: "Kulki, które idą razem, nawzajem budują sobie drabinki. Dobry rytm to przeskoczyć **tylną** kulką do przodu przez pozostałe, a potem użyć jej jako szczebla dla następnej. Samotna kulka daleko z przodu nie ma nad czym skakać.",
        },
      ],
    },
    {
      heading: "3. Nie zostawiaj maruderów",
      blocks: [
        {
          type: "p",
          text: "Najczęstszy sposób na przegranie wyrównanej partii: dziewięć kulek już w domu, a jedna utknęła daleko z tyłu i wlecze się krok po kroku, bo nie ma nad czym skakać. Zabieraj ostatnie kulki ze sobą odpowiednio wcześnie, póki pozostałe jeszcze mogą im pomóc.",
        },
      ],
    },
    {
      heading: "4. Korzystaj z kulek innych graczy",
      blocks: [
        {
          type: "p",
          text: "Przeskakiwać można przez każdy kolor. Rywale idący w przeciwną stronę często zostawiają idealne szczeble na środku planszy. Przed każdym ruchem szukaj łańcuchów, w których też wykorzystasz ich kulki.",
        },
      ],
    },
    {
      heading: "5. Nie buduj drabinek dla przeciwnika",
      blocks: [
        {
          type: "p",
          text: "Twoje szczeble działają na korzyść wszystkich. W grze dwuosobowej drabinka ustawiona w złą stronę może posłać rywala w pędzie przez całą planszę. Jeśli ruch pomaga ci trochę, a jemu bardzo, wybierz inny.",
        },
      ],
    },
    {
      heading: "6. Wyjdź ze swojego trójkąta startowego",
      blocks: [
        {
          type: "p",
          text: "Według współczesnej zasady cel jest zapełniony, gdy zajęte są wszystkie jego pola i co najmniej jedna kulka należy do właściciela. Kulki, które zostawisz w domu, mogą więc **pomóc rywalowi dokończyć** w twoim trójkącie. Opróżnij start jak najwcześniej.",
        },
      ],
    },
    {
      heading: "7. Wypełniaj cel od czubka",
      blocks: [
        {
          type: "p",
          text: "Pierwsze kulki wysyłaj na **daleki czubek** trójkąta docelowego. Jeśli najpierw zapełnisz przedni rząd, kulki z tyłu będą musiały się przeciskać, a ostatnie ruchy zamienią się w powolne pojedyncze kroki.",
        },
        {
          type: "p",
          text: "Przetestuj to wszystko w starciu z Hopsem w [chińskich warcabach na GameLake](/pl/gry/chinskie-warcaby/). **Naucz mnie** pokazuje dobry ruch i ile rzędów zyskujesz. Dopiero zaczynasz? Zacznij od [zasad chińskich warcabów](/pl/poradniki/jak-grac-w-chinskie-warcaby/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Jaka jest najlepsza strategia w chińskich warcabach?",
      "Buduj drabinki (kulki w linii co jedno pole) do długich łańcuchów skoków, ruszaj się grupą i nie zostawiaj żadnej kulki daleko z tyłu.",
    ],
    [
      "Jak szybciej poruszać się w chińskich warcabach?",
      "Łańcuchami skoków. Każdy skok daje dwa rzędy, a w jednym ruchu można połączyć wiele skoków.",
    ],
    [
      "Czy w chińskich warcabach warto blokować innych graczy?",
      "Rzadko. Według współczesnej zasady kulki zostawione w celu rywala nie mogą mu przeszkodzić w wygranej, a przeskoczone kulki nigdy nie są bite.",
    ],
    [
      "Jak szybko wypełnić trójkąt docelowy?",
      "Ustaw pierwsze kulki na dalekim czubku, żeby kolejne mogły skakać prosto w pozostałe pola.",
    ],
  ],
  related: ["how-to-play-chinese-checkers", "how-to-win-checkers", "how-to-win-at-reversi"],
};

export default article;
