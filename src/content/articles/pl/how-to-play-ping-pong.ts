import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-ping-pong",
  slug: "ping-pong-zasady",
  game: "tabletennis",
  title: "Ping pong: zasady gry, punktacja i serwis",
  seoTitle: "Ping pong: zasady, punktacja i serwis | GameLake",
  description:
    "Jak grać w ping ponga? Podstawowe zasady, liczenie punktów do 11, zmiana serwisu, prawidłowy serwis i zasady gry online.",
  published: "2026-11-08",
  updated: "2026-11-13",
  answer:
    "W ping ponga gra dwóch graczy, którzy za pomocą rakietek odbijają lekką piłeczkę nad siatką. Punkt zdobywasz, gdy rywal nie odbije piłki, trafi w siatkę albo poza stół. Set trwa **do 11 punktów, a trzeba wygrać różnicą dwóch**; serwis zmienia się **co dwa punkty**, a od stanu 10:10 po każdym punkcie.",
  sections: [
    {
      heading: "Czego potrzebujesz i o co chodzi w grze",
      blocks: [
        {
          type: "p",
          text: "Ping pong (oficjalnie tenis stołowy) rozgrywa się na stole podzielonym na pół niską siatką. Każdy gracz ma rakietkę, a do tego jest jedna mała, lekka piłeczka. Cel jest prosty: odbijaj piłkę na połowę rywala tak długo, aż nie zdoła jej odegrać.",
        },
        {
          type: "p",
          text: "Chcesz po prostu szybkich wymian, bez uczenia się zasad? Zagraj w [Ping Ponga](/pl/gry/ping-pong/), naszą grę zręcznościową: przesuwaj paletkę, kieruj piłkę krawędzią pod kątem i graj z Hopsem, ze znajomym na jednym urządzeniu albo z kimś online.",
        },
        {
          type: "p",
          text: "Pełnowymiarowy stół ma 2,74 m długości i 1,525 m szerokości, siatka ma 15,25 cm wysokości, a piłeczka 40 mm średnicy. Do luźnej partyjki na stole w kuchni nic z tego nie jest ci jednak potrzebne, a do ćwiczeń nie potrzebujesz nawet stołu: [tenis stołowy na GameLake](/pl/gry/tenis-stolowy/) działa na telefonie i na komputerze.",
        },
      ],
    },
    {
      heading: "Podstawowe zasady",
      blocks: [
        {
          type: "ol",
          items: [
            "Każdą wymianę zaczyna serwujący. Piłka musi raz odbić się od stołu po jego stronie, przejść nad siatką i odbić się po stronie odbierającego.",
            "Po serwisie każdy gracz musi pozwolić piłce odbić się **raz** po swojej stronie, a potem odbić ją tak, by wylądowała po drugiej stronie. Nie wolno grać z woleja (odbijać piłki przed odbiciem od stołu).",
            "Punkt zdobywasz, gdy rywal nie trafi w piłkę, pozwoli jej odbić się dwa razy, trafi w siatkę albo odbije tak, że piłka nie wyląduje na twojej połowie.",
            "Piłka, która w trakcie wymiany otrze się o siatkę i spadnie po drugiej stronie, jest dobra. Gra toczy się dalej.",
            "Jeśli serwis dotknie siatki, a potem wyląduje prawidłowo, to **powtórka serwisu**: nikt nie dostaje punktu, serwujący serwuje jeszcze raz.",
            "Wolną ręką nie wolno dotykać stołu ani go przesuwać w trakcie wymiany.",
          ],
        },
        {
          type: "tip",
          text: "Gra na GameLake też trzyma się tych zasad: piłka musi odbić się po drugiej stronie, uderzenie w siatkę albo poza stół to strata punktu, tak samo jak dwa odbicia po twojej stronie. Tylko Ping Pong, nasza osobna gra zręcznościowa, zachowuje prostszą wersję zręcznościową, w której piłka leci prosto do ciebie, a punkt zdobywasz, gdy minie paletkę rywala.",
        },
      ],
    },
    {
      heading: "Jak liczy się punkty",
      blocks: [
        {
          type: "p",
          text: "Każda wymiana kończy się punktem, bez względu na to, kto serwował. Set wygrywa pierwszy gracz, który zdobędzie **11 punktów**, ale tylko jeśli ma przewagę **dwóch punktów**. Przy stanie 10:10 (tzw. równowaga) gra toczy się do momentu, aż ktoś wyjdzie na prowadzenie o dwa punkty, więc set może zakończyć się wynikiem 12:10, 13:11 albo jeszcze później.",
        },
        {
          type: "table",
          head: ["Wynik", "Co się dzieje"],
          rows: [
            ["11:9", "Koniec seta: 11 punktów i przewaga dwóch."],
            ["11:10", "To jeszcze nie koniec: przewaga to tylko jeden punkt."],
            ["10:10", "Równowaga: wygrywa ten, kto pierwszy będzie prowadzić o dwa punkty."],
            ["12:10", "Koniec seta po równowadze."],
          ],
          caption: "Kiedy kończy się set w ping ponga.",
        },
        {
          type: "p",
          text: "Mecze turniejowe rozgrywa się do dwóch, trzech lub czterech wygranych setów (best of 3, 5 lub 7). Dawniej grało się do 21 punktów, po pięć serwisów z rzędu; w 2001 roku zasady międzynarodowe zmieniły się na 11 punktów i tak gra dziś niemal każdy, także na GameLake.",
        },
      ],
    },
    {
      heading: "Kto serwuje i kiedy",
      blocks: [
        {
          type: "p",
          text: "Gracze serwują na zmianę, po **dwa punkty**. Po każdych dwóch punktach serwis przechodzi na drugiego gracza, niezależnie od tego, kto je zdobył. Gdy wynik dojdzie do **10:10**, serwis zmienia się po **każdym** punkcie, żeby nikt nie serwował dwa razy z rzędu w najbardziej napiętej chwili.",
        },
        {
          type: "table",
          head: ["Punkty", "Kto serwuje"],
          rows: [
            ["1. i 2.", "Gracz A"],
            ["3. i 4.", "Gracz B"],
            ["5. i 6.", "Gracz A"],
            ["… i tak dalej …", "po dwa serwisy"],
            ["Od 10:10", "po jednym serwisie, na zmianę"],
          ],
          caption: "Kolejność serwisów w secie, który zaczyna gracz A.",
        },
        {
          type: "p",
          text: "Kto w jednym secie odbierał pierwszy, ten w następnym serwuje pierwszy. Na GameLake ta sama zasada dwóch serwisów, a od 10:10 jednego, jest wbudowana w grę.",
        },
      ],
    },
    {
      heading: "Jak prawidłowo serwować",
      blocks: [
        {
          type: "ol",
          items: [
            "Stań za końcem stołu. Trzymaj piłeczkę nieruchomo na **otwartej, płaskiej dłoni**, powyżej poziomu stołu.",
            "Podrzuć ją **pionowo w górę na co najmniej 16 cm**, bez nadawania jej rotacji palcami.",
            "Uderz ją w drodze w dół, zza linii końcowej stołu, tak by odbiła się **raz po twojej stronie**, a potem raz po stronie rywala.",
            "Przez cały czas piłeczka ma być widoczna dla przeciwnika; nie zasłaniaj jej ciałem ani ręką.",
          ],
        },
        {
          type: "p",
          text: "W grze pojedynczej serwować można z dowolnego miejsca na dowolne miejsce stołu. W deblu serwis musi iść po przekątnej, z prawej połowy na prawą połowę przeciwnika, do czego służy linia środkowa.",
        },
        {
          type: "tip",
          text: "Początkujący najczęściej tracą serwisy, bo mocno podrzucają i mocno zamachują się. Delikatny, niski serwis, który odbija się blisko siatki, jest trudniejszy do zaatakowania niż szybki.",
        },
      ],
    },
    {
      heading: "Jak gra się w wersję GameLake",
      blocks: [
        {
          type: "p",
          text: "Na GameLake w ping ponga grasz naprawdę, w neonowym klubie widzianym w 3D zza twojej paletki. Ruszasz paletką na boki, a także do przodu i do tyłu (na telefonie przesuń w górę, by podejść, i w dół, by się cofnąć; na komputerze myszką albo strzałkami), a ona odbija piłkę tam, gdzie ją spotka po odbiciu od stołu, więc możesz podejść i wziąć piłkę wcześnie. Piłka leci w górę, odbija się od stołu, może zahaczyć o siatkę albo wyjść na aut, a dwa odbicia po twojej stronie to strata punktu. Do 11, z przewagą 2, serwis zmienia się co dwa punkty.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            zones: true,
            rival: null,
            maxWidth: 360,
          },
          alt: "Widok 3D z gry zza twojej czerwonej paletki: wychodzi z niej pięć kropkowanych strzałów. Środkowy (limonkowy) ląduje na środku połowy rywala, dwa (cyjanowe) dalej na boki, a dwa skrajne (pomarańczowe) za liniami bocznymi, oznaczone ✕. Pierścienie pokazują, gdzie ląduje każdy z nich.",
          caption:
            "Wyliczone fizyką gry: środek paletki to bezpieczne odbicie; im dalej od środka piłka trafi, tym szerzej leci, a sam brzeg sprawia, że mija stół.",
        },
        {
          type: "ul",
          items: [
            "**Paletka**: środek paletki to bezpieczne odbicie; krawędź posyła piłkę szeroko i może sprawić, że minie stół.",
            "**Rotacja**: przy uderzeniu pchnij paletkę do przodu w piłkę, żeby zagrać topspin, szybszy, niższy i dłuższy; cofnij ją, żeby podciąć, wolniej, wyższym łukiem i krócej. Gdy przy uderzeniu przesuniesz paletkę w bok, piłka skręci.",
            "**Smecz**: przesuń na skos (do przodu i w bok) przy uderzeniu, a zrobisz smecz. Twoje odbicia w wymianie napełniają też pasek mocy: gdy jest pełny, dotknij SMECZ (albo naciśnij S), a następne uderzenie będzie szybkim, długim smeczem.",
            "**Tryby**: Turniej, drabinka rywali z własnym stylem i bossem co 5. mecz; Łatwy, Średni lub Trudny przeciw Hopsowi.",
          ],
        },
        {
          type: "p",
          text: "Dopiero zaczynasz? Włącz **Naucz mnie**, a Hops pokaże, gdzie piłka się odbije, i świecący pierścień, w który masz wstawić paletkę, a do tego wyjaśni bezpieczny środek, krawędź i rotację. Jak zdobywać więcej punktów, przeczytasz w poradniku [ping pong: jak wygrywać](/pl/poradniki/ping-pong-jak-wygrywac/).",
        },
        {
          type: "p",
          text: "Wolisz coś szybszego? [Ping Pong](/pl/gry/ping-pong/) to wersja zręcznościowa: bez liczenia odbić, same szybkie wymiany widziane z góry. Zagraj z Hopsem na poziomie łatwym, średnim lub trudnym albo ze znajomym.",
        },
      ],
    },
  ],
  faq: [
    [
      "Do ilu punktów gra się w ping ponga?",
      "Set trwa do 11 punktów, a trzeba wygrać różnicą dwóch. Przy stanie 10:10 gra toczy się dalej, aż jeden z graczy będzie prowadzić o dwa punkty.",
    ],
    [
      "Co ile punktów zmienia się serwis w ping pongu?",
      "Co dwa punkty. Od stanu 10:10 serwis zmienia się po każdym punkcie.",
    ],
    [
      "Czy w ping pongu trzeba wygrać różnicą dwóch punktów?",
      "Tak. Potrzebujesz co najmniej 11 punktów i przewagi dwóch, więc set może zakończyć się wynikiem 11:9, 12:10, 13:11 i tak dalej.",
    ],
    [
      "Czy piłka może dotknąć siatki w ping pongu?",
      "W wymianie tak: jeśli otrze się o siatkę i spadnie po drugiej stronie, gra toczy się dalej. Przy serwisie piłka, która dotknie siatki i wyląduje prawidłowo, to powtórka serwisu.",
    ],
    [
      "Czy można grać w ping ponga online ze znajomym?",
      "Tak. Na GameLake wybierz Online, potem Zagraj ze znajomym, i wyślij link. Mecze online toczą się w wersji zręcznościowej: gracie jednocześnie, każdy na swoim ekranie, a stół sędziuje każde odbicie.",
    ],
  ],
  related: [
    "ping-pong-tips",
    "ping-pong-vs-table-tennis",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
