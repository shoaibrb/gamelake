import type { TranslatedArticle } from "../types";

/** One peak in the middle of a game: the 8♣ is already gone from the bottom row. */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "7s", "9s"]];

const article: TranslatedArticle = {
  source: "tripeaks-solitaire-strategy",
  slug: "pasjans-tripeaks-strategia",
  game: "tripeaks",
  title: "Pasjans TriPeaks: strategia i 7 wskazówek na dłuższe serie",
  seoTitle: "Pasjans TriPeaks strategia: 7 wskazówek | GameLake",
  description:
    "Wygrywaj częściej w pasjansie TriPeaks: odkrywaj zakryte karty, planuj najdłuższą serię, rusz wszystkie trzy szczyty i patrz naprzód, zanim użyjesz talii.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "Najlepsza strategia w TriPeaks to **najpierw odkrywać zakryte karty**: gdy pasują dwie karty, weź tę, która odsłania ukrytą kartę, bo każda nowa karta to nowy sposób na kontynuację. Przed każdym ruchem **szukaj najdłuższej serii**, jaką widzisz, ruszaj **wszystkie trzy szczyty** i **patrz naprzód, zanim użyjesz talii**, zachowując karty, które połączą następne dobranie. Długie serie i zapasowe karty z talii to też źródło punktów.",
  sections: [
    {
      heading: "1. Najpierw odkrywaj zakryte karty",
      blocks: [
        {
          type: "p",
          text: "W TriPeaks możesz planować tylko z kartami, które widzisz, a 18 z 28 zaczyna zakrytych. Ruch, który **odkrywa kartę**, daje ci nową informację i nową szansę na kontynuację; ruch, który niczego nie odkrywa, tylko zużywa kartę. Gdy pasują dwie karty, ta, która coś odsłania, jest zwykle lepsza.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PEAK,
            stock: 15,
            waste: "8d",
            labels: ["Talia", "Stos"],
            ring: ["7s"],
            warn: ["9s"],
          },
          alt: "Jeden szczyt TriPeaks z ósemką karo na stosie. W dolnym rzędzie siódemka pik jest obwiedziona na limonkowo, a dziewiątka pik na pomarańczowo. Szóstka karo nad siódemką jest przyciemniona, bo wciąż ją zakrywa.",
          caption: "7♠ i 9♠ pasują na 8♦. Weź 7♠: odsłania kartę nad sobą (tu 6♦, która pasuje następna). 9♠ na razie niczego nie odsłania.",
        },
        {
          type: "p",
          text: "Na obrazku przyciemnione karty są pokazane, żebyś mógł śledzić tok rozumowania; w grze są zakryte. 6♦ odkrywa się w chwili, gdy 7♠ odchodzi, i od razu pasuje na 7♠. Gdybyś zagrał 9♠, seria skończyłaby się tam.",
        },
      ],
    },
    {
      heading: "2. Znajdź najdłuższą serię, jaką widzisz",
      blocks: [
        {
          type: "p",
          text: "Każda karta w serii daje o 10 punktów więcej niż poprzednia, więc **jedna seria z 10 kart daje 550, a dwie serie po 5 kart tylko 300**. Zanim zagrasz, prześledź każdą drogę przez odkryte karty: 7, 8, 9, 10 jest lepsze niż zatrzymanie się na 8, a seria może zawrócić (7, 8, 7, 6), gdy tylko prowadzi to dalej.",
        },
        {
          type: "tip",
          text: "Policz też karty, które odkryjesz po drodze. Seria, która kończy się obok świeżo odkrytej karty, często jeszcze nie jest skończona.",
        },
      ],
    },
    {
      heading: "3. Ruszaj wszystkie trzy szczyty",
      blocks: [
        {
          type: "p",
          text: "Kusi, żeby uprzątać jeden szczyt naraz, ale szczyt, który ignorujesz, trzyma swoje zakryte karty zablokowane do końca, a mogą to być właśnie karty, których potrzebujesz. Rozkładaj ruchy tak, żeby karty odkrywały się na **każdym** szczycie. Im więcej odkrytych kart na całym układzie, tym więcej wyborów masz przy każdej nowej karcie na stosie.",
        },
      ],
    },
    {
      heading: "4. Oszczędzaj karty-mosty",
      blocks: [
        {
          type: "p",
          text: "Czasem karta pasuje teraz, ale jest jedyną odkrytą kartą, która pasuje do następnej karty z talii albo później łączy dwie grupy kart. Zagranie jej jako ostatniej karty krótkiej serii to marnotrawstwo. Jeśli seria i tak zaraz się skończy, zastanów się, które odkryte karty chcesz zachować na po następnym dobraniu.",
        },
        {
          type: "p",
          text: "Dlatego **Naucz mnie** czasem mówi, że karta pasuje, ale zagranie jej teraz prowadzi do ślepego zaułka: najpierw dobranie karty zachowuje ją na później.",
        },
      ],
    },
    {
      heading: "5. Patrz naprzód, zanim użyjesz talii",
      blocks: [
        {
          type: "p",
          text: "Talię przechodzisz tylko raz, a każde dobranie kończy twoją serię. Zanim w nią stukniesz:",
        },
        {
          type: "ol",
          items: [
            "Sprawdź **każdą** odkrytą kartę na wszystkich trzech szczytach. Pasującą kartę z prawej strony łatwo przeoczyć.",
            "Zapytaj, czego potrzebujesz dalej: które wartości zaczęłyby długą serię wśród kart, które widzisz?",
            "Pamiętaj, że każda wartość ma cztery karty. Jeśli trzy walety są już na stosie, nie licz na ostatniego, że uratuje samotną dziesiątkę i damę.",
            "Dobieraj, gdy nic nie pomaga. Każda karta, która zostanie w talii po twojej wygranej, jest warta 25 punktów, więc szybkie skończenie się opłaca.",
          ],
        },
      ],
    },
    {
      heading: "6. Uważaj na króle i asy na poziomie Trudny",
      blocks: [
        {
          type: "p",
          text: "Na poziomach Łatwy, Średni i w grze Codziennie króle i asy sąsiadują ze sobą, więc serie mogą się zawijać od damy przez króla i asa do dwójki. Na poziomie **Trudny** tak nie jest: as pasuje tylko do dwójki, a król tylko do damy, co czyni je naturalnymi ślepymi zaułkami. Odkryj karty wokół nich wcześnie i staraj się zagrywać je na końcu serii, a nie w środku.",
        },
      ],
    },
    {
      heading: "7. Ucz się z Cofnij i Naucz mnie",
      blocks: [
        {
          type: "p",
          text: "Każde rozdanie w GameLake sprawdził solver, więc zawsze da się je wygrać. Jeśli skończą ci się ruchy, **Cofnij** do ostatniego ważnego wyboru i spróbuj drugiej karty albo naciśnij **Spróbuj jeszcze raz**. **Naucz mnie** pokazuje ruch, po którym rozdanie nadal da się wygrać, i mówi dlaczego, nie ujawniając zakrytych kart. Zagraj z nim kilka rozdań, a sam zaczniesz dostrzegać te same wzory.",
        },
        {
          type: "p",
          text: "Dopiero zaczynasz? Zacznij od [zasad pasjansa TriPeaks](/pl/poradniki/pasjans-tripeaks-zasady/). To samo planowanie pomaga w [Pasjansie Golf](/pl/poradniki/pasjans-golf-strategia/) i w [Pasjansie Piramida](/pl/poradniki/pasjans-piramida-strategia/), a nasze [wskazówki, jak wygrać w pasjansa](/pl/poradniki/jak-wygrac-w-pasjansa/) dotyczą klasycznej gry. Potem [zagraj w Pasjansa TriPeaks](/pl/gry/pasjans-tripeaks/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Jaka jest najlepsza strategia w TriPeaks?",
      "Najpierw odkrywaj zakryte karty, szukaj najdłuższej serii, zanim zagrasz, ruszaj wszystkie trzy szczyty i sprawdź każdą odkrytą kartę, zanim dobierzesz z talii.",
    ],
    [
      "Którą kartę zagrać, gdy pasują dwie?",
      "Zwykle tę, która odkrywa zakrytą kartę. Jeśli żadna tego nie robi, weź tę, która zaczyna dłuższą serię, jaką widzisz, a drugą zachowaj jako most na później.",
    ],
    [
      "Jak zdobyć wysoki wynik w TriPeaks?",
      "Rób długie serie: każda karta w serii daje o 10 punktów więcej niż poprzednia, więc jedna seria z 10 kart jest warta 550. Uprzątaj wierzchołki szczytów po bonusy, wygrywaj z zapasowymi kartami w talii (po 25) i kończ szybko na trudniejszym poziomie.",
    ],
    [
      "Czy warto wcześnie dobierać z talii?",
      "Tylko gdy nic użytecznego nie pasuje. Każde dobranie kończy twoją serię, a każda karta z talii, której nie potrzebujesz, liczy się do punktów po wygranej.",
    ],
    [
      "Czy TriPeaks to szczęście, czy umiejętności?",
      "Jedno i drugie. Ukryte karty i kolejność talii to szczęście, ale wybór, którą kartę zagrać i kiedy dobrać, to umiejętności. Każde rozdanie w GameLake da się wygrać przy właściwych ruchach.",
    ],
  ],
  related: ["how-to-play-tripeaks-solitaire", "golf-solitaire-strategy", "pyramid-solitaire-strategy", "how-to-win-solitaire"],
};

export default article;
