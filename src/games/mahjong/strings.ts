import type { Locale } from "@/lib/i18n";
import type { LessonKind } from "./engine";

export type MjStrings = {
  /** "Teach me": why Hops picks the pair he lights up. `frees` gets how many tiles it opens up. */
  teach: Record<Exclude<LessonKind, "frees">, string> & {
    frees: (n: number) => string;
  };
  help: string;
  pairs: string;
  shuffle: string;
  undo: string;
  solved: string;
  solvedBody: string;
  hop: {
    start: string;
    nice: string[];
    stuck: string;
    blocked: string;
    noShuffle: string;
  };
};

export const mjStrings: Record<Locale, MjStrings> = {
  en: {
    teach: {
      only: "These are the only matching free tiles, so take them!",
      bury: "Three of these are free, but the fourth hides under one of them. Take that top one now, or its twin is stuck under it forever!",
      careful:
        "Careful! Some pairs here would leave the board stuck later. This one keeps it winnable.",
      four: "All four of these match: take the pair that frees more tiles.",
      three:
        "Three of these match: take the two that free the most. The third can wait for the last twin.",
      frees: (n) =>
        `Take tiles that sit on top of others or at the end of long rows first. This pair frees ${n === 1 ? "a new tile" : `${n} new tiles`}!`,
      plain:
        "No pair frees a tile right away, so take the one that holds back the most tiles.",
      shuffle: "No pairs left: tap Shuffle to mix the tiles.",
      lost: "Uh-oh, this board can't be cleared from here anymore. Tap Shuffle to mix it into one that can, or Undo.",
    },
    help: "Tap two matching tiles to clear them. A tile can be picked when nothing is on top of it and its left or right side is open. Any flower matches any flower, any season any season.",
    pairs: "Pairs left",
    shuffle: "Shuffle",
    undo: "Undo",
    solved: "Board cleared!",
    solvedBody: "Every tile is matched. Another board?",
    hop: {
      start: "Every board here can be cleared. Find the pairs!",
      nice: ["Nice pair!", "Splash, gone!", "Combo!"],
      stuck: "No pairs left to pick. Shuffle the board!",
      blocked: "That one is stuck. Free tiles have an open side.",
      noShuffle: "Hmm, even a shuffle can't help. Try Undo.",
    },
  },
  es: {
    teach: {
      only: "¡Son las únicas fichas libres que combinan, así que tómalas!",
      bury: "Tres de estas están libres, pero la cuarta se esconde debajo de una. Quita ahora la de arriba, ¡o su pareja quedará atrapada para siempre!",
      careful:
        "¡Cuidado! Algunas parejas dejarían el tablero bloqueado más adelante. Esta mantiene la partida ganable.",
      four: "Las cuatro combinan: toma la pareja que libera más fichas.",
      three:
        "Tres de estas combinan: toma las dos que liberan más. La tercera puede esperar a su última pareja.",
      frees: (n) =>
        `Quita primero las fichas que están encima de otras o al final de filas largas. ¡Esta pareja libera ${n === 1 ? "una ficha nueva" : `${n} fichas nuevas`}!`,
      plain:
        "Ninguna pareja libera una ficha ahora mismo, así que toma la que bloquea más fichas.",
      shuffle: "No quedan parejas: toca Mezclar para revolver las fichas.",
      lost: "Vaya, este tablero ya no se puede despejar desde aquí. Toca Mezclar para que vuelva a tener solución, o deshaz.",
    },
    help: "Toca dos fichas iguales para quitarlas. Una ficha se puede elegir si no tiene nada encima y su lado izquierdo o derecho está libre. Cualquier flor combina con cualquier flor, y cualquier estación con cualquier estación.",
    pairs: "Parejas",
    shuffle: "Mezclar",
    undo: "Deshacer",
    solved: "¡Tablero despejado!",
    solvedBody: "Todas las fichas emparejadas. ¿Otro tablero?",
    hop: {
      start: "Todos los tableros se pueden despejar. ¡Busca las parejas!",
      nice: ["¡Buena pareja!", "¡Splash, fuera!", "¡Combo!"],
      stuck: "No quedan parejas libres. ¡Mezcla el tablero!",
      blocked: "Esa está bloqueada. Las fichas libres tienen un lado abierto.",
      noShuffle: "Mmm, ni mezclando se arregla. Prueba a deshacer.",
    },
  },
  pt: {
    teach: {
      only: "Estas são as únicas peças livres que combinam, então pegue-as!",
      bury: "Três destas estão livres, mas a quarta está escondida embaixo de uma delas. Tire a de cima agora, ou o par dela fica preso para sempre!",
      careful:
        "Cuidado! Alguns pares aqui deixariam o tabuleiro travado depois. Este mantém o jogo ganhável.",
      four: "As quatro combinam: pegue o par que libera mais peças.",
      three:
        "Três destas combinam: pegue as duas que liberam mais. A terceira pode esperar pelo último par.",
      frees: (n) =>
        `Tire primeiro as peças que estão em cima de outras ou no fim de fileiras longas. Este par libera ${n === 1 ? "uma peça nova" : `${n} peças novas`}!`,
      plain:
        "Nenhum par libera uma peça agora, então pegue o que segura mais peças.",
      shuffle: "Não há pares: toque em Embaralhar para misturar as peças.",
      lost: "Opa, este tabuleiro não tem mais solução daqui. Toque em Embaralhar para misturar num que tenha, ou desfaça.",
    },
    help: "Toque em duas peças iguais para removê-las. Uma peça pode ser escolhida quando não há nada em cima dela e o lado esquerdo ou direito está livre. Qualquer flor combina com qualquer flor, e qualquer estação com qualquer estação.",
    pairs: "Pares",
    shuffle: "Embaralhar",
    undo: "Desfazer",
    solved: "Tabuleiro limpo!",
    solvedBody: "Todas as peças combinadas. Mais um?",
    hop: {
      start: "Todo tabuleiro aqui tem solução. Ache os pares!",
      nice: ["Belo par!", "Splash, foi!", "Combo!"],
      stuck: "Não há pares livres. Embaralhe o tabuleiro!",
      blocked: "Essa está presa. Peças livres têm um lado aberto.",
      noShuffle: "Hmm, nem embaralhando. Tente desfazer.",
    },
  },
  tr: {
    teach: {
      only: "Eşleşen serbest taşlar sadece bunlar, hemen al!",
      bury: "Bunlardan üçü serbest ama dördüncüsü birinin altında saklanıyor. Üstteki taşı şimdi al, yoksa eşi sonsuza kadar altında sıkışır!",
      careful:
        "Dikkat! Buradaki bazı çiftler tahtayı sonra kilitler. Bu çift oyunu kazanılabilir tutar.",
      four: "Dördü de eşleşiyor: daha çok taşı serbest bırakan çifti al.",
      three:
        "Bunlardan üçü eşleşiyor: en çok taşı açan ikisini al. Üçüncüsü son eşini bekleyebilir.",
      frees: (n) =>
        `Önce başka taşların üstündeki ya da uzun sıraların ucundaki taşları al. Bu çift ${n === 1 ? "yeni bir taşı" : `${n} yeni taşı`} serbest bırakıyor!`,
      plain:
        "Şu an hiçbir çift yeni taş açmıyor, o yüzden en çok taşı tutan çifti al.",
      shuffle: "Çift kalmadı: taşları karıştırmak için Karıştır'a dokun.",
      lost: "Eyvah, bu tahta artık buradan temizlenemez. Çözülebilir hale getirmek için Karıştır'a dokun ya da geri al.",
    },
    help: "Aynı iki taşa dokunarak onları kaldır. Bir taşın üstü boşsa ve sağ ya da sol yanı açıksa seçilebilir. Her çiçek her çiçekle, her mevsim her mevsimle eşleşir.",
    pairs: "Kalan çift",
    shuffle: "Karıştır",
    undo: "Geri al",
    solved: "Tahta temizlendi!",
    solvedBody: "Bütün taşlar eşleşti. Yeni tahta?",
    hop: {
      start: "Buradaki her tahta temizlenebilir. Çiftleri bul!",
      nice: ["Güzel çift!", "Şlap, gitti!", "Vırak, kombo!"],
      stuck: "Seçilebilecek çift kalmadı. Tahtayı karıştır!",
      blocked: "O taş sıkışık. Serbest taşların bir yanı açıktır.",
      noShuffle: "Hmm, karıştırmak da işe yaramıyor. Geri al'ı dene.",
    },
  },
  fr: {
    teach: {
      only: "Ce sont les seules tuiles libres qui vont ensemble, alors prenez-les !",
      bury: "Trois d'entre elles sont libres, mais la quatrième se cache sous l'une d'elles. Prenez celle du dessus maintenant, sinon sa jumelle restera coincée dessous pour toujours !",
      careful:
        "Attention ! Certaines paires ici bloqueraient le plateau plus tard. Celle-ci garde la partie gagnable.",
      four: "Les quatre vont ensemble : prenez la paire qui libère le plus de tuiles.",
      three:
        "Trois d'entre elles vont ensemble : prenez les deux qui libèrent le plus. La troisième attendra sa dernière jumelle.",
      frees: (n) =>
        `Prenez d'abord les tuiles posées sur d'autres ou au bout des longues rangées. Cette paire libère ${n === 1 ? "une nouvelle tuile" : `${n} nouvelles tuiles`} !`,
      plain:
        "Aucune paire ne libère de tuile tout de suite, alors prenez celle qui en bloque le plus.",
      shuffle: "Plus de paires : touchez Mélanger pour remuer les tuiles.",
      lost: "Oups, ce plateau ne peut plus être terminé d'ici. Touchez Mélanger pour en refaire un qui marche, ou Annuler.",
    },
    help: "Touchez deux tuiles identiques pour les retirer. Une tuile est libre si rien n'est posé dessus et si son côté gauche ou droit est dégagé. Toutes les fleurs vont ensemble, toutes les saisons aussi.",
    pairs: "Paires",
    shuffle: "Mélanger",
    undo: "Annuler",
    solved: "Plateau terminé !",
    solvedBody: "Toutes les tuiles sont appariées. Un autre plateau ?",
    hop: {
      start: "Chaque plateau ici peut être terminé. Trouvez les paires !",
      nice: ["Belle paire !", "Plouf, disparues !", "Combo !"],
      stuck: "Plus aucune paire libre. Mélangez le plateau !",
      blocked: "Celle-là est bloquée. Une tuile libre a un côté dégagé.",
      noShuffle: "Hmm, même en mélangeant ça ne passe pas. Essayez Annuler.",
    },
  },
  de: {
    teach: {
      only: "Das sind die einzigen freien Steine, die zusammenpassen – nimm sie!",
      bury: "Drei davon sind frei, aber der vierte versteckt sich unter einem von ihnen. Nimm den oberen jetzt, sonst steckt sein Zwilling für immer darunter fest!",
      careful:
        "Vorsicht! Manche Paare hier würden das Brett später blockieren. Dieses hält das Spiel gewinnbar.",
      four: "Alle vier passen zusammen: Nimm das Paar, das mehr Steine freilegt.",
      three:
        "Drei davon passen zusammen: Nimm die zwei, die am meisten freilegen. Der dritte wartet auf seinen letzten Zwilling.",
      frees: (n) =>
        `Nimm zuerst Steine, die auf anderen liegen oder am Ende langer Reihen. Dieses Paar legt ${n === 1 ? "einen neuen Stein" : `${n} neue Steine`} frei!`,
      plain:
        "Kein Paar legt gerade einen Stein frei, also nimm das, das die meisten Steine zurückhält.",
      shuffle:
        "Keine Paare mehr: Tippe auf Mischen, um die Steine neu zu verteilen.",
      lost: "Oje, dieses Brett lässt sich von hier aus nicht mehr räumen. Tippe auf Mischen für ein lösbares Brett oder geh zurück.",
    },
    help: "Tippe zwei gleiche Steine an, um sie zu entfernen. Ein Stein ist frei, wenn nichts auf ihm liegt und seine linke oder rechte Seite offen ist. Jede Blume passt zu jeder Blume, jede Jahreszeit zu jeder Jahreszeit.",
    pairs: "Paare übrig",
    shuffle: "Mischen",
    undo: "Zurück",
    solved: "Brett geräumt!",
    solvedBody: "Alle Steine sind gepaart. Noch ein Brett?",
    hop: {
      start: "Jedes Brett hier ist lösbar. Finde die Paare!",
      nice: ["Schönes Paar!", "Platsch, weg!", "Kombo!"],
      stuck: "Keine freien Paare mehr. Misch das Brett!",
      blocked: "Der ist blockiert. Freie Steine haben eine offene Seite.",
      noShuffle: "Hmm, auch Mischen hilft nicht. Versuch Zurück.",
    },
  },
  it: {
    teach: {
      only: "Sono le uniche tessere libere che combaciano, prendile!",
      bury: "Tre di queste sono libere, ma la quarta è nascosta sotto una delle altre. Prendi subito quella sopra, altrimenti la sua gemella resta bloccata là sotto per sempre!",
      careful:
        "Attenzione! Alcune coppie qui lascerebbero il tavolo bloccato più avanti. Questa invece lo mantiene risolvibile.",
      four: "Tutte e quattro queste tessere combaciano: prendi la coppia che libera più tessere.",
      three:
        "Tre di queste combaciano: prendi le due che ne liberano di più. La terza può aspettare l’ultima gemella.",
      frees: (n) =>
        `Prendi prima le tessere che stanno sopra altre o in fondo alle file lunghe. Questa coppia libera ${n === 1 ? "una nuova tessera" : `${n} nuove tessere`}!`,
      plain:
        "Nessuna coppia libera subito una tessera, quindi prendi quella che trattiene più tessere.",
      shuffle: "Nessuna coppia rimasta: tocca Mescola per rimescolare le tessere.",
      lost: "Ops, da qui il tavolo non si può più sgombrare. Tocca Mescola per ottenerne uno risolvibile, oppure Annulla.",
    },
    help: "Tocca due tessere uguali per toglierle. Puoi prendere una tessera solo se non ha nulla sopra e il lato sinistro o destro è libero. Un fiore qualsiasi va con un altro fiore qualsiasi, una stagione qualsiasi con un’altra stagione.",
    pairs: "Coppie rimaste",
    shuffle: "Mescola",
    undo: "Annulla",
    solved: "Tavolo sgombro!",
    solvedBody: "Hai abbinato tutte le tessere. Un altro tavolo?",
    hop: {
      start: "Ogni tavolo qui si può sgombrare. Trova le coppie!",
      nice: ["Bella coppia!", "Splash, sparita!", "Combo!"],
      stuck: "Nessuna coppia da prendere. Mescola il tavolo!",
      blocked: "Questa è bloccata. Le tessere libere hanno un lato aperto.",
      noShuffle: "Hmm, nemmeno mescolare aiuta. Prova con Annulla.",
    },
  },
  pl: {
    teach: {
      only: "To jedyne pasujące wolne kafelki, bierz je!",
      bury: "Trzy z nich są wolne, ale czwarty chowa się pod jednym z nich. Zabierz teraz ten wierzchni, bo jego bliźniak utknie pod nim na dobre!",
      careful:
        "Uważaj! Niektóre pary tutaj zablokowałyby później planszę. Ta zostawia ją do wygrania.",
      four: "Wszystkie cztery pasują: weź parę, która uwalnia więcej kafelków.",
      three:
        "Trzy z nich pasują: weź dwa, które uwalniają najwięcej. Trzeci poczeka na ostatniego bliźniaka.",
      frees: (n) =>
        `Najpierw bierz kafelki leżące na innych lub na końcach długich rzędów. Nowe wolne kafelki po tej parze: ${n}!`,
      plain:
        "Żadna para nie uwalnia od razu kafelka, więc weź tę, która blokuje najwięcej kafelków.",
      shuffle: "Brak par: dotknij Wymieszaj, żeby przemieszać kafelki.",
      lost: "Ups, z tego układu nie da się już oczyścić planszy. Dotknij Wymieszaj, żeby ułożyć ją na nowo, albo Cofnij.",
    },
    help: "Dotknij dwóch pasujących kafelków, żeby je usunąć. Kafelek możesz wybrać, gdy nic na nim nie leży, a jego lewa lub prawa strona jest wolna. Każdy kwiat pasuje do dowolnego kwiatu, a każda pora roku do dowolnej pory roku.",
    pairs: "Pary",
    shuffle: "Wymieszaj",
    undo: "Cofnij",
    solved: "Plansza czysta!",
    solvedBody: "Wszystkie kafelki dopasowane. Kolejna plansza?",
    hop: {
      start: "Każdą tutejszą planszę da się rozwiązać. Szukaj par!",
      nice: ["Ładna para!", "Plusk, znika!", "Kombo!"],
      stuck: "Nie ma już par do wzięcia. Wymieszaj planszę!",
      blocked: "Ten kafelek jest zablokowany. Wolny ma otwartą stronę.",
      noShuffle: "Hm, nawet mieszanie nie pomoże. Spróbuj Cofnij.",
    },
  },
  nl: {
    teach: {
      only: "Dit zijn de enige passende vrije stenen, dus pak ze!",
      bury: "Drie hiervan zijn vrij, maar de vierde zit onder een van die drie. Pak die bovenste nu, anders blijft zijn maatje er voorgoed onder vastzitten!",
      careful:
        "Pas op! Sommige paren hier laten het bord later vastlopen. Met dit paar blijft het oplosbaar.",
      four: "Alle vier passen bij elkaar: pak het paar dat de meeste stenen vrijmaakt.",
      three:
        "Drie hiervan passen: pak de twee die de meeste stenen vrijmaken. De derde kan wachten op de vierde.",
      frees: (n) =>
        `Pak eerst stenen die bovenop andere liggen of aan het einde van lange rijen. Dit paar maakt ${n === 1 ? "een nieuwe steen" : `${n} nieuwe stenen`} vrij!`,
      plain:
        "Geen enkel paar maakt direct een steen vrij, dus pak het paar dat de meeste stenen tegenhoudt.",
      shuffle: "Geen paren meer: tik op Husselen om de stenen te mixen.",
      lost: "Oei, dit bord is vanaf hier niet meer leeg te maken. Tik op Husselen voor een bord dat wel kan, of op Ongedaan maken.",
    },
    help: "Tik op twee gelijke stenen om ze weg te halen. Je kunt een steen pakken als er niets bovenop ligt en de linker- of rechterkant vrij is. Elke bloem past bij elke bloem, elk seizoen bij elk seizoen.",
    pairs: "Paren over",
    shuffle: "Husselen",
    undo: "Ongedaan maken",
    solved: "Bord leeg!",
    solvedBody: "Alle stenen zijn gekoppeld. Nog een bord?",
    hop: {
      start: "Elk bord hier is leeg te maken. Zoek de paren!",
      nice: ["Mooi paar!", "Plons, weg!", "Combo!"],
      stuck: "Geen paren meer om te pakken. Hussel het bord!",
      blocked: "Die zit vast. Vrije stenen hebben een open kant.",
      noShuffle: "Hmm, zelfs husselen helpt niet. Probeer Ongedaan maken.",
    },
  },
  sv: {
    teach: {
      only: "Det här är de enda lediga brickorna som matchar, så ta dem!",
      bury: "Tre av dessa är lediga, men den fjärde ligger gömd under en av dem. Ta den översta nu, annars sitter dess tvilling fast under den för alltid!",
      careful:
        "Se upp! Vissa par här skulle låsa brädet senare. Det här paret gör att det går att vinna.",
      four: "Alla fyra matchar: ta det paret som frigör fler brickor.",
      three:
        "Tre av dessa matchar: ta de två som frigör mest. Den tredje kan vänta på sin sista tvilling.",
      frees: (n) =>
        `Ta först brickor som ligger ovanpå andra eller i änden av långa rader. Det här paret frigör ${n === 1 ? "en ny bricka" : `${n} nya brickor`}!`,
      plain:
        "Inget par frigör en bricka direkt, så ta det som håller tillbaka flest brickor.",
      shuffle: "Inga par kvar: tryck på Blanda för att blanda brickorna.",
      lost: "Oj, brädet går inte att rensa härifrån längre. Tryck på Blanda så får du ett som går, eller på Ångra.",
    },
    help: "Tryck på två brickor som matchar för att ta bort dem. En bricka går att välja när inget ligger ovanpå och dess vänstra eller högra sida är fri. Alla blommor matchar varandra, och alla årstider matchar varandra.",
    pairs: "Par kvar",
    shuffle: "Blanda",
    undo: "Ångra",
    solved: "Brädet är rensat!",
    solvedBody: "Alla brickor har hittat sitt par. Ett bräde till?",
    hop: {
      start: "Alla bräden här går att rensa. Hitta paren!",
      nice: ["Fint par!", "Plask, borta!", "Kombo!"],
      stuck: "Inga par kvar att ta. Blanda brädet!",
      blocked: "Den sitter fast. Lediga brickor har en fri sida.",
      noShuffle: "Hmm, inte ens en blandning hjälper. Prova Ångra.",
    },
  },
  ja: {
    teach: {
      only: "取れる牌のペアはこれだけです。迷わず取りましょう！",
      bury: "この牌は3枚が取れる状態ですが、4枚目は上に重なっています。先に上の1枚を取らないと、残りの1枚がずっと埋もれたままになります！",
      careful:
        "気をつけて！ このあと詰んでしまうペアがあります。このペアなら、まだクリアできます。",
      four: "4枚とも同じ牌です。より多くの牌が動かせるようになるペアを選びましょう。",
      three:
        "同じ牌が3枚あります。いちばん多く牌が動かせるようになる2枚を取りましょう。残りの1枚は最後の1枚が出るまで待ちます。",
      frees: (n) =>
        `他の牌の上にある牌や、長い列の端にある牌から先に取りましょう。このペアを取ると、新しく${n}枚の牌が動かせるようになります！`,
      plain:
        "すぐに牌が動かせるようになるペアはありません。いちばん多くの牌を押さえている牌を取りましょう。",
      shuffle: "ペアがありません。「シャッフル」を押して牌を混ぜましょう。",
      lost: "あれっ、この盤面はもうクリアできません。「シャッフル」でクリアできる盤面に混ぜるか、「元に戻す」を押しましょう。",
    },
    help: "同じ牌を2つタップして消します。上に牌がなく、左右どちらかが空いている牌が選べます。花牌はどの花牌とも、季節牌はどの季節牌ともペアになります。",
    pairs: "残りペア",
    shuffle: "シャッフル",
    undo: "元に戻す",
    solved: "クリア！",
    solvedBody: "すべての牌を消しました。もう1ゲームどうですか？",
    hop: {
      start: "この盤面はすべてクリアできます。ペアを探そう！",
      nice: ["ナイスペア！", "ザブン、消えた！", "コンボ！"],
      stuck: "選べるペアがありません。シャッフルしよう！",
      blocked: "その牌は動かせないよ。選べる牌は片側が空いています。",
      noShuffle: "うーん、シャッフルしてもダメそう。「元に戻す」を試してね。",
    },
  },
  ko: {
    teach: {
      only: "짝이 맞는 자유로운 패는 이것뿐이에요. 가져가세요!",
      bury: "이 중 세 개는 자유롭지만, 네 번째는 그중 하나 밑에 숨어 있어요. 지금 그 위의 패를 가져가세요. 안 그러면 짝이 영영 그 밑에 갇혀요!",
      careful:
        "조심하세요! 여기 어떤 짝은 나중에 판을 막히게 해요. 이 짝을 가져가야 끝까지 깰 수 있어요.",
      four: "네 개가 모두 짝이에요: 패를 더 많이 풀어 주는 짝을 가져가세요.",
      three:
        "세 개가 짝이에요: 가장 많이 풀어 주는 두 개를 가져가세요. 나머지 하나는 마지막 짝을 기다리면 돼요.",
      frees: (n) =>
        `다른 패 위에 놓였거나 긴 줄 끝에 있는 패부터 가져가세요. 이 짝을 가져가면 새 패 ${n}개가 풀려요!`,
      plain:
        "바로 패를 풀어 주는 짝이 없으니, 가장 많은 패를 막고 있는 짝을 가져가세요.",
      shuffle: "남은 짝이 없어요: 섞기를 탭해서 패를 섞으세요.",
      lost: "이런, 이 판은 여기서 더 이상 깰 수 없어요. 섞기를 탭해서 깰 수 있는 판으로 섞거나, 되돌리기를 하세요.",
    },
    help: "짝이 맞는 패 두 개를 탭하면 사라져요. 위에 아무것도 없고 왼쪽이나 오른쪽이 비어 있는 패만 고를 수 있어요. 꽃패는 아무 꽃패와, 계절패는 아무 계절패와 짝이 맞아요.",
    pairs: "남은 짝",
    shuffle: "섞기",
    undo: "되돌리기",
    solved: "판을 깼어요!",
    solvedBody: "모든 패의 짝을 맞췄어요. 한 판 더 할까요?",
    hop: {
      start: "여기 있는 판은 전부 깰 수 있어. 짝을 찾아 봐!",
      nice: ["좋은 짝이야!", "첨벙, 사라졌다!", "콤보!"],
      stuck: "고를 수 있는 짝이 없어. 판을 섞어 봐!",
      blocked: "그건 막혀 있어. 자유로운 패는 옆이 비어 있어.",
      noShuffle: "음, 섞어도 소용없네. 되돌리기를 해 봐.",
    },
  },
};
