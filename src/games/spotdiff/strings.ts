import type { Locale } from "@/lib/i18n";

export type SpotStrings = {
  title: string;
  help: string;
  /** "Level 4" on the start card, the bar and the end card. */
  level: (n: number) => string;
  /** Under each difficulty tile: how many differences. */
  count: (n: number) => string;
  found: string;
  time: string;
  misses: string;
  best: string;
  dailySub: string;
  onlineSub: string;
  lookLabel: string;
  /** Screen-reader names of the two pictures. */
  pic: [string, string];
  /** Floats where a wrong tap landed. */
  penalty: string;
  win: string;
  endBody: (misses: number) => string;
  next: string;
  again: string;
  hop: { start: string; nice: string[]; miss: string[]; last: string };
  /** Teach me: which part of the picture to look at. */
  teach: (area: string) => string;
  areas: string[];
  race: { intro: string; help: string; got: (name: string) => string; mine: string; wait: string };
};

const en: SpotStrings = {
  title: "Spot the Difference",
  help: "Two pictures, almost the same. Tap each difference on either picture. A wrong tap adds 5 seconds to your time.",
  level: (n) => `Level ${n}`,
  count: (n) => `${n} differences`,
  found: "Found",
  time: "Time",
  misses: "Misses",
  best: "Best",
  dailySub: "Same picture for everyone · one try",
  onlineSub: "2–4 players on one picture · first tap wins it",
  lookLabel: "Look",
  pic: ["Picture 1", "Picture 2"],
  penalty: "+5 s",
  win: "All found!",
  endBody: (m) => (m === 0 ? "Not a single wrong tap. Sharp eyes!" : `${m} wrong ${m === 1 ? "tap" : "taps"} on the way.`),
  next: "Next level",
  again: "Play again",
  hop: {
    start: "Find what changed between the two pictures!",
    nice: ["Got it!", "Sharp eyes!", "There it is!", "Nice spot!"],
    miss: ["Nope, that one's the same.", "Not there!", "Look again…"],
    last: "Just one left!",
  },
  teach: (area) => `Look ${area}. Compare it one thing at a time: colour, size, how many, which way it faces.`,
  areas: ["at the top left", "at the top", "at the top right", "on the left", "in the middle", "on the right", "at the bottom left", "at the bottom", "at the bottom right"],
  race: {
    intro: "Same picture for everyone. Tap a difference first to win it!",
    help: "Everyone at the table sees the same two pictures. Tap a difference before anyone else does to win it. A wrong tap freezes you for 2 seconds. Most differences wins.",
    got: (name) => `${name} found one!`,
    mine: "Yours!",
    wait: "Frozen for a moment…",
  },
};

const es: SpotStrings = {
  title: "Encuentra las diferencias",
  help: "Dos imágenes casi iguales. Toca cada diferencia en cualquiera de las dos. Un toque equivocado suma 5 segundos a tu tiempo.",
  level: (n) => `Nivel ${n}`,
  count: (n) => `${n} diferencias`,
  found: "Halladas",
  time: "Tiempo",
  misses: "Fallos",
  best: "Récord",
  dailySub: "La misma imagen para todos · un intento",
  onlineSub: "De 2 a 4 jugadores en una imagen · quien toca primero se la lleva",
  lookLabel: "Estilo",
  pic: ["Imagen 1", "Imagen 2"],
  penalty: "+5 s",
  win: "¡Todas encontradas!",
  endBody: (m) => (m === 0 ? "Ni un solo toque equivocado. ¡Qué vista!" : `${m} ${m === 1 ? "toque equivocado" : "toques equivocados"} por el camino.`),
  next: "Siguiente nivel",
  again: "Jugar otra vez",
  hop: {
    start: "¡Busca lo que cambia entre las dos imágenes!",
    nice: ["¡Ahí está!", "¡Buena vista!", "¡Encontrada!", "¡Bien visto!"],
    miss: ["No, eso es igual.", "¡Ahí no!", "Mira otra vez…"],
    last: "¡Solo queda una!",
  },
  teach: (area) => `Mira ${area}. Compara cosa por cosa: color, tamaño, cuántas hay y hacia dónde miran.`,
  areas: ["arriba a la izquierda", "arriba", "arriba a la derecha", "a la izquierda", "en el centro", "a la derecha", "abajo a la izquierda", "abajo", "abajo a la derecha"],
  race: {
    intro: "La misma imagen para todos. ¡Toca primero una diferencia para llevártela!",
    help: "Todos en la mesa ven las mismas dos imágenes. Toca una diferencia antes que nadie para llevártela. Un toque equivocado te congela 2 segundos. Gana quien encuentre más.",
    got: (name) => `¡${name} encontró una!`,
    mine: "¡Tuya!",
    wait: "Congelado un momento…",
  },
};

const pt: SpotStrings = {
  title: "Jogo dos 7 Erros",
  help: "Duas imagens quase iguais. Toque em cada diferença em qualquer uma delas. Um toque errado soma 5 segundos ao seu tempo.",
  level: (n) => `Nível ${n}`,
  count: (n) => `${n} diferenças`,
  found: "Achadas",
  time: "Tempo",
  misses: "Erros",
  best: "Recorde",
  dailySub: "A mesma imagem para todos · uma tentativa",
  onlineSub: "De 2 a 4 jogadores na mesma imagem · quem toca primeiro leva",
  lookLabel: "Visual",
  pic: ["Imagem 1", "Imagem 2"],
  penalty: "+5 s",
  win: "Achou todas!",
  endBody: (m) => (m === 0 ? "Nenhum toque errado. Que olho!" : `${m} ${m === 1 ? "toque errado" : "toques errados"} no caminho.`),
  next: "Próximo nível",
  again: "Jogar de novo",
  hop: {
    start: "Ache o que mudou entre as duas imagens!",
    nice: ["Achou!", "Que olho!", "Ali está!", "Boa!"],
    miss: ["Não, isso é igual.", "Aí não!", "Olhe de novo…"],
    last: "Só falta uma!",
  },
  teach: (area) => `Olhe ${area}. Compare uma coisa de cada vez: cor, tamanho, quantidade e para onde está virada.`,
  areas: ["no alto à esquerda", "no alto", "no alto à direita", "à esquerda", "no meio", "à direita", "embaixo à esquerda", "embaixo", "embaixo à direita"],
  race: {
    intro: "A mesma imagem para todos. Toque primeiro numa diferença para levá-la!",
    help: "Todos na mesa veem as mesmas duas imagens. Toque numa diferença antes dos outros para levá-la. Um toque errado congela você por 2 segundos. Quem achar mais vence.",
    got: (name) => `${name} achou uma!`,
    mine: "Sua!",
    wait: "Congelado por um instante…",
  },
};

const tr: SpotStrings = {
  title: "Farkı Bul",
  help: "Neredeyse aynı iki resim. Her farka iki resimden birinde dokun. Yanlış dokunuş süreye 5 saniye ekler.",
  level: (n) => `Seviye ${n}`,
  count: (n) => `${n} fark`,
  found: "Bulunan",
  time: "Süre",
  misses: "Hata",
  best: "En iyi",
  dailySub: "Herkese aynı resim · tek deneme",
  onlineSub: "Tek resimde 2–4 oyuncu · ilk dokunan alır",
  lookLabel: "Görünüm",
  pic: ["Resim 1", "Resim 2"],
  penalty: "+5 sn",
  win: "Hepsini buldun!",
  endBody: (m) => (m === 0 ? "Hiç yanlış dokunuş yok. Keskin göz!" : `Yol boyunca ${m} yanlış dokunuş.`),
  next: "Sonraki seviye",
  again: "Tekrar oyna",
  hop: {
    start: "İki resim arasında neyin değiştiğini bul!",
    nice: ["Buldun!", "Keskin göz!", "İşte orada!", "Güzel yakaladın!"],
    miss: ["Hayır, orası aynı.", "Orada değil!", "Bir daha bak…"],
    last: "Sadece bir tane kaldı!",
  },
  teach: (area) => `${area} bak. Tek tek karşılaştır: renk, boyut, kaç tane olduğu, hangi yöne baktığı.`,
  areas: ["Sol üste", "Üste", "Sağ üste", "Sola", "Ortaya", "Sağa", "Sol alta", "Alta", "Sağ alta"],
  race: {
    intro: "Herkese aynı resim. Bir farka ilk dokunan onu kazanır!",
    help: "Masadaki herkes aynı iki resmi görür. Bir farka herkesten önce dokunursan o senin. Yanlış dokunuş seni 2 saniye dondurur. En çok farkı bulan kazanır.",
    got: (name) => `${name} bir tane buldu!`,
    mine: "Senin!",
    wait: "Bir an dondun…",
  },
};

const fr: SpotStrings = {
  title: "Jeu des différences",
  help: "Deux images presque identiques. Touche chaque différence sur l'une ou l'autre. Une touche ratée ajoute 5 secondes à ton temps.",
  level: (n) => `Niveau ${n}`,
  count: (n) => `${n} différences`,
  found: "Trouvées",
  time: "Temps",
  misses: "Ratés",
  best: "Record",
  dailySub: "La même image pour tous · un seul essai",
  onlineSub: "2 à 4 joueurs sur une image · le premier qui touche la gagne",
  lookLabel: "Style",
  pic: ["Image 1", "Image 2"],
  penalty: "+5 s",
  win: "Tout trouvé !",
  endBody: (m) => (m === 0 ? "Pas une seule touche ratée. Quel œil !" : `${m} ${m === 1 ? "touche ratée" : "touches ratées"} en chemin.`),
  next: "Niveau suivant",
  again: "Rejouer",
  hop: {
    start: "Trouve ce qui change entre les deux images !",
    nice: ["Trouvé !", "Quel œil !", "La voilà !", "Bien vu !"],
    miss: ["Non, ça c'est pareil.", "Pas là !", "Regarde encore…"],
    last: "Plus qu'une !",
  },
  teach: (area) => `Regarde ${area}. Compare un détail à la fois : couleur, taille, combien, de quel côté ça regarde.`,
  areas: ["en haut à gauche", "en haut", "en haut à droite", "à gauche", "au milieu", "à droite", "en bas à gauche", "en bas", "en bas à droite"],
  race: {
    intro: "La même image pour tous. Touche une différence en premier pour la gagner !",
    help: "Tout le monde à la table voit les deux mêmes images. Touche une différence avant les autres pour la gagner. Une touche ratée te gèle 2 secondes. Celui qui en trouve le plus gagne.",
    got: (name) => `${name} en a trouvé une !`,
    mine: "À toi !",
    wait: "Gelé un instant…",
  },
};

const de: SpotStrings = {
  title: "Suchbilder",
  help: "Zwei fast gleiche Bilder. Tippe jeden Unterschied auf einem der beiden an. Ein falscher Tipp kostet 5 Sekunden.",
  level: (n) => `Level ${n}`,
  count: (n) => `${n} Fehler`,
  found: "Gefunden",
  time: "Zeit",
  misses: "Daneben",
  best: "Bestzeit",
  dailySub: "Dasselbe Bild für alle · ein Versuch",
  onlineSub: "2–4 Spieler auf einem Bild · wer zuerst tippt, bekommt ihn",
  lookLabel: "Look",
  pic: ["Bild 1", "Bild 2"],
  penalty: "+5 s",
  win: "Alle gefunden!",
  endBody: (m) => (m === 0 ? "Kein einziger falscher Tipp. Adlerauge!" : `${m} falsche${m === 1 ? "r Tipp" : " Tipps"} unterwegs.`),
  next: "Nächstes Level",
  again: "Nochmal",
  hop: {
    start: "Finde, was sich zwischen den Bildern verändert hat!",
    nice: ["Gefunden!", "Adlerauge!", "Da ist er!", "Gut gesehen!"],
    miss: ["Nein, das ist gleich.", "Da nicht!", "Schau nochmal…"],
    last: "Nur noch einer!",
  },
  teach: (area) => `Schau ${area}. Vergleiche Stück für Stück: Farbe, Größe, wie viele, wohin es schaut.`,
  areas: ["oben links", "oben", "oben rechts", "links", "in der Mitte", "rechts", "unten links", "unten", "unten rechts"],
  race: {
    intro: "Dasselbe Bild für alle. Wer einen Fehler zuerst antippt, bekommt ihn!",
    help: "Alle am Tisch sehen dieselben zwei Bilder. Tippe einen Unterschied vor den anderen an, dann gehört er dir. Ein falscher Tipp friert dich 2 Sekunden ein. Wer die meisten findet, gewinnt.",
    got: (name) => `${name} hat einen gefunden!`,
    mine: "Deiner!",
    wait: "Kurz eingefroren…",
  },
};

const pl: SpotStrings = {
  title: "Znajdź różnice",
  help: "Dwa prawie identyczne obrazki. Dotknij każdej różnicy na którymkolwiek z nich. Błędne dotknięcie dodaje 5 sekund do czasu.",
  level: (n) => `Poziom ${n}`,
  count: (n) => `${n} różnic`,
  found: "Znalezione",
  time: "Czas",
  misses: "Pudła",
  best: "Rekord",
  dailySub: "Ten sam obrazek dla wszystkich · jedna próba",
  onlineSub: "2–4 graczy na jednym obrazku · kto pierwszy dotknie, ten ma",
  lookLabel: "Wygląd",
  pic: ["Obrazek 1", "Obrazek 2"],
  penalty: "+5 s",
  win: "Wszystkie znalezione!",
  endBody: (m) => (m === 0 ? "Ani jednego pudła. Sokole oko!" : `Pudła po drodze: ${m}.`),
  next: "Następny poziom",
  again: "Zagraj jeszcze raz",
  hop: {
    start: "Znajdź, co się zmieniło między obrazkami!",
    nice: ["Jest!", "Sokole oko!", "Tam jest!", "Dobrze wypatrzone!"],
    miss: ["Nie, to jest takie samo.", "Nie tam!", "Popatrz jeszcze raz…"],
    last: "Została tylko jedna!",
  },
  teach: (area) => `Popatrz ${area}. Porównuj po kolei: kolor, rozmiar, ile ich jest, w którą stronę patrzą.`,
  areas: ["w lewy górny róg", "na górę", "w prawy górny róg", "w lewo", "na środek", "w prawo", "w lewy dolny róg", "na dół", "w prawy dolny róg"],
  race: {
    intro: "Ten sam obrazek dla wszystkich. Kto pierwszy dotknie różnicy, ten ją zdobywa!",
    help: "Wszyscy przy stole widzą te same dwa obrazki. Dotknij różnicy przed innymi, a będzie twoja. Błędne dotknięcie zamraża cię na 2 sekundy. Wygrywa ten, kto znajdzie najwięcej.",
    got: (name) => `${name}: jedna znaleziona!`,
    mine: "Twoja!",
    wait: "Chwila zamrożenia…",
  },
};

const it: SpotStrings = {
  title: "Trova le differenze",
  help: "Due immagini quasi uguali. Tocca ogni differenza su una delle due. Un tocco sbagliato aggiunge 5 secondi al tuo tempo.",
  level: (n) => `Livello ${n}`,
  count: (n) => `${n} differenze`,
  found: "Trovate",
  time: "Tempo",
  misses: "Errori",
  best: "Record",
  dailySub: "La stessa immagine per tutti · un tentativo",
  onlineSub: "Da 2 a 4 giocatori su un'immagine · chi tocca per primo la prende",
  lookLabel: "Stile",
  pic: ["Immagine 1", "Immagine 2"],
  penalty: "+5 s",
  win: "Trovate tutte!",
  endBody: (m) => (m === 0 ? "Neanche un tocco sbagliato. Che occhio!" : `${m} ${m === 1 ? "tocco sbagliato" : "tocchi sbagliati"} lungo la strada.`),
  next: "Livello successivo",
  again: "Gioca ancora",
  hop: {
    start: "Trova cosa cambia tra le due immagini!",
    nice: ["Trovata!", "Che occhio!", "Eccola!", "Ben vista!"],
    miss: ["No, quello è uguale.", "Non lì!", "Guarda di nuovo…"],
    last: "Ne manca solo una!",
  },
  teach: (area) => `Guarda ${area}. Confronta una cosa alla volta: colore, grandezza, quante sono, da che parte guardano.`,
  areas: ["in alto a sinistra", "in alto", "in alto a destra", "a sinistra", "al centro", "a destra", "in basso a sinistra", "in basso", "in basso a destra"],
  race: {
    intro: "La stessa immagine per tutti. Tocca per primo una differenza per prenderla!",
    help: "Tutti al tavolo vedono le stesse due immagini. Tocca una differenza prima degli altri per prenderla. Un tocco sbagliato ti blocca per 2 secondi. Vince chi ne trova di più.",
    got: (name) => `${name} ne ha trovata una!`,
    mine: "Tua!",
    wait: "Bloccato per un attimo…",
  },
};

const nl: SpotStrings = {
  title: "Zoek de verschillen",
  help: "Twee bijna gelijke plaatjes. Tik elk verschil aan op een van de twee. Een verkeerde tik telt 5 seconden bij je tijd op.",
  level: (n) => `Level ${n}`,
  count: (n) => `${n} verschillen`,
  found: "Gevonden",
  time: "Tijd",
  misses: "Mis",
  best: "Beste",
  dailySub: "Hetzelfde plaatje voor iedereen · één poging",
  onlineSub: "2–4 spelers op één plaatje · wie het eerst tikt, krijgt het",
  lookLabel: "Look",
  pic: ["Plaatje 1", "Plaatje 2"],
  penalty: "+5 s",
  win: "Alles gevonden!",
  endBody: (m) => (m === 0 ? "Geen enkele verkeerde tik. Scherp gezien!" : `${m} verkeerde ${m === 1 ? "tik" : "tikken"} onderweg.`),
  next: "Volgend level",
  again: "Nog een keer",
  hop: {
    start: "Zoek wat er anders is tussen de twee plaatjes!",
    nice: ["Gevonden!", "Scherp!", "Daar is het!", "Goed gezien!"],
    miss: ["Nee, dat is hetzelfde.", "Daar niet!", "Kijk nog eens…"],
    last: "Nog maar één!",
  },
  teach: (area) => `Kijk ${area}. Vergelijk één ding tegelijk: kleur, grootte, hoeveel, welke kant het op kijkt.`,
  areas: ["linksboven", "bovenaan", "rechtsboven", "links", "in het midden", "rechts", "linksonder", "onderaan", "rechtsonder"],
  race: {
    intro: "Hetzelfde plaatje voor iedereen. Tik als eerste een verschil aan om het te winnen!",
    help: "Iedereen aan tafel ziet dezelfde twee plaatjes. Tik een verschil aan vóór de anderen en het is van jou. Een verkeerde tik bevriest je 2 seconden. Wie de meeste vindt, wint.",
    got: (name) => `${name} heeft er een gevonden!`,
    mine: "Van jou!",
    wait: "Even bevroren…",
  },
};

const sv: SpotStrings = {
  title: "Hitta felen",
  help: "Två nästan likadana bilder. Tryck på varje skillnad på någon av dem. Ett fel tryck lägger 5 sekunder på din tid.",
  level: (n) => `Nivå ${n}`,
  count: (n) => `${n} fel`,
  found: "Hittade",
  time: "Tid",
  misses: "Miss",
  best: "Bäst",
  dailySub: "Samma bild för alla · ett försök",
  onlineSub: "2–4 spelare på en bild · den som trycker först tar den",
  lookLabel: "Utseende",
  pic: ["Bild 1", "Bild 2"],
  penalty: "+5 s",
  win: "Alla hittade!",
  endBody: (m) => (m === 0 ? "Inte ett enda fel tryck. Skarpa ögon!" : `${m} fel ${m === 1 ? "tryck" : "tryck"} på vägen.`),
  next: "Nästa nivå",
  again: "Spela igen",
  hop: {
    start: "Hitta det som skiljer bilderna åt!",
    nice: ["Där!", "Skarpa ögon!", "Där är den!", "Bra sett!"],
    miss: ["Nej, det är likadant.", "Inte där!", "Titta igen…"],
    last: "Bara en kvar!",
  },
  teach: (area) => `Titta ${area}. Jämför en sak i taget: färg, storlek, hur många, åt vilket håll.`,
  areas: ["uppe till vänster", "upptill", "uppe till höger", "till vänster", "i mitten", "till höger", "nere till vänster", "nertill", "nere till höger"],
  race: {
    intro: "Samma bild för alla. Tryck först på en skillnad för att ta den!",
    help: "Alla vid bordet ser samma två bilder. Tryck på en skillnad före de andra så är den din. Ett fel tryck fryser dig i 2 sekunder. Den som hittar flest vinner.",
    got: (name) => `${name} hittade en!`,
    mine: "Din!",
    wait: "Fryst en stund…",
  },
};

const ja: SpotStrings = {
  title: "間違い探し",
  help: "ほとんど同じ2枚の絵です。違うところを、どちらかの絵でタップします。まちがえてタップすると、タイムに5秒たされます。",
  level: (n) => `レベル${n}`,
  count: (n) => `間違い${n}個`,
  found: "発見",
  time: "タイム",
  misses: "ミス",
  best: "ベスト",
  dailySub: "みんな同じ絵・1日1回",
  onlineSub: "2〜4人で1枚の絵・先にタップした人のもの",
  lookLabel: "見た目",
  pic: ["絵1", "絵2"],
  penalty: "+5秒",
  win: "全部見つけた！",
  endBody: (m) => (m === 0 ? "ミスなしです。するどい目ですね！" : `ミスは${m}回でした。`),
  next: "次のレベル",
  again: "もう一回",
  hop: {
    start: "2枚の絵で違うところを探そう！",
    nice: ["見つけた！", "するどい！", "そこだ！", "ナイス！"],
    miss: ["そこは同じだよ。", "そこじゃない！", "もう一回よく見て…"],
    last: "あと1つ！",
  },
  teach: (area) => `${area}を見てみよう。色、大きさ、数、向きをひとつずつくらべてね。`,
  areas: ["左上", "上のほう", "右上", "左のほう", "まん中", "右のほう", "左下", "下のほう", "右下"],
  race: {
    intro: "みんな同じ絵です。先に違いをタップした人のもの！",
    help: "テーブルのみんなが同じ2枚の絵を見ます。違いをだれよりも先にタップすると、その違いはあなたのものです。まちがえてタップすると2秒動けません。いちばん多く見つけた人の勝ちです。",
    got: (name) => `${name}が1つ見つけました！`,
    mine: "ゲット！",
    wait: "少しのあいだ動けません…",
  },
};

const ko: SpotStrings = {
  title: "틀린그림찾기",
  help: "거의 똑같은 그림 두 장이에요. 다른 곳을 두 그림 중 아무 데서나 눌러요. 잘못 누르면 기록에 5초가 더해져요.",
  level: (n) => `레벨 ${n}`,
  count: (n) => `틀린 곳 ${n}개`,
  found: "찾음",
  time: "시간",
  misses: "실수",
  best: "최고",
  dailySub: "모두 같은 그림 · 하루 한 번",
  onlineSub: "2~4명이 한 그림에서 · 먼저 누른 사람이 가져가요",
  lookLabel: "테마",
  pic: ["그림 1", "그림 2"],
  penalty: "+5초",
  win: "모두 찾았어요!",
  endBody: (m) => (m === 0 ? "한 번도 안 틀렸어요. 눈썰미 최고!" : `실수는 ${m}번이었어요.`),
  next: "다음 레벨",
  again: "다시 하기",
  hop: {
    start: "두 그림에서 달라진 곳을 찾아봐!",
    nice: ["찾았다!", "눈썰미 좋네!", "거기 있네!", "좋아!"],
    miss: ["거긴 똑같아.", "거기 아니야!", "다시 잘 봐…"],
    last: "하나만 남았어!",
  },
  teach: (area) => `${area} 부분을 봐. 색, 크기, 개수, 방향을 하나씩 비교해 봐.`,
  areas: ["왼쪽 위", "위쪽", "오른쪽 위", "왼쪽", "가운데", "오른쪽", "왼쪽 아래", "아래쪽", "오른쪽 아래"],
  race: {
    intro: "모두 같은 그림이에요. 틀린 곳을 먼저 누르면 가져가요!",
    help: "테이블의 모두가 같은 그림 두 장을 봐요. 다른 사람보다 먼저 틀린 곳을 누르면 내 것이 돼요. 잘못 누르면 2초 동안 멈춰요. 가장 많이 찾은 사람이 이겨요.",
    got: (name) => `${name} 님이 하나 찾았어요!`,
    mine: "내 거!",
    wait: "잠깐 멈췄어요…",
  },
};

export const spotStrings: Record<Locale, SpotStrings> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };
