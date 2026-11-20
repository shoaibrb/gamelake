import type { Locale } from "@/lib/i18n";
import type { LessonKind } from "./engine";

export type SpiderStrings = {
  /** "Teach me": why Hops suggests the move, one line per kind of move, plus when nothing helps. */
  teach: Record<LessonKind, string> & { stuck: string };
  help: string;
  suits: (n: number) => string;
  moves: string;
  deal: string;
  dealBlocked: string;
  solved: string;
  solvedBody: string;
  hop: { start: string; run: string[]; stuck: string };
};

export const spiderStrings: Record<Locale, SpiderStrings> = {
  en: {
    teach: {
      complete: "This finishes a full run from King to Ace, so it flies away!",
      uncover:
        "Moving this uncovers a hidden card. Turning cards over is how you find the ones you need.",
      clear:
        "This empties a whole column. Empty columns are gold: any card or run can go there.",
      suit: "Same-suit stacks can be moved together later, so build in one suit when you can.",
      build:
        "Put the run on the card one higher. Now the card it sat on is free to use.",
      empty:
        "Empty columns are gold: park this run there to reach the card under it.",
      fill: "You can't deal while a column is empty, so put some cards there first.",
      deal: "Nothing useful left, so deal a new row.",
      stuck: "No helpful moves left. Try Undo and pick a different path.",
    },
    help: "Build down from King to Ace. Same-suit runs move together, and a full run of one suit leaves the table. Tap the deck to deal a new row.",
    suits: (n) => (n === 1 ? "1 suit" : `${n} suits`),
    moves: "Moves",
    deal: "Deal",
    dealBlocked: "Fill every empty column before dealing.",
    solved: "Spider solved!",
    solvedBody: "All eight runs are complete. Another web?",
    hop: {
      start: "Line them up from King to Ace!",
      run: ["A full run! Off it goes!", "Run complete!"],
      stuck: "Hmm, try dealing a new row, or Undo.",
    },
  },
  es: {
    teach: {
      complete:
        "¡Esto completa una escalera de Rey a As, así que sale volando!",
      uncover:
        "Al mover esto destapas una carta oculta. Girar cartas es como encuentras las que necesitas.",
      clear:
        "Esto vacía una columna entera. Las columnas vacías valen oro: ahí cabe cualquier carta o escalera.",
      suit: "Las pilas del mismo palo se pueden mover juntas después, así que construye en un solo palo cuando puedas.",
      build:
        "Pon la escalera sobre la carta un número más alta. Así la carta de debajo queda libre.",
      empty:
        "Las columnas vacías valen oro: deja esta escalera ahí para llegar a la carta de debajo.",
      fill: "No puedes repartir con una columna vacía, así que pon algunas cartas ahí primero.",
      deal: "No queda nada útil, así que reparte una fila nueva.",
      stuck: "No quedan jugadas útiles. Prueba a deshacer y elige otro camino.",
    },
    help: "Ordena de Rey a As. Las escaleras del mismo palo se mueven juntas y una escalera completa sale de la mesa. Toca el mazo para repartir una fila.",
    suits: (n) => (n === 1 ? "1 palo" : `${n} palos`),
    moves: "Movimientos",
    deal: "Repartir",
    dealBlocked: "Llena todas las columnas vacías antes de repartir.",
    solved: "¡Spider resuelto!",
    solvedBody: "Las ocho escaleras están completas. ¿Otra partida?",
    hop: {
      start: "¡Ordénalas de Rey a As!",
      run: ["¡Escalera completa! ¡Fuera!", "¡Escalera lista!"],
      stuck: "Mmm, reparte otra fila o deshaz.",
    },
  },
  pt: {
    teach: {
      complete: "Isso completa uma sequência do Rei ao Ás, e ela sai voando!",
      uncover:
        "Mover isso revela uma carta escondida. Virar cartas é como você acha as que precisa.",
      clear:
        "Isso esvazia uma coluna inteira. Colunas vazias valem ouro: qualquer carta ou sequência cabe ali.",
      suit: "Pilhas do mesmo naipe podem ser movidas juntas depois, então monte num só naipe quando puder.",
      build:
        "Coloque a sequência na carta um número acima. Assim a carta de baixo fica livre.",
      empty:
        "Colunas vazias valem ouro: deixe esta sequência ali para alcançar a carta de baixo.",
      fill: "Não dá para distribuir com uma coluna vazia, então coloque algumas cartas ali primeiro.",
      deal: "Não sobrou nada útil, então distribua uma nova fileira.",
      stuck: "Não há jogadas úteis. Tente desfazer e escolher outro caminho.",
    },
    help: "Monte do Rei ao Ás. Sequências do mesmo naipe se movem juntas, e uma sequência completa sai da mesa. Toque no monte para distribuir uma fileira.",
    suits: (n) => (n === 1 ? "1 naipe" : `${n} naipes`),
    moves: "Jogadas",
    deal: "Distribuir",
    dealBlocked: "Preencha todas as colunas vazias antes de distribuir.",
    solved: "Spider resolvido!",
    solvedBody: "As oito sequências estão completas. Mais uma?",
    hop: {
      start: "Organize do Rei ao Ás!",
      run: ["Sequência completa! Lá se vai!", "Sequência pronta!"],
      stuck: "Hmm, distribua outra fileira ou desfaça.",
    },
  },
  tr: {
    teach: {
      complete: "Bu, Papaz'dan As'a bir seriyi tamamlıyor, seri uçup gidiyor!",
      uncover:
        "Bunu taşıyınca kapalı bir kart açılıyor. Kartları açarak ihtiyacın olanları bulursun.",
      clear:
        "Bu bütün bir sütunu boşaltıyor. Boş sütunlar altın değerinde: oraya her kart ya da seri gider.",
      suit: "Aynı türden yığınlar sonra birlikte taşınabilir, o yüzden elinden geldikçe tek türle diz.",
      build:
        "Seriyi bir büyük kartın üstüne koy. Böylece altındaki kart serbest kalır.",
      empty:
        "Boş sütunlar altın değerinde: altındaki karta ulaşmak için bu seriyi oraya koy.",
      fill: "Boş sütun varken dağıtamazsın, önce oraya birkaç kart koy.",
      deal: "İşe yarar hamle kalmadı, yeni bir sıra dağıt.",
      stuck: "İşe yarar hamle kalmadı. Geri al'ı dene ve başka bir yol seç.",
    },
    help: "Papaz'dan As'a doğru diz. Aynı türden seriler birlikte taşınır, tamamlanan seri masadan kalkar. Yeni sıra dağıtmak için desteye dokun.",
    suits: (n) => `${n} tür`,
    moves: "Hamle",
    deal: "Dağıt",
    dealBlocked: "Dağıtmadan önce boş sütunları doldur.",
    solved: "Spider çözüldü!",
    solvedBody: "Sekiz serinin hepsi tamam. Yeni oyun?",
    hop: {
      start: "Papaz'dan As'a sırala!",
      run: ["Seri tamam! Gidiyor!", "Vırak, seri bitti!"],
      stuck: "Hmm, yeni sıra dağıt ya da geri al.",
    },
  },
  fr: {
    teach: {
      complete: "Ceci termine une suite du Roi à l'As : elle s'envole !",
      uncover:
        "Déplacer ceci retourne une carte cachée. C'est en retournant les cartes qu'on trouve celles dont on a besoin.",
      clear:
        "Ceci vide une colonne entière. Les colonnes vides valent de l'or : n'importe quelle carte ou suite peut y aller.",
      suit: "Les piles de même couleur pourront bouger ensemble plus tard, alors construisez dans une seule couleur quand vous pouvez.",
      build:
        "Posez la suite sur la carte juste au-dessus. La carte qu'elle couvrait devient libre.",
      empty:
        "Les colonnes vides valent de l'or : rangez cette suite là pour atteindre la carte en dessous.",
      fill: "On ne peut pas distribuer avec une colonne vide, alors mettez-y d'abord quelques cartes.",
      deal: "Plus rien d'utile, alors distribuez une nouvelle rangée.",
      stuck:
        "Plus aucun coup utile. Essayez Annuler et prenez un autre chemin.",
    },
    help: "Descendez du Roi à l'As. Les suites de même couleur se déplacent ensemble, et une suite complète quitte la table. Touchez la pioche pour distribuer une rangée.",
    suits: (n) => (n === 1 ? "1 couleur" : `${n} couleurs`),
    moves: "Coups",
    deal: "Distribuer",
    dealBlocked: "Remplissez toutes les colonnes vides avant de distribuer.",
    solved: "Spider réussi !",
    solvedBody: "Les huit suites sont complètes. Une autre partie ?",
    hop: {
      start: "Du Roi à l'As, c'est parti !",
      run: ["Suite complète ! Et hop !", "Suite terminée !"],
      stuck: "Hmm, distribuez une rangée ou annulez.",
    },
  },
  de: {
    teach: {
      complete:
        "Das macht eine Folge vom König bis zum Ass voll – und weg fliegt sie!",
      uncover:
        "Wenn du das verschiebst, wird eine verdeckte Karte aufgedeckt. So findest du die Karten, die du brauchst.",
      clear:
        "Damit wird eine ganze Spalte leer. Leere Spalten sind Gold wert: Jede Karte oder Folge passt dorthin.",
      suit: "Stapel in einer Farbe kannst du später zusammen bewegen, also baue möglichst in einer Farbe.",
      build:
        "Leg die Folge auf die Karte, die eins höher ist. Dann ist die Karte darunter frei.",
      empty:
        "Leere Spalten sind Gold wert: Parke diese Folge dort, um an die Karte darunter zu kommen.",
      fill: "Mit einer leeren Spalte kannst du nicht geben, also leg zuerst ein paar Karten hinein.",
      deal: "Nichts Nützliches mehr, also gib eine neue Reihe.",
      stuck:
        "Keine hilfreichen Züge mehr. Geh mit Zurück ein paar Schritte zurück und probier einen anderen Weg.",
    },
    help: "Baue absteigend vom König zum Ass. Folgen in einer Farbe bewegen sich zusammen, eine volle Folge verlässt den Tisch. Tippe auf den Stapel, um eine Reihe zu geben.",
    suits: (n) => (n === 1 ? "1 Farbe" : `${n} Farben`),
    moves: "Züge",
    deal: "Geben",
    dealBlocked: "Fülle alle leeren Spalten, bevor du gibst.",
    solved: "Spider gelöst!",
    solvedBody: "Alle acht Folgen sind fertig. Noch eine Runde?",
    hop: {
      start: "Vom König bis zum Ass!",
      run: ["Volle Folge! Weg damit!", "Folge fertig!"],
      stuck: "Hmm, gib eine neue Reihe oder geh zurück.",
    },
  },
  it: {
    teach: {
      complete: "Questo completa una sequenza intera dal Re all’Asso, quindi vola via!",
      uncover:
        "Se sposti questa, scopri una carta nascosta. Girare le carte è il modo per trovare quelle che ti servono.",
      clear:
        "Così svuoti un’intera colonna. Le colonne vuote sono oro: ci puoi mettere qualsiasi carta o sequenza.",
      suit: "Le pile dello stesso seme si possono spostare insieme più avanti, quindi costruisci su un solo seme quando puoi.",
      build:
        "Metti la sequenza sulla carta di valore subito superiore. Ora la carta che stava sotto è libera.",
      empty:
        "Le colonne vuote sono oro: parcheggia qui questa sequenza per raggiungere la carta sotto.",
      fill: "Non puoi distribuire finché c’è una colonna vuota, quindi mettici prima qualche carta.",
      deal: "Non c’è più niente di utile, quindi distribuisci una nuova fila.",
      stuck: "Non ci sono più mosse utili. Prova con Annulla e scegli un’altra strada.",
    },
    help: "Costruisci in ordine decrescente dal Re all’Asso. Le sequenze dello stesso seme si spostano insieme e una sequenza completa di un seme lascia il tavolo. Tocca il mazzo per distribuire una nuova fila.",
    suits: (n) => (n === 1 ? "1 seme" : `${n} semi`),
    moves: "Mosse",
    deal: "Distribuisci",
    dealBlocked: "Riempi tutte le colonne vuote prima di distribuire.",
    solved: "Spider risolto!",
    solvedBody: "Tutte e otto le sequenze sono complete. Un’altra ragnatela?",
    hop: {
      start: "Mettile in fila dal Re all’Asso!",
      run: ["Una sequenza completa! Via!", "Sequenza completata!"],
      stuck: "Mmh, prova a distribuire una nuova fila, oppure Annulla.",
    },
  },
  pl: {
    teach: {
      complete: "Pełny ciąg od Króla do Asa, więc znika ze stołu!",
      uncover:
        "Ten ruch odkryje zakrytą kartę. Odkrywanie kart to sposób, by znaleźć te, których potrzebujesz.",
      clear:
        "To opróżni całą kolumnę. Puste kolumny są na wagę złota: możesz tam położyć dowolną kartę lub ciąg.",
      suit: "Stosy w jednym kolorze da się później przenosić razem, więc układaj w jednym kolorze, kiedy tylko możesz.",
      build:
        "Połóż ciąg na karcie o jeden wyższej. Karta, na której leżał, będzie wolna.",
      empty:
        "Puste kolumny są na wagę złota: odłóż tam ten ciąg, żeby dostać się do karty pod spodem.",
      fill: "Nie rozdasz, gdy któraś kolumna jest pusta, więc najpierw połóż tam jakieś karty.",
      deal: "Nic sensownego już nie ruszysz, więc rozdaj nowy rząd.",
      stuck: "Brak dobrych ruchów. Użyj Cofnij i wybierz inną drogę.",
    },
    help: "Układaj malejąco od Króla do Asa. Ciągi w jednym kolorze przenosisz razem, a pełny ciąg jednego koloru znika ze stołu. Dotknij talii, żeby rozdać nowy rząd.",
    suits: (n) => (n === 1 ? "1 kolor" : `Kolory: ${n}`),
    moves: "Ruchy",
    deal: "Rozdaj",
    dealBlocked: "Zapełnij wszystkie puste kolumny przed rozdaniem.",
    solved: "Pająk rozwiązany!",
    solvedBody: "Wszystkie osiem ciągów gotowe. Jeszcze jedna sieć?",
    hop: {
      start: "Ułóż je od Króla do Asa!",
      run: ["Pełny ciąg! Znika!", "Ciąg gotowy!"],
      stuck: "Hmm, spróbuj rozdać nowy rząd albo użyj Cofnij.",
    },
  },
  nl: {
    teach: {
      complete: "Hiermee maak je een volledige rij van Koning tot Aas, dus die vliegt weg!",
      uncover:
        "Hiermee draai je een verborgen kaart om. Zo vind je de kaarten die je nodig hebt.",
      clear:
        "Hiermee maak je een hele kolom leeg. Lege kolommen zijn goud waard: daar kan elke kaart of rij heen.",
      suit: "Stapels van dezelfde kleur kun je straks samen verplaatsen, dus bouw in één kleur als het kan.",
      build:
        "Leg de rij op de kaart die één hoger is. Dan komt de kaart eronder vrij.",
      empty:
        "Lege kolommen zijn goud waard: zet deze rij daar neer om bij de kaart eronder te komen.",
      fill: "Je kunt niet delen zolang een kolom leeg is, dus leg eerst kaarten in die kolom.",
      deal: "Er zijn geen handige zetten meer, dus deel een nieuwe rij.",
      stuck: "Geen handige zetten meer. Probeer Ongedaan maken en kies een andere route.",
    },
    help: "Bouw af van Koning naar Aas. Rijen van dezelfde kleur verplaats je samen, en een volledige rij van één kleur verdwijnt van tafel. Tik op de stapel om een nieuwe rij te delen.",
    suits: (n) => (n === 1 ? "1 kleur" : `${n} kleuren`),
    moves: "Zetten",
    deal: "Delen",
    dealBlocked: "Vul eerst elke lege kolom voordat je deelt.",
    solved: "Spider opgelost!",
    solvedBody: "Alle acht rijen zijn compleet. Nog een web?",
    hop: {
      start: "Zet ze op volgorde van Koning tot Aas!",
      run: ["Een complete rij! Weg ermee!", "Rij compleet!"],
      stuck: "Hmm, deel een nieuwe rij, of maak een zet ongedaan.",
    },
  },
  sv: {
    teach: {
      complete: "Det här avslutar en hel följd från kung till ess, så den flyger iväg!",
      uncover:
        "Flyttar du det här vänds ett dolt kort upp. Det är så du hittar korten du behöver.",
      clear:
        "Det här tömmer en hel kolumn. Tomma kolumner är guld värda: vilket kort eller vilken följd som helst kan läggas dit.",
      suit: "Staplar i samma färg kan flyttas ihop senare, så bygg i en färg när du kan.",
      build:
        "Lägg följden på kortet som är ett steg högre. Då blir kortet den låg på fritt att använda.",
      empty:
        "Tomma kolumner är guld värda: parkera följden där så kommer du åt kortet under.",
      fill: "Du kan inte dela ut när en kolumn är tom, så lägg dit några kort först.",
      deal: "Inga bra drag kvar, så dela ut en ny rad.",
      stuck: "Inga användbara drag kvar. Prova Ångra och välj en annan väg.",
    },
    help: "Bygg nedåt från kung till ess. Följder i samma färg flyttas ihop, och en hel följd i en färg lämnar bordet. Tryck på leken för att dela ut en ny rad.",
    suits: (n) => (n === 1 ? "1 färg" : `${n} färger`),
    moves: "Drag",
    deal: "Dela ut",
    dealBlocked: "Fyll alla tomma kolumner innan du delar ut.",
    solved: "Harpan avklarad!",
    solvedBody: "Alla åtta följder är klara. Ännu ett nät?",
    hop: {
      start: "Ordna dem från kung till ess!",
      run: ["En hel följd! Iväg med den!", "Följden är klar!"],
      stuck: "Hmm, prova att dela ut en ny rad, eller Ångra.",
    },
  },
  ja: {
    teach: {
      complete: "キングからエースまでそろったので、飛んでいきます！",
      uncover:
        "これを動かすと、伏せたカードが現れます。カードをめくっていくのが、必要なカードを見つけるコツです。",
      clear:
        "これで1列がすべて空きます。空き列は宝物です。どんなカードや連も置けます。",
      suit: "同じスートの並びは、あとでまとめて動かせます。できるだけ同じスートでつなげましょう。",
      build:
        "連を1つ大きい数のカードの上に置きましょう。これで下にあったカードが使えるようになります。",
      empty:
        "空き列は宝物です。ここに連を置けば、下のカードに届きます。",
      fill: "空き列があるときはカードを配れません。先にカードを置いて埋めましょう。",
      deal: "使える手がもうないので、新しい列を配りましょう。",
      stuck: "役に立つ手がありません。「元に戻す」で別の道を試しましょう。",
    },
    help: "キングからエースへ順に並べます。同じスートの連はまとめて動かせ、1スート分そろうと場から消えます。山札をタップすると新しい列を配ります。",
    suits: (n) => (n === 1 ? "1スート" : `${n}スート`),
    moves: "手数",
    deal: "配る",
    dealBlocked: "配る前に、空き列をすべて埋めてください。",
    solved: "スパイダー完成！",
    solvedBody: "8つの連がすべてそろいました。もう一度遊びますか？",
    hop: {
      start: "キングからエースまで並べよう！",
      run: ["ひとそろい！飛んでいった！", "連が完成！"],
      stuck: "うーん、新しい列を配るか、元に戻してみよう。",
    },
  },
  ko: {
    teach: {
      complete: "킹부터 에이스까지 한 줄이 완성돼서 날아가요!",
      uncover:
        "이걸 옮기면 숨은 카드가 드러나요. 카드를 뒤집어야 필요한 카드를 찾을 수 있어요.",
      clear:
        "이렇게 하면 열 하나가 통째로 비어요. 빈 열은 보물이에요: 어떤 카드나 줄이든 놓을 수 있어요.",
      suit: "같은 무늬끼리 쌓으면 나중에 한꺼번에 옮길 수 있으니, 되도록 한 무늬로 쌓으세요.",
      build:
        "이 줄을 하나 더 높은 카드 위에 놓으세요. 그러면 원래 깔려 있던 카드를 쓸 수 있어요.",
      empty:
        "빈 열은 보물이에요: 이 줄을 거기에 옮겨서 아래 카드를 꺼내세요.",
      fill: "빈 열이 있으면 카드를 돌릴 수 없어요. 먼저 카드를 놓아 주세요.",
      deal: "쓸 만한 수가 없으니 새 줄을 돌리세요.",
      stuck: "도움이 되는 수가 없어요. 되돌리기로 다른 길을 찾아보세요.",
    },
    help: "킹부터 에이스까지 내림차순으로 쌓으세요. 같은 무늬 줄은 한꺼번에 옮길 수 있고, 한 무늬로 완성된 줄은 판에서 사라져요. 덱을 탭하면 새 줄을 돌려요.",
    suits: (n) => `${n}무늬`,
    moves: "이동",
    deal: "돌리기",
    dealBlocked: "카드를 돌리기 전에 빈 열을 모두 채우세요.",
    solved: "스파이더 카드놀이 완성!",
    solvedBody: "여덟 줄을 모두 완성했어요. 한 판 더 할까요?",
    hop: {
      start: "킹부터 에이스까지 줄 세워 봐!",
      run: ["한 줄 완성! 날아간다!", "줄 완성!"],
      stuck: "음, 새 줄을 돌리거나 되돌려 봐.",
    },
  },
};
