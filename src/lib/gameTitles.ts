import type { Locale } from "./i18n";
import { fitDescription } from "./fitText";

/**
 * Search titles and meta descriptions for game pages that need more than the default
 * (`<name> | GameLake` and the blurb): the games people search to play online with friends,
 * in the languages where Ahrefs shows that demand. Titles are the part before " | GameLake"
 * (49 characters or fewer, so the whole <title> stays within 60); descriptions 155 or fewer.
 * Trademarks never appear here (CLAUDE.md rule 7).
 */
export const gameSeo: Record<string, Partial<Record<Locale, { title: string; description: string }>>> = {
  nonograms: {
    de: {
      title: "Nonogramm kostenlos online lösen",
      description: "Nonogramm kostenlos online: färbe Felder nach den Zahlen am Rand, bis ein Bild entsteht. Leicht, Mittel, Schwer und jeden Tag ein neues Rätsel.",
    },
    es: {
      title: "Nonogramas gratis online: puzles de lógica",
      description: "Nonogramas gratis online: pinta casillas según los números de los bordes hasta descubrir el dibujo. Fácil, Medio, Difícil y un nonograma diario.",
    },
    it: {
      title: "Nonogram gratis online: puzzle di logica",
      description: "Nonogram gratis online: colora le caselle seguendo i numeri ai bordi fino a scoprire il disegno. Facile, Medio, Difficile e un puzzle al giorno.",
    },
  },
  freecell: {
    pt: {
      title: "FreeCell online grátis: paciência clássica",
      description: "FreeCell online grátis: a paciência em que quase toda partida tem solução. Quatro células livres, desfazer e dicas, sem baixar nada.",
    },
  },
  solitaire: {
    tr: {
      title: "Solitaire Oyna: Ücretsiz Online Kart Oyunu",
      description: "Solitaire oyna, ücretsiz ve indirmeden: klasik Klondike, 1 veya 3 kart çekme, sınırsız geri alma ve ipucu. Her gün yeni bir dağıtım.",
    },
    pt: {
      title: "Paciência: jogar paciência online grátis",
      description: "Jogar paciência online grátis: Klondike clássico, virar 1 ou 3 cartas, desfazer à vontade e dicas. Uma nova distribuição todo dia, sem baixar.",
    },
  },
  sudoku: {
    it: {
      title: "Sudoku online gratis: gioca nel browser",
      description: "Sudoku online gratis: Facile, Medio e Difficile, un sudoku nuovo ogni giorno, note e suggerimenti. Gioca nel browser senza scaricare nulla.",
    },
    pl: {
      title: "Sudoku za darmo online bez pobierania",
      description: "Sudoku za darmo online: poziomy łatwy, średni i trudny, codziennie nowe sudoku, notatki i podpowiedzi. Graj w przeglądarce bez pobierania.",
    },
    tr: {
      title: "Sudoku Oyna: Ücretsiz Online Sudoku",
      description: "Sudoku oyna, ücretsiz ve indirmeden: Kolay, Orta ve Zor bulmacalar, her gün yeni bir sudoku, not alma ve ipucu.",
    },
    es: {
      title: "Sudoku gratis online: juega sin descargar",
      description: "Sudoku gratis online: Fácil, Medio y Difícil, un sudoku nuevo cada día, notas y pistas. Juega en el navegador sin descargar nada.",
    },
    pt: {
      title: "Sudoku online grátis: jogue no navegador",
      description: "Sudoku online grátis: Fácil, Médio e Difícil, um sudoku novo todo dia, anotações e dicas. Jogue no navegador sem baixar nada.",
    },
  },
  jigsaw: {
    it: {
      title: "Puzzle online gratis: componi le immagini",
      description: "Puzzle online gratis nel browser: da 16 a 64 pezzi, un puzzle nuovo ogni giorno e la sfida con un amico. Niente download né registrazione.",
    },
    es: {
      title: "Puzzle online gratis: rompecabezas",
      description: "Puzzles online gratis en el navegador: de 16 a 64 piezas, un rompecabezas nuevo cada día y reto contra un amigo. Sin descargar nada.",
    },
    pt: {
      title: "Quebra-cabeça online grátis: monte puzzles",
      description: "Quebra-cabeça online grátis: monte puzzles de 16 a 64 peças no navegador, com quebra-cabeça do dia e desafio contra um amigo. Sem baixar nada.",
    },
    pl: {
      title: "Puzzle online za darmo: układaj obrazki",
      description: "Puzzle online za darmo w przeglądarce: od 16 do 64 elementów, codzienna układanka i wyzwanie ze znajomym. Bez pobierania i rejestracji.",
    },
  },
  mahjong: {
    pl: {
      title: "Mahjong za darmo: gra mahjong online",
      description: "Mahjong online za darmo: łącz pary wolnych kamieni i oczyść planszę. Poziomy od łatwego do trudnego, codzienna plansza i podpowiedzi, bez pobierania.",
    },
    tr: {
      title: "Mahjong Oyna: Ücretsiz Online Mahjong",
      description: "Mahjong oyna, ücretsiz ve indirmeden: serbest taşları eşleştir, tahtayı temizle. Kolay, Orta, Zor, günlük tahta ve ipuçları.",
    },
  },
  spider: {
    es: {
      title: "Solitario Spider gratis: juega online",
      description: "Juega al Solitario Spider gratis en el navegador: 1, 2 o 4 palos, deshacer sin límite y pistas. Sin descargar ni registrarte.",
    },
  },
  starbattle: {
    en: {
      title: "Star Battle: Free Daily Logic Puzzle Online",
      description: "Play Star Battle free: one star per row, column and colour, never touching. Easy, Medium, Hard and a new daily logic puzzle, solvable without guessing.",
    },
    es: {
      title: "Star Battle: juego de lógica diario gratis",
      description: "Juega gratis a Star Battle: una estrella por fila, columna y color, sin tocarse. Fácil, Medio, Difícil y un juego de lógica nuevo cada día.",
    },
    pt: {
      title: "Star Battle: jogo de lógica diário grátis",
      description: "Jogue Star Battle grátis: uma estrela por linha, coluna e cor, sem se tocarem. Fácil, Médio, Difícil e um jogo de lógica novo todo dia.",
    },
    tr: {
      title: "Star Battle: ücretsiz günlük zeka oyunu",
      description: "Star Battle'ı ücretsiz oyna: her satır, sütun ve renkte bir yıldız, hiçbiri değmeden. Kolay, Orta, Zor ve her gün yeni bir zeka oyunu.",
    },
    fr: {
      title: "Star Battle : jeu de logique quotidien gratuit",
      description: "Jouez à Star Battle gratuitement : une étoile par ligne, colonne et couleur, sans contact. Facile, Moyen, Difficile et une grille logique chaque jour.",
    },
    de: {
      title: "Star Battle: tägliches Logikrätsel kostenlos",
      description: "Spiel Star Battle kostenlos: ein Stern pro Zeile, Spalte und Farbe, ohne Berührung. Leicht, Mittel, Schwer und jeden Tag ein neues Logikrätsel.",
    },
    it: {
      title: "Star Battle: gioco di logica del giorno gratis",
      description: "Gioca gratis a Star Battle: una stella per riga, colonna e colore, senza toccarsi. Facile, Medio, Difficile e un gioco di logica nuovo ogni giorno.",
    },
    pl: {
      title: "Star Battle: darmowa gra logiczna dnia",
      description: "Graj w Star Battle za darmo: jedna gwiazda w wierszu, kolumnie i kolorze, bez stykania. Łatwy, Średni, Trudny i codziennie nowa gra logiczna.",
    },
    nl: {
      title: "Star Battle: gratis logische puzzel van de dag",
      description: "Speel Star Battle gratis: één ster per rij, kolom en kleur, zonder elkaar te raken. Makkelijk, Gemiddeld, Moeilijk en elke dag een nieuwe puzzel.",
    },
    sv: {
      title: "Star Battle: gratis dagligt logikpussel",
      description: "Spela Star Battle gratis: en stjärna per rad, kolumn och färg, utan att röra varandra. Lätt, Medel, Svår och ett nytt logikpussel varje dag.",
    },
    ja: {
      title: "スターバトル｜無料の毎日ロジックパズル",
      description: "スターバトルを無料で。行・列・色ごとに星を1つ、隣り合わないように置くロジックパズル。3つのレベルと毎日の新しいパズル。",
    },
    ko: {
      title: "스타배틀: 무료 데일리 논리 퍼즐",
      description: "스타배틀을 무료로: 가로줄, 세로줄, 색 구역마다 별 하나, 별끼리는 닿지 않아요. 쉬움, 보통, 어려움과 매일 새 논리 퍼즐. 추측 없이 풀 수 있어요.",
    },
  },
  wordhive: {
    en: {
      title: "Word Hive: Free Daily Spelling Bee Word Game",
      description: "Play Word Hive free: make words from seven letters, always using the centre one. A spelling bee style word game with a new daily hive and free practice.",
    },
    es: {
      title: "Colmena de palabras: Spelling Bee en español",
      description: "Juega gratis: forma palabras con siete letras usando siempre la del centro. Un juego de palabras tipo spelling bee con colmena diaria y práctica libre.",
    },
    pt: {
      title: "Colmeia de Palavras: jogo de palavras grátis",
      description: "Jogue grátis: forme palavras com sete letras usando sempre a do centro. Um jogo de palavras com colmeia do dia e treino à vontade, no celular ou no PC.",
    },
    tr: {
      title: "Kelime Türetme: ücretsiz kelime oyunu",
      description: "Kelime türetme oyununu ücretsiz oyna: yedi harften, ortadaki harfi kullanarak kelimeler türet. Her gün yeni bir kovan ve sınırsız pratik.",
    },
    fr: {
      title: "Ruche de mots : jeu de lettres gratuit",
      description: "Jouez gratuitement : formez des mots avec sept lettres en utilisant toujours celle du centre. Un jeu de lettres avec une ruche du jour.",
    },
    de: {
      title: "Buchstabenwabe: Spelling Bee auf Deutsch",
      description: "Spiel kostenlos: Bilde Wörter aus sieben Buchstaben, immer mit dem in der Mitte. Ein Wortspiel wie Spelling Bee, mit Wabe des Tages und freiem Training.",
    },
    it: {
      title: "Alveare di parole: Spelling Bee in italiano",
      description: "Gioca gratis: forma parole con sette lettere usando sempre quella al centro. Un gioco di parole tipo spelling bee con alveare del giorno e allenamento.",
    },
    pl: {
      title: "Słowa z liter: darmowa gra w słowa online",
      description: "Układaj słowa z liter za darmo: siedem liter, zawsze z tą ze środka. Gra w słowa z codziennym ulem i nieograniczonym treningiem.",
    },
    nl: {
      title: "Woordenkorf: woorden maken van letters",
      description: "Speel gratis: maak woorden van zeven letters, altijd met de middelste. Een woordspel zoals spelling bee, met een korf van de dag en oefenen zonder limiet.",
    },
    sv: {
      title: "Ordkupan: gratis ordspel med sju bokstäver",
      description: "Spela gratis: bilda ord av sju bokstäver, alltid med den i mitten. Ett ordspel som spelling bee, med dagens kupa och obegränsad övning.",
    },
    ja: {
      title: "ことばハニカム｜無料のことばパズル",
      description: "7つのかなで、まん中のかなを使ってことばを作る無料のことばパズル。毎日の新しいハニカムと、好きなだけ遊べる練習モード。",
    },
    ko: {
      title: "워드 하이브: 무료 데일리 단어 게임",
      description: "워드 하이브를 무료로: 일곱 글자로 단어를 만들고 가운데 글자는 꼭 넣으세요. 매일 새 벌집과 자유 연습이 있는 단어 게임이에요.",
    },
  },
  tangram: {
    en: {
      title: "Tangram Puzzle: Play Tangram Online Free",
      description: "Play tangram online free: fill each shape with the seven classic pieces. Hundreds of tangram puzzles, three levels and a new daily tangram. No download.",
    },
    es: {
      title: "Tangram online gratis: juego de tangram",
      description: "Juega al tangram online gratis: llena cada figura con las siete piezas clásicas. Cientos de figuras, tres niveles y un tangram nuevo cada día.",
    },
    pt: {
      title: "Tangram online grátis: jogo do tangram",
      description: "Jogue tangram online grátis: preencha cada figura com as sete peças clássicas. Centenas de figuras, três níveis e um tangram novo todo dia.",
    },
    tr: {
      title: "Tangram oyunu: ücretsiz online tangram",
      description: "Tangram oyununu ücretsiz oyna: her şekli yedi klasik parçayla doldur. Yüzlerce şekil, üç seviye ve her gün yeni bir tangram.",
    },
    fr: {
      title: "Tangram en ligne gratuit : jeu de tangram",
      description: "Jouez au tangram en ligne gratuitement : remplissez chaque forme avec les sept pièces classiques. Des centaines de formes et un tangram du jour.",
    },
    de: {
      title: "Tangram online spielen: kostenloses Tangram",
      description: "Tangram kostenlos online spielen: Füll jede Form mit den sieben klassischen Teilen. Hunderte Formen, drei Stufen und jeden Tag ein neues Tangram.",
    },
    it: {
      title: "Tangram online gratis: gioco del tangram",
      description: "Gioca al tangram online gratis: riempi ogni figura con i sette pezzi classici. Centinaia di figure, tre livelli e un tangram nuovo ogni giorno.",
    },
    pl: {
      title: "Tangram online za darmo: układanka",
      description: "Graj w tangram online za darmo: wypełnij każdy kształt siedmioma klasycznymi elementami. Setki kształtów, trzy poziomy i nowy tangram dnia.",
    },
    nl: {
      title: "Tangram online: gratis tangram puzzels",
      description: "Speel tangram online gratis: vul elke vorm met de zeven klassieke stukken. Honderden vormen, drie niveaus en elke dag een nieuwe tangram.",
    },
    sv: {
      title: "Tangram online: spela tangram gratis",
      description: "Spela tangram online gratis: fyll varje form med de sju klassiska bitarna. Hundratals former, tre nivåer och en ny tangram varje dag.",
    },
    ja: {
      title: "タングラム｜無料で遊べるシルエットパズル",
      description: "タングラムを無料で。7つのピースでかたちをうめるパズル。たくさんのかたち、3つのレベル、毎日新しいタングラム。",
    },
    ko: {
      title: "칠교놀이: 탱그램 퍼즐 무료로 하기",
      description: "칠교놀이를 온라인에서 무료로: 일곱 조각으로 모양을 채우세요. 수백 개의 탱그램 퍼즐, 세 단계 난이도, 매일 새 퍼즐. 설치 없이 바로.",
    },
  },
  // Typing Practice (21 Nov 2026): Korea searches 타자연습 164K a month (KD 55)
  typing: {
    en: {
      title: "Typing Test & Typing Practice: Free, Words a Minute",
      description: "Free typing test and typing practice: type the line, see your speed in words a minute and your accuracy. Key positions, words, sentences, long passages and a daily test.",
    },
    ja: {
      title: "タイピング練習：無料でできるタイピングゲーム",
      description: "タイピング練習を無料で。表示された文の読みを打って、1分あたりの打鍵数と正確さをチェック。ホームポジション、単語、短文、長文、毎日の課題も。",
    },
    ko: {
      title: "타자연습: 무료 한글 타자 연습, 타수 측정",
      description: "타자연습을 무료로 해 보세요. 문장을 치면 타수와 정확도를 바로 알려 줘요. 자리 연습, 낱말 연습, 짧은 글, 긴 글, 오늘의 타자와 친구 대결까지. 설치 없이 바로.",
    },
    es: {
      title: "Mecanografía: test de mecanografía gratis online",
      description: "Practica mecanografía gratis: escribe la línea y mira tu velocidad en palabras por minuto y tu precisión. Teclas, palabras, frases, textos largos y un reto diario.",
    },
    pt: {
      title: "Teste de Digitação Grátis: treino e jogo de digitação",
      description: "Faça o teste de digitação grátis: digite a linha e veja sua velocidade em palavras por minuto e sua precisão. Teclas, palavras, frases, textos longos e desafio diário.",
    },
    tr: {
      title: "Klavye Hız Testi: Ücretsiz Hızlı Yazma Testi",
      description: "Ücretsiz klavye hız testi ve 10 parmak klavye çalışması: satırı yaz, dakikadaki kelime hızını ve doğruluğunu gör. Tuşlar, kelimeler, cümleler ve günlük test.",
    },
    fr: {
      title: "Test de Dactylographie gratuit : dactylographie en ligne",
      description: "Test de dactylographie gratuit : tapez la ligne, voyez votre vitesse en mots par minute et votre précision. Touches, mots, phrases, longs textes et défi du jour.",
    },
    de: {
      title: "10 Finger Schreiben: kostenloser Tipptrainer & Schreibtest",
      description: "10 Finger Schreiben kostenlos üben: tippe die Zeile und sieh dein Tempo in Wörtern pro Minute und deine Genauigkeit. Tasten, Wörter, Sätze, lange Texte, Tagestest.",
    },
    it: {
      title: "Dattilografia: test di dattilografia gratis online",
      description: "Esercizi di dattilografia gratis: scrivi la riga e guarda velocità in parole al minuto e precisione. Tasti, parole, frasi, testi lunghi e sfida del giorno.",
    },
    pl: {
      title: "Test Szybkiego Pisania: darmowy test pisania online",
      description: "Darmowy test szybkiego pisania: przepisz linijkę i sprawdź szybkość w słowach na minutę oraz dokładność. Klawisze, słowa, zdania, długie teksty i test dnia.",
    },
    nl: {
      title: "Typetest: gratis typen oefenen en typsnelheid meten",
      description: "Gratis typetest: typ de regel en zie je snelheid in woorden per minuut en je nauwkeurigheid. Toetsen, woorden, zinnen, lange teksten en een dagtest.",
    },
    sv: {
      title: "Tangentbordsträning: gratis skrivtest online",
      description: "Gratis tangentbordsträning och skrivtest: skriv raden och se din fart i ord per minut och din träffsäkerhet. Tangenter, ord, meningar, långa texter och dagens test.",
    },
  },
  // Reaction Time (21 Nov 2026): Korea searches 반응속도 테스트 80K a month (KD 6)
  reaction: {
    en: {
      title: "Reaction Time Test: How Fast Are You? Free Online",
      description: "Test your reaction time free: wait for green, tap fast. Five tries give your average in milliseconds. Sight, sound and aim tests, plus online challenges.",
    },
    ja: {
      title: "反射神経テスト：反応速度をミリ秒で測定【無料】",
      description: "反応速度テストを無料で。緑になった瞬間にタップして、5回の平均をミリ秒で表示。視覚・聴覚・エイムの3種類、友だちとのオンライン対戦も。",
    },
    ko: {
      title: "반응속도 테스트: 내 반응속도 몇 ms? 무료로 바로 측정",
      description: "반응속도 테스트를 무료로 해 보세요. 초록색이 되는 순간 탭하면 5번 평균을 밀리초로 알려 줘요. 시각·청각·에임 테스트와 친구 대결까지. 설치 없이 바로.",
    },
    es: {
      title: "Test de Reflejos: mide tu tiempo de reacción gratis",
      description: "Test de reflejos gratis: espera el verde y toca rápido. Cinco intentos dan tu tiempo de reacción medio en milisegundos. Pruebas de vista, sonido y puntería.",
    },
    pt: {
      title: "Teste de Reflexo: teste de reação grátis online",
      description: "Teste de reflexo grátis: espere o verde e toque rápido. Cinco tentativas dão seu tempo de reação médio em milissegundos. Testes de visão, som e mira.",
    },
    tr: {
      title: "Refleks Testi: Ücretsiz Reaksiyon Süresi Testi",
      description: "Ücretsiz refleks testi: yeşili bekle, hızlı dokun. Beş deneme milisaniye cinsinden ortalama tepki süreni verir. Görme, ses ve nişan testleri.",
    },
    fr: {
      title: "Test de Réaction gratuit : mesurez vos réflexes",
      description: "Test de réaction gratuit : attendez le vert et touchez vite. Cinq essais donnent votre temps de réaction moyen en millisecondes. Vue, son et visée.",
    },
    de: {
      title: "Reaktionstest: Reaktionszeit kostenlos testen",
      description: "Kostenloser Reaktionstest: Warte auf Grün und tippe schnell. Fünf Versuche ergeben deine Reaktionszeit in Millisekunden. Sehen, Hören und Zielen.",
    },
    it: {
      title: "Test dei Riflessi: tempo di reazione gratis online",
      description: "Test dei riflessi gratis: aspetta il verde e tocca veloce. Cinque prove danno il tuo tempo di reazione medio in millisecondi. Vista, suono e mira.",
    },
    pl: {
      title: "Test Reakcji: sprawdź czas reakcji za darmo",
      description: "Darmowy test reakcji: poczekaj na zielony i dotknij szybko. Pięć prób daje średni czas reakcji w milisekundach. Wzrok, słuch i celność.",
    },
    nl: {
      title: "Reactiesnelheid Test: gratis reactietest online",
      description: "Gratis reactiesnelheid test: wacht op groen en tik snel. Vijf pogingen geven je gemiddelde reactietijd in milliseconden. Zien, horen en mikken.",
    },
    sv: {
      title: "Reaktionstest: testa din reaktionstid gratis",
      description: "Gratis reaktionstest: vänta på grönt och tryck snabbt. Fem försök ger din genomsnittliga reaktionstid i millisekunder. Syn, ljud och sikte.",
    },
  },
  // Word Tiles (25 Nov 2026): the board word game. Titles carry each market's generic term (brands never: see games.ts)
  wordtiles: {
    en: {
      title: "Word Tiles: Free Online Board Word Game",
      description: "Play the classic crossword board game free online: build words from 7 tiles, hit the coloured squares, use all 7 for 50 more. Play Hops, a friend on one phone or up to 4 online.",
    },
    es: {
      title: "Juego de Palabras con Fichas: gratis online",
      description: "Juega gratis al clásico juego de palabras de tablero: forma palabras con 7 fichas y aprovecha las casillas de color. Contra Hops, en un móvil con un amigo o hasta 4 en línea.",
    },
    pt: {
      title: "Jogo de Palavras com Peças: grátis online",
      description: "Jogue grátis o clássico jogo de palavras de tabuleiro: forme palavras com 7 peças e use as casas coloridas. Contra o Hops, com um amigo no celular ou até 4 online.",
    },
    fr: {
      title: "Jeu de Lettres en ligne gratuit : mots croisés sur plateau",
      description: "Joue gratuitement au grand jeu de lettres sur plateau : forme des mots avec 7 lettres, vise les cases colorées, pose tout pour 50 points. Contre Hops, à deux ou jusqu'à 4 en ligne.",
    },
    de: {
      title: "Wortspiel online: Wörter legen kostenlos",
      description: "Das klassische Wortspiel mit Buchstabensteinen kostenlos online: leg Wörter aus 7 Steinen, nutz die farbigen Felder. Gegen Hops, zu zweit am Handy oder mit bis zu 4 online.",
    },
    it: {
      title: "Gioco di Parole con Tessere: gratis online",
      description: "Gioca gratis al classico gioco di parole da tavolo: forma parole con 7 tessere e sfrutta le caselle colorate. Contro Hops, in due su un telefono o fino a 4 online.",
    },
    pl: {
      title: "Gra w słowa online: układaj słowa za darmo",
      description: "Klasyczna planszowa gra w słowa za darmo: układaj słowa z 7 płytek i trafiaj w kolorowe pola. Z Hopsem, we dwoje na jednym telefonie albo do 4 osób online.",
    },
    sv: {
      title: "Ordspel online: lägg ord med brickor gratis",
      description: "Spela det klassiska ordspelet på bräde gratis: lägg ord med 7 brickor och använd de färgade rutorna. Mot Hops, två på en telefon eller upp till 4 online.",
    },
  },
  // Word Chain (21 Nov 2026): US word chain game 12K, JP しりとり 11K, KR 끝말잇기 1.3K
  wordchain: {
    en: {
      title: "Word Chain Game: Play Free Online",
      description: "Play the word chain game free: say a word that starts with the last letter of the one before. Beat Hops on three levels, play with friends on one device or try the daily chain.",
    },
    es: {
      title: "Cadena de Palabras: juega gratis online",
      description: "Juega gratis a la cadena de palabras: di una palabra que empiece por la última letra de la anterior. Contra Hops, con amigos en un dispositivo o en el reto diario.",
    },
    pt: {
      title: "Corrente de Palavras: jogue grátis online",
      description: "Jogue corrente de palavras grátis: diga uma palavra que comece com a última letra da anterior. Contra o Hops, com amigos num aparelho ou no desafio diário.",
    },
    tr: {
      title: "Kelime Zinciri: Ücretsiz Online Oyna",
      description: "Ücretsiz kelime zinciri: öncekinin son harfiyle başlayan bir kelime söyle. Hops'a karşı, aynı cihazda arkadaşlarınla ya da günlük zincirde oyna.",
    },
    fr: {
      title: "Chaîne de Mots : jeu gratuit en ligne",
      description: "Joue gratuitement à la chaîne de mots : dis un mot qui commence par la dernière lettre du précédent. Contre Hops, entre amis sur un appareil ou au défi du jour.",
    },
    de: {
      title: "Wortkette: kostenlos online spielen",
      description: "Spiel die Wortkette kostenlos: Sag ein Wort mit dem letzten Buchstaben des vorigen. Gegen Hops, mit Freunden auf einem Gerät oder in der Tagesaufgabe.",
    },
    it: {
      title: "Catena di Parole: gioca gratis online",
      description: "Gioca gratis alla catena di parole: di' una parola che inizia con l'ultima lettera della precedente. Contro Hops, con gli amici su un dispositivo o nella sfida del giorno.",
    },
    pl: {
      title: "Łańcuch Słów: graj za darmo online",
      description: "Zagraj za darmo w łańcuch słów: powiedz słowo na ostatnią literę poprzedniego. Z Hopsem, ze znajomymi na jednym urządzeniu albo w wyzwaniu dnia.",
    },
    nl: {
      title: "Woordketting: gratis online spelen",
      description: "Speel gratis woordketting: zeg een woord dat begint met de laatste letter van het vorige. Tegen Hops, met vrienden op één apparaat of in de dagopdracht.",
    },
    sv: {
      title: "Ordkedja: spela gratis online",
      description: "Spela ordkedja gratis: säg ett ord som börjar på sista bokstaven i det förra. Mot Hops, med vänner på samma enhet eller i dagens utmaning.",
    },
    ja: {
      title: "しりとり：無料で遊べるオンラインしりとり",
      description: "無料のしりとりゲーム。前のことばの最後のかなでつなごう。「ん」で終わったら負け。Hopsと対戦、1台でみんなで、毎日のチャレンジも。",
    },
    ko: {
      title: "끝말잇기: 무료로 바로 하는 끝말잇기 게임",
      description: "끝말잇기를 무료로 즐겨요. 두음법칙도 되고, 홉스와 세 난이도로 겨루거나 친구들과 한 기기로, 오늘의 끝말잇기까지. 설치 없이 바로.",
    },
  },
  // Color Lines (23 Nov 2026): PL gra w kulki 29K KD 9
  colorlines: {
    en: {
      title: "Color Lines: Free Online Ball Lines Game",
      description: "Play Color Lines free: move glass balls on a 9 × 9 board and line up five of a colour to clear them. Three levels, a daily board and a 75-move challenge.",
    },
    pl: {
      // Ahrefs PL 23 Nov 2026: kulki 101K KD 9, kulki gra 33K, gra w kulki 29K, gra w kulki za darmo 15K, darmowe gry kulki tradycyjne 13K
      title: "Kulki: gra w kulki online za darmo",
      description: "Tradycyjne kulki za darmo: przesuwaj kulki na planszy 9 × 9 i układaj pięć jednego koloru w linii. Trzy poziomy, plansza dnia i wyzwanie na 75 ruchów.",
    },
  },
  // Bubble Shooter (23 Nov 2026): TR balon patlatma oyunu 58K KD 7; PL bubble shooter 19K KD 6 + za darmo 7.8K (pl "kulki" is Color Lines)
  bubbleshooter: {
    tr: {
      title: "Balon Patlatma Oyunu: Ücretsiz Online Oyna",
      description: "Balon patlatma oyunu ücretsiz: nişan al, duvardan sektir, aynı renkten üç balonu patlat. Sonsuz bölüm, güçlendiriciler ve her gün yeni bir bölüm.",
    },
    pl: {
      title: "Bubble Shooter za darmo: graj online",
      description: "Bubble Shooter za darmo online: celuj, odbijaj od ścian i łącz po trzy kulki w kolorze. Niekończące się poziomy, wzmocnienia i poziom dnia.",
    },
  },
  // Word Guess (25 Nov 2026, Ahrefs): FR motus 12K KD 5 (brand: never in the title; its top result's wording is "trouvez le mot
  // en 6 essais"), FR jeu trouver des mots avec des lettres gratuit 1.1K; NL lingo 57K KD 7 + lingo spelen 5.8K (brand too),
  // NL lingo woorden 5 letters 700: the titles describe the game in the words those searchers use.
  wordguess: {
    fr: {
      title: "Mot mystère : trouvez le mot en 6 essais",
      description: "Jeu de lettres gratuit en ligne : trouvez le mot de 5 lettres en 6 essais. Vert = bien placée, doré = mal placée. Un mot du jour et des parties à volonté.",
    },
    nl: {
      title: "Woord raden: 5 letters in 6 beurten, gratis",
      description: "Gratis woordspel online: raad het woord van 5 letters in 6 beurten. Groen staat goed, goud zit erin maar elders. Elke dag een nieuw woord en vrij oefenen.",
    },
  },
  // Endless Lingle (25 Nov 2026, Ahrefs US): infinite wordle 67K KD 46, wordle infinite 52K, endless wordle 2.6K KD 75, wordle endless
  // 1.2K (a brand: the title says what the game is in plain words instead); NL lingo 57K KD 7 + lingo spelen 5.8K KD 0 are Word Guess's (above)
  lingle: {
    en: {
      title: "Endless Lingle: Endless 5-Letter Word Game",
      description: "Play Endless Lingle free: guess five-letter words one after another until you miss one. Spare guesses carry over. Daily run and online challenge.",
    },
  },
  // Puddle to Sea (Ahrefs 26 Nov 2026): US clicker games 68K KD 55, idle games 30K KD 19, incremental games 7.9K; DE idle games 4.7K +
  // clicker games 1.6K; BR idle games 1.5K + clicker games 1.5K; PL idle games 1.1K; SE clicker games 2.1K + idle games 1.0K; FR idle game
  // 1.7K; ES idle games 900 KD 13; JP 放置ゲーム 7.5K KD 0 + クリッカーゲーム 4.6K. Under 900: TR 800, IT 700, NL 800, KR 방치형 게임 700.
  // Questions top out at "what are idle games" 250 (US): no guide article. The head term goes to an idle hub once there are four games.
  // Starseed (26 Nov 2026): "planet clicker" US 98K KD 7 is another game's title, so it goes in the description, not the
  // title; "space clicker" 13K KD 5 and "idle games" lead. English only for now (indexIn).
  starseed: {
    en: {
      title: "Starseed: Space Idle Clicker Game in 3D, Free Online",
      description: "A free space clicker: grow a red dwarf into a blue giant, build real-looking planets, tune their orbits and go supernova. An idle planet clicker that keeps going while you're away.",
    },
  },
  // Candy Counter (27 Nov 2026): "candy clicker" US 32K KD 7 is another game's title, so it goes in the description; "idle games" and
  // "clicker games" lead. English only for now (indexIn).
  lanternnight: {
    en: {
      title: "Lantern Night: Idle Clicker Game in 3D, Free Online",
      description: "A free 3D idle clicker game about chain reactions: tap one lantern and its glow lights the next. Grow long chains through a canal town on festival night, hire lamplighters and fill the sky.",
    },
  },
  candycounter: {
    en: {
      title: "Candy Counter: Sweet Shop Idle Clicker Game, Free Online",
      description: "A free candy clicker idle game: tap for sugar, buy candy machines, put flavours side by side to find 21 mixes and grow a corner stall into an emporium. Keeps going while you're away.",
    },
  },
  puddle: {
    en: {
      title: "Puddle to Sea: Idle Clicker Game in 3D, Free Online",
      description: "Tap the rain cloud, grow a puddle into a pond, a lake and the open sea. A free 3D idle clicker game: rain keeps falling while you're away. No download.",
    },
    de: {
      title: "Von der Pfütze zum Meer: Idle-Clicker-Spiel in 3D, kostenlos",
      description: "Tippe auf die Regenwolke und lass eine Pfütze zum Teich, See und Meer wachsen. Kostenloses Idle-Game in 3D: Es regnet weiter, auch wenn du weg bist.",
    },
    pt: {
      title: "Da Poça ao Mar: jogo idle clicker em 3D grátis",
      description: "Toque na nuvem de chuva e faça uma poça virar lago e mar aberto. Jogo idle clicker grátis em 3D: a chuva continua caindo mesmo quando você sai.",
    },
    es: {
      title: "Del Charco al Mar: juego idle clicker en 3D gratis",
      description: "Toca la nube de lluvia y convierte un charco en estanque, lago y mar abierto. Juego idle gratis en 3D: sigue lloviendo aunque no estés. Sin descargas.",
    },
    pl: {
      title: "Od Kałuży do Morza: gra idle clicker 3D za darmo",
      description: "Stukaj w deszczową chmurę i zamień kałużę w staw, jezioro i otwarte morze. Darmowa gra idle w 3D: deszcz pada dalej, nawet gdy cię nie ma.",
    },
    sv: {
      title: "Från Pöl till Hav: idle clicker-spel i 3D, gratis",
      description: "Tryck på regnmolnet och låt en vattenpöl växa till damm, sjö och öppet hav. Gratis idle-spel i 3D: det fortsätter regna även när du är borta.",
    },
    fr: {
      title: "De la Flaque à la Mer : jeu idle clicker en 3D gratuit",
      description: "Touche le nuage de pluie et fais d'une flaque un étang, un lac puis la mer. Jeu idle gratuit en 3D : la pluie continue de tomber même quand tu es absent.",
    },
    ja: {
      title: "水たまりから海へ：3D放置ゲーム・クリッカーゲーム（無料）",
      description: "雨雲をタップして、水たまりを池、湖、そして海へと育てる無料の3D放置ゲームです。離れている間も雨は降り続けます。ダウンロード不要。",
    },
  },
  // The Hardest Game (Ahrefs 26 Nov 2026): US "worlds hardest game" 26K KD 67 is a brand (never our title), generic: the hardest game
  // 3.3K KD 67, hardest game 2.6K, hardest game in the world 2.2K; TR dünyanın en zor oyunu 7.0K KD 0; ES el juego mas dificil del mundo
  // 1.3K KD 19 (MX 1.2K); JP 世界一難しいゲーム 1.1K KD 0; BR jogo mais difícil do mundo 900 KD 0 (+ o jogo … 500). Every other market < 900.
  armory: {
    // Ahrefs 29 Nov 2026 (Wojciech workspace): the name leads, each market's gun-game term follows: US gun games 21K KD 67,
    // TR silah oyunları 33K KD 0, BR jogo de arma 9.7K KD 1, JP 銃ゲーム 5.3K KD 1, KR 총게임 3.8K KD 3, MX juegos de pistolas
    // 2.9K KD 12, PL gry strzelanki 2.8K KD 0, IT giochi sparatutto 1.6K KD 0, FR jeux de tir 1.5K KD 0.
    en: {
      title: "Armory Range: Gun Game, Upgrade Guns and Shoot",
      description: "A free first-person gun game: buy guns, put two of the same gun together to make a better one, from a pistol to a minigun, and clear the range with headshots and perfect reloads. No download.",
    },
    tr: {
      title: "Armory Range: Silah Oyunu, Silahları Yükselt ve Ateş Et",
      description: "Ücretsiz birinci şahıs silah oyunu: silah al, iki aynı silahı birleştirip daha iyisini yap, tabancadan minigun'a çık ve atış alanını kafadan vuruşlarla temizle. İndirme yok.",
    },
    pt: {
      title: "Armory Range: Jogo de Arma, Melhore Armas e Atire",
      description: "Um jogo de tiro grátis em primeira pessoa: compre armas, junte duas iguais para criar uma melhor, da pistola à minigun, e limpe o estande com tiros na cabeça. Sem download.",
    },
    es: {
      title: "Armory Range: Juego de Pistolas, Mejora Armas y Dispara",
      description: "Un juego de disparos gratis en primera persona: compra armas, junta dos iguales para crear una mejor, de la pistola a la minigun, y limpia el campo con tiros a la cabeza. Sin descargas.",
    },
    fr: {
      title: "Armory Range : Jeu de Tir, Améliore tes Armes",
      description: "Un jeu de tir gratuit à la première personne : achète des armes, fusionne deux armes identiques pour en faire une meilleure, du pistolet au minigun, et nettoie le stand avec des tirs à la tête. Sans téléchargement.",
    },
    it: {
      title: "Armory Range: Gioco Sparatutto, Potenzia le Armi",
      description: "Uno sparatutto gratis in prima persona: compra armi, unisci due armi uguali per crearne una migliore, dalla pistola alla minigun, e ripulisci il poligono con colpi alla testa. Senza download.",
    },
    pl: {
      title: "Armory Range: Strzelanka Online, Ulepszaj Broń",
      description: "Darmowa strzelanka z perspektywy pierwszej osoby: kupuj broń, łącz dwie takie same w lepszą, od pistoletu po minigun, i oczyść strzelnicę strzałami w głowę. Bez pobierania.",
    },
    ja: {
      title: "アーモリー・レンジ：無料の銃ゲーム、銃を強化して撃とう",
      description: "無料で遊べる一人称の銃ゲーム。銃を買い、同じ銃を合体させて強化。ハンドガンからミニガンまで、ヘッドショットとリロードで射撃場を制圧しよう。ダウンロード不要。",
    },
    ko: {
      title: "아머리 레인지: 무료 총게임, 총을 강화하고 쏴요",
      description: "무료 1인칭 총게임. 총을 사고 같은 총을 합쳐 더 강하게, 권총부터 미니건까지 키워 헤드샷과 재장전으로 사격장을 정리해요. 다운로드 없음.",
    },
  },
  hardest: {
    en: {
      title: "The Hardest Game in the World? Play 40 Levels Free",
      description: "Play The Hardest Game free online: steer a red cube past blue orbs, grab every coin and reach the gold finish. 40 levels in 4 worlds, no download, PC or phone.",
    },
    tr: {
      title: "Dünyanın En Zor Oyunu: 40 bölüm ücretsiz oyna",
      description: "Dünyanın en zor oyununu ücretsiz oyna: kırmızı küpü mavi kürelerin arasından geçir, bütün paraları al ve altın bitişe ulaş. 4 dünya, 40 bölüm, indirme yok.",
    },
    pt: {
      title: "Jogo mais difícil do mundo: 40 fases grátis",
      description: "Jogue grátis o jogo mais difícil do mundo: leve o cubo vermelho entre as esferas azuis, pegue todas as moedas e chegue ao ouro. 40 fases, sem download.",
    },
    es: {
      title: "El juego más difícil del mundo: 40 niveles gratis",
      description: "Juega gratis al juego más difícil del mundo: lleva el cubo rojo entre esferas azules, recoge cada moneda y llega a la meta dorada. 40 niveles, sin descargas.",
    },
    ja: {
      title: "世界一難しいゲーム：無料で遊べる全40ステージ",
      description: "世界一難しいゲームに無料で挑戦。青い玉をよけて赤いキューブを進め、コインを全部取って金色のゴールへ。4つのワールド・全40ステージ、ダウンロード不要。",
    },
  },
  // Arrow Words (25 Nov 2026, Ahrefs): FR mots fléchés 68K (force 1 24K), TR çengel bulmaca 83K (çöz 22K), DE schwedenrätsel online 2.5K,
  // NL zweedse puzzel 7.5K, ES autodefinidos 6.2K, BR palavras cruzadas diretas 1.2K; indexed in those markets + en.
  arrowwords: {
    en: {
      title: "Arrow Words: Free Online Arrow Word Puzzles",
      description: "Play arrow words free online: the clues sit inside the grid and point at their answers. Easy, Medium and Hard grids, a daily grid and a race with a friend.",
    },
    fr: {
      title: "Mots fléchés gratuits en ligne : force 1 à 3",
      description: "Mots fléchés gratuits en ligne : suis les flèches et remplis la grille. Force 1, 2 ou 3, une grille du jour et un défi contre un ami. Sans inscription.",
    },
    tr: {
      title: "Çengel Bulmaca Çöz: Ücretsiz Online Bulmaca",
      description: "Çengel bulmaca çöz, ücretsiz ve üyeliksiz: sorular karelerin içinde, oklar cevabı gösterir. Üç boy, günün bulmacası ve arkadaşınla yarış.",
    },
    de: {
      title: "Schwedenrätsel online kostenlos spielen",
      description: "Schwedenrätsel online kostenlos: Die Fragen stehen im Gitter, die Pfeile zeigen aufs Wort. Leicht, Mittel, Schwer, ein Tagesrätsel und ein Duell.",
    },
    nl: {
      title: "Zweedse puzzel: gratis online invullen",
      description: "Gratis Zweedse puzzel online: de omschrijvingen staan in de puzzel en de pijlen wijzen het woord aan. Drie formaten, een dagpuzzel en een duel.",
    },
    es: {
      title: "Autodefinidos gratis online: juega ya",
      description: "Autodefinidos gratis online: las definiciones están en la cuadrícula y las flechas señalan la palabra. Fácil, Medio, Difícil, uno diario y un desafío.",
    },
    pt: {
      title: "Palavras Cruzadas Diretas: jogue grátis",
      description: "Palavras cruzadas diretas online grátis: as dicas ficam na grade e as setas mostram a palavra. Fácil, Médio, Difícil, a grade do dia e um desafio.",
    },
  },
  // Color by Number (23 Nov 2026): US color by number 75K KD 41, JP 塗り絵 44K KD 9, FR coloriage magique 28K KD 0, BR jogo de pintar 7.3K
  colorbynumber: {
    en: {
      title: "Color by Number: Free Online Coloring Game",
      description: "Play color by number free online: 25 pictures in three sizes, a new picture every day, and paint together with up to 4 friends. No download.",
    },
    es: {
      title: "Colorear por números online gratis",
      description: "Colorea por números gratis: 25 dibujos en tres tamaños, un dibujo nuevo cada día y pinta con hasta 4 amigos online. Sin descargas.",
    },
    pt: {
      title: "Jogo de Pintar por Números: grátis online",
      description: "Jogo de pintar grátis: escolha a cor, pinte os números e veja o desenho surgir. 25 desenhos, um novo por dia e pinte com até 4 amigos.",
    },
    tr: {
      // Ahrefs TR 28 Nov 2026: piksel boyama 7.2K KD 0, online colouring games rank 4th and 5th: same game, so it shares the title (no second page)
      title: "Sayılarla Boyama: Piksel Boyama Oyunu",
      description: "Sayılarla ve piksel boyamayı ücretsiz oyna: kareleri numarasına göre boya, 25 resim, üç boyut, her gün yeni resim, 4 arkadaşla birlikte.",
    },
    fr: {
      title: "Coloriage magique en ligne : gratuit",
      description: "Coloriage magique gratuit en ligne : choisis la couleur, colorie les numéros et le dessin apparaît. 25 dessins, un nouveau chaque jour, à plusieurs.",
    },
    de: {
      title: "Malen nach Zahlen online: kostenlos",
      description: "Malen nach Zahlen kostenlos online: 25 Bilder in drei Größen, jeden Tag ein neues Bild und zusammen malen mit bis zu 4 Freunden. Ohne Download.",
    },
    it: {
      title: "Colora con i numeri online gratis",
      description: "Colora con i numeri gratis: 25 disegni in tre misure, un disegno nuovo ogni giorno e colora insieme fino a 4 amici. Senza download.",
    },
    pl: {
      title: "Kolorowanki online z numerami: za darmo",
      description: "Kolorowanki online za darmo: wybierz kolor, maluj numery i odkryj obrazek. 25 obrazków w trzech rozmiarach, nowy codziennie, malowanie z 4 osobami.",
    },
    nl: {
      title: "Kleuren op nummer: gratis online kleurplaten",
      description: "Kleuren op nummer gratis online: 25 platen in drie maten, elke dag een nieuwe plaat en samen kleuren met tot 4 vrienden. Zonder download.",
    },
    sv: {
      title: "Måla efter nummer: gratis online",
      description: "Måla efter nummer gratis online: 25 bilder i tre storlekar, en ny bild varje dag och måla tillsammans med upp till 4 vänner. Ingen nedladdning.",
    },
    ja: {
      title: "塗り絵：無料で遊べるオンライン塗り絵ゲーム",
      description: "無料のオンライン塗り絵。色を選んで番号のマスを塗ると絵が完成します。25枚の絵を3つの大きさで、毎日の一枚、友だち4人までいっしょに塗れます。",
    },
    ko: {
      title: "숫자 색칠하기: 무료 온라인 색칠 게임",
      description: "무료 온라인 숫자 색칠하기. 색을 고르고 번호 칸을 칠하면 그림이 나타나요. 그림 25장, 매일 새 그림, 친구 최대 4명과 함께 칠하기.",
    },
  },
  // Stop! (23 Nov 2026): US categories game 12K KD 24, BR stop online 8.9K, DE stadt land fluss online 3.4K, TR isim şehir 2.8K
  stop: {
    en: {
      title: "Categories Game: Play Online Free with Friends",
      description: "Play the categories game free: one letter, eight categories. Write an answer for each and shout STOP first. Play Hops, the daily letter or friends online.",
    },
    es: {
      title: "Stop: juego de palabras online gratis",
      description: "Juega gratis al Stop: una letra, ocho categorías. Escribe una palabra en cada una y grita STOP antes que nadie. Contra Hops, el reto diario u online.",
    },
    pt: {
      title: "Stop Online (Adedonha): jogue grátis",
      description: "Jogue Stop online grátis: uma letra, oito categorias. Escreva uma palavra em cada e grite STOP primeiro. Contra o Hops, a letra do dia ou com amigos.",
    },
    tr: {
      title: "İsim Şehir Oyunu: Ücretsiz Online Oyna",
      description: "İsim Şehir'i ücretsiz oyna: bir harf, sekiz kategori. Her birine bir cevap yaz, ilk STOP diyen sen ol. Hops'a karşı, günün harfi ya da online.",
    },
    fr: {
      title: "Petit Bac en ligne : jeu gratuit",
      description: "Joue au Petit Bac en ligne gratuitement : une lettre, huit catégories, un mot pour chacune et crie STOP le premier. Contre Hops ou entre amis.",
    },
    de: {
      title: "Stadt Land Fluss online spielen: kostenlos",
      description: "Stadt Land Fluss online und kostenlos: ein Buchstabe, acht Kategorien, ein Wort pro Kategorie, als Erster STOPP rufen. Gegen Hops oder mit Freunden.",
    },
    it: {
      title: "Nomi Cose Città online: gioca gratis",
      description: "Gioca a Nomi Cose Città online gratis: una lettera, otto categorie, una parola per ognuna e grida STOP per primo. Contro Hops o con gli amici.",
    },
    pl: {
      title: "Państwa Miasta online: graj za darmo",
      description: "Zagraj w Państwa Miasta online za darmo: jedna litera, osiem kategorii, słowo do każdej i pierwszy krzycz STOP. Z Hopsem albo ze znajomymi.",
    },
    nl: {
      title: "Stop! Woordspel: gratis online spelen",
      description: "Speel het categorieënspel gratis: één letter, acht categorieën, een woord per categorie en roep als eerste STOP. Tegen Hops of online met vrienden.",
    },
    sv: {
      title: "Stopp! Kategorispelet: spela gratis online",
      description: "Spela kategorispelet gratis: en bokstav, åtta kategorier, ett ord i varje och ropa STOPP först. Mot Hops, dagens bokstav eller med vänner online.",
    },
    ja: {
      title: "ストップゲーム：無料で遊べるオンライン版",
      description: "お題の文字で8つのカテゴリーを埋めて、だれより先にストップ！ Hopsと3つのレベルで対戦、今日の文字、友だちとオンラインでも遊べます。",
    },
    ko: {
      title: "스톱 게임: 무료로 즐기는 초성 카테고리 게임",
      description: "초성 하나로 카테고리 여덟 개를 채우고 먼저 스톱! 홉스와 세 난이도로 겨루거나 오늘의 초성, 친구들과 온라인으로도 즐겨요.",
    },
  },
  // Yut Nori (21 Nov 2026): KR 윷놀이 3.9K KD 13
  yutnori: {
    en: {
      title: "Yut Nori: Play the Korean Board Game Online Free",
      description: "Play Yut Nori free online: throw the four sticks, catch and stack pieces and take the shortcut home. Play Hops, 2–4 players on one device, or friends online.",
    },
    es: {
      title: "Yut Nori: juega gratis al juego coreano online",
      description: "Juega gratis al Yut Nori: lanza los cuatro palos, captura, apila fichas y toma el atajo a casa. Contra Hops, 2–4 en un dispositivo u online con amigos.",
    },
    pt: {
      title: "Yut Nori: jogue grátis o jogo coreano online",
      description: "Jogue Yut Nori grátis: jogue os quatro pauzinhos, capture, empilhe peças e pegue o atalho para casa. Contra o Hops, 2–4 num aparelho ou online.",
    },
    tr: {
      title: "Yut Nori: Kore Tahta Oyununu Ücretsiz Oyna",
      description: "Yut Nori'yi ücretsiz oyna: dört çubuğu at, taş yakala, üst üste koy ve kısa yoldan eve git. Hops'a karşı, tek cihazda 2–4 kişi ya da online.",
    },
    fr: {
      title: "Yut Nori : joue gratuitement au jeu coréen en ligne",
      description: "Joue au Yut Nori gratuitement : lance les quatre bâtons, capture, empile tes pions et prends le raccourci. Contre Hops, à 2–4 sur un appareil ou en ligne.",
    },
    de: {
      title: "Yut Nori: Koreanisches Brettspiel kostenlos online",
      description: "Spiel Yut Nori kostenlos: Wirf die vier Stäbe, schlage und stapele Figuren und nimm die Abkürzung. Gegen Hops, zu 2–4 an einem Gerät oder online.",
    },
    it: {
      title: "Yut Nori: gioca gratis al gioco coreano online",
      description: "Gioca gratis a Yut Nori: lancia i quattro bastoncini, cattura e impila le pedine e prendi la scorciatoia. Contro Hops, in 2–4 su un dispositivo o online.",
    },
    pl: {
      title: "Yut Nori: koreańska gra planszowa online za darmo",
      description: "Zagraj w Yut Nori za darmo: rzuć patyczkami, zbijaj, łącz pionki i idź skrótem do domu. Z Hopsem, w 2–4 osoby na jednym urządzeniu albo online.",
    },
    nl: {
      title: "Yut Nori: speel het Koreaanse bordspel gratis online",
      description: "Speel Yut Nori gratis: gooi de vier stokjes, sla en stapel pionnen en neem de kortere weg naar huis. Tegen Hops, met 2–4 op één apparaat of online.",
    },
    sv: {
      title: "Yut Nori: spela det koreanska brädspelet gratis",
      description: "Spela Yut Nori gratis: kasta de fyra pinnarna, slå ut och stapla pjäser och ta genvägen hem. Mot Hops, 2–4 på en enhet eller online med vänner.",
    },
    ja: {
      title: "ユンノリ：韓国のボードゲームを無料でオンラインで",
      description: "ユンノリを無料で遊べます。4本の棒を投げてコマを取ったり、おんぶしたり、近道したり。Hopsと対戦、1台で2〜4人、友だちとオンラインでも。",
    },
    ko: {
      title: "윷놀이 온라인 무료로 하기",
      description: "윷놀이를 무료로 즐겨요. 윷을 던져 말을 잡고, 업고, 지름길로 집에 보내요. 홉스와 대결하거나 한 기기에서 2–4명, 친구와 온라인으로도 할 수 있어요.",
    },
  },
  // Janggi (21 Nov 2026): KR 장기 1.0K KD 40
  janggi: {
    en: {
      title: "Janggi: Play Korean Chess Online Free",
      description: "Play Janggi free online: Korean chess with jumping cannons and a palace with diagonals. Play Hops on three levels, two players on one device, or a friend online.",
    },
    es: {
      title: "Janggi: juega gratis al ajedrez coreano online",
      description: "Juega gratis al Janggi: el ajedrez coreano con cañones que saltan y un palacio con diagonales. Contra Hops, entre dos en un dispositivo u online.",
    },
    pt: {
      title: "Janggi: jogue xadrez coreano grátis online",
      description: "Jogue Janggi grátis: o xadrez coreano com canhões que pulam e um palácio com diagonais. Contra o Hops, a dois num aparelho ou online.",
    },
    tr: {
      title: "Janggi: Kore Satrancını Ücretsiz Online Oyna",
      description: "Janggi'yi ücretsiz oyna: atlayan toplar ve çaprazlı sarayıyla Kore satrancı. Hops'a karşı, tek cihazda iki kişi ya da online.",
    },
    fr: {
      title: "Janggi : joue aux échecs coréens en ligne gratuitement",
      description: "Joue au Janggi gratuitement : les échecs coréens avec des canons qui sautent et un palais avec diagonales. Contre Hops, à deux ou en ligne.",
    },
    de: {
      title: "Janggi: Koreanisches Schach kostenlos online",
      description: "Spiel Janggi kostenlos: koreanisches Schach mit springenden Kanonen und einem Palast mit Diagonalen. Gegen Hops, zu zweit an einem Gerät oder online.",
    },
    it: {
      title: "Janggi: gioca gratis agli scacchi coreani online",
      description: "Gioca gratis a Janggi: gli scacchi coreani con cannoni che saltano e un palazzo con diagonali. Contro Hops, in due su un dispositivo o online.",
    },
    pl: {
      title: "Janggi: koreańskie szachy online za darmo",
      description: "Zagraj w Janggi za darmo: koreańskie szachy ze skaczącymi armatami i pałacem z przekątnymi. Z Hopsem, we dwoje na jednym urządzeniu albo online.",
    },
    nl: {
      title: "Janggi: speel Koreaans schaken gratis online",
      description: "Speel Janggi gratis: Koreaans schaken met springende kanonnen en een paleis met diagonalen. Tegen Hops, met z'n tweeën op één apparaat of online.",
    },
    sv: {
      title: "Janggi: spela koreanskt schack gratis online",
      description: "Spela Janggi gratis: koreanskt schack med hoppande kanoner och ett palats med diagonaler. Mot Hops, två på en enhet eller online med en vän.",
    },
    ja: {
      title: "チャンギ：韓国の将棋を無料でオンライン対戦",
      description: "チャンギを無料で遊べます。駒を飛び越える包と斜めに動ける宮が特徴の韓国の将棋。Hopsと対戦、1台でふたりで、オンラインでも。",
    },
    ko: {
      title: "장기 온라인 무료로 두기",
      description: "장기를 무료로 둬 보세요. 넘어 다니는 포와 대각선이 있는 궁성. 홉스와 세 단계로 겨루거나 한 기기에서 둘이서, 친구와 온라인으로도 둘 수 있어요.",
    },
  },
  // Maze (21 Nov 2026): TR labirent 26K, FR labyrinthe 22K, BR labirinto 14K, PL labirynt 13K, DE labyrinth 11K, JP 迷路 6.4K, US mazes 4.6K
  maze: {
    en: {
      title: "Maze Game: Play Free Online Mazes",
      description: "Play free online mazes: lead the lantern through a hedge maze at night to the moon gate. Easy, Normal and a dark Hard maze, a daily maze and online races. No download.",
    },
    es: {
      title: "Laberintos: juega gratis online",
      description: "Juega gratis a laberintos online: lleva el farol por un laberinto de setos hasta la puerta de la luna. Tres tamaños, un laberinto del día y retos online. Sin descargas.",
    },
    pt: {
      title: "Labirinto: jogue grátis online",
      description: "Jogue labirinto grátis online: leve a lanterna por um labirinto de sebes até o portão da lua. Três tamanhos, labirinto do dia e desafios online. Sem download.",
    },
    tr: {
      title: "Labirent Oyunu: Ücretsiz Online Oyna",
      description: "Ücretsiz labirent oyunu: feneri çit labirentinden ay kapısına götür. Üç boyut, günün labirenti ve online yarışlar. İndirme yok.",
    },
    fr: {
      title: "Labyrinthe : jeu gratuit en ligne",
      description: "Joue gratuitement au labyrinthe en ligne : mène la lanterne à travers un labyrinthe de haies jusqu'à la porte de lune. Trois tailles, un labyrinthe du jour et des défis en ligne.",
    },
    de: {
      title: "Labyrinth Spiel: kostenlos online spielen",
      description: "Labyrinth Spiel kostenlos online: Bring die Laterne durch ein Heckenlabyrinth zum Mondtor. Drei Größen, ein Labyrinth des Tages und Online-Duelle. Ohne Download.",
    },
    it: {
      title: "Labirinto: gioca gratis online",
      description: "Gioca gratis al labirinto online: porta la lanterna in un labirinto di siepi fino alla porta della luna. Tre dimensioni, un labirinto del giorno e sfide online.",
    },
    pl: {
      title: "Labirynt: graj za darmo online",
      description: "Zagraj w labirynt za darmo online: przenieś latarnię przez labirynt z żywopłotów do księżycowej bramy. Trzy rozmiary, labirynt dnia i wyzwania online.",
    },
    nl: {
      title: "Doolhof spel: gratis online spelen",
      description: "Speel gratis een doolhof spel online: breng de lantaarn door een heggendoolhof naar de maanpoort. Drie maten, een doolhof van de dag en online duels.",
    },
    sv: {
      title: "Labyrint: spela gratis online",
      description: "Spela labyrint gratis online: bär lyktan genom en häcklabyrint till måneporten. Tre storlekar, dagens labyrint och utmaningar online. Ingen nedladdning.",
    },
    ja: {
      title: "迷路ゲーム：無料で遊べるオンライン迷路",
      description: "無料の迷路ゲーム。ちょうちんを持って生け垣の迷路を月の門まで進もう。3つの大きさ、毎日の迷路、オンライン対戦。ダウンロード不要。",
    },
    ko: {
      title: "미로찾기: 무료로 바로 하는 미로 게임",
      description: "미로찾기를 무료로 즐겨요. 등불을 들고 정원 미로를 지나 달빛 문까지 가요. 세 가지 크기, 오늘의 미로, 친구와 대결까지. 설치 없이 바로.",
    },
  },
  // Spot the Difference (21 Nov 2026): JP 間違い探し 34K KD 6, US spot the difference 22K (find the difference 8.4K), BR jogo dos 7 erros 4.7K,
  // KR 틀린그림찾기 3.0K, MX encuentra las diferencias 2.8K, IT trova le differenze 1.9K, FR jeu des différences 1.4K, PL znajdź różnice 1.3K,
  // NL zoek de verschillen 1.3K, DE suchbilder 1.1K (+ finde den fehler 800)
  spotdiff: {
    en: {
      title: "Spot the Difference: Find the Difference Games Free",
      description: "Play spot the difference free online: tap every change between two pictures. Endless levels in three art styles, a daily picture and online races. No download.",
    },
    es: {
      title: "Encuentra las diferencias: juego gratis online",
      description: "Juega gratis a encontrar las diferencias: toca cada cambio entre dos imágenes. Niveles sin fin en tres estilos, imagen del día y partidas online. Sin descargas.",
    },
    pt: {
      title: "Jogo dos 7 Erros: jogue grátis online",
      description: "Jogue o jogo dos 7 erros grátis: toque em cada diferença entre duas imagens. Níveis sem fim em três estilos, imagem do dia e partidas online. Sem download.",
    },
    fr: {
      title: "Jeu des différences : jouer gratuitement en ligne",
      description: "Jouez gratuitement au jeu des 7 différences : touchez chaque changement entre deux images. Niveaux sans fin, trois styles, image du jour et parties en ligne.",
    },
    de: {
      title: "Suchbilder: Finde den Fehler, kostenlos online",
      description: "Suchbilder kostenlos online: finde den Fehler zwischen zwei Bildern und tippe jeden Unterschied an. Endlose Level in drei Stilen, ein Tagesbild und Online-Duelle.",
    },
    it: {
      title: "Trova le differenze: gioco gratis online",
      description: "Gioca gratis a trova le differenze: tocca ogni cambiamento tra due immagini. Livelli infiniti in tre stili, l'immagine del giorno e sfide online. Senza download.",
    },
    pl: {
      title: "Znajdź różnice: gra online za darmo",
      description: "Graj w znajdź różnice za darmo: dotknij każdej zmiany między dwoma obrazkami. Nieskończone poziomy w trzech stylach, obrazek dnia i gra online. Bez pobierania.",
    },
    nl: {
      title: "Zoek de verschillen: gratis online spelen",
      description: "Speel gratis zoek de verschillen: tik elk verschil tussen twee plaatjes aan. Eindeloze levels in drie stijlen, een plaatje van de dag en online potjes.",
    },
    ja: {
      title: "間違い探し：無料で遊べる間違い探しゲーム",
      description: "無料の間違い探し。2枚の絵の違いをタップして見つけよう。終わりのないレベル、3つの絵のタッチ、毎日の1枚、オンライン対戦。ダウンロード不要。",
    },
    ko: {
      title: "틀린그림찾기: 무료로 바로 하는 다른그림찾기",
      description: "틀린그림찾기를 무료로 즐겨요. 두 그림에서 다른 곳을 눌러 찾아요. 끝없는 레벨, 세 가지 그림체, 오늘의 그림, 친구와 대결까지. 설치 없이 바로.",
    },
  },
  // Hidden Objects (21 Nov 2026): DE wimmelbild 15K, US hidden object games 11K, KR 숨은그림찾기 2.4K, FR objets cachés 1.2K
  hidden: {
    en: {
      title: "Hidden Object Games: Find Hidden Objects Free Online",
      description: "Play hidden object games free online: find every thing on the list in a busy picture. Endless levels, three looks, a daily picture and online races. No download.",
    },
    de: {
      title: "Wimmelbild: Wimmelbildspiele kostenlos online",
      description: "Wimmelbilder kostenlos online: finde alles von der Liste im vollen Bild. Endlose Level, drei Looks zum Freischalten, ein Tagesbild und Online-Duelle. Ohne Download.",
    },
    fr: {
      title: "Objets cachés : jeux d'objets cachés gratuits",
      description: "Jouez gratuitement aux objets cachés : trouvez tout ce qui est sur la liste dans une image pleine de choses. Niveaux sans fin, trois styles, image du jour et duels.",
    },
    ko: {
      title: "숨은그림찾기: 무료로 바로 하는 숨은그림찾기 게임",
      description: "숨은그림찾기를 무료로 즐겨요. 복잡한 그림 속 물건을 목록대로 찾아요. 끝없는 단계, 연필 그림 테마, 오늘의 그림, 친구와 대결까지. 설치 없이 바로.",
    },
  },
  // Apple Game (21 Nov 2026): Korea searches 사과게임 102K a month (KD 5)
  applegame: {
    en: {
      title: "Apple Game: Make 10 Puzzle, Play Free Online",
      description: "Play the apple game free: drag a box over apples that add up to 10 and they drop out. Two minutes, a daily crate and online challenges. No download.",
    },
    ja: {
      title: "りんごゲーム：合計10を作るパズルを無料でプレイ",
      description: "りんごゲームを無料で。合計10になるりんごを枠で囲むと消えます。制限時間2分、毎日のりんご箱、オンライン対戦も。ダウンロード不要。",
    },
    ko: {
      title: "사과게임: 무료로 바로 하는 합 10 사과 게임",
      description: "사과게임을 무료로 즐겨요. 합이 10이 되는 사과를 드래그해서 묶으면 사라져요. 2분 클래식, 오늘의 사과 상자, 친구와 대결까지. 설치 없이 바로.",
    },
  },
  fruitmerge: {
    en: {
      title: "Fruit Merge: Play the Watermelon Game Free",
      description: "Play the watermelon game free online: drop fruit, merge two alike and grow a watermelon. A fruit merge puzzle with a daily crate. No download.",
    },
    es: {
      title: "Juego de la sandía: juega gratis online",
      description: "Juega gratis al juego de la sandía: suelta fruta, une dos iguales y llega a la sandía. Un juego de fusionar frutas con caja del día. Sin descargas.",
    },
    pt: {
      title: "Jogo da Melancia: jogue grátis online",
      description: "Jogue o jogo da melancia grátis: solte frutas, junte duas iguais e chegue à melancia. Jogo de juntar frutas com caixa do dia. Sem download.",
    },
    tr: {
      title: "Karpuz Oyunu: ücretsiz meyve birleştirme",
      description: "Karpuz oyununu ücretsiz oyna: meyve bırak, aynı ikisini birleştir ve karpuza ulaş. Günün kasasıyla meyve birleştirme oyunu. İndirme yok.",
    },
    fr: {
      title: "Jeu de la pastèque : jouer gratuitement",
      description: "Jouez au jeu de la pastèque gratuitement : lâchez des fruits, fusionnez-en deux pareils et faites une pastèque. Avec une caisse du jour.",
    },
    de: {
      title: "Wassermelonen-Spiel: kostenlos online",
      description: "Spiel das Wassermelonen-Spiel kostenlos: Früchte fallen lassen, zwei gleiche verschmelzen, bis zur Wassermelone. Mit Kiste des Tages.",
    },
    it: {
      title: "Gioco dell'anguria: gioca gratis online",
      description: "Gioca gratis al gioco dell'anguria: lascia cadere la frutta, unisci due uguali e arriva all'anguria. Con la cassetta del giorno. Senza download.",
    },
    pl: {
      title: "Gra w arbuza: graj za darmo online",
      description: "Graj w grę w arbuza za darmo: upuszczaj owoce, łącz dwa takie same i wyhoduj arbuza. Gra w łączenie owoców ze skrzynką dnia.",
    },
    nl: {
      title: "Watermeloen spel: gratis online spelen",
      description: "Speel het watermeloen spel gratis: laat fruit vallen, smelt twee dezelfde samen en maak een watermeloen. Met een kist van de dag.",
    },
    sv: {
      title: "Vattenmelonspelet: spela gratis online",
      description: "Spela vattenmelonspelet gratis: släpp frukt, slå ihop två likadana och odla en vattenmelon. Med dagens låda. Ingen nedladdning.",
    },
    ja: {
      title: "フルーツマージ｜無料のすいか合体ゲーム",
      description: "フルーツを落として同じもの同士を合体、すいかを目指す無料パズル。スイカゲームのように遊べて、毎日の箱も。ダウンロード不要。",
    },
    ko: {
      title: "수박게임: 과일 합치기 무료로 하기",
      description: "수박게임을 무료로: 과일을 떨어뜨리고 같은 과일 둘을 합쳐 수박을 만드세요. 매일 새 상자도 있는 과일 합치기 퍼즐. 설치 없이 바로.",
    },
  },
  pingpong: {
    de: {
      title: "Pingpong Spiel kostenlos online",
      description: "Pingpong kostenlos online: schlag den Ball gegen Hops von Leicht bis Schwer, zu zweit an einem Gerät oder online gegen einen Freund.",
    },
    pt: {
      title: "Ping Pong online grátis: jogo de ping pong",
      description: "Ping pong online grátis: rebata a bola contra o computador do Fácil ao Difícil, com um amigo no mesmo aparelho ou online por link.",
    },
    en: {
      title: "Ping Pong Game: Play Online Free, 1 or 2 Players",
      description: "Play ping pong free online: quick arcade rallies on a pro table. Beat Hops on Easy, Medium or Hard, play a friend on one device, or play online.",
    },
    fr: {
      title: "Ping-pong en ligne gratuit, à 1 ou 2 joueurs",
      description: "Jouez au ping-pong gratuitement : des échanges arcade rapides sur une table pro. Battez Hops en Facile, Moyen ou Difficile, jouez à deux ou en ligne.",
    },
  },
  drift: {
    en: {
      title: "Drift Games: Play Drift Racing Online Free",
      description: "Play drift games free online: slide two 3D circuits, neon nights and cherry-blossom streets, fill your Nitro and race 7 rivals or friends online. No download.",
    },
    es: {
      title: "Juegos de Drift: juega a Drift Racing gratis",
      description: "Juegos de drift gratis online: derrapa en dos circuitos 3D, la ciudad de neón y las calles de cerezos, llena el nitro y gana a 7 rivales o amigos. Sin descargas.",
    },
    pt: {
      title: "Jogo de Drift: jogue Drift Racing grátis online",
      description: "Jogo de drift grátis online: faça drift em dois circuitos 3D, a cidade neon e as ruas de cerejeiras, encha o nitro e vença 7 rivais ou amigos online. Sem download.",
    },
    tr: {
      title: "Drift Oyunları: Drift Yarışı ücretsiz oyna",
      description: "Ücretsiz drift oyunu: neon şehirde ve kiraz ağaçlı sokaklarda iki 3D pistte drift at, nitronu doldur, 7 rakibi ya da arkadaşlarını online geç. İndirme yok.",
    },
    fr: {
      title: "Jeux de Drift : Drift Racing gratuit en ligne",
      description: "Jeux de drift gratuits : glissez sur deux circuits 3D, la ville néon et les rues en fleurs, remplissez la nitro et battez 7 rivaux ou vos amis en ligne.",
    },
    de: {
      title: "Drift Spiele: Drift Racing kostenlos online",
      description: "Drift Spiele kostenlos: Drifte über zwei 3D-Strecken, Neon-Stadt und Kirschblüten, füll dein Nitro und schlag 7 Gegner oder Freunde online. Ohne Download.",
    },
    pl: {
      title: "Gry Drift: Drift Racing online za darmo",
      description: "Darmowa gra drift online: driftuj na dwóch torach 3D, w neonowym mieście i wśród wiśni, napełniaj nitro i pokonaj 7 rywali lub znajomych. Bez pobierania.",
    },
    it: {
      title: "Giochi di Drift: Drift Racing gratis online",
      description: "Gioco di drift gratis online: scivola su due circuiti 3D, la città al neon e le strade di ciliegi, riempi il nitro e batti 7 rivali o amici. Senza download.",
    },
    nl: {
      title: "Drift Racing: gratis driftspel online spelen",
      description: "Speel gratis driftspellen: drift over twee 3D-circuits, neonnachten en kersenbloesem, vul je nitro en race tegen 7 rivalen of vrienden. Geen download.",
    },
    sv: {
      title: "Driftspel: Spela Drift Racing gratis online",
      description: "Spela driftspel gratis: sladda på två 3D-banor, neonnätter och körsbärsblom, fyll Nitron och tävla mot 7 rivaler eller vänner. Ingen nedladdning.",
    },
    ja: {
      title: "ドリフトゲーム：ドリフトレースを無料でオンライン",
      description: "無料で遊べるドリフトゲーム。ネオンの夜と桜の街、3Dの2コースを滑りぬけ、ニトロをためてライバル7人や友だちとオンラインでレース。ダウンロード不要。",
    },
    ko: {
      title: "자동차 게임: 드리프트 레이싱 무료",
      description: "드리프트 자동차 게임을 무료로: 네온 밤거리와 벚꽃 거리, 3D 서킷 두 곳에서 미끄러지고 니트로를 채워 라이벌 7명이나 친구와 온라인 레이스. 설치 없이.",
    },
  },
  stickragdoll: {
    en: {
      title: "Ragdoll Ruckus: Stickman Ragdoll Fighting Game",
      description: "Play a stickman ragdoll fighting game free online: 8 floppy fighters, weapons, wild specials and 4 stages. Beat the computer or duel a friend online.",
    },
    es: {
      title: "Ragdoll Ruckus: juego de peleas de stickman",
      description: "Juego de peleas de stickman ragdoll gratis online: 8 luchadores blanditos, armas, especiales locos y 4 escenarios. Contra la máquina o un amigo online.",
    },
    pt: {
      title: "Ragdoll Ruckus: jogo de luta de stickman",
      description: "Jogo de luta de stickman ragdoll grátis online: 8 lutadores molengas, armas, especiais malucos e 4 cenários. Contra o computador ou um amigo online.",
    },
    tr: {
      title: "Ragdoll Ruckus: Stickman Dövüş Oyunu",
      description: "Ücretsiz online stickman ragdoll dövüş oyunu: 8 yumuşak dövüşçü, silahlar, çılgın özel hareketler ve 4 sahne. Bilgisayara ya da arkadaşına karşı oyna.",
    },
    fr: {
      title: "Ragdoll Ruckus : jeu de combat de stickman",
      description: "Jeu de combat de stickman ragdoll gratuit en ligne : 8 combattants tout mous, des armes, des Spéciales folles et 4 décors. Contre l'ordi ou en ligne.",
    },
    de: {
      title: "Ragdoll Ruckus: Stickman-Kampfspiel online",
      description: "Kostenloses Stickman-Ragdoll-Kampfspiel online: 8 wabbelige Kämpfer, Waffen, verrückte Spezialangriffe und 4 Schauplätze. Gegen den Computer oder online.",
    },
    it: {
      title: "Ragdoll Ruckus: gioco di combattimento stickman",
      description: "Gioco di combattimento con stickman ragdoll gratis online: 8 lottatori molli, armi, Speciali pazzesche e 4 scenari. Contro il computer o un amico online.",
    },
    pl: {
      title: "Ragdoll Ruckus: bijatyka stickman online",
      description: "Darmowa bijatyka stickman ragdoll online: 8 wiotkich wojowników, bronie, szalone ciosy specjalne i 4 areny. Walcz z komputerem albo ze znajomym online.",
    },
    nl: {
      title: "Ragdoll Ruckus: stickman ragdoll vechtspel",
      description: "Speel gratis een stickman ragdoll vechtspel online: 8 wiebelige vechters, wapens, wilde specials en 4 arena's. Versla de computer of daag een vriend uit.",
    },
    sv: {
      title: "Ragdoll Ruckus: Stickman Ragdoll-slagsmål",
      description: "Spela stickman ragdoll-slagsmål gratis online: 8 vingliga fighters, vapen, vilda specialattacker och 4 arenor. Slå datorn eller möt en vän online.",
    },
    ja: {
      title: "棒人間ラグドール：ぐにゃぐにゃ格闘ゲーム",
      description: "無料で遊べる棒人間ラグドールの格闘ゲーム。ぐにゃぐにゃな8人のファイター、武器、派手な必殺技、4つのステージ。コンピューターに挑戦も、友だちとオンライン対戦も。",
    },
    ko: {
      title: "래그돌 럭커스: 졸라맨 격투 게임",
      description: "졸라맨 래그돌 격투 게임을 무료로: 흐물흐물 파이터 8명, 무기, 화끈한 필살기, 스테이지 4곳. 컴퓨터를 이기거나 친구와 온라인 대결.",
    },
  },
  tabletennis: {
    en: {
      title: "Table Tennis Game: Play 3D Table Tennis Online",
      description: "Play table tennis free online in 3D: real bounces, topspin, backspin and sidespin, smashes and a Tour of rivals. Easy, Medium and Hard against Hops.",
    },
    fr: {
      title: "Tennis de table 3D : jouez en ligne gratuitement",
      description: "Jouez au tennis de table en 3D : vrais rebonds, lift, coupé et effet latéral, smashs et une Tournée de rivaux. Facile, Moyen ou Difficile contre Hops.",
    },
  },
  crossword: {
    it: {
      title: "Cruciverba online gratis: schema del giorno",
      description: "Cruciverba online gratis: uno schema nuovo ogni giorno in Facile, Medio e Difficile, con definizioni in italiano. Gioca da telefono o computer, senza app.",
    },
  },
  memory: {
    en: {
      title: "Memory Match Game: Play Free Online",
      description: "Play Memory Match free online: flip two cards and find the pairs. Boards of 6 to 18 pairs, a daily board, Hops at three levels, friends and online.",
    },
    es: {
      title: "Juego de memoria: encuentra las parejas gratis",
      description: "Juega al juego de memoria gratis: gira dos cartas y encuentra las parejas. De 6 a 18 parejas, reto diario, contra Hops, con amigos y online.",
    },
    pt: {
      title: "Jogo da Memória: jogue grátis online",
      description: "Jogo da memória grátis online: vire duas cartas e ache os pares. Tabuleiros de 6 a 18 pares, desafio diário, contra o Hops, com amigos e online.",
    },
    tr: {
      title: "Hafıza Oyunu: kart eşleştirme, ücretsiz",
      description: "Hafıza oyunu oyna: iki kart çevir, çiftleri bul. 6 ila 18 çiftlik tahtalar, günlük tahta, Hops'a karşı üç seviye, arkadaşlarla ve çevrimiçi.",
    },
    fr: {
      title: "Jeu de mémoire gratuit : trouvez les paires",
      description: "Jouez au jeu de mémoire gratuitement : retournez deux cartes et trouvez les paires. De 6 à 18 paires, défi du jour, contre Hops, entre amis et en ligne.",
    },
    de: {
      title: "Paare finden: Gedächtnisspiel kostenlos",
      description: "Paare finden kostenlos online: Dreh zwei Karten um und finde die Paare. 6 bis 18 Paare, Tagesrätsel, gegen Hops in drei Stufen, mit Freunden und online.",
    },
    it: {
      title: "Memory: gioca gratis online",
      description: "Gioca a Memory gratis online: gira due carte e trova le coppie. Tavoli da 6 a 18 coppie, un tavolo del giorno, Hops a tre livelli, amici e partite online.",
    },
    pl: {
      title: "Memory: gra online za darmo",
      description: "Zagraj w Memory za darmo online: odkrywaj dwie karty i szukaj par. Plansze od 6 do 18 par, plansza dnia, Hops na trzech poziomach, gra ze znajomymi online.",
    },
    nl: {
      title: "Memory spel: gratis online spelen",
      description: "Speel gratis Memory: draai twee kaarten om en vind de paren. Borden van 6 tot 18 paren, dagelijks bord, Hops op drie niveaus, ook met vrienden en online.",
    },
    sv: {
      title: "Memory: Spela memoryspel gratis online",
      description: "Spela Memory gratis online: vänd två kort och hitta paren. Brädor med 6 till 18 par, dagens bräde, Hops på tre nivåer, vänner och online.",
    },
    ja: {
      title: "神経衰弱：無料でオンラインプレイ",
      description: "無料で遊べる神経衰弱。2枚ずつめくってペアを探そう。6〜18ペアの盤面、今日の盤面、3段階のHops、友だちとのオンライン対戦にも対応しています。",
    },
    ko: {
      title: "같은 그림 찾기: 카드 뒤집기 게임 무료",
      description: "같은 그림 찾기를 무료로: 카드 두 장을 뒤집어 짝을 찾으세요. 6~18쌍 판, 오늘의 판, 세 단계의 홉스, 친구와 온라인 대결까지.",
    },
  },
  drawtogether: {
    en: {
      title: "Draw Together: Online Drawing Game for Couples",
      description: "Draw one picture together from two phones, live: pen, see-through marker, crayon, rainbow and stamps, smooth on any phone, and a free invite link. No sign-up.",
    },
    es: {
      title: "Dibujar juntos: juego de dibujar para parejas",
      description: "Dibujen un cuadro juntos desde dos móviles, en directo: lápiz, rotulador, cera, arcoíris y sellos, fluido en cualquier móvil y con enlace gratis. Sin registro.",
    },
    pt: {
      title: "Desenhar juntos: jogo online para casal",
      description: "Desenhem um quadro juntos em dois celulares, ao vivo: caneta, marcador, giz de cera, arco-íris e carimbos, leve em qualquer celular e com link grátis. Sem cadastro.",
    },
    tr: {
      title: "Birlikte Çiz: Sevgiliyle Oynanacak Oyun",
      description: "Sevgilinle iki telefondan aynı resmi canlı çizin: kalem, keçeli kalem, pastel boya, gökkuşağı ve damgalar, her telefonda akıcı, ücretsiz davet bağlantısı. Üyelik yok.",
    },
    fr: {
      title: "Dessiner à deux : jeu de couple en ligne",
      description: "Dessinez un même tableau à deux depuis deux téléphones, en direct : stylo, feutre, craie grasse, arc-en-ciel et tampons, fluide partout, lien gratuit.",
    },
    de: {
      title: "Zusammen malen: Online-Spiel für Paare",
      description: "Zeichnet zu zweit live ein Bild auf zwei Handys: Stift, Marker, Wachsmalstift, Regenbogen und Stempel, flüssig auf jedem Handy, mit kostenlosem Link. Ohne Anmeldung.",
    },
    it: {
      title: "Disegnare insieme: gioco di coppia online",
      description: "Disegnate un quadro insieme da due telefoni, dal vivo: penna, pennarello, pastello, arcobaleno e timbri, fluido su ogni telefono, link gratuito. Senza registrazione.",
    },
    pl: {
      title: "Rysujcie razem: gra dla par online",
      description: "Rysujcie razem jeden obraz na dwóch telefonach, na żywo: pióro, marker, kredka, tęcza i stemple, płynnie na każdym telefonie, darmowy link. Bez rejestracji.",
    },
    nl: {
      title: "Samen tekenen: online tekenspel voor koppels",
      description: "Teken samen één tekening vanaf twee telefoons, live: pen, doorzichtige stift, waskrijt, regenboog en stempels. Gratis uitnodigingslink, geen account.",
    },
    sv: {
      title: "Rita tillsammans: ritspel online för par",
      description: "Rita en bild ihop live från två mobiler: penna, överstrykningspenna, kritor, regnbåge och stämplar. Smidigt på alla mobiler, gratis länk. Utan konto.",
    },
    ja: {
      title: "いっしょにお絵かき：カップル向けオンラインお絵かき",
      description: "2台のスマホでリアルタイムに1枚の絵をいっしょに描こう。ペン、透ける蛍光ペン、クレヨン、虹色、スタンプ。スマホでなめらかに描けて、招待リンクも無料。登録不要。",
    },
    ko: {
      title: "함께 그리기: 커플 온라인 그림 그리기 게임",
      description: "두 폰으로 그림 하나를 실시간으로 함께 그리세요: 펜, 투명 마커, 크레용, 무지개, 스탬프. 어떤 폰에서도 부드럽고 초대 링크는 무료. 가입 없이.",
    },
  },
  bingo: {
    en: {
      title: "Bingo Game: Play Free Online Bingo with Friends",
      description: "Free bingo game online: 75-ball or 90-ball, against Hops or with up to 8 friends. Bingo caller with printable cards for family games. No money, no sign-up.",
    },
    es: {
      title: "Bingo online gratis: juega con amigos",
      description: "Bingo gratis online de 90 o 75 bolas: contra Hops o con hasta 8 amigos. Incluye cantor de bingo y cartones para imprimir. Sin dinero ni registro.",
    },
    pt: {
      title: "Bingo online grátis: jogue com amigos",
      description: "Bingo grátis online de 75 ou 90 bolas: contra o Hops ou com até 8 amigos. Com sorteador e cartelas para imprimir. Sem dinheiro e sem cadastro.",
    },
    tr: {
      title: "Tombala oyna: online tombala ücretsiz",
      description: "Ücretsiz online tombala: 90 top, Hops'a karşı ya da 8 arkadaşınla. Evde oynamak için torba çekme ve yazdırılabilir tombala kartları. Para yok.",
    },
    fr: {
      title: "Loto en ligne gratuit : jouez entre amis",
      description: "Loto gratuit en ligne à 90 boules (ou bingo 75) : contre Hops ou jusqu'à 8 amis. Tirage pour la maison et cartons à imprimer. Sans argent ni compte.",
    },
    de: {
      title: "Bingo online kostenlos: mit Freunden spielen",
      description: "Kostenloses Bingo online mit 90 oder 75 Kugeln: gegen Hops oder mit bis zu 8 Freunden. Ziehung für zu Hause und Karten zum Ausdrucken. Ohne Geld.",
    },
    it: {
      title: "Tombola online gratis: gioca con gli amici",
      description: "Tombola online gratis con 90 numeri: contro Hops o con fino a 8 amici. Tabellone per la tombola in famiglia e cartelle da stampare. Senza soldi.",
    },
    pl: {
      title: "Bingo online za darmo: zagraj ze znajomymi",
      description: "Darmowe bingo online na 90 lub 75 kul: z Hopsem albo z maksymalnie 8 znajomymi. Losowanie do gry w domu i karty do druku. Bez pieniędzy.",
    },
    nl: {
      title: "Bingo spelen: gratis online met vrienden",
      description: "Gratis bingo online: 75 of 90 ballen, tegen Hops of met maximaal 8 vrienden. Bingomachine met printbare kaarten voor de familie. Geen geld, geen account.",
    },
    sv: {
      title: "Bingo: Spela gratis bingo online med vänner",
      description: "Gratis bingo online: 75 eller 90 kulor, mot Hops eller upp till 8 vänner. Utropare med utskrivbara brickor för familjen. Utan pengar och registrering.",
    },
    ja: {
      title: "ビンゴゲーム：友だちと無料でオンラインビンゴ",
      description: "無料のオンラインビンゴ。75ボールも90ボールもOK。Hopsとの対戦も、最大8人の友だちとの対戦もできます。家族で遊べる印刷用カードつきのコール機能も。お金不要、登録不要。",
    },
    ko: {
      title: "빙고 게임: 친구와 무료 온라인 빙고",
      description: "무료 온라인 빙고 게임: 75볼이나 90볼로 홉스나 최대 8명의 친구와 함께. 가족 게임용 인쇄 카드와 빙고 진행기까지. 돈도 가입도 필요 없어요.",
    },
  },
  xmasquiz: {
    en: {
      title: "Christmas Quiz: 130 Christmas Trivia Questions",
      description: "Free Christmas quiz online: 130 Christmas trivia questions on traditions, movies, songs, riddles and emoji. Play solo, with family on one phone or online.",
    },
    es: {
      title: "Quiz de Navidad: trivial navideño online gratis",
      description: "Quiz de Navidad gratis: 130 preguntas de Navidad sobre tradiciones, películas, canciones, adivinanzas y emojis. Solo, en familia u online.",
    },
    pt: {
      title: "Quiz de Natal: perguntas de Natal online grátis",
      description: "Quiz de Natal grátis: 130 perguntas de Natal sobre tradições, filmes, músicas, charadas e emojis. Sozinho, em família num celular ou online.",
    },
    tr: {
      title: "Yılbaşı Bilgi Yarışması: ücretsiz yılbaşı oyunu",
      description: "Ücretsiz yılbaşı bilgi yarışması: gelenekler, filmler, şarkılar, bilmeceler ve emojilerle 130 soru. Tek başına, aileyle ya da çevrimiçi oyna.",
    },
    fr: {
      title: "Quiz de Noël : 130 questions de Noël gratuites",
      description: "Quiz de Noël gratuit en ligne : 130 questions sur les traditions, films, chansons, devinettes et emojis. En solo, en famille ou en ligne.",
    },
    de: {
      title: "Weihnachtsquiz: 130 Fragen kostenlos online",
      description: "Kostenloses Weihnachtsquiz mit 130 Fragen zu Bräuchen, Filmen, Liedern, Weihnachtsrätseln und Emojis. Allein, mit der Familie oder online.",
    },
    it: {
      title: "Quiz di Natale: 130 domande di Natale gratis",
      description: "Quiz di Natale gratis online: 130 domande su tradizioni, film, canzoni, indovinelli ed emoji. Da solo, in famiglia su un telefono o online.",
    },
    pl: {
      title: "Quiz świąteczny: 130 pytań o święta za darmo",
      description: "Darmowy quiz świąteczny online: 130 pytań o tradycje, filmy, piosenki, zagadki i emoji. Graj solo, z rodziną na jednym telefonie lub online.",
    },
    nl: {
      title: "Kerstquiz: 130 kerstvragen voor jong en oud",
      description: "Gratis kerstquiz online: 130 kerstvragen over tradities, films, liedjes, raadsels en emoji. Speel alleen, met familie op één telefoon of online.",
    },
    sv: {
      title: "Julquiz: 130 julfrågor att testa familjen",
      description: "Gratis julquiz online: 130 julfrågor om traditioner, filmer, låtar, gåtor och emoji. Spela själv, med familjen på en mobil eller online.",
    },
    ja: {
      title: "クリスマスクイズ：全130問のクリスマス豆知識",
      description: "無料のオンラインクリスマスクイズ。行事、映画、歌、なぞなぞ、絵文字など全130問。ひとりでも、家族で1台のスマホでも、オンラインでも遊べます。",
    },
    ko: {
      title: "크리스마스 퀴즈: 크리스마스 상식 130문제",
      description: "무료 크리스마스 퀴즈: 전통, 영화, 노래, 수수께끼, 이모지에 관한 130문제. 혼자, 가족과 한 폰으로, 또는 온라인으로 즐기세요.",
    },
  },
  hopsketch: {
    en: {
      title: "Hopsketch: Guess the Drawing Online with Friends",
      description: "Guess the drawing with 2 to 8 friends: one draws a word, the others type guesses. Free draw and guess game with timer, hints and scores. No sign-up.",
    },
    es: {
      title: "Hopsketch: adivina el dibujo online con amigos",
      description: "Adivina el dibujo con 2 a 8 amigos: uno dibuja una palabra y los demás escriben. Juego gratis de dibujar y adivinar con reloj, pistas y puntos.",
    },
    pt: {
      title: "Hopsketch: desenhe e adivinhe online com amigos",
      description: "Desenhe e adivinhe com 2 a 8 amigos: um desenha uma palavra e os outros digitam palpites. Jogo grátis com tempo, dicas e pontos. Sem cadastro.",
    },
    tr: {
      title: "Hopsketch: Arkadaşlarla Online Çiz ve Tahmin Et",
      description: "2-8 arkadaşınla çiz ve tahmin et: biri kelimeyi çizer, diğerleri tahminini yazar. Süre, ipucu ve puanlı ücretsiz çizim tahmin oyunu. Üyelik yok.",
    },
    fr: {
      title: "Hopsketch : devine le dessin en ligne entre amis",
      description: "Devinez le dessin à 2 à 8 amis : l'un dessine un mot, les autres tapent leurs idées. Jeu gratuit de dessin à deviner avec chrono, indices et points.",
    },
    de: {
      title: "Hopsketch: Zeichnen und Raten online mit Freunden",
      description: "Zeichnen und Raten mit 2 bis 8 Freunden: Einer zeichnet ein Wort, die anderen tippen. Kostenloses Ratespiel mit Uhr, Tipps und Punkten. Ohne Anmeldung.",
    },
    it: {
      title: "Hopsketch: disegna e indovina online con gli amici",
      description: "Disegna e indovina con 2-8 amici: uno disegna una parola, gli altri scrivono. Gioco gratis di disegni da indovinare con timer, aiuti e punti.",
    },
    pl: {
      title: "Hopsketch: kalambury online ze znajomymi",
      description: "Kalambury rysunkowe dla 2-8 osób: jedna rysuje hasło, reszta wpisuje odpowiedzi. Darmowa gra z czasem, podpowiedziami i punktami. Bez rejestracji.",
    },
    nl: {
      title: "Hopsketch: tekenen en raden met vrienden online",
      description: "Raad de tekening met 2 tot 8 vrienden: één tekent een woord, de anderen typen hun gok. Gratis tekenspel met timer, hints en scores. Geen account.",
    },
    sv: {
      title: "Hopsketch: Rita och gissa online med vänner",
      description: "Gissa teckningen med 2 till 8 vänner: en ritar ett ord, de andra skriver gissningar. Gratis ritspel med timer, ledtrådar och poäng. Utan registrering.",
    },
    ja: {
      title: "お絵かきクイズ：友だちとオンラインで絵当てゲーム",
      description: "2〜8人で遊べる絵当てゲーム。ひとりがお題を描き、ほかの人は答えを入力。タイマー、ヒント、スコアつきの無料お絵かきクイズです。登録不要。",
    },
    ko: {
      title: "그림 맞추기: 친구와 온라인 그림 퀴즈",
      description: "2~8명이 함께하는 그림 맞추기: 한 명이 단어를 그리면 나머지가 정답을 입력해요. 타이머, 힌트, 점수가 있는 무료 그림 퀴즈. 가입 없이.",
    },
  },
  hangman: {
    en: {
      title: "Hangman Game: Play Free Online",
      description: "Play Hangman free online: guess the word letter by letter with a category hint. Easy to Hard, a daily word, 2 players on one device and online races.",
    },
    es: {
      title: "Ahorcado: juego gratis online",
      description: "Juega al ahorcado gratis: adivina la palabra letra a letra con una categoría de pista. Tres niveles, palabra diaria, 2 jugadores y carreras online.",
    },
    pt: {
      title: "Jogo da Forca: jogue grátis online",
      description: "Jogue o jogo da forca grátis: adivinhe a palavra letra por letra com a categoria como dica. Três níveis, palavra do dia, 2 jogadores e corridas online.",
    },
    tr: {
      title: "Adam Asmaca: ücretsiz kelime oyunu",
      description: "Adam asmaca oyna: kelimeyi kategori ipucuyla harf harf tahmin et. Üç seviye, günlük kelime, aynı cihazda iki kişi ve çevrimiçi yarış. Ücretsiz.",
    },
    fr: {
      title: "Jeu du pendu gratuit en ligne",
      description: "Jouez au pendu gratuitement : devinez le mot lettre par lettre grâce à la catégorie. Trois niveaux, un mot du jour, à deux sur un appareil et en ligne.",
    },
    de: {
      title: "Galgenmännchen: kostenlos online spielen",
      description: "Spiel Galgenmännchen kostenlos: Errate das Wort Buchstabe für Buchstabe, mit Kategorie als Tipp. Drei Stufen, Wort des Tages, zu zweit und online.",
    },
    it: {
      title: "Impiccato: gioca gratis online",
      description: "Gioca a Impiccato gratis online: indovina la parola lettera per lettera con un indizio. Da Facile a Difficile, parola del giorno e 2 giocatori.",
    },
    pl: {
      title: "Wisielec online: graj za darmo",
      description: "Wisielec za darmo: zgaduj słowo litera po literze z podpowiedzią kategorii. Od łatwego do trudnego, słowo dnia, 2 graczy na jednym urządzeniu i wyścigi online.",
    },
    nl: {
      title: "Galgje spelen: gratis online",
      description: "Speel gratis Galgje: raad het woord letter voor letter met categoriehint. Makkelijk tot moeilijk, dagwoord, 2 spelers op één apparaat en online races.",
    },
    sv: {
      title: "Hänga gubbe: Spela gratis online",
      description: "Spela Hänga gubbe gratis online: gissa ordet bokstav för bokstav med kategoriledtråd. Lätt till Svår, dagens ord, 2 spelare på en enhet och race online.",
    },
    ja: {
      title: "ハングマン：無料でオンラインプレイ",
      description: "無料で遊べるハングマン。カテゴリのヒントを頼りに、ひらがなを1文字ずつ当てて言葉を完成させよう。かんたんからむずかしいまで、今日の言葉、1台で2人対戦、オンライン対戦も。",
    },
    ko: {
      title: "행맨 게임: 무료 온라인 단어 맞히기",
      description: "행맨을 무료로: 분류 힌트를 보고 한 글자씩 단어를 맞히세요. 쉬움부터 어려움까지, 오늘의 단어, 한 기기로 2인, 온라인 대결.",
    },
  },
  dotsandboxes: {
    en: {
      title: "Dots and Boxes Online: Play Free with Friends",
      description: "Play Dots and Boxes free: draw lines, close boxes and beat Hops the turtle on Easy, Medium or Hard, or play online with 2 to 4 friends. No download.",
    },
    es: {
      title: "Timbiriche online gratis: puntos y cajas",
      description: "Juega al Timbiriche gratis: traza líneas, cierra cajas y gana a Hops en fácil, medio o difícil, o juega online con 2 a 4 amigos. Sin descargas.",
    },
    pt: {
      title: "Jogo dos Pontinhos online grátis com amigos",
      description: "Jogue o Jogo dos Pontinhos grátis: trace linhas, feche quadrados e vença o Hops no fácil, médio ou difícil, ou jogue online com 2 a 4 amigos.",
    },
    tr: {
      title: "Kutu Kapmaca online: ücretsiz oyna",
      description: "Kutu Kapmaca'yı ücretsiz oyna: çizgi çiz, kutuları kapat. Hops'u kolay, orta ya da zor seviyede yen veya 2-4 arkadaşınla online oyna. İndirme yok.",
    },
    fr: {
      title: "Pipopipette en ligne : jeu des petits carrés",
      description: "Jouez à la pipopipette gratuitement : tracez des traits, fermez des cases et battez Hops (facile, moyen, difficile), ou jouez en ligne de 2 à 4.",
    },
    de: {
      title: "Käsekästchen online spielen: kostenlos",
      description: "Käsekästchen kostenlos spielen: Linien ziehen, Kästchen schließen und Hops auf leicht, mittel oder schwer schlagen, oder online mit 2 bis 4 Freunden.",
    },
    it: {
      title: "Punti e quadrati online: gioca gratis",
      description: "Gioca a Punti e quadrati gratis: traccia linee, chiudi i quadrati e batti Hops la tartaruga, oppure gioca online con 2-4 amici. Senza download.",
    },
    pl: {
      title: "Kropki i kreski online: graj za darmo ze znajomymi",
      description: "Kropki i kreski za darmo: rysuj linie, zamykaj kwadraty i zmierz się z żółwiem Hops (łatwy, średni, trudny) albo graj online z 2–4 znajomymi. Bez pobierania.",
    },
    nl: {
      title: "Kamertje verhuren online: gratis met vrienden",
      description: "Speel gratis Kamertje verhuren: trek lijnen, sluit hokjes en versla Hops de schildpad, of speel online met 2 tot 4 vrienden. Geen download.",
    },
    sv: {
      title: "Prickar och streck online: spela gratis",
      description: "Spela Prickar och streck gratis: dra streck, stäng rutor och slå Hops på Lätt, Medel eller Svår, eller spela online med 2 till 4 vänner. Ingen nedladdning.",
    },
    ja: {
      title: "ドット・アンド・ボックス：友だちと無料オンライン",
      description: "ドット・アンド・ボックスを無料で。線を引いて四角を囲み、カメのHopsにかんたん・ふつう・むずかしいで挑戦。2〜4人の友だちとのオンライン対戦もできます。ダウンロード不要。",
    },
    ko: {
      title: "점 잇기 땅따먹기: 친구와 무료 온라인",
      description: "점 잇기 땅따먹기를 무료로: 선을 긋고 상자를 닫아 거북이 홉스를 이기거나 2~4명의 친구와 온라인으로 즐기세요. 설치 없이.",
    },
  },
  wordladder: {
    en: {
      title: "Word Ladder Game: Change One Letter at a Time",
      description: "Play the Word Ladder game free: change one letter at a time to turn the start word into the target. 3 to 5 letters, a daily ladder and races with friends.",
    },
    es: {
      title: "Escalera de palabras: juego gratis online",
      description: "Cambia una letra cada vez para convertir una palabra en otra. Palabras de 3 a 5 letras, una escalera diaria y carreras con amigos. Gratis, sin descargas.",
    },
    pt: {
      title: "Escada de palavras: jogo grátis online",
      description: "Troque uma letra por vez para transformar uma palavra em outra. Palavras de 3 a 5 letras, uma escada diária e corridas com amigos. Grátis, sem download.",
    },
    tr: {
      title: "Kelime Merdiveni: ücretsiz kelime oyunu",
      description: "Her adımda tek harf değiştirerek bir kelimeyi diğerine çevir. 3 ila 5 harfli kelimeler, günlük merdiven ve arkadaşlarla yarış. Ücretsiz, indirme yok.",
    },
    fr: {
      title: "Échelle de mots : jeu de lettres gratuit",
      description: "Changez une lettre à la fois pour passer d'un mot à un autre. Mots de 3 à 5 lettres, une échelle du jour et des courses entre amis. Gratuit.",
    },
    de: {
      title: "Wortleiter: kostenloses Wortspiel online",
      description: "Ändere immer nur einen Buchstaben und mach aus einem Wort ein anderes. Wörter mit 3 bis 5 Buchstaben, eine Tagesleiter und Wettläufe mit Freunden.",
    },
    it: {
      title: "Scala di parole: cambia una lettera alla volta",
      description: "Gioca a Scala di parole gratis: cambia una lettera alla volta per trasformare la parola iniziale in quella finale. Scala del giorno e sfide.",
    },
    pl: {
      title: "Drabina słów: zmieniaj po jednej literze",
      description: "Zagraj w Drabinę słów za darmo: zmieniaj po jednej literze, by zamienić słowo startowe w docelowe. Słowa z 3–5 liter, drabina dnia i wyścigi ze znajomymi.",
    },
    nl: {
      title: "Woordladder: verander telkens één letter",
      description: "Speel gratis Woordladder: verander telkens één letter en maak van het startwoord het doelwoord. 3 tot 5 letters, dagelijkse ladder en races met vrienden.",
    },
    sv: {
      title: "Ordstege: Byt en bokstav i taget",
      description: "Spela Ordstege gratis: byt en bokstav i taget för att förvandla startordet till målet. 3 till 5 bokstäver, daglig stege och race med vänner.",
    },
    ja: {
      title: "ことばはしご：1文字ずつ変えて言葉をつなぐ",
      description: "無料で遊べることばはしご。1文字ずつ変えて、スタートの言葉をゴールの言葉に変えよう。3〜5文字、今日のはしご、友だちとのレースも楽しめます。",
    },
    ko: {
      title: "단어 사다리: 한 글자씩 바꾸는 게임",
      description: "단어 사다리를 무료로: 한 번에 한 글자씩 바꿔 시작 단어를 목표 단어로 만드세요. 매일 새 사다리와 친구와의 대결.",
    },
  },
  groups: {
    en: {
      title: "Word Groups: Free Word Connections Game",
      description: "Sort 16 words into 4 hidden groups in this free word connections game. Easy to Hard, a daily board you can share, and races with friends. No download.",
    },
    es: {
      title: "Agrupar palabras: juego gratis de conexiones",
      description: "Agrupa 16 palabras en 4 grupos ocultos en este juego gratis de conexiones. De fácil a difícil, reto diario para compartir y carreras con amigos.",
    },
    pt: {
      title: "Agrupar Palavras: jogo grátis de conexões",
      description: "Separe 16 palavras em 4 grupos escondidos neste jogo grátis de conexões. Do fácil ao difícil, desafio diário para compartilhar e corridas com amigos.",
    },
    tr: {
      title: "Kelime Grupları: ücretsiz bağlantı oyunu",
      description: "16 kelimeyi 4 gizli gruba ayır. Kolaydan zora seviyeler, paylaşabileceğin günlük tahta ve arkadaşlarınla yarış. Ücretsiz, indirme yok.",
    },
    fr: {
      title: "Groupes de mots : jeu d'associations gratuit",
      description: "Classez 16 mots en 4 groupes cachés dans ce jeu d'associations gratuit. De facile à difficile, une grille du jour à partager et des courses entre amis.",
    },
    de: {
      title: "Wortgruppen: kostenloses Wortspiel online",
      description: "Ordne 16 Wörter in 4 versteckte Gruppen. Von leicht bis schwer, ein Tagesrätsel zum Teilen und Wettläufe mit Freunden. Kostenlos, ohne Download.",
    },
    it: {
      title: "Gruppi di parole: gioco di connessioni gratis",
      description: "Dividi 16 parole in 4 gruppi nascosti in questo gioco di connessioni tra parole gratuito. Da Facile a Difficile, tavola del giorno e sfide.",
    },
    pl: {
      title: "Grupy słów: darmowa gra w łączenie słów",
      description: "Podziel 16 słów na 4 ukryte grupy w darmowej grze słownej. Od łatwego do trudnego, plansza dnia do udostępnienia i wyścigi ze znajomymi. Bez pobierania.",
    },
    nl: {
      title: "Woordgroepen: gratis woordspel met verbanden",
      description: "Sorteer 16 woorden in 4 verborgen groepen in dit gratis woordspel. Makkelijk tot moeilijk, dagelijks bord om te delen, en races met vrienden.",
    },
    sv: {
      title: "Ordgrupper: Gratis ordspel med kopplingar",
      description: "Sortera 16 ord i 4 dolda grupper i det här gratis ordspelet. Lätt till Svår, ett dagligt bräde att dela och race med vänner. Ingen nedladdning.",
    },
    ja: {
      title: "なかま分けクイズ：無料の言葉つなぎゲーム",
      description: "16個の言葉を、隠れた4つのグループに分ける無料のなかま分けクイズ。かんたんからむずかしいまで、シェアできる今日の盤面、友だちとのレースも。ダウンロード不要。",
    },
    ko: {
      title: "단어 그룹: 무료 단어 연결 게임",
      description: "16개 단어를 숨은 그룹 4개로 나누는 무료 단어 연결 게임. 쉬움부터 어려움까지, 공유할 수 있는 오늘의 판, 친구와의 대결. 설치 없이.",
    },
  },
  scramble: {
    en: {
      title: "Word Scramble: Unscramble Words Free Online",
      description: "Play Word Scramble free: unscramble the letters to spell words from a theme. Easy to Hard, a new daily puzzle and races with friends. No download.",
    },
    es: {
      title: "Palabras desordenadas: ordénalas gratis",
      description: "Juego de palabras desordenadas gratis: ordena las letras y forma palabras de un tema. De fácil a difícil, reto diario y carreras con amigos.",
    },
    pt: {
      title: "Anagramas: jogo de palavras embaralhadas",
      description: "Jogue Anagramas grátis: desembaralhe as letras e forme palavras de um tema. Do fácil ao difícil, desafio diário e corridas com amigos.",
    },
    tr: {
      title: "Anagram: karışık harflerden kelime bul",
      description: "Anagram oyununu ücretsiz oyna: karışık harfleri sıraya koy, temaya uygun kelimeleri bul. Kolaydan zora, günlük bulmaca ve arkadaşla yarış.",
    },
    fr: {
      title: "Mots mélangés : jeu gratuit en ligne",
      description: "Jouez aux mots mélangés gratuitement : remettez les lettres dans l'ordre pour retrouver les mots d'un thème. Partie du jour et courses entre amis.",
    },
    de: {
      title: "Buchstabensalat: kostenlos online spielen",
      description: "Buchstabensalat kostenlos online: Bring die Buchstaben in die richtige Reihenfolge und finde Wörter zum Thema. Tagesrätsel und Wettläufe mit Freunden.",
    },
    it: {
      title: "Anagrammi: riordina le lettere gratis online",
      description: "Gioca ad Anagrammi gratis: riordina le lettere e forma parole legate a un tema. Da Facile a Difficile, enigma del giorno e sfide con gli amici.",
    },
    pl: {
      title: "Anagramy online: układaj słowa za darmo",
      description: "Zagraj w Anagramy za darmo: ułóż litery w słowa z danego tematu. Od łatwego do trudnego, nowa łamigłówka codziennie i wyścigi ze znajomymi. Bez pobierania.",
    },
    nl: {
      title: "Anagram oplossen: letters husselen gratis",
      description: "Speel gratis Letters husselen: los anagrammen op en vorm woorden bij een thema. Makkelijk tot moeilijk, dagelijkse puzzel en races met vrienden.",
    },
    sv: {
      title: "Anagram: Ordna bokstäverna gratis online",
      description: "Spela Anagram gratis: ordna bokstäverna och stava ord utifrån ett tema. Lätt till Svår, nytt dagligt pussel och race med vänner. Ingen nedladdning.",
    },
    ja: {
      title: "アナグラム：文字並べ替えゲームを無料でオンライン",
      description: "無料で遊べるアナグラム。バラバラの文字を並べ替えて、テーマの言葉を完成させよう。かんたんからむずかしいまで、毎日の新パズル、友だちとのレースも。ダウンロード不要。",
    },
    ko: {
      title: "단어 퍼즐: 뒤섞인 글자 맞추기 무료",
      description: "단어 퍼즐을 무료로: 뒤섞인 글자를 맞춰 주제에 맞는 단어를 만드세요. 쉬움부터 어려움까지, 매일 새 퍼즐, 친구와의 대결.",
    },
  },
  battleship: {
    en: {
      title: "Sea Battle: Play Online with Friends, Free",
      description: "Play Sea Battle online with a friend: send a link, hide your boats and fire in turns. Or play Hops the turtle. Free on phone or computer, no account.",
    },
    es: {
      title: "Hundir la flota online: batalla naval gratis",
      description: "Juega a Hundir la flota (batalla naval) online con un amigo: envíale un enlace y disparen por turnos. O juega contra Hops. Gratis, sin cuenta.",
    },
    pt: {
      title: "Batalha Naval online grátis, com amigos",
      description: "Jogue Batalha Naval online com um amigo: mande um link, escondam os barcos e atirem na sua vez. Ou jogue contra o Hops. Grátis, sem cadastro.",
    },
    tr: {
      title: "Amiral Battı online: arkadaşınla oyna",
      description: "Amiral Battı'yı arkadaşınla online oyna: bağlantı gönder, gemilerinizi saklayın, sırayla ateş edin. Ya da Hops'a karşı oyna. Ücretsiz, üyeliksiz.",
    },
    fr: {
      title: "Bataille navale en ligne avec un ami, gratuit",
      description: "Jouez à la bataille navale en ligne avec un ami : envoyez un lien, cachez vos bateaux et tirez chacun votre tour. Ou contre Hops. Gratuit, sans compte.",
    },
    de: {
      title: "Schiffe versenken online mit Freunden",
      description: "Schiffe versenken online mit Freunden: Link schicken, Boote verstecken, abwechselnd schießen. Oder gegen Hops. Kostenlos, ohne Anmeldung.",
    },
    it: {
      title: "Battaglia navale online gratis: sfida un amico",
      description: "Gioca a Battaglia navale online con un amico: manda un link, nascondi le barche e spara a turno. Oppure sfida Hops. Gratis, senza account.",
    },
    pl: {
      title: "Statki online: graj ze znajomymi za darmo",
      description: "Zagraj w Statki online ze znajomym: wyślij link, ukryj statki i strzelajcie na zmianę. Możesz też zagrać z żółwiem Hops. Za darmo na telefonie i komputerze, bez konta.",
    },
    nl: {
      title: "Zeeslag online spelen met vrienden, gratis",
      description: "Speel Zeeslag online met een vriend: stuur een link, verstop je schepen en schiet om de beurt. Of tegen Hops. Gratis op telefoon of pc, geen account.",
    },
    sv: {
      title: "Sänka skepp online med vänner, gratis",
      description: "Spela Sänka skepp online med en vän: skicka en länk, göm dina fartyg och skjut i tur och ordning. Eller möt Hops. Gratis på mobil och dator, utan konto.",
    },
    ja: {
      title: "海戦ゲーム：友だちと無料でオンライン対戦",
      description: "友だちとオンラインで海戦ゲーム。リンクを送って船を隠し、交代で砲撃しよう。カメのHopsとも対戦できます。スマホでもパソコンでも無料、アカウント不要。",
    },
    ko: {
      title: "해전 게임: 친구와 무료 온라인 대결",
      description: "친구와 온라인 해전 게임: 링크를 보내고 배를 숨긴 뒤 번갈아 쏘세요. 거북이 홉스와도 대결할 수 있어요. 폰과 컴퓨터에서 무료, 계정 없이.",
    },
  },
  // ja only: Japan searches 脱出ゲーム 27K (KD 45), 脱出ゲーム 無料 2.6K (KD 7), 脱出ゲーム ブラウザ 500 (KD 0) (Ahrefs JP, 18 Nov 2026)
  escaperoom: {
    ja: {
      title: "無料の脱出ゲーム：ふたりで協力するオンライン脱出",
      description: "ブラウザで遊べる無料の脱出ゲーム。ふたりが別々の部屋に入り、相手の鍵のヒントを伝え合って脱出します。事件は3つ、ダウンロード不要。友だちを招待するか、クイックマッチで相手を探せます。",
    },
  },
  threelegged: {
    en: {
      title: "Three-Legged Race Game: Play Online for 2 Players, Free",
      description: "Play a free three-legged race game for two: tap in step to the beat, jump the hurdles together and win the Sports Day Cup on one keyboard, one phone or online.",
    },
    es: {
      title: "Carrera a tres piernas: juego online para 2 jugadores, gratis",
      description: "Juega gratis a una carrera a tres piernas para dos: pulsad al ritmo, saltad las vallas juntos y ganad la Copa del Día del Deporte en un teclado, un móvil u online.",
    },
    pt: {
      title: "Corrida de três pernas: jogo online para 2 jogadores, grátis",
      description: "Jogue grátis uma corrida de três pernas para dois: toquem no ritmo, pulem as barreiras juntos e ganhem a Copa do Dia do Esporte num teclado, celular ou online.",
    },
    tr: {
      title: "Üç Ayaklı Koşu: 2 kişilik ücretsiz çevrimiçi oyun",
      description: "İki kişilik ücretsiz üç ayaklı koşu oyunu: ritimde birlikte adım atın, engelleri beraber atlayın ve tek klavyede, telefonda ya da çevrimiçi Spor Şenliği Kupası'nı kazanın.",
    },
    fr: {
      title: "Course à trois jambes : jeu en ligne à 2 joueurs, gratuit",
      description: "Joue gratuitement à une course à trois jambes à deux : tapez en rythme, sautez les haies ensemble et gagnez la coupe sur un clavier, un téléphone ou en ligne.",
    },
    de: {
      title: "Dreibeinlauf: Online-Spiel für 2 Spieler, kostenlos",
      description: "Spiel kostenlos einen Dreibeinlauf zu zweit: Tippt im Takt, springt zusammen über die Hürden und holt den Sportfest-Pokal an einer Tastatur, am Handy oder online.",
    },
    pl: {
      title: "Bieg na trzech nogach: gra online dla 2 graczy, za darmo",
      description: "Zagraj za darmo w bieg na trzech nogach we dwoje: stukajcie w rytm, skaczcie razem przez płotki i zdobądźcie puchar na klawiaturze, telefonie lub online.",
    },
    it: {
      title: "Corsa a tre gambe: gioco online per 2 giocatori, gratis",
      description: "Gioca gratis a una corsa a tre gambe in due: toccate a tempo, saltate gli ostacoli insieme e vincete la coppa su una tastiera, un telefono o online.",
    },
    nl: {
      title: "Driebeenrace: online spel voor 2 spelers, gratis",
      description: "Speel gratis een driebeenrace met z'n tweeën: tik in de maat, spring samen over de horden en win de Sportdagbeker op één toetsenbord, een telefoon of online.",
    },
    sv: {
      title: "Trebensrace: onlinespel för 2 spelare, gratis",
      description: "Spela ett gratis trebensrace för två: tryck i takt, hoppa över häckarna tillsammans och vinn idrottsdagens pokal på ett tangentbord, en telefon eller online.",
    },
    ja: {
      title: "二人三脚ゲーム｜2人で遊べる無料オンラインゲーム",
      description: "二人三脚を無料で遊ぼう。拍に合わせて二人でステップ、息を合わせてハードルを跳び、運動会カップを目指そう。キーボード・スマホ・オンライン対応。",
    },
    ko: {
      title: "2인3각 달리기 게임: 둘이 하는 무료 온라인 게임",
      description: "무료 2인3각 게임: 박자에 맞춰 함께 스텝을 밟고, 허들을 같이 넘어 운동회 컵을 차지하세요. 키보드, 휴대폰, 온라인 모두 지원해요.",
    },
  },
  huddleup: {
    en: {
      title: "Huddle Up: Online Party Game for 2 to 8 Friends, Free",
      description: "Play a free online party game for 2 to 8: push crates together, stack up to reach the key and get everyone through the door. One keyboard, one phone or online.",
    },
    es: {
      title: "Huddle Up: juego de fiesta online para 2 a 8 amigos gratis",
      description: "Juega gratis a un juego de fiesta online para 2 a 8: empujad cajas juntos, subíos unos sobre otros hasta la llave y cruzad todos la puerta.",
    },
    pt: {
      title: "Huddle Up: jogo de festa online para 2 a 8 amigos, grátis",
      description: "Jogue grátis um jogo de festa online para 2 a 8: empurrem caixas juntos, subam uns nos outros até a chave e passem todos pela porta.",
    },
    tr: {
      title: "Huddle Up: 2-8 kişilik çevrimiçi parti oyunu, ücretsiz",
      description: "2 ila 8 kişi için ücretsiz çevrimiçi parti oyunu: kasaları birlikte itin, anahtara uzanmak için üst üste çıkın ve herkes kapıdan geçsin.",
    },
    fr: {
      title: "Huddle Up : jeu d'ambiance en ligne pour 2 à 8 amis",
      description: "Joue gratuitement à un jeu d'ambiance en ligne pour 2 à 8 : poussez les caisses ensemble, montez les uns sur les autres jusqu'à la clé et passez tous la porte.",
    },
    de: {
      title: "Partyspiel online: Huddle Up für 2 bis 8 Freunde, kostenlos",
      description: "Spiel kostenlos ein Online-Partyspiel für 2 bis 8: Kisten zusammen schieben, aufeinander klettern bis zum Schlüssel und alle durch die Tür.",
    },
    pl: {
      title: "Gry imprezowe online: Huddle Up dla 2–8 osób za darmo",
      description: "Zagraj za darmo w imprezową grę online dla 2–8 osób: pchajcie skrzynie razem, wspinajcie się na siebie po klucz i przejdźcie wszyscy przez drzwi.",
    },
    it: {
      title: "Giochi di gruppo online: Huddle Up per 2-8 amici, gratis",
      description: "Gioca gratis a un gioco di gruppo online per 2-8: spingete insieme le casse, salite uno sull'altro fino alla chiave e passate tutti dalla porta.",
    },
    nl: {
      title: "Huddle Up: online partyspel voor 2 tot 8 vrienden, gratis",
      description: "Speel gratis een online partyspel voor 2 tot 8: duw samen kisten, klim op elkaar naar de sleutel en ga allemaal door de deur.",
    },
    sv: {
      title: "Sällskapsspel online: Huddle Up för 2 till 8 vänner, gratis",
      description: "Spela ett gratis sällskapsspel online för 2 till 8: knuffa lådor tillsammans, klättra på varandra till nyckeln och gå alla genom dörren.",
    },
    ja: {
      title: "パーティーゲーム 無料｜ハドルアップ 2〜8人でオンライン協力",
      description: "2〜8人で遊べる無料のオンラインパーティーゲーム。みんなで箱を押し、仲間の頭に乗ってカギを取り、全員でドアを目指します。キーボード、スマホ、オンライン対応。",
    },
    ko: {
      title: "허들 업: 2~8명이 함께하는 무료 온라인 파티 게임",
      description: "2~8명이 함께하는 무료 온라인 협동 파티 게임. 상자를 같이 밀고, 서로 머리를 밟고 열쇠를 가져와 모두 문을 통과하세요.",
    },
  },
  dominorush: {
    // Lead with the game's name (the io games hub owns each market's io term).
    en: { title: "Domino Rush: Free Online io Domino Game", description: "Run, stand a line of dominoes behind you and topple it for points. Cross a rival's line first and your wave takes theirs too. A free io game for 16, no download." },
    es: { title: "Domino Rush: juego io de dominó gratis", description: "Corre, deja una fila de fichas de dominó y tírala para sumar puntos. Cruza antes la fila de un rival y tu ola se lleva la suya. Juego io gratis para 16, sin descargas." },
    pt: { title: "Domino Rush: jogo io de dominó grátis", description: "Corra, deixe uma fila de dominó atrás de você e derrube para fazer pontos. Cruze a fila de um rival antes e sua onda leva a dele. Jogo io grátis para 16, sem download." },
    tr: { title: "Domino Rush: Ücretsiz domino io oyunu", description: "Koş, arkana bir domino sırası diz ve puan için devir. Önce bir rakibin sırasının üstünden geç, dalgan onunkini de alsın. 16 kişilik ücretsiz io oyunu, indirme yok." },
    fr: { title: "Domino Rush : jeu io de dominos gratuit", description: "Cours, laisse une ligne de dominos derrière toi et renverse-la pour marquer. Croise d'abord la ligne d'un rival et ta vague emporte la sienne. Jeu io gratuit pour 16." },
    de: { title: "Domino Rush: Kostenloses io-Dominospiel", description: "Lauf, stell eine Reihe Dominosteine hinter dir auf und stoß sie für Punkte um. Lauf vorher durch eine fremde Reihe, und deine Welle nimmt sie mit. Kostenlos für 16." },
    it: { title: "Domino Rush: gioco io di domino gratis", description: "Corri, lascia una fila di tessere del domino e abbattila per fare punti. Attraversa prima la fila di un rivale e la tua onda prende anche la sua. Gratis per 16." },
    pl: { title: "Domino Rush: darmowa gra io w domino", description: "Biegaj, stawiaj za sobą rząd domina i przewracaj go dla punktów. Najpierw przetnij rząd rywala, a twoja fala zabierze i jego. Darmowa gra io dla 16 osób." },
    nl: { title: "Domino Rush: gratis io-dominospel", description: "Ren, zet een rij dominostenen achter je neer en gooi die om voor punten. Ren eerst door de rij van een ander en je golf neemt die mee. Gratis io-spel voor 16." },
    sv: { title: "Domino Rush: gratis io-dominospel", description: "Spring, ställ en rad dominobrickor bakom dig och välta den för poäng. Spring först genom någon annans rad så tar din våg med den också. Gratis io-spel för 16." },
    ja: { title: "ドミノラッシュ｜ドミノ倒しioゲーム 無料", description: "走りながらドミノの列を作り、倒して点を取ろう。先にライバルの列を横切れば、波が相手の列も倒します。16人で遊べる無料ioゲーム、ダウンロード不要。" },
    ko: { title: "도미노 러시: 도미노 쓰러뜨리기 io 게임 무료", description: "달리며 도미노 줄을 세우고 쓰러뜨려 점수를 얻어요. 먼저 라이벌 줄을 가로지르면 물결이 그 줄도 쓰러뜨려요. 16명이 즐기는 무료 io 게임, 설치 없음." },
  },
  shadowtag: {
    // Lead with the game's name (the io games hub owns each market's io term).
    en: { title: "Shadow Tag: Free Online io Game of Tag", description: "Lay your shadow on smaller players to drain their glow and tag them out, hide in tree shade and watch the sun: shadows grow long at sunset. A free io game for 16, no download." },
    es: { title: "Shadow Tag: juego io de pillar gratis", description: "Pon tu sombra sobre los más pequeños para robarles brillo y pillarlos, escóndete bajo los árboles y vigila el sol: al atardecer las sombras crecen. Juego io gratis para 16." },
    pt: { title: "Shadow Tag: jogo io de pega-pega grátis", description: "Ponha sua sombra nos menores para roubar o brilho e pegá-los, esconda-se na sombra das árvores e fique de olho no sol: no fim da tarde as sombras crescem. Grátis para 16." },
    tr: { title: "Shadow Tag: Ücretsiz ebelemece io oyunu", description: "Gölgeni küçüklerin üstüne düşür, parıltılarını çek ve ebele, ağaç gölgesine saklan ve güneşi izle: gün batımında gölgeler uzar. 16 kişilik ücretsiz io oyunu." },
    fr: { title: "Shadow Tag : jeu io de chat gratuit", description: "Pose ton ombre sur les plus petits pour voler leur éclat et les attraper, cache-toi à l'ombre des arbres et surveille le soleil : les ombres s'allongent au coucher. Gratuit, pour 16." },
    de: { title: "Shadow Tag: Kostenloses io-Fangspiel", description: "Leg deinen Schatten auf Kleinere, zieh ihr Leuchten ab und schlag sie ab, versteck dich im Baumschatten und behalte die Sonne im Blick: Abends werden Schatten lang. Kostenlos für 16." },
    it: { title: "Shadow Tag: gioco io di acchiapparella gratis", description: "Metti la tua ombra sui più piccoli per rubare il loro splendore e prenderli, nasconditi all'ombra degli alberi e guarda il sole: al tramonto le ombre si allungano. Gratis per 16." },
    pl: { title: "Shadow Tag: darmowa gra io w berka", description: "Rzucaj cień na mniejszych, zabieraj im blask i łap ich, chowaj się w cieniu drzew i patrz na słońce: o zachodzie cienie rosną. Darmowa gra io dla 16 osób, bez pobierania." },
    nl: { title: "Shadow Tag: gratis io-tikspel", description: "Leg je schaduw op kleinere spelers om hun gloed af te pakken en ze af te tikken, verstop je in boomschaduw en let op de zon: bij zonsondergang worden schaduwen lang. Gratis voor 16." },
    sv: { title: "Shadow Tag: gratis io-kullespel", description: "Lägg din skugga på mindre spelare för att ta deras sken och ta dem, göm dig i trädens skugga och håll koll på solen: vid solnedgången blir skuggorna långa. Gratis för 16." },
    ja: { title: "シャドウタグ｜影でおにごっこ ioゲーム 無料", description: "小さい相手に影をかけて光をうばい、タッチアウトにしよう。木かげに隠れ、太陽に注意。夕方は影が長くなります。16人で遊べる無料ioゲーム、ダウンロード不要。" },
    ko: { title: "섀도 태그: 그림자 술래잡기 io 게임 무료", description: "작은 플레이어에게 그림자를 드리워 빛을 빼앗고 잡아내요. 나무 그늘에 숨고 해를 지켜보세요. 해 질 녘엔 그림자가 길어져요. 16명이 즐기는 무료 io 게임, 설치 없음." },
  },
  fireflychoir: {
    // Lead with the game's name (the io games hub owns each market's io term).
    en: { title: "Firefly Choir: Free Online Rhythm io Game", description: "Blink on the beat to make your choir of fireflies sing, bring in wild ones and out-sing 15 other choirs in a night garden. A free rhythm io game, no download." },
    es: { title: "Firefly Choir: juego io de ritmo gratis", description: "Parpadea en el compás para que tu coro de luciérnagas cante, atrae a las salvajes y supera a otros 15 coros en un jardín de noche. Gratis y sin descargas." },
    pt: { title: "Firefly Choir: jogo io de ritmo grátis", description: "Pisque na batida para seu coro de vaga-lumes cantar, traga os soltos e vença outros 15 coros num jardim à noite. Grátis e sem download." },
    tr: { title: "Firefly Choir: Ücretsiz ritim io oyunu", description: "Vuruşta yanıp sön, ateşböceği koron şarkı söylesin, yabani olanları topla ve gece bahçesinde 15 koroyu geç. Ücretsiz, indirme yok." },
    fr: { title: "Firefly Choir : jeu io de rythme gratuit", description: "Clignote sur le temps pour faire chanter ton chœur de lucioles, attire les sauvages et domine 15 autres chœurs dans un jardin la nuit. Gratuit, sans téléchargement." },
    de: { title: "Firefly Choir: Kostenloses Rhythmus-io-Spiel", description: "Blink im Takt, damit dein Glühwürmchen-Chor singt, lock wilde an und übertöne 15 andere Chöre in einem nächtlichen Garten. Kostenlos, ohne Download." },
    it: { title: "Firefly Choir: gioco io a ritmo gratis", description: "Lampeggia sul battito per far cantare il tuo coro di lucciole, attira quelle selvatiche e supera altri 15 cori in un giardino di notte. Gratis, senza download." },
    pl: { title: "Firefly Choir: darmowa rytmiczna gra io", description: "Mrugaj w takt, żeby twój chór świetlików śpiewał, przyciągaj dzikie i przegłusz 15 innych chórów w nocnym ogrodzie. Za darmo, bez pobierania." },
    nl: { title: "Firefly Choir: gratis ritme-io-game", description: "Knipper op de maat zodat je koor van vuurvliegjes zingt, haal wilde binnen en overstem 15 andere koren in een nachtelijke tuin. Gratis, zonder download." },
    sv: { title: "Firefly Choir: gratis rytmiskt io-spel", description: "Blinka i takt så att din kör av eldflugor sjunger, locka till dig vilda och sjung över 15 andra körer i en trädgård om natten. Gratis, ingen nedladdning." },
    ja: { title: "ホタル合唱団｜リズムで遊ぶioゲーム 無料", description: "拍に合わせて光るとホタルの合唱団が歌います。野生のホタルを集め、夜の庭でほかの15の合唱団より強く歌いましょう。無料、ダウンロード不要。" },
    ko: { title: "반딧불 합창단: 리듬 io 게임 무료", description: "박자에 맞춰 반짝이면 반딧불이 합창단이 노래해요. 야생 반딧불이를 모으고 밤의 정원에서 다른 15개 합창단보다 강하게 노래하세요. 무료, 설치 없음." },
  },
  kitefight: {
    // Lead with the game's name (the io games hub owns each market's io term); pt leads with "jogo de pipa" (BR 3.3K KD 0).
    en: { title: "Kite Fight: Free Online Kite Fighting io Game", description: "Fly above the clouds, reel in spools and cross rivals' strings to cut their kites: a free kite-fighting io game for 16 in squads of two. No download, no sign-up." },
    es: { title: "Kite Fight: juego io de cometas gratis", description: "Vuela sobre las nubes, recoge carretes y cruza los hilos rivales para cortar sus cometas: un juego io gratis para 16 en equipos de dos." },
    pt: { title: "Jogo de Pipa Online: Kite Fight, corte a linha grátis", description: "Empine acima das nuvens, pegue carretéis e corte a linha das outras pipas: um jogo de pipa online grátis para 16, em duplas. Sem download." },
    tr: { title: "Kite Fight: Ücretsiz uçurtma savaşı io oyunu", description: "Bulutların üstünde uç, makaraları topla ve rakiplerin ipini keserek uçurtmalarını düşür: 2 kişilik takımlarla 16 kişilik ücretsiz io oyunu." },
    fr: { title: "Kite Fight : jeu io de combat de cerfs-volants gratuit", description: "Vole au-dessus des nuages, ramasse des bobines et coupe les fils des rivaux : un jeu io gratuit pour 16 en équipes de deux." },
    de: { title: "Kite Fight: Kostenloses io-Spiel mit Drachenkampf", description: "Flieg über den Wolken, sammle Spulen und kappe die Schnüre der anderen Drachen: ein kostenloses io-Spiel für 16 in Zweierteams." },
    it: { title: "Kite Fight: gioco io di aquiloni gratis", description: "Vola sopra le nuvole, raccogli rocchetti e taglia i fili dei rivali: un gioco io gratis per 16 in squadre da due." },
    pl: { title: "Kite Fight: darmowa gra io z walką latawców", description: "Lataj nad chmurami, zbieraj szpulki i przecinaj linki rywali: darmowa gra io dla 16 osób w parach." },
    nl: { title: "Kite Fight: gratis io-game met vliegergevechten", description: "Vlieg boven de wolken, pak klosjes en snijd de touwen van andere vliegers door: een gratis io-game voor 16 in teams van twee." },
    sv: { title: "Kite Fight: gratis io-spel med drakslag", description: "Flyg över molnen, plocka rullar och kapa andra drakars linor: ett gratis io-spel för 16 i lag om två." },
    ja: { title: "カイトファイト｜2人1組の凧揚げioゲーム 無料", description: "雲の上を飛び、糸巻きを集めて、ライバルの糸を切りましょう。2人1組、16人で遊べる無料の凧揚げioゲームです。" },
    ko: { title: "카이트 파이트: 2인 1팀 연싸움 io 게임 무료", description: "구름 위를 날며 실패를 모으고 상대의 연줄을 끊으세요. 2인 1팀으로 16명이 노는 무료 연싸움 io 게임이에요." },
  },
  goosquad: {
    // Lead with the game's name: the io games hub (src/lib/ioGames.ts) owns each market's "io games" term (Shoaib, 23 Nov 2026:
    // the hub and the game page must not compete). ja/ko keep their territory terms (陣取りゲーム 1.1K, 땅따먹기 2.1K), pt its slime term.
    en: {
      title: "Goo Squad: Free Slime Territory Game for Squads of Two",
      description: "Draw slime lines, loop back to claim the mat, splat rivals and revive your partner: a free territory game for 16 in squads of two. No download, no sign-up.",
    },
    es: {
      title: "Goo Squad: conquista territorio en escuadrones de dos",
      description: "Traza líneas de baba, vuelve para conquistar la alfombrilla, aplasta rivales y revive a tu compañero: un juego de territorio gratis para 16 en escuadrones de dos.",
    },
    pt: {
      title: "Goo Squad: jogo de slime grátis em dupla",
      description: "Trace linhas de gosma, volte para dominar o tapete, esmague rivais e reviva seu parceiro: um jogo de território grátis para 16 em esquadrões de dois.",
    },
    tr: {
      title: "Goo Squad: İkili takımlarla ücretsiz alan kapma oyunu",
      description: "Jöle çizgini çiz, geri dönüp matı ele geçir, rakipleri ez ve ortağını canlandır: ikili takımlarla 16 kişilik ücretsiz bir alan kapma oyunu. İndirme yok, üyelik yok.",
    },
    fr: {
      title: "Goo Squad : conquête de territoire en duo, gratuit",
      description: "Trace des lignes de slime, reviens conquérir le tapis, écrase tes rivaux et ranime ton coéquipier : un jeu de territoire gratuit pour 16 en équipes de deux.",
    },
    de: {
      title: "Goo Squad: Gebiet erobern im Zweierteam, kostenlos",
      description: "Schleimlinien ziehen, zurückkehren und die Matte erobern, Gegner zerplatschen und den Partner retten: ein kostenloses Gebietsspiel für 16 in Zweierteams.",
    },
    pl: {
      title: "Goo Squad: zajmowanie terenu glutem w parach, za darmo",
      description: "Rysuj linie z gluta, wracaj, żeby zająć matę, rozpłaszczaj rywali i wskrzeszaj partnera: darmowa gra w zajmowanie terenu dla 16 osób w parach.",
    },
    ja: {
      title: "グースクワッド｜2人1組の陣取りゲーム 無料",
      description: "16人で遊べる無料の陣取りゲーム。スライムの線を引いて戻ればマットが自分のチームの陣地に。ライバルをつぶし、相棒を復活させよう。ダウンロード不要。",
    },
    ko: {
      title: "구 스쿼드: 2인 1팀 땅따먹기 게임 무료",
      description: "16명이 함께하는 무료 땅따먹기 게임: 슬라임 선을 긋고 돌아와 매트를 차지하고, 상대를 납작하게 만들고 짝꿍을 살리세요. 다운로드 없이 바로.",
    },
  },
  cindercove: {
    en: {
      title: "Fire and Water Game: Cinder Cove, Co-op for 2 Online",
      description: "Play a free fire and water game for two: Wick walks through lava, Drip through the sea. Ten co-op levels on one keyboard, one phone or online. No download.",
    },
    es: {
      title: "Fuego y Agua: juego cooperativo para 2 online gratis",
      description: "Juega gratis a un juego de fuego y agua para dos: Wick cruza la lava y Drip el mar. Diez niveles cooperativos en un teclado, un móvil u online.",
    },
    pt: {
      title: "Fogo e Água: jogo de 2 jogadores online grátis",
      description: "Jogue grátis um jogo de fogo e água para dois: Wick anda na lava e Drip no mar. Dez fases cooperativas num teclado, num celular ou online.",
    },
    tr: {
      title: "Ateş ve Su Oyna: 2 kişilik ortak oyun, ücretsiz",
      description: "Ücretsiz ateş ve su oyunu: Wick lavdan, Drip denizden geçer. Tek klavyede, tek telefonda ya da online iki kişilik on ortak bölüm. İndirme yok.",
    },
    fr: {
      title: "Jeu Feu et Eau : jeu coop à 2 en ligne gratuit",
      description: "Joue gratuitement à un jeu de feu et d'eau à deux : Wick traverse la lave, Drip la mer. Dix niveaux coop sur un clavier, un téléphone ou en ligne.",
    },
    de: {
      title: "Feuer und Wasser Spiel: Koop für 2, online kostenlos",
      description: "Spiel kostenlos ein Feuer-und-Wasser-Spiel zu zweit: Wick läuft durch Lava, Drip durchs Meer. Zehn Koop-Level an einer Tastatur, einem Handy oder online.",
    },
    it: {
      title: "Fuoco e Acqua: gioco cooperativo a 2 online gratis",
      description: "Gioca gratis a un gioco di fuoco e acqua per due: Wick nella lava, Drip nel mare. Dieci livelli cooperativi su una tastiera, un telefono o online.",
    },
    pl: {
      title: "Ogień i Woda: gra dla 2 osób online za darmo",
      description: "Zagraj za darmo w ogień i wodę we dwoje: Wick idzie przez lawę, Drip przez morze. Dziesięć poziomów w kooperacji na klawiaturze, telefonie lub online.",
    },
    nl: {
      title: "Vuur en Water spel: samen spelen met 2, gratis online",
      description: "Speel gratis een vuur-en-waterspel voor twee: Wick loopt door lava, Drip door de zee. Tien coöplevels op één toetsenbord, één telefoon of online.",
    },
    sv: {
      title: "Eld och Vatten spel: samarbete för två, gratis online",
      description: "Spela gratis ett eld- och vattenspel för två: Wick går genom lava, Drip genom havet. Tio samarbetsbanor på ett tangentbord, en mobil eller online.",
    },
    ja: {
      title: "シンダーコーブ：2人用の協力ゲーム（火と水）を無料で",
      description: "ふたりで遊ぶ無料の協力ゲーム。ウィックは溶岩を、ドリップは海を歩けます。キーボード1台、スマホ1台、オンラインで遊べる全10ステージ。",
    },
    ko: {
      title: "신더 코브: 무료 2인용 협동 게임 (불과 물)",
      description: "둘이 하는 무료 불과 물 협동 게임: 윅은 용암을, 드립은 바다를 걸어요. 키보드 하나, 휴대폰 하나, 온라인으로 즐기는 10개 레벨.",
    },
  },
  pool: {
    en: {
      title: "Pool Game: Play 8-Ball Pool Online Free",
      description: "Play pool free online: 8-ball on a real 3D table with spin and true cushions. Beat Hops on three levels or play a friend online. No download.",
    },
    es: {
      title: "Billar online gratis: juega al billar bola 8",
      description: "Juega al billar gratis online: bola 8 en una mesa 3D real, con efecto y bandas de verdad. Gana a Hops en tres niveles o reta a un amigo. Sin descargas.",
    },
    pt: {
      title: "Sinuca online grátis: jogo de sinuca bola 8",
      description: "Jogue sinuca grátis online: bola 8 numa mesa 3D de verdade, com efeito e tabelas reais. Vença o Hops em três níveis ou desafie um amigo. Sem download.",
    },
    tr: {
      title: "Bilardo Oyna: ücretsiz 8 top bilardo",
      description: "Ücretsiz bilardo oyna: gerçek 3D masada 8 top, falso ve gerçek bantlarla. Hops'u üç seviyede yen ya da bir arkadaşınla online oyna. İndirme yok.",
    },
    fr: {
      title: "Billard en ligne gratuit : billard américain",
      description: "Jouez au billard américain gratuitement : le 8-ball sur une vraie table 3D, avec effets et bandes réalistes. Battez Hops ou défiez un ami en ligne.",
    },
    de: {
      title: "Billard spielen: Pool Billard kostenlos online",
      description: "Pool Billard kostenlos online spielen: 8-Ball auf einem echten 3D-Tisch mit Effet und echten Banden. Schlag Hops auf drei Stufen oder spiel online.",
    },
    it: {
      title: "Biliardo online gratis: palla 8 in 3D",
      description: "Gioca a biliardo gratis online: palla 8 su un vero tavolo 3D, con effetto e sponde reali. Batti Hops su tre livelli o sfida un amico online.",
    },
    pl: {
      title: "Bilard online za darmo: gra w ósemkę",
      description: "Graj w bilard za darmo online: ósemka na prawdziwym stole 3D, z podkręceniem i realnymi bandami. Pokonaj Hops na trzech poziomach lub zagraj online.",
    },
    nl: {
      title: "Poolen online: gratis pool biljart spelen",
      description: "Speel gratis pool online: 8-ball op een echte 3D-tafel, met effect en echte banden. Versla Hops op drie niveaus of speel online tegen een vriend.",
    },
    sv: {
      title: "Biljard online gratis: spela 8-ball",
      description: "Spela biljard gratis online: 8-ball på ett riktigt 3D-bord, med skruv och riktiga vallar. Slå Hops på tre nivåer eller möt en vän online.",
    },
    ja: {
      title: "ビリヤード 無料ゲーム：8ボールをオンラインで",
      description: "ビリヤード（8ボール）を無料で遊べます。回転もクッションもリアルな3Dテーブルで、Hopsと3段階で対戦、友だちとオンライン対戦もできます。",
    },
    ko: {
      title: "당구 게임: 포켓볼 8볼 무료 온라인",
      description: "당구 게임을 무료로: 회전과 진짜 쿠션이 있는 3D 테이블에서 8볼 포켓볼. 세 단계의 홉스를 이기거나 친구와 온라인 대결. 설치 없이.",
    },
  },
  // Tower Defense: each market searches the English term (JP タワーディフェンス 12K KD 0, DE 5.8K KD 0, FR 3.6K KD 0, ES 1.9K KD 6)
  towerdefense: {
    en: {
      title: "Tower Defense: Play Free Online in 3D",
      description: "Play Tower Defense free: build archers, catapults, mages and knights beside the road and stop the skeletons on 12 maps. Online co-op, no download.",
    },
    ja: {
      title: "タワーディフェンス 無料ゲーム: ブラウザで遊べる3D",
      description: "無料のタワーディフェンス。道のそばに弓兵、投石機、魔法使い、騎士団を建てて、12マップでガイコツの軍勢から城を守ろう。ダウンロード不要。",
    },
    de: {
      title: "Tower Defense kostenlos online spielen: 3D im Browser",
      description: "Tower Defense gratis spielen: Bogenschützen, Katapulte, Magier und Ritter an den Weg stellen und die Skelette auf 12 Karten aufhalten. Ohne Download.",
    },
    fr: {
      title: "Tower Defense gratuit en ligne : jeu 3D sans téléchargement",
      description: "Joue à Tower Defense gratuitement : place archers, catapultes, mages et chevaliers au bord du chemin et arrête les squelettes sur 12 cartes.",
    },
  },
  // Dirt Flip: each market's own term (Ahrefs 23 Nov 2026: BR jogo de moto 44K KD 17, US motorcycle games 19K, ES juegos de motos 3.9K,
  // TR motor oyunları 3.7K KD 0, FR jeux de moto 2.7K KD 2, DE motorrad spiele 1.0K KD 0); no trademarked game names
  // Ahrefs 24 Nov 2026: US dirt bike games 12K KD 61, wheelie games 5.5K; BR jogo de moto de grau 5.3K KD 3 (parent topic jogo de moto)
  dirtflip: {
    en: {
      title: "Motorcycle Game: Dirt Flip, a Free 3D Dirt Bike Game",
      description: "Play Dirt Flip free: ride a dirt bike over ramps, gaps and crates, pop wheelies, flip in the air to cut your time and win three stars on 20 levels. Race a friend, no download.",
    },
    pt: {
      title: "Jogo de Moto: Dirt Flip Grátis Online em 3D",
      description: "Jogue Dirt Flip grátis: pilote uma moto de trilha por rampas, buracos e caixotes, dê grau, faça mortais para baixar o tempo e ganhe três estrelas em 20 fases. Sem download.",
    },
    es: {
      title: "Juegos de Motos: Dirt Flip Gratis Online en 3D",
      description: "Juega a Dirt Flip gratis: conduce una moto de cross sobre rampas, saltos y cajas, haz volteretas para bajar tu tiempo y gana tres estrellas en 20 niveles.",
    },
    tr: {
      title: "Motor Oyunları: Dirt Flip Ücretsiz Online 3D",
      description: "Dirt Flip'i ücretsiz oyna: kros motoruyla rampaların, boşlukların ve sandıkların üstünden geç, takla at, 20 bölümde üç yıldız kazan. İndirme yok.",
    },
    fr: {
      title: "Jeux de Moto : Dirt Flip gratuit en ligne en 3D",
      description: "Joue à Dirt Flip gratuitement : pilote une moto tout-terrain sur des tremplins, des trous et des caisses, fais des saltos et gagne trois étoiles sur 20 niveaux.",
    },
    de: {
      title: "Motorrad Spiele: Dirt Flip kostenlos online in 3D",
      description: "Spiel Dirt Flip gratis: fahr ein Crossmotorrad über Rampen, Lücken und Kisten, schlag Saltos für Zeit und hol drei Sterne auf 20 Leveln. Ohne Download.",
    },
  },
  // Isolation: Turkey's Abluka (TR abluka oyunu 14K KD 0, abluka zeka oyunu 600)
  goose: {
    en: {
      title: "Game of the Goose Online: Goose Road in 3D",
      description: "Play the Game of the Goose free online in 3D: roll two dice up a hill island to square 63. Geese fly you on; play Hops, friends on one device or online.",
    },
    fr: {
      title: "Jeu de l'oie en ligne gratuit, en 3D",
      description: "Joue au jeu de l'oie gratuitement en ligne et en 3D : lance les dés, de l'oie en oie jusqu'à la case 63. Contre Hops, à plusieurs sur un appareil ou en ligne.",
    },
    es: {
      title: "Juego de la Oca online gratis en 3D",
      description: "Juega al Juego de la Oca gratis online y en 3D: de oca a oca y tiro porque me toca, hasta la casilla 63. Contra Hops, en un mismo móvil u online con amigos.",
    },
    it: {
      title: "Gioco dell'Oca online gratis in 3D",
      description: "Gioca al Gioco dell'Oca gratis online e in 3D: tira i dadi e sali fino alla casella 63, di oca in oca. Contro Hops, in più persone o online con gli amici.",
    },
    ja: {
      title: "すごろく 無料 | 3Dのガチョウすごろく",
      description: "無料で遊べる3Dのすごろく。サイコロを2つ振って63マスのゴールを目指します。ガチョウで飛び、井戸や迷路に注意。Hopsと対戦、1台で、オンラインでも。",
    },
  },
  isolation: {
    en: {
      title: "Isolation Board Game: Play Free Online",
      description: "Play Isolation free: move your piece one square, then block a square for good. Box Hops in at three levels, play a friend on one device or online.",
    },
    tr: {
      title: "Abluka Oyunu Oyna: Ücretsiz Online Zeka Oyunu",
      description: "Abluka oyna: taşını bir kare oynat, sonra bir kareyi kapat. Hops'u üç seviyede ablukaya al, arkadaşınla aynı cihazda ya da online oyna.",
    },
  },
  gomoku: {
    en: {
      title: "Gomoku: Play Five in a Row Free Online",
      description: "Play Gomoku free online: get five in a row before Hops at three levels, play a friend on one device or send a link to play online. No download.",
    },
    es: {
      title: "Gomoku online gratis: cinco en línea",
      description: "Juega al gomoku gratis: haz cinco en línea antes que Hops en tres niveles, o juega con un amigo en el mismo móvil u online. Sin descargas.",
    },
    pt: {
      title: "Gomoku online grátis: cinco em linha",
      description: "Jogue gomoku grátis: faça cinco em linha antes do Hops em três níveis, ou jogue com um amigo no mesmo celular ou online. Sem download.",
    },
    tr: {
      title: "Gomoku oyna: ücretsiz online beşli",
      description: "Gomoku'yu ücretsiz oyna: üç seviyede Hops'tan önce beş taşı diz; aynı telefonda ya da online bir arkadaşınla oyna. İndirme yok.",
    },
    fr: {
      title: "Gomoku en ligne gratuit : cinq alignés",
      description: "Jouez au gomoku gratuitement : alignez cinq pierres avant Hops en trois niveaux, ou jouez avec un ami sur le même écran ou en ligne.",
    },
    de: {
      title: "Gomoku online spielen: kostenlos",
      description: "Gomoku kostenlos online spielen: fünf in einer Reihe vor Hops in drei Stufen, oder mit Freunden am Handy oder online. Ohne Download.",
    },
    it: {
      title: "Gomoku online gratis: cinque in fila",
      description: "Gioca a gomoku gratis online: fai cinque in fila prima di Hops a tre livelli, o sfida un amico sullo stesso telefono o online. Senza download.",
    },
    pl: {
      title: "Gomoku online za darmo: pięć w rzędzie",
      description: "Graj w gomoku za darmo: ułóż pięć w rzędzie przed Hops na trzech poziomach albo zagraj ze znajomym na jednym telefonie lub online.",
    },
    nl: {
      title: "Vijf op een rij online: gratis gomoku",
      description: "Speel vijf op een rij (gomoku) gratis online: krijg vijf op een rij vóór Hops op drie niveaus, of speel met een vriend op één scherm of online.",
    },
    sv: {
      title: "Luffarschack online: spela gratis",
      description: "Spela luffarschack (gomoku) gratis online: få fem i rad före Hops på tre nivåer, eller spela mot en vän på samma skärm eller online.",
    },
    ja: {
      title: "五目並べ：無料でオンライン対戦",
      description: "五目並べを無料でプレイ。3つのレベルのHopsより先に5つ並べよう。同じ端末で友だちと、リンクを送ってオンラインでも対戦できます。ダウンロード不要。",
    },
    ko: {
      title: "오목 게임: 무료 온라인 오목 두기",
      description: "오목을 무료로: 세 단계의 홉스보다 먼저 다섯 개를 이으세요. 한 기기로 친구와 두거나 링크를 보내 온라인 대국. 설치 없이.",
    },
  },
  // Korea searches "밸런스게임" (written together, 11K a month, KD 8: Ahrefs KR, 20 Nov 2026)
  thisorthat: {
    ko: {
      title: "밸런스게임: 둘이 하는 무료 밸런스 게임 질문",
      description: "밸런스게임을 무료로 즐겨 보세요. 둘 중 하나를 고르는 밸런스 게임 질문에 각자 답하고 얼마나 잘 맞는지 확인해요. 한 휴대폰으로 하거나 링크로 친구와 함께.",
    },
  },
  connect4: {
    en: {
      title: "4 in a Row: Play Online with Friends, Free",
      description: "Play 4 in a Row online with a friend or a random opponent, or against Hops the turtle. Send a link and the game starts. Free, no account, no download.",
    },
    es: {
      title: "4 en raya online con amigos, gratis",
      description: "Juega al 4 en raya online con un amigo o con alguien al azar, o contra Hops. Envía un enlace y la partida empieza. Gratis, sin cuenta ni descargas.",
    },
    pt: {
      title: "4 em Linha online grátis, com amigos",
      description: "Jogue 4 em Linha online com um amigo ou com alguém aleatório, ou contra o Hops. Mande um link e a partida começa. Grátis, sem cadastro e sem download.",
    },
    fr: {
      title: "4 en ligne : jouez sur Internet avec un ami",
      description: "Jouez au 4 en ligne sur Internet avec un ami ou un inconnu, ou contre Hops la tortue. Envoyez un lien et la partie commence. Gratuit, sans compte.",
    },
    de: {
      title: "Vier in einer Reihe online mit Freunden",
      description: "Vier in einer Reihe online gegen Freunde oder zufällige Gegner spielen, oder gegen Hops. Link schicken, schon geht es los. Kostenlos, ohne Download.",
    },
  },
  tictactoe: {
    pt: {
      title: "Jogo da Velha online grátis: contra o PC ou amigo",
      description: "Jogo da velha online grátis: jogue contra o computador do Fácil ao Difícil, com um amigo no mesmo aparelho ou por link. Sem baixar nada.",
    },
    pl: {
      title: "Kółko i krzyżyk online za darmo",
      description: "Kółko i krzyżyk za darmo: graj z komputerem od łatwego do trudnego, we dwoje na jednym urządzeniu albo ze znajomym przez link.",
    },
    de: {
      title: "Tic Tac Toe spielen: kostenlos online",
      description: "Tic Tac Toe kostenlos spielen: gegen den Computer von Leicht bis Schwer, zu zweit an einem Gerät oder online mit einem Freund per Link.",
    },
    it: {
      title: "Tris online gratis: gioca contro il computer",
      description: "Tris online gratis: sfida il computer da Facile a Difficile, gioca in due sullo stesso dispositivo o con un amico tramite link.",
    },
    en: {
      title: "Tic-Tac-Toe Online Multiplayer, Free",
      description: "Play Tic-Tac-Toe online with a friend or a random player, against Hops the turtle, or two players on one screen. Free, no account, no download.",
    },
    tr: {
      title: "XOX online: arkadaşınla ücretsiz oyna",
      description: "XOX'u arkadaşınla online oyna: bağlantıyı gönder, oyun başlasın. Ya da Hops'a karşı veya aynı ekranda iki kişi oyna. Ücretsiz, üyeliksiz.",
    },
    fr: {
      title: "Morpion en ligne : jouez à deux, gratuit",
      description: "Jouez au morpion en ligne avec un ami ou un inconnu, contre Hops la tortue ou à deux sur le même écran. Gratuit, sans compte ni téléchargement.",
    },
  },
  dominoes: {
    pt: {
      title: "Dominó online grátis: jogue contra o computador",
      description: "Dominó online grátis: jogue contra o computador do Fácil ao Difícil ou com um amigo por link. Partidas rápidas no navegador, sem baixar.",
    },
    en: {
      title: "Dominoes Online Multiplayer: Play Free",
      description: "Play dominoes online with a friend or a random opponent, or against Hops the turtle. Classic Draw dominoes to 100 points. Free, no account, no download.",
    },
    tr: {
      title: "Domino online: arkadaşınla ücretsiz oyna",
      description: "Arkadaşınla ya da rastgele bir rakiple online domino oyna, ya da Hops'a karşı. Klasik çekmeli domino, 100 puana kadar. Ücretsiz, üyeliksiz.",
    },
    fr: {
      title: "Domino en ligne gratuit : jouez avec un ami",
      description: "Jouez aux dominos en ligne avec un ami ou un inconnu, ou contre Hops la tortue. Dominos classiques avec pioche, en 100 points. Gratuit, sans compte.",
    },
    de: {
      title: "Domino online spielen, mit Freunden",
      description: "Domino online mit Freunden oder zufälligen Gegnern spielen, oder gegen Hops. Klassisches Domino mit Kaufen, bis 100 Punkte. Kostenlos, ohne Anmeldung.",
    },
  },
  checkers: {
    pl: {
      title: "Warcaby online za darmo: graj z komputerem",
      description: "Warcaby online za darmo: graj z komputerem od łatwego do trudnego albo ze znajomym przez link. Podpowiedzi ruchów, bez pobierania.",
    },
    it: {
      title: "Dama online gratis: gioca contro il computer",
      description: "Dama online gratis: gioca contro il computer da Facile a Difficile o sfida un amico con un link. Suggerimenti sulle mosse, niente download.",
    },
    pt: {
      title: "Damas online com amigos, grátis",
      description: "Jogue damas online com um amigo ou com alguém aleatório, ou contra o Hops. Mande um link e a partida começa. Grátis, sem cadastro e sem download.",
    },
    tr: {
      title: "Dama online: arkadaşınla ücretsiz oyna",
      description: "Arkadaşınla ya da rastgele bir rakiple online dama oyna, ya da Hops'a karşı. Bağlantıyı gönder, oyun başlasın. Ücretsiz, üyeliksiz.",
    },
    fr: {
      title: "Jeu de dames en ligne gratuit, avec un ami",
      description: "Jouez aux dames en ligne avec un ami ou un inconnu, ou contre Hops la tortue. Envoyez un lien et la partie commence. Gratuit, sans compte.",
    },
    de: {
      title: "Dame online spielen, mit Freunden",
      description: "Dame online gegen Freunde oder zufällige Gegner spielen, oder gegen Hops. Link schicken, schon geht es los. Kostenlos, ohne Anmeldung und Download.",
    },
  },
  chess: {
    pl: {
      title: "Szachy online: gra w szachy z komputerem",
      description: "Szachy za darmo w przeglądarce: gra w szachy z komputerem od łatwego do trudnego albo ze znajomym przez link. Podpowiedzi ruchów, bez pobierania.",
    },
    it: {
      title: "Chess online gratis: scacchi contro il computer",
      description: "Scacchi online gratis nel browser: sfida il computer da Facile a Difficile o un amico con un link. Suggerimenti sulle mosse, niente download.",
    },
    es: {
      title: "Ajedrez online con amigos, gratis",
      description: "Juega al ajedrez online con un amigo: envíale un enlace y la partida empieza. O juega contra Hops en tres niveles. Gratis, sin cuenta ni descargas.",
    },
    pt: {
      title: "Xadrez online com amigos, grátis",
      description: "Jogue xadrez online com um amigo: mande um link e a partida começa. Ou jogue contra o Hops em três níveis. Grátis, sem cadastro e sem download.",
    },
    tr: {
      title: "Satranç Oyna: Ücretsiz Online Satranç",
      description: "Satranç oyna, ücretsiz ve indirmeden: bilgisayara karşı Kolay'dan Zor'a ya da bir arkadaşına link gönder. Hamle ipuçları ve oyun sonrası analiz.",
    },
    fr: {
      title: "Jeu d'échecs en ligne gratuit, seul ou à deux",
      description: "Jeu d'échecs gratuit en ligne : contre l'ordinateur de Facile à Difficile ou contre un ami avec un lien. Conseils de coups, sans téléchargement.",
    },
    de: {
      title: "Schach online ohne Anmeldung, mit Freunden",
      description: "Schach online mit Freunden spielen: Link schicken, schon geht es los. Oder gegen Hops in drei Stufen. Kostenlos, ohne Anmeldung und Download.",
    },
  },
  ludo: {
    en: {
      title: "Ludo Game Online: Play Free with Friends",
      description: "Play Ludo online with 2 to 4 friends: send a link, roll the die and race home. Or play Hops and his pond friends. Free on phone or computer, no account.",
    },
    es: {
      title: "Parchís online (Ludo) gratis con amigos",
      description: "Juega al Ludo, el primo del parchís, online con 2 a 4 amigos: envía un enlace, tira el dado y llega a casa. O contra Hops. Gratis y sin cuenta.",
    },
    pt: {
      title: "Ludo online grátis: jogue com amigos",
      description: "Jogue Ludo online com 2 a 4 amigos: mande um link, jogue o dado e corra para casa. Ou jogue contra o Hops. Grátis no celular ou computador, sem cadastro.",
    },
    tr: {
      title: "Kızma Birader online: arkadaşlarınla oyna",
      description: "Kızma Birader'i 2-4 arkadaşınla online oyna: bağlantı gönder, zarı at, eve ilk sen var. Ya da Hops'a karşı oyna. Ücretsiz, üyeliksiz.",
    },
    fr: {
      title: "Petits chevaux en ligne : jouez entre amis",
      description: "Jouez aux petits chevaux (ludo) en ligne de 2 à 4 amis : envoyez un lien, lancez le dé, rentrez vos pions. Ou contre Hops. Gratuit, sans compte.",
    },
    de: {
      title: "Ludo online mit Freunden spielen",
      description: "Ludo online mit 2 bis 4 Freunden: Link schicken, würfeln, als Erster ins Ziel. Oder gegen Hops und seine Teichfreunde. Kostenlos, ohne Anmeldung.",
    },
    it: {
      title: "Non t’arrabbiare online: gioca gratis",
      description: "Gioca a Non t’arrabbiare online con 2-4 amici: manda un link, tira il dado e corri verso casa. Oppure sfida Hops. Gratis, senza account.",
    },
    pl: {
      title: "Chińczyk online: graj za darmo ze znajomymi",
      description: "Chińczyk online z 2–4 znajomymi: wyślij link, rzucaj kostką i ścigaj się do domku. Możesz też zagrać z Hops i jego przyjaciółmi znad stawu. Za darmo, bez konta.",
    },
    nl: {
      title: "Ludo online spelen met vrienden, gratis",
      description: "Speel Ludo online met 2 tot 4 vrienden: stuur een link, gooi de dobbelsteen en race naar huis. Of tegen Hops. Gratis op telefoon of pc, geen account.",
    },
    sv: {
      title: "Fia online: spela gratis med vänner",
      description: "Spela Fia online med 2 till 4 vänner: skicka en länk, slå tärningen och ta er hem. Eller möt Hops och dammkompisarna. Gratis på mobil och dator, utan konto.",
    },
    ja: {
      title: "ルドー：友だちと無料でオンライン対戦",
      description: "2〜4人の友だちとオンラインでルドー。リンクを送ってサイコロを振り、ゴールを目指そう。Hopsと池の仲間たちとも遊べます。スマホでもパソコンでも無料、アカウント不要。",
    },
    ko: {
      title: "루도 게임: 친구와 무료 온라인",
      description: "친구 2~4명과 온라인 루도: 링크를 보내고 주사위를 굴려 집까지 달리세요. 홉스와 친구들과도 할 수 있어요. 폰과 컴퓨터에서 무료, 계정 없이.",
    },
  },
  wordsearch: {
    tr: {
      title: "Kelime Bul Oyunu: Ücretsiz Kelime Avı",
      description: "Kelime bul oyunu: harf tablosunda gizli kelimeleri bul ve işaretle. Temalı bulmacalar, Kolay'dan Zor'a ve her gün yeni bir kelime avı.",
    },
    en: {
      title: "Word Search: Play Free or Race a Friend",
      description: "Free word search with themed puzzles. Play alone, take the Daily, or race a friend online on the same grid: first to find every word wins.",
    },
  },
  spacerocks: {
    en: {
      title: "Space Rocks: Free Asteroid Game Online",
      description: "Fly a neon spaceship, blast space rocks that split in two and dodge saucers. A free asteroid shooter for phone and computer, with a Daily and races.",
    },
    es: {
      title: "Juego de naves espaciales gratis: Rocas",
      description: "Pilota una nave, rompe las rocas espaciales que se parten en dos y esquiva los platillos. Juego de naves gratis para móvil y PC, sin descargas.",
    },
    pt: {
      title: "Jogo de nave grátis: Rochas Espaciais",
      description: "Pilote uma nave, quebre as rochas espaciais que se partem em duas e desvie dos discos voadores. Jogo de nave grátis no celular e no PC, sem download.",
    },
    tr: {
      title: "Uzay oyunu: Uzay Kayaları, ücretsiz",
      description: "Uzay gemini uçur, ikiye bölünen kayaları parçala, uçan dairelerden kaç. Telefonda ve bilgisayarda ücretsiz uzay oyunu, indirme yok.",
    },
    fr: {
      title: "Jeu de vaisseau spatial gratuit en ligne",
      description: "Pilotez un vaisseau, cassez les rochers de l'espace qui se brisent en deux et évitez les soucoupes. Jeu de vaisseau gratuit sur mobile et PC.",
    },
    de: {
      title: "Raumschiff-Spiel kostenlos: Weltraumfelsen",
      description: "Flieg ein Raumschiff, zerschieß Weltraumfelsen, die in zwei Teile zerbrechen, und weich Untertassen aus. Kostenlos am Handy und PC, ohne Download.",
    },
    it: {
      title: "Asteroidi: gioco gratis online",
      description: "Pilota un’astronave a forma di ninfea, distruggi asteroidi e schiva i dischi volanti. Sparatutto spaziale gratis, con sfida del giorno e gare.",
    },
    pl: {
      title: "Asteroidy: darmowa gra online",
      description: "Steruj statkiem w kształcie liścia lilii wodnej, niszcz skały, które rozpadają się na pół, i unikaj spodków. Darmowe Asteroidy na telefon i komputer, z wyzwaniem dnia i wyścigami.",
    },
    nl: {
      title: "Space Rocks: gratis asteroidenspel online",
      description: "Vlieg met een lelieblad-ruimteschip, schiet ruimterotsen die splitsen en ontwijk ufo's. Gratis asteroidenspel voor telefoon en pc, met Dagelijks en races.",
    },
    sv: {
      title: "Asteroidspel: Space Rocks gratis online",
      description: "Flyg ett näckrosskepp, spräng rymdstenar som delas i två och undvik tefat. Gratis asteroidspel för mobil och dator, med daglig utmaning och race.",
    },
    ja: {
      title: "隕石シューティング：無料の隕石ゲーム",
      description: "スイレンの葉の宇宙船を操り、2つに割れる隕石を撃ち、円盤をよけよう。スマホでもパソコンでも遊べる無料の隕石シューティング。デイリーとレース対戦つき。",
    },
    ko: {
      title: "운석 게임: 무료 우주 슈팅",
      description: "우주선을 몰고 둘로 쪼개지는 운석을 부수고 비행접시를 피하세요. 폰과 컴퓨터용 무료 운석 슈팅 게임, 데일리와 대결 모드까지.",
    },
  },
  minigolf: {
    en: {
      title: "Mini Golf Game: Play Free Online",
      description: "Free 3D mini golf online: four 9-hole courses with hedge mazes, neon mazes, canyon drops and snowy hills. A Daily course and online parties for up to 8.",
    },
    es: {
      title: "Minigolf online gratis",
      description: "Minigolf 3D online gratis: cuatro recorridos de 9 hoyos con laberintos de setos, neón, cañones y colinas nevadas. Diario y fiestas online de hasta 8.",
    },
    pt: {
      title: "Mini Golf online grátis",
      description: "Mini golf 3D grátis online: quatro percursos de 9 buracos com labirintos de sebes, neon, cânions e morros nevados. Diário e festas online com até 8.",
    },
    tr: {
      title: "Mini Golf oyna: ücretsiz online oyun",
      description: "Ücretsiz 3D mini golf: çit labirentleri, neon, kanyon ve karlı tepelerle 9 delikli dört parkur. Günlük parkur ve 8 kişiye kadar online partiler.",
    },
    fr: {
      title: "Mini-golf en ligne gratuit",
      description: "Mini-golf 3D gratuit en ligne : quatre parcours de 9 trous avec labyrinthes de haies, néon, canyons et collines enneigées. Quotidien et parties en ligne à 8.",
    },
    de: {
      title: "Minigolf spielen: kostenlos online",
      description: "Kostenloses 3D-Minigolf online: vier Plätze mit je 9 Bahnen, Heckenlabyrinthen, Neon, Canyons und Schneehügeln. Tagesspiel und Online-Partys bis 8.",
    },
    it: {
      title: "Minigolf: gioca gratis online",
      description: "Minigolf 3D gratis online: quattro percorsi da 9 buche con labirinti di siepi, neon, canyon e colline innevate. Sfida del giorno e feste online fino a 8.",
    },
    pl: {
      title: "Minigolf: graj online za darmo",
      description: "Darmowy minigolf 3D: cztery pola po 9 dołków z labiryntami z żywopłotu, neonem, kanionami i śnieżnymi wzgórzami. Wyzwanie dnia i imprezy online do 8 osób.",
    },
    nl: {
      title: "Minigolf spelen: gratis online",
      description: "Gratis 3D-minigolf: vier banen van 9 holes met heggenlabyrinten, neonlabyrinten, canyons en sneeuwheuvels. Dagelijkse baan en online potjes tot 8 spelers.",
    },
    sv: {
      title: "Minigolf: Spela gratis online",
      description: "Gratis 3D-minigolf online: fyra 9-hålsbanor med häcklabyrinter, neonlabyrinter, kanjonfall och snöiga backar. Daglig bana och onlinespel för upp till 8.",
    },
    ja: {
      title: "ミニゴルフ：無料でオンラインプレイ",
      description: "無料の3Dミニゴルフ。生け垣の迷路、ネオンの迷路、渓谷の落下、雪の丘など、9ホールの4コース。デイリーコースと、最大8人のオンラインパーティーも。",
    },
    ko: {
      title: "미니골프 게임: 무료 온라인 3D",
      description: "무료 3D 미니골프: 생울타리 미로, 네온 미로, 협곡 낙차, 눈 덮인 언덕이 있는 9홀 코스 네 곳. 데일리 코스와 최대 8명 온라인 파티.",
    },
  },
  whackamole: {
    en: {
      title: "Whack-a-Mole Game: Play Free Online",
      description: "Play Whack-a-Mole free: bonk moles at a fairground stall, grab golden moles, let the baby mole sleep. 60-second rounds, a Daily and online races. No download.",
    },
    es: {
      title: "Whack a Mole gratis: juego de topos online",
      description: "Juega gratis a Golpea al topo (whack a mole): da a los topos, caza los dorados y no toques al topito. Rondas de 60 s, reto diario y carreras online.",
    },
    pt: {
      title: "Whack a Mole grátis: jogo da toupeira",
      description: "Jogue Acerte a Toupeira (whack a mole): acerte as toupeiras, pegue as douradas e poupe a toupeirinha. Rodadas de 60 s, desafio diário e corrida online.",
    },
    tr: {
      title: "Köstebek Oyunu: Köstebek Vurma, Ücretsiz",
      description: "Ücretsiz köstebek vurma oyunu: köstebeklere vur, altın köstebekleri kap, uyuyan yavru köstebeğe dokunma. 60 saniyelik turlar, günlük tur ve online yarış.",
    },
    fr: {
      title: "Tape-taupe gratuit : le jeu de la taupe",
      description: "Jouez gratuitement au tape-taupe : tapez les taupes, visez les dorées, épargnez le bébé taupe qui dort. Manches de 60 s, défi du jour et courses en ligne.",
    },
    de: {
      title: "Hau den Maulwurf: Maulwurf-Spiel kostenlos",
      description: "Hau den Maulwurf kostenlos online: Maulwürfe hauen, goldene schnappen, das schlafende Maulwurfbaby schonen. 60-Sekunden-Runden, Tagesrunde und Wettläufe.",
    },
    it: {
      title: "Acchiappa la talpa: gioca gratis online",
      description: "Gioca ad Acchiappa la talpa gratis: colpisci le talpe al luna park, prendi quelle dorate, lascia stare la talpina. Round da 60 secondi e gare.",
    },
    pl: {
      title: "Uderz kreta: graj online za darmo",
      description: "Zagraj w Uderz kreta za darmo: stukaj krety w jarmarcznej budzie, łap złote i omijaj śpiącego krecika. Rundy po 60 sekund, wyzwanie dnia i wyścigi online. Bez pobierania.",
    },
    nl: {
      title: "Mollen meppen: gratis online spelen",
      description: "Speel gratis Mollen meppen: mep mollen in de kermiskraam, pak gouden mollen, spaar het slapende molletje. Rondes van 60 seconden, Dagelijks en races.",
    },
    sv: {
      title: "Whack-a-Mole: Spela gratis online",
      description: "Spela Whack-a-Mole gratis: klubba mullvadar i tivolit, fånga guldmullvadar och skona den sovande mullvadsungen. 60-sekundersrundor, daglig utmaning, race.",
    },
    ja: {
      title: "もぐらたたき：無料でオンラインプレイ",
      description: "無料で遊べるもぐらたたき。お祭りの屋台でもぐらをたたき、金のもぐらをねらい、眠る赤ちゃんもぐらはよけよう。1ラウンド60秒、デイリー、オンラインレースも。ダウンロード不要。",
    },
    ko: {
      title: "두더지 게임: 무료 두더지 게임",
      description: "두더지 게임를 무료로: 축제 노점에서 두더지를 치고 황금 두더지를 잡고 잠든 아기 두더지는 넘기세요. 60초 라운드, 데일리, 온라인 대결. 설치 없이.",
    },
  },
  dinorun: {
    en: {
      title: "Dino Run: Free Dinosaur Game Online",
      description: "Jump the reeds, duck the dragonflies and run as far as you can. A free dinosaur game for phone and computer, with daily runs and races.",
    },
    es: {
      title: "Juego del dinosaurio gratis: Dino Run",
      description: "Salta juncos, agáchate bajo las libélulas y corre lo más lejos posible. Juego del dinosaurio gratis para móvil y PC, sin descargas.",
    },
    pt: {
      title: "Jogo do Dinossauro grátis: Dino Run",
      description: "Pule juncos, abaixe sob as libélulas e corra o mais longe que puder. Jogo do dinossauro grátis no celular e no PC, com corridas online.",
    },
    tr: {
      title: "Dinozor Oyunu: Dino Run, ücretsiz oyna",
      description: "Sazların üstünden atla, yusufçukların altından geç, olabildiğince uzağa koş. Telefonda ve bilgisayarda ücretsiz dinozor oyunu, indirme yok.",
    },
    fr: {
      title: "Jeu du dinosaure gratuit : Dino Run",
      description: "Sautez les roseaux, baissez-vous sous les libellules et courez le plus loin possible. Jeu du dinosaure gratuit sur mobile et PC, sans téléchargement.",
    },
    de: {
      title: "Dino-Spiel kostenlos online: Dino Run",
      description: "Über Schilf springen, unter Libellen ducken und so weit laufen wie möglich. Kostenloses Dino-Spiel für Handy und PC, ohne Download.",
    },
    it: {
      title: "Gioco del dinosauro: gratis online",
      description: "Salta le canne, abbassati davanti alle libellule e corri più lontano che puoi. Gioco del dinosauro gratis per telefono e computer, con gare.",
    },
    pl: {
      title: "Gra dinozaur: darmowy bieg online",
      description: "Przeskakuj trzciny, uchylaj się przed ważkami i biegnij jak najdalej. Darmowa gra dinozaur na telefon i komputer, z codziennymi biegami i wyścigami.",
    },
    nl: {
      title: "Dino Run: gratis dinospel online spelen",
      description: "Spring over het riet, duik onder de libellen door en ren zo ver je kunt. Gratis dinospel voor telefoon en computer, met dagelijkse runs en races.",
    },
    sv: {
      title: "Dino Run: Gratis dinospel online",
      description: "Hoppa över vass, ducka under trollsländor och spring så långt du kan. Ett gratis dinospel för mobil och dator, med dagliga lopp och race.",
    },
    ja: {
      title: "恐竜ゲーム：無料オンラインで遊べるダイノラン",
      description: "葦をジャンプでかわし、トンボをしゃがんでよけて、どこまでも走ろう。スマホでもパソコンでも遊べる無料の恐竜ゲーム。デイリーランやレースもあります。",
    },
    ko: {
      title: "공룡게임: 무료 공룡 달리기",
      description: "갈대를 뛰어넘고 잠자리를 피해 최대한 멀리 달리세요. 폰과 컴퓨터용 무료 공룡게임, 매일 달리기와 대결까지.",
    },
  },
  mancala: {
    en: {
      title: "Mancala Online Free: Play a Friend or Hops",
      description: "Play Mancala free online: sow stones, land in your store for extra turns and capture. Beat Hops from Easy to Hard, play a friend or try the Daily puzzle.",
    },
    es: {
      title: "Mancala online gratis: juega con amigos",
      description: "Juega al Mancala gratis: siembra piedras, gana turnos extra y captura. Contra Hops de fácil a difícil, con un amigo online o en el puzle diario.",
    },
    pt: {
      title: "Mancala online grátis: jogue com amigos",
      description: "Jogue Mancala grátis: semeie as pedras, ganhe jogadas extras e capture. Contra o Hops do fácil ao difícil, com um amigo online ou no desafio diário.",
    },
    tr: {
      title: "Mangala Oyunu: Online Mangala Oyna, Ücretsiz",
      description: "Mangala oyna: taşları dağıt, hazinene düşürüp bir daha oyna, rakibin taşlarını topla. Hops'a karşı, arkadaşınla online ya da günlük bulmacada. Ücretsiz.",
    },
    fr: {
      title: "Mancala en ligne gratuit : jouez avec un ami",
      description: "Jouez au mancala, cousin de l'awalé : semez, rejouez en finissant dans votre grenier et capturez. Contre Hops, un ami en ligne ou le défi du jour.",
    },
    de: {
      title: "Kalaha Spiel: kostenlos online spielen",
      description: "Kalaha kostenlos online: Steine verteilen, im eigenen Speicher landen und nochmal ziehen, erbeuten. Gegen Hops, mit Freunden online oder im Tagesrätsel.",
    },
    it: {
      title: "Mancala online gratis: sfida un amico o Hops",
      description: "Gioca a Mancala gratis online: semina i sassolini, finisci nel tuo deposito per turni extra e cattura. Batti Hops, sfida un amico o l’enigma del giorno.",
    },
    pl: {
      title: "Mancala online za darmo: zagraj z Hops lub znajomym",
      description: "Mancala online za darmo: rozsiewaj kamienie, wpadaj do magazynu po dodatkowy ruch i zbijaj. Pokonaj Hops, zagraj ze znajomym lub spróbuj łamigłówki dnia.",
    },
    nl: {
      title: "Mancala gratis online: tegen Hops of een vriend",
      description: "Speel Mancala gratis: zaai stenen, speel extra beurten en vang stenen. Versla Hops van Makkelijk tot Moeilijk of speel tegen een vriend.",
    },
    sv: {
      title: "Kalaha online gratis: Spela mot Hops eller vän",
      description: "Spela Kalaha gratis online: dela ut stenar, landa i din kalaha för extra drag och fånga. Slå Hops från Lätt till Svår eller spela mot en vän.",
    },
    ja: {
      title: "マンカラ無料オンライン｜Hopsや友だちと対戦",
      description: "無料のマンカラをオンラインで。石をまいて、自分のストアに入れば追加ターン、相手の石も取れます。Hopsとかんたん〜むずかしいで対戦、友だちとも遊べます。今日のパズルも。",
    },
    ko: {
      title: "만칼라 무료 온라인: 친구나 홉스와",
      description: "만칼라를 무료로: 돌을 뿌리고 창고에서 끝나면 한 번 더, 상대 돌을 잡아요. 쉬움부터 어려움까지 홉스를 이기거나 친구와, 또는 데일리 퍼즐.",
    },
  },
  spades: {
    en: {
      title: "Spades Card Game: Play Free Online",
      description: "Play Spades free online: team up with Hops, bid your tricks, go Nil and trump with spades. Easy to Hard, a Daily deal and online tables with friends.",
    },
    es: {
      title: "Spades online gratis: juego de cartas de picas",
      description: "Juega a Spades gratis: forma pareja con Hops, apuesta tus bazas, prueba el Nil y gana con picas. De fácil a difícil, reparto diario y mesas online.",
    },
    pt: {
      title: "Spades online grátis: jogo de cartas",
      description: "Jogue Spades grátis: faça dupla com o Hops, aposte suas vazas, arrisque o Nil e corte com espadas. Do fácil ao difícil, mão diária e mesas online.",
    },
    tr: {
      title: "Spades oyna: ücretsiz eşli kart oyunu",
      description: "Spades'i ücretsiz oyna: Hops'la takım ol, kaç el alacağını söyle, Nil de ve maçayla kes. Kolaydan zora, günlük dağıtım ve arkadaşlarla online masa.",
    },
    fr: {
      title: "Spades en ligne gratuit : jeu de cartes",
      description: "Jouez au Spades gratuitement : faites équipe avec Hops, annoncez vos plis, tentez le Nil et coupez à pique. Du facile au difficile, donne du jour.",
    },
    de: {
      title: "Spades online spielen: Kartenspiel gratis",
      description: "Spades kostenlos spielen: Im Team mit Hops Stiche ansagen, Nil wagen und mit Pik stechen. Leicht bis schwer, Tagesblatt und Online-Tische mit Freunden.",
    },
    it: {
      title: "Spades: gioco di carte gratis online",
      description: "Gioca a Spades gratis online: fai squadra con Hops, dichiara le prese, vai a Nil e taglia con le picche. Da Facile a Difficile, con tavoli online.",
    },
    pl: {
      title: "Spades: gra karciana online za darmo",
      description: "Zagraj w Spades za darmo online: twórz parę z Hops, licytuj lewy, zagraj Nil i przebijaj pikami. Od łatwego do trudnego, rozdanie dnia i stoły online ze znajomymi.",
    },
    nl: {
      title: "Spades kaartspel: gratis online spelen",
      description: "Speel Spades gratis: speel samen met Hops, bied je slagen, ga Nil en troef met schoppen. Makkelijk tot Moeilijk, dagelijkse deal, online tafels.",
    },
    sv: {
      title: "Spader: Spela kortspelet gratis online",
      description: "Spela Spader gratis: bilda lag med Hops, buda dina stick, satsa på Nil och trumfa med spader. Lätt till Svår, daglig giv och onlinebord med vänner.",
    },
    ja: {
      title: "スペード：トランプゲームを無料でオンライン対戦",
      description: "無料でスペードをオンラインで。Hopsとチームを組んで、取るトリック数を宣言、ニルに挑戦、スペードを切り札に。かんたん〜むずかしい、デイリーディール、友だちとのオンライン卓も。",
    },
    ko: {
      title: "스페이드 카드게임: 무료 온라인",
      description: "스페이드를 무료로: 홉스와 팀을 이뤄 트릭을 비딩하고, 닐에 도전하고, 스페이드로 이기세요. 쉬움부터 어려움까지, 데일리 딜, 친구와 온라인 테이블.",
    },
  },
  pyramid: {
    en: {
      title: "Pyramid Solitaire: Play Free Online",
      description: "Play Pyramid Solitaire free: pair cards that add up to 13 and clear the pyramid. Every deal is winnable. Easy to Hard, a Daily deal, Teach me. No download.",
    },
    es: {
      title: "Solitario Pirámide gratis online",
      description: "Juega al Solitario Pirámide gratis: junta cartas que sumen 13 y despeja la pirámide. Todos los repartos tienen solución. Fácil a difícil y reparto del día.",
    },
    pt: {
      title: "Paciência Pirâmide grátis online",
      description: "Jogue Paciência Pirâmide grátis: junte cartas que somam 13 e limpe a pirâmide. Toda mão tem solução. Do fácil ao difícil, mão do dia e dicas do Hops.",
    },
    tr: {
      title: "Piramit Solitaire: ücretsiz online oyna",
      description: "Piramit Solitaire'i ücretsiz oyna: toplamı 13 eden kartları eşle, piramidi temizle. Her dağıtım çözülebilir. Kolaydan zora, günün dağıtımı, indirme yok.",
    },
    fr: {
      title: "Pyramide Solitaire gratuit en ligne",
      description: "Pyramide Solitaire gratuit : associez des cartes qui font 13 et videz la pyramide. Chaque donne est gagnable. Du facile au difficile, donne du jour.",
    },
    de: {
      title: "Solitär Pyramide kostenlos online spielen",
      description: "Solitär Pyramide kostenlos: Paare mit der Summe 13 ablegen und die Pyramide abräumen. Jedes Spiel lösbar. Leicht bis schwer, Tagesblatt, ohne Download.",
    },
    it: {
      title: "Solitario Piramide: gioca gratis online",
      description: "Gioca al Solitario Piramide gratis: abbina le carte che sommano 13 e svuota la piramide. Ogni mano si può vincere. Da Facile a Difficile.",
    },
    pl: {
      title: "Pasjans Piramida: graj online za darmo",
      description: "Zagraj w Pasjansa Piramidę za darmo: łącz karty dające razem 13 i oczyść piramidę. Każde rozdanie da się wygrać. Od łatwego do trudnego, rozdanie dnia, Naucz mnie.",
    },
    nl: {
      title: "Piramide patience: gratis online spelen",
      description: "Speel Piramide patience gratis: combineer kaarten tot 13 en ruim de piramide op. Elke deal is winbaar. Makkelijk tot Moeilijk, dagelijkse deal.",
    },
    sv: {
      title: "Pyramidpatiens: Spela gratis online",
      description: "Spela Pyramidpatiens gratis: para ihop kort som blir 13 och rensa pyramiden. Alla givar går att vinna. Lätt till Svår, daglig giv, Lär mig.",
    },
    ja: {
      title: "ピラミッドソリティア：無料でオンラインプレイ",
      description: "無料のピラミッドソリティア。足して13になるカードをペアにして、ピラミッドを崩そう。どのゲームも必ずクリアできます。かんたん〜むずかしい、デイリー、教えて機能つき。ダウンロード不要。",
    },
    ko: {
      title: "피라미드 솔리테어: 무료 온라인",
      description: "피라미드 솔리테어를 무료로: 합이 13인 카드 짝을 지어 피라미드를 비우세요. 모든 판은 깰 수 있어요. 쉬움부터 어려움까지, 데일리 딜, 알려 줘. 설치 없이.",
    },
  },
  toepen: {
    en: {"title": "Toepen: Play the Dutch Bluffing Card Game Online", "description": "Play Toepen free online: only the last trick counts. Knock to raise the stake, bluff, stay in or fold. Hops and friends at the table, or play with friends."},
    es: {"title": "Toepen online gratis: el juego de cartas holandés", "description": "Juega al Toepen gratis online: solo cuenta la última baza. Sube la apuesta, farolea, sigue o retírate. Con Hops o con amigos, sin descargas."},
    pt: {"title": "Toepen: Jogo de Cartas Holandês de Blefe Online", "description": "Jogue Toepen grátis online: só a última vaza conta. Dê Toep!, aumente a aposta, blefe e decida: topar ou correr. Jogue com amigos."},
    tr: {"title": "Toepen Oyna: Hollanda Blöf Kart Oyunu Online", "description": "Toepen'i ücretsiz online oyna: yalnızca son el sayılır. Toep! de, bahsi yükselt, blöf yap. Hops'a karşı ya da arkadaşlarınla oyna."},
    fr: {"title": "Toepen en ligne : jeu de cartes néerlandais gratuit", "description": "Jouez gratuitement à Toepen : seul le dernier pli compte. Relancez la mise, bluffez, suivez ou couchez-vous. Contre Hops ou entre amis."},
    de: {"title": "Toepen online spielen: das niederländische Kartenspiel", "description": "Toepen kostenlos online spielen: Nur der letzte Stich zählt. Klopfe, bluffe, geh mit oder passe. Mit Hops am Tisch oder mit Freunden."},
    it: {"title": "Toepen online gratis: gioco di carte olandese col bluff", "description": "Gioca a Toepen online gratis: conta solo l'ultima presa. Bussa per alzare la posta, bluffa, resta o passa. Con Hops o con gli amici."},
    pl: {"title": "Toepen online: holenderska gra karciana z blefem", "description": "Zagraj w Toepen za darmo online: liczy się tylko ostatnia lewa. Pukaj, blefuj, graj dalej lub pasuj. Przy stole Hops albo znajomi."},
    nl: {"title": "Toepen online: gratis kaartspel met bluf", "description": "Speel gratis Toepen online: alleen de laatste slag telt. Toep, bluf, ga mee of pas, met vuile was en strafpunten. Tegen Hops of online met vrienden."},
    sv: {"title": "Toepen: spela holländska bluffkortspelet online", "description": "Spela Toepen gratis online: bara sista sticket räknas. Knacka för att höja insatsen, bluffa, häng med eller lägg dig. Mot Hops eller med vänner."},
    ja: {"title": "トゥーペン：オランダのブラフ系トランプゲームをオンラインで", "description": "トゥーペンを無料でオンラインで。勝負は最後のトリックだけ。ノックでかけ金を上げて、ブラフ、勝負、降りるを選ぼう。Hopsや友だちと同じ卓で遊べます。"},
    ko: {"title": "토펀: 네덜란드 블러핑 카드게임 온라인", "description": "토펀을 무료로: 마지막 트릭만 쳐요. 노크해서 판돈을 올리고, 블러핑하고, 남거나 접으세요. 홉스와 친구들, 또는 친구들과 함께."},
  },
  plump: {
    en: {"title": "Oh Hell Card Game: Play Free Online", "description": "Play Oh Hell free online: bid exactly how many tricks you'll take, from 10 cards down to 1 and back. Plump and Boerenbridge rules too, solo or with friends."},
    es: {"title": "Oh Hell: juego de cartas gratis online", "description": "Juega al Oh Hell gratis online: apuesta cuántas bazas harás, de 10 cartas a 1 y vuelta. Con reglas Plump y Boerenbridge, solo o con amigos."},
    pt: {"title": "Oh Hell: jogo de cartas grátis online", "description": "Jogue Oh Hell grátis online: aposte quantas vazas vai fazer, de 10 cartas até 1 e de volta. Regras Plump e Boerenbridge, sozinho ou com amigos."},
    tr: {"title": "Oh Hell Kart Oyunu: Ücretsiz Online Oyna", "description": "Oh Hell'i ücretsiz online oyna: kaç el alacağını tam tahmin et, 10 karttan 1'e ve geri. Plump ve Boerenbridge kuralları da var. Arkadaşlarla da oyna."},
    fr: {"title": "Oh Hell : jeu de cartes gratuit en ligne", "description": "Jouez à Oh Hell gratuitement : annoncez exactement vos plis, de 10 cartes à 1 et retour. Règles Plump et Boerenbridge, seul ou entre amis."},
    de: {"title": "Oh Hell Kartenspiel: Kostenlos online spielen", "description": "Oh Hell kostenlos online spielen: Sag genau an, wie viele Stiche du machst. Mit Plump und Boerenbridge, solo oder mit Freunden."},
    it: {"title": "Oh Hell: gioco di carte gratis online", "description": "Gioca a Oh Hell gratis online: dichiara quante prese farai, da 10 carte a 1 e ritorno. Anche con le regole Plump e Boerenbridge, da solo o con gli amici."},
    pl: {"title": "Oh Hell – gra karciana online za darmo", "description": "Zagraj w Oh Hell za darmo online: zgłoś, ile lew weźmiesz, od 10 kart do 1 i z powrotem. Zasady Plump i Boerenbridge, solo lub ze znajomymi."},
    nl: {"title": "Boerenbridge online: gratis spelen", "description": "Speel gratis Boerenbridge online: bied precies hoeveel slagen je haalt, van 1 tot 10 kaarten en terug. Met gedraaide troef en scorelijst, ook met vrienden."},
    sv: {"title": "Plump kortspel: spela gratis online", "description": "Spela Plump gratis online: bjud exakt hur många stick du tar, från 10 kort ner till 1 och upp igen. Svenska regler, protokoll och spel med vänner."},
    ja: {"title": "オーヘル：トランプゲームを無料でオンライン", "description": "オーヘルを無料でオンラインで。取るトリック数をぴったり宣言しよう。10枚から1枚まで減らして、また10枚へ。プランプやボーレンブリッジのルールにも対応、ひとりでも友だちとも。"},
    ko: {"title": "오 헬 카드게임: 무료 온라인", "description": "오 헬을 무료로: 10장부터 1장까지 내려갔다 올라오며 딸 트릭 수를 정확히 비딩하세요. 플럼프와 부렌브리지 규칙도, 혼자 또는 친구와."},
  },
  klaverjassen: {
    en: {"title": "Klaverjassen: Play the Dutch Card Game Free Online", "description": "Play Klaverjassen free online with Hops as your partner: roem, stuk, nat and pit, Rotterdam or Amsterdam rules. Easy to Hard and online tables with friends."},
    es: {"title": "Klaverjassen: juego de cartas holandés gratis online", "description": "Juega gratis a Klaverjassen online con Hops: roem, stuk, nat y pit, reglas Rotterdam o Amsterdam. Niveles fácil a difícil y mesas con amigos."},
    pt: {"title": "Klaverjassen Online Grátis: jogo de cartas holandês", "description": "Jogue Klaverjassen grátis online com Hops de parceiro: roem, stuk, nat e pit, regras Rotterdam ou Amsterdam. Fácil a Difícil e mesas online com amigos."},
    tr: {"title": "Klaverjassen: Hollanda Kâğıt Oyunu Ücretsiz Online Oyna", "description": "Klaverjassen'i ücretsiz oyna: Hops ortağın, roem, stuk, nat, pit, Rotterdam ve Amsterdam kuralları. Kolaydan Zora seviyeler, arkadaşlarla online masa."},
    fr: {"title": "Klaverjassen : jeu de cartes néerlandais gratuit en ligne", "description": "Jouez gratuitement au Klaverjassen avec Hops pour partenaire : roem, stuk, nat et pit, règles Rotterdam ou Amsterdam, niveaux Facile à Difficile, tables entre amis."},
    de: {"title": "Klaverjassen kostenlos online spielen | Kartenspiel", "description": "Klaverjassen kostenlos online spielen mit Hops als Partner: Roem, Stuk, nat und Pit, Rotterdam- oder Amsterdam-Regeln, auch mit Freunden am Tisch."},
    it: {"title": "Klaverjassen: gioco di carte olandese gratis online", "description": "Gioca gratis a Klaverjassen online con Hops come compagno: roem, stuk, nat e pit, regole Rotterdam o Amsterdam. Da facile a difficile, anche con amici."},
    pl: {"title": "Klaverjassen online za darmo – holenderska gra w karty", "description": "Zagraj w Klaverjassen online za darmo: roem, stuk, nat i pit, zasady Rotterdam lub Amsterdam, partner Hops, poziomy od łatwego do trudnego."},
    nl: {"title": "Klaverjassen online: gratis Rotterdams en Amsterdams", "description": "Klaverjassen online, gratis en zonder account: speel Rotterdams of Amsterdams met Hops als maat. Roem, stuk, nat en pit, 16 potjes, ook met vrienden."},
    sv: {"title": "Klaverjassen: spela holländskt kortspel gratis online", "description": "Spela Klaverjassen gratis online med Hops som partner: roem, stuk, nat och pit, Rotterdam- eller Amsterdamregler. Nivåer och bord med vänner."},
    ja: {"title": "クラバージャス：オランダのトランプゲームを無料で", "description": "Hopsをパートナーにクラバージャスを無料でオンラインで。ロエム、スタク、ナット、ピット、ロッテルダム式もアムステルダム式も。かんたん〜むずかしい、友だちとのオンライン卓も。"},
    ko: {"title": "클라버야센: 네덜란드 카드게임 무료 온라인", "description": "클라버야센을 무료로 홉스와 파트너가 되어: 룸, 스튁, 낫, 핏, 로테르담 또는 암스테르담 규칙. 쉬움부터 어려움까지, 친구와 온라인 테이블."},
  },
  belote: {
    en: {
      title: "Belote: Play the French Card Game Free Online",
      description: "Play Belote free online: take trumps with Hops as your partner, call belote and rebelote, avoid going dedans. Easy to Hard and online tables with friends.",
    },
    es: {
      title: "Belote online gratis: juego de cartas francés",
      description: "Juega a la belote gratis: forma pareja con Hops, toma el triunfo, canta belote y rebelote. Reglas clásicas, de fácil a difícil y mesas online con amigos.",
    },
    pt: {
      title: "Belote online grátis: jogo de cartas francês",
      description: "Jogue Belote grátis: faça dupla com o Hops, pegue o trunfo, cante belote e rebelote. Regras clássicas, do fácil ao difícil e mesas online com amigos.",
    },
    tr: {
      title: "Belote oyna: ücretsiz Fransız kart oyunu",
      description: "Belote'u ücretsiz oyna: Hops'la ortak ol, kozu al, belote ve rebelote de. Klasik Fransız kuralları, kolaydan zora seviyeler ve arkadaşlarla online masa.",
    },
    fr: {
      title: "Belote en ligne gratuite : belote classique",
      description: "Jouez à la belote en ligne gratuitement : prenez l'atout avec Hops, belote-rebelote, dix de der, capot. Trois niveaux, Apprends-moi et parties entre amis.",
    },
    de: {
      title: "Belote online spielen: kostenlos, ohne Anmeldung",
      description: "Belote kostenlos online spielen: mit Hops als Partner Trumpf nehmen, Belote und Rebelote ansagen, Capot holen. Leicht bis schwer, online mit Freunden.",
    },
    it: {
      title: "Belote: gioca gratis al gioco di carte",
      description: "Gioca a Belote gratis online: scegli l’atout con Hops come compagno, dichiara belote e rebelote ed evita il dedans. Da Facile a Difficile.",
    },
    pl: {
      title: "Belote: francuska gra karciana online za darmo",
      description: "Zagraj w Belote za darmo online: wybieraj atu z Hops jako partnerem, zgłaszaj belote i rebelote, unikaj dedans. Od łatwego do trudnego i stoły online ze znajomymi.",
    },
    nl: {
      title: "Belote online: gratis Frans kaartspel spelen",
      description: "Speel Belote gratis: kies troef met Hops als partner, roep belote en rebelote en ga niet dedans. Makkelijk tot Moeilijk, online tafels met vrienden.",
    },
    sv: {
      title: "Belote: Spela det franska kortspelet gratis",
      description: "Spela Belote gratis online: ta trumf med Hops som partner, säg belote och rebelote, undvik att gå dedans. Lätt till Svår och bord online med vänner.",
    },
    ja: {
      title: "ブロット：フランスのトランプゲームを無料でオンライン",
      description: "ブロットを無料でオンラインで。Hopsとペアで切り札を決め、ベロートとルベロートを宣言、デダンに注意。かんたん〜むずかしい、友だちとのオンライン卓も。",
    },
    ko: {
      title: "블로트: 프랑스 카드게임 무료 온라인",
      description: "블로트를 무료로: 홉스와 파트너가 되어 으뜸패를 정하고 벨로트와 르벨로트를 외치세요. 쉬움부터 어려움까지, 친구와 온라인 테이블.",
    },
  },
  chinesecheckers: {
    en: {
      title: "Chinese Checkers Online: Play Free with Friends",
      description: "Play Chinese Checkers free: hop your marbles across the star against Hops and his pond friends, or online with 2 to 6 friends. No download, no account.",
    },
    es: {
      title: "Damas chinas online gratis con amigos",
      description: "Juega a las damas chinas gratis: salta con tus canicas por la estrella contra Hops y sus amigos, u online con 2 a 6 amigos. Sin descargas ni cuenta.",
    },
    pt: {
      title: "Damas chinesas online grátis com amigos",
      description: "Jogue damas chinesas grátis: pule com suas bolinhas pela estrela contra o Hops e amigos, ou online com 2 a 6 amigos. Sem download e sem cadastro.",
    },
    tr: {
      title: "Çin daması online: arkadaşlarınla oyna",
      description: "Çin damasını ücretsiz oyna: bilyelerinle yıldızın öbür ucuna atla. Hops ve arkadaşlarına karşı ya da 2-6 kişiyle online. İndirme yok, üyelik yok.",
    },
    fr: {
      title: "Dames chinoises en ligne : jouez entre amis",
      description: "Jouez aux dames chinoises gratuitement : faites sauter vos billes à travers l'étoile contre Hops et ses amis, ou en ligne de 2 à 6. Sans compte.",
    },
    de: {
      title: "Sternhalma online kostenlos mit Freunden",
      description: "Sternhalma kostenlos spielen: Spring mit deinen Murmeln über den Stern, gegen Hops und seine Teichfreunde oder online mit 2 bis 6 Freunden. Ohne Anmeldung.",
    },
    it: {
      title: "Dama cinese online: gioca gratis con gli amici",
      description: "Gioca a Dama cinese gratis: salta con le tue biglie attraverso la stella contro Hops, oppure online con 2-6 amici. Senza download né account.",
    },
    pl: {
      title: "Chińskie warcaby online: graj za darmo ze znajomymi",
      description: "Zagraj w Chińskie warcaby za darmo: przeskakuj pionkami przez gwiazdę z Hops i jego przyjaciółmi znad stawu albo online z 2–6 znajomymi. Bez pobierania i konta.",
    },
    nl: {
      title: "Chinees dammen online: gratis met vrienden",
      description: "Speel Chinees dammen gratis: hop je knikkers over de ster, tegen Hops en zijn vijvervrienden of online met 2 tot 6 vrienden. Geen download of account.",
    },
    sv: {
      title: "Kinaschack online: Spela gratis med vänner",
      description: "Spela Kinaschack gratis: hoppa med kulorna över stjärnan mot Hops och hans dammkompisar, eller online med 2 till 6 vänner. Inget konto.",
    },
    ja: {
      title: "ダイヤモンドゲーム：友だちと無料オンライン対戦",
      description: "無料のダイヤモンドゲーム。ビー玉を跳ばして星の向こう側へ、Hopsと池の仲間たちに挑戦、または2〜6人でオンライン対戦。ダウンロード・登録不要。",
    },
    ko: {
      title: "다이아몬드 게임: 친구와 무료 온라인",
      description: "다이아몬드 게임을 무료로: 홉스와 친구들을 상대로 별 모양 판 위에서 구슬을 건너뛰거나 2~6명의 친구와 온라인으로. 설치도 계정도 필요 없어요.",
    },
  },
  batak: {
    en: {
      title: "Batak Card Game: Play Free Online",
      description: "Play Batak free, the Turkish trick-taking game: bid in the auction, name trumps and make your tricks. Partners Batak too, Easy to Hard and online tables.",
    },
    es: {
      title: "Batak online gratis: juego de cartas turco",
      description: "Juega a Batak gratis, el juego de bazas turco: puja en la subasta, elige el triunfo y cumple tu contrato. Por parejas, de fácil a difícil y mesas online.",
    },
    pt: {
      title: "Batak online grátis: jogo de cartas turco",
      description: "Jogue Batak grátis, o jogo de vazas turco: dê seu lance no leilão, escolha o trunfo e cumpra o contrato. Em duplas, do fácil ao difícil e mesas online.",
    },
    tr: {
      title: "Batak Oyna: Ücretsiz İhaleli ve Eşli Batak",
      description: "Batak oyna, ücretsiz ve indirmeden: ihaleye gir, kozu seç, sözünü tut, batma! İhaleli ve Eşli Batak, kolaydan zora, günlük el ve arkadaşlarla online masa.",
    },
    fr: {
      title: "Batak en ligne gratuit : jeu de cartes turc",
      description: "Jouez au Batak gratuitement, le jeu de plis turc : enchérissez, choisissez l'atout et réussissez votre contrat. En équipe aussi, du facile au difficile.",
    },
    de: {
      title: "Batak online spielen: türkisches Kartenspiel",
      description: "Batak kostenlos spielen, das türkische Stichspiel: reizen, Trumpf bestimmen und dein Gebot schaffen. Auch zu zweit, leicht bis schwer und Online-Tische.",
    },
    it: {
      title: "Batak: gioco di carte gratis online",
      description: "Gioca a Batak gratis, il gioco di prese turco: fai la tua offerta, scegli l’atout e porta a casa le prese. Anche a coppie e con tavoli online.",
    },
    pl: {
      title: "Batak: gra karciana online za darmo",
      description: "Zagraj w Batak za darmo, turecką grę w lewy: licytuj, wybierz atu i bierz swoje lewy. Jest też Batak w parach, poziomy od łatwego do trudnego i stoły online.",
    },
    nl: {
      title: "Batak kaartspel: gratis online spelen",
      description: "Speel Batak gratis, het Turkse slagenspel: bied in de veiling, kies troef en haal je slagen. Ook met partners, Makkelijk tot Moeilijk en online tafels.",
    },
    sv: {
      title: "Batak: Spela kortspelet gratis online",
      description: "Spela Batak gratis, det turkiska stickspelet: buda på auktionen, välj trumf och ta dina stick. Även Batak i lag, Lätt till Svår och onlinebord.",
    },
    ja: {
      title: "バタク：トランプゲームを無料でオンライン",
      description: "トルコ生まれのトリックテイキング、バタクを無料で。オークションで宣言し、切り札を決めてトリックを取ろう。パートナー制バタクも、かんたん〜むずかしい、オンライン卓も。",
    },
    ko: {
      title: "바탁 카드게임: 무료 온라인",
      description: "튀르키예 트릭 테이킹 게임 바탁을 무료로: 경매로 비딩하고 으뜸패를 정해 트릭을 따내세요. 파트너 바탁, 쉬움부터 어려움까지, 온라인 테이블.",
    },
  },
  farkle: {
    en: {
      title: "Farkle: Play the Dice Game Free Online",
      description: "Play Farkle free online: roll six dice, push your luck and race Hops to 10,000. Play friends on one phone or online, with a Daily and Teach me.",
    },
    es: {
      title: "Farkle online gratis: el juego de dados Diez mil",
      description: "Juega a Farkle (Diez mil) gratis: tira seis dados, arriésgate y llega a 10.000 contra Hops, con amigos en el mismo móvil u online. Sin descargas.",
    },
    pt: {
      title: "Farkle online grátis: jogo de dados Dez mil",
      description: "Jogue Farkle (Dez mil) grátis: lance seis dados, arrisque e chegue a 10.000 contra o Hops, com amigos no mesmo celular ou online. Sem download.",
    },
    tr: {
      title: "Farkle oyna: ücretsiz online zar oyunu",
      description: "Farkle'ı ücretsiz oyna: altı zar at, şansını zorla ve 10.000'e ilk sen ulaş. Hops'a karşı, aynı telefonda ya da online arkadaşlarınla.",
    },
    fr: {
      title: "Farkle en ligne gratuit : le jeu de dés 10 000",
      description: "Jouez au Farkle (Dix mille) gratuitement : lancez six dés, prenez des risques et atteignez 10 000 contre Hops, entre amis ou en ligne.",
    },
    de: {
      title: "Farkle online spielen: Würfelspiel Zehntausend",
      description: "Farkle (Zehntausend) kostenlos spielen: sechs Würfel, Risiko oder sichern, als Erster auf 10.000. Gegen Hops, mit Freunden am Handy oder online.",
    },
    it: {
      title: "Farkle: gioca gratis online al gioco di dadi",
      description: "Gioca a Farkle gratis online: tira sei dadi, sfida la fortuna e gareggia con Hops fino a 10.000. Con gli amici sullo stesso telefono o online.",
    },
    pl: {
      title: "Farkle: gra w kości online za darmo",
      description: "Zagraj w Farkle online za darmo: rzucaj sześcioma kośćmi, ryzykuj i ścigaj się z Hops do 10 000. Graj ze znajomymi na jednym telefonie lub online, z wyzwaniem dnia i Naucz mnie.",
    },
    nl: {
      title: "Farkle: gratis dobbelspel online spelen",
      description: "Speel Farkle gratis online: gooi zes dobbelstenen, tart je geluk en race tegen Hops naar 10.000. Op één telefoon of online, plus een dagelijkse puzzel.",
    },
    sv: {
      title: "Farkle: Spela tärningsspelet gratis online",
      description: "Spela Farkle gratis online: kasta sex tärningar, chansa och racea Hops till 10 000. Spela med vänner på samma telefon eller online. Med Lär mig.",
    },
    ja: {
      title: "ファークル：サイコロゲームを無料でオンライン",
      description: "ファークルを無料でオンラインで。サイコロ6個を振って、運試しで続けるか止めるか。Hopsと10,000点を競おう。1台で友だちとも、オンラインでも。デイリーと教えても。",
    },
    ko: {
      title: "파클: 주사위 게임 무료 온라인",
      description: "파클을 무료로: 주사위 여섯 개를 굴리고 운을 시험하며 홉스보다 먼저 10,000점에. 한 폰이나 온라인으로 친구와, 데일리와 알려 줘까지.",
    },
  },
  okey101: {
    en: {
      title: "101 Okey: Play 101 Okey Online Free",
      description: "Play 101 Okey free: open with 101 points of runs and sets, lay your melds on the table and go out first. Solo or partners, against Hops' bots or online.",
    },
    tr: {
      title: "101 Okey Oyna: Ücretsiz Online 101",
      description: "101 okey oyna, üyeliksiz ve indirmeden: 101 puanla el aç, perlerini masaya diz, işle ve eli ilk sen bitir. Tekli ya da eşli, bota karşı veya online.",
    },
  },
  okey: {
    en: {
      title: "Okey Game: Play Okey Online Free",
      description: "Play Okey, the Turkish tile game, free: make runs and groups with your 14 tiles, use the okey well and finish first. Against Hops' bots or online.",
    },
    es: {
      title: "Okey online gratis: el juego de fichas turco",
      description: "Juega al Okey gratis: forma escaleras y grupos con tus 14 fichas, usa bien el okey y cierra primero. Contra los bots de Hops o en línea con amigos.",
    },
    pt: {
      title: "Okey online grátis: o jogo de pedras turco",
      description: "Jogue Okey grátis: forme sequências e trincas com suas 14 pedras, use bem o okey e bata primeiro. Contra os bots do Hops ou online com amigos.",
    },
    tr: {
      title: "Okey Oyna: Ücretsiz Online Okey",
      description: "Okey oyna, üyeliksiz ve indirmeden: 14 taşla seri ve per diz, okeyi iyi kullan, eli ilk sen bitir. Bota karşı ya da arkadaşlarınla online.",
    },
    fr: {
      title: "Okey en ligne gratuit : le jeu de tuiles turc",
      description: "Jouez à l'Okey gratuitement : formez suites et séries avec vos 14 tuiles, gardez l'okey au bon moment et finissez le premier. Contre Hops ou à plusieurs.",
    },
    de: {
      title: "Okey online spielen: das türkische Steinspiel",
      description: "Okey kostenlos spielen: Bilde Reihen und Gruppen aus deinen 14 Steinen, setz den Okey klug ein und beende als Erster. Gegen Hops oder online mit Freunden.",
    },
    it: {
      title: "Okey: gioca a Okey online gratis",
      description: "Gioca a Okey, il gioco turco con le tessere, gratis: forma scale e gruppi con 14 tessere e finisci per primo. Contro i bot di Hops o online.",
    },
    pl: {
      title: "Okey online: graj za darmo",
      description: "Zagraj w Okey, turecką grę w kafelki: układaj serie i grupy z 14 kafelków, wykorzystaj okey i skończ pierwszy. Przeciwko botom Hops lub online.",
    },
    nl: {
      title: "Okey online spelen: gratis Turks steenspel",
      description: "Speel het Turkse Okey gratis: maak reeksen en groepen met je 14 stenen, gebruik de okey slim en win als eerste. Tegen de bots van Hops of online.",
    },
    sv: {
      title: "Okey: Spela Okey online gratis",
      description: "Spela Okey, det turkiska brickspelet, gratis: bilda serier och grupper med 14 brickor, använd okey och bli först klar. Mot Hops bottar eller online.",
    },
    ja: {
      title: "オーケイ：トルコ生まれの牌ゲームを無料で",
      description: "トルコの牌ゲーム、オーケイを無料で。14枚の牌でランとグループを作り、オーケイを上手に使って一番に上がろう。Hopsのボットやオンラインで対戦。",
    },
    ko: {
      // Ahrefs KR 25 Nov 2026: 루미큐브 3.2K KD 8 is a brand with an all-brand SERP; generic words there: 타일 1.4K, 숫자 1.1K
      title: "오케이: 숫자 타일 러미 게임 무료 온라인",
      description: "숫자 타일로 즐기는 러미 게임 오케이를 무료로: 타일 14개로 같은 색 연속과 같은 숫자 묶음을 만들고 먼저 끝내세요. 봇과 대결하거나 친구와 온라인으로.",
    },
  },
  golf: {
    en: {
      title: "Golf Solitaire: Play Free Online",
      description: "Play Golf Solitaire free: move cards one higher or lower and clear all seven columns over nine holes. Every deal is winnable. Easy to Hard, a Daily hole.",
    },
    es: {
      title: "Solitario Golf gratis online",
      description: "Juega al Solitario Golf gratis: pasa cartas una más alta o más baja y despeja las siete columnas en nueve hoyos. Todo reparto tiene solución. Hoyo del día.",
    },
    pt: {
      title: "Paciência Golfe grátis online",
      description: "Jogue Paciência Golfe grátis: passe cartas uma acima ou abaixo e limpe sete colunas em nove buracos. Toda mão tem solução. Fácil a difícil, buraco do dia.",
    },
    tr: {
      title: "Golf Solitaire: ücretsiz online oyna",
      description: "Golf Solitaire'i ücretsiz oyna: bir büyük ya da bir küçük kartı at, dokuz delikte yedi sütunu temizle. Her dağıtım çözülebilir. Günün deliği de var.",
    },
    fr: {
      title: "Solitaire Golf gratuit en ligne",
      description: "Solitaire Golf gratuit : jouez une carte au-dessus ou en dessous et videz sept colonnes en neuf trous. Chaque donne est gagnable. Trou du jour inclus.",
    },
    de: {
      title: "Golf-Solitär kostenlos online spielen",
      description: "Golf-Solitär kostenlos: Karten einen Rang höher oder tiefer ablegen und in neun Löchern sieben Spalten abräumen. Jedes Spiel lösbar. Loch des Tages.",
    },
    it: {
      title: "Solitario Golf: gioca gratis online",
      description: "Gioca al Solitario Golf gratis: sposta carte di valore più alto o più basso e svuota le sette colonne in nove buche. Da Facile a Difficile.",
    },
    pl: {
      title: "Pasjans Golf: graj online za darmo",
      description: "Zagraj w Pasjansa Golf za darmo: przekładaj karty o jeden wyżej lub niżej i oczyść wszystkie siedem kolumn w dziewięciu dołkach. Każde rozdanie da się wygrać. Dołek dnia.",
    },
    nl: {
      title: "Golf patience: gratis online spelen",
      description: "Speel Golf patience gratis: leg kaarten één hoger of lager en ruim zeven kolommen op in negen holes. Elke deal is winbaar. Makkelijk tot Moeilijk.",
    },
    sv: {
      title: "Golfpatiens: Spela gratis online",
      description: "Spela Golfpatiens gratis: lägg kort ett steg högre eller lägre och rensa sju kolumner på nio hål. Varje giv går att vinna. Lätt till Svår, dagens hål.",
    },
    ja: {
      title: "ゴルフソリティア：無料でオンラインプレイ",
      description: "無料のゴルフソリティア。1つ上か下のカードを出して、9ホールで7列すべてを片づけよう。どのゲームも必ずクリアできます。かんたん〜むずかしい、今日のホールも。",
    },
    ko: {
      title: "골프 솔리테어: 무료 온라인",
      description: "골프 솔리테어를 무료로: 하나 높거나 낮은 카드를 옮겨 9홀 동안 일곱 열을 모두 비우세요. 모든 판은 깰 수 있어요. 쉬움부터 어려움까지, 데일리 홀.",
    },
  },
  tripeaks: {
    en: {
      title: "TriPeaks Solitaire: Play Free Online",
      description: "Play TriPeaks Solitaire free: play cards one higher or lower in long runs and clear all three peaks. Every deal is winnable. Easy to Hard and a Daily deal.",
    },
    es: {
      title: "Solitario TriPeaks gratis online",
      description: "Juega al Solitario TriPeaks gratis: encadena cartas una más alta o más baja y despeja los tres picos. Todo reparto tiene solución. Reparto del día.",
    },
    pt: {
      title: "Paciência TriPeaks grátis online",
      description: "Jogue Paciência TriPeaks grátis: encadeie cartas uma acima ou abaixo e limpe os três picos. Toda mão tem solução. Do fácil ao difícil e mão do dia.",
    },
    tr: {
      title: "TriPeaks Solitaire: ücretsiz online oyna",
      description: "TriPeaks Solitaire'i ücretsiz oyna: bir büyük ya da bir küçük kartları art arda oyna, üç tepeyi temizle. Her dağıtım çözülebilir. Günün dağıtımı.",
    },
    fr: {
      title: "Solitaire TriPeaks gratuit en ligne",
      description: "Solitaire TriPeaks gratuit : enchaînez les cartes au-dessus ou en dessous et videz les trois pics. Chaque donne est gagnable. Donne du jour incluse.",
    },
    de: {
      title: "TriPeaks-Solitär kostenlos online spielen",
      description: "TriPeaks-Solitär kostenlos: Karten einen Rang höher oder tiefer in langen Serien ablegen und alle drei Gipfel abräumen. Jedes Spiel lösbar. Tagesblatt.",
    },
    it: {
      title: "Solitario TriPeaks: gioca gratis online",
      description: "Gioca al Solitario TriPeaks gratis: gioca carte più alte o più basse in lunghe serie e svuota le tre cime. Da Facile a Difficile e mano del giorno.",
    },
    pl: {
      title: "Pasjans TriPeaks: graj online za darmo",
      description: "Zagraj w Pasjansa TriPeaks za darmo: dokładaj karty o jeden wyższe lub niższe w długich seriach i oczyść trzy szczyty. Każde rozdanie da się wygrać. Rozdanie dnia.",
    },
    nl: {
      title: "TriPeaks patience: gratis online spelen",
      description: "Speel TriPeaks patience gratis: leg kaarten één hoger of lager in lange reeksen en ruim de drie pieken op. Elke deal is winbaar. Makkelijk tot Moeilijk.",
    },
    sv: {
      title: "TriPeaks-patiens: Spela gratis online",
      description: "Spela TriPeaks-patiens gratis: lägg kort ett steg högre eller lägre och rensa alla tre toppar. Varje giv går att vinna. Lätt till Svår och dagens giv.",
    },
    ja: {
      title: "トライピークス：ソリティアを無料でオンライン",
      description: "無料のトライピークス。1つ上か下のカードを続けて出し、3つの山をすべて崩そう。どのゲームも必ずクリアできます。かんたん〜むずかしい、デイリーディールも。",
    },
    ko: {
      title: "트라이픽스 솔리테어: 무료 온라인",
      description: "트라이픽스 솔리테어를 무료로: 하나 높거나 낮은 카드를 길게 이어 세 봉우리를 모두 비우세요. 모든 판은 깰 수 있어요. 쉬움부터 어려움까지, 데일리 딜.",
    },
  },
  backgammon: {
    en: {
      title: "Backgammon Online Free: Play Hops or a Friend",
      description: "Play backgammon free online: matches to 1, 3 or 5 points with the doubling cube. Beat Hops from Easy to Hard, or play a friend online or on one screen.",
    },
    es: {
      title: "Backgammon online gratis: juega con amigos",
      description: "Juega al backgammon gratis: partidos a 1, 3 o 5 puntos con cubo de doblaje. Contra Hops de fácil a difícil, con un amigo online o en la misma pantalla.",
    },
    pt: {
      title: "Gamão online grátis: jogue com amigos",
      description: "Jogue gamão grátis online: partidas até 1, 3 ou 5 pontos com dado de dobra. Contra o Hops do fácil ao difícil, com um amigo online ou na mesma tela.",
    },
    tr: {
      title: "Tavla Oyna: Ücretsiz Online Tavla, 5 Sayı",
      description: "Tavla oyna: 5 sayılık maç, mars ve katmerli mars, istersen katlama zarı. Hops'a karşı kolaydan zora, arkadaşınla online ya da aynı ekranda. Ücretsiz.",
    },
    fr: {
      title: "Backgammon en ligne gratuit : jouez à deux",
      description: "Jouez au backgammon gratuit en ligne : matchs en 1, 3 ou 5 points avec le videau. Contre Hops du facile au difficile, un ami en ligne ou sur le même écran.",
    },
    de: {
      title: "Backgammon online kostenlos spielen",
      description: "Backgammon kostenlos online spielen: Matches auf 1, 3 oder 5 Punkte mit Dopplerwürfel. Gegen Hops von leicht bis schwer, mit Freunden online oder zu zweit.",
    },
    it: {
      title: "Backgammon online gratis: sfida Hops o un amico",
      description: "Gioca a backgammon gratis online: partite a 1, 3 o 5 punti con il cubo del raddoppio. Batti Hops da Facile a Difficile o sfida un amico.",
    },
    pl: {
      title: "Tryktrak online za darmo: zagraj z Hops lub znajomym",
      description: "Zagraj w tryktraka za darmo online: mecze do 1, 3 lub 5 punktów z kostką podwajającą. Pokonaj Hops od łatwego do trudnego albo zagraj ze znajomym online lub na jednym ekranie.",
    },
    nl: {
      title: "Backgammon gratis online: Hops of een vriend",
      description: "Speel backgammon gratis online: potjes tot 1, 3 of 5 punten met de dubbelsteen. Versla Hops van Makkelijk tot Moeilijk of speel tegen een vriend.",
    },
    sv: {
      title: "Backgammon online gratis: Spela mot Hops",
      description: "Spela backgammon gratis: matcher till 1, 3 eller 5 poäng med dubbleringskuben. Slå Hops, eller spela mot en vän online eller på samma skärm.",
    },
    ja: {
      title: "バックギャモン無料オンライン：Hopsや友だちと対戦",
      description: "バックギャモンを無料でオンラインで。ダブリングキューブつきの1・3・5ポイントマッチ。Hopsにかんたん〜むずかしいで挑戦、友だちとオンラインでも1台でも。",
    },
    ko: {
      title: "백가몬 무료 온라인: 홉스나 친구와",
      description: "백가몬을 무료로: 더블링 큐브와 함께 1, 3, 5점 매치. 쉬움부터 어려움까지 홉스를 이기거나 친구와 온라인 또는 한 화면에서.",
    },
  },
  shutthebox: {
    en: {
      title: "Shut the Box: Play the Dice Game Free Online",
      description: "Play Shut the Box free online: roll two dice and flip down tiles that add up. Solo, against Hops, pass the phone, online, plus a Daily.",
    },
    es: {
      title: "Cierra la Caja: juego de dados gratis online",
      description: "Juega gratis a Cierra la Caja: tira dos dados y baja las fichas que sumen la tirada. Solo, contra Hops, con amigos u online, y un reto diario.",
    },
    pt: {
      title: "Feche a Caixa: jogo de dados grátis online",
      description: "Jogue Feche a Caixa grátis: jogue dois dados e abaixe as peças que somam o resultado. Sozinho, contra o Hops, com amigos ou online, e um desafio diário.",
    },
    tr: {
      title: "Kutuyu Kapat: ücretsiz online zar oyunu",
      description: "Kutuyu Kapat'ı ücretsiz oyna: iki zar at, toplamı tutan kapakları kapat. Tek başına, Hops'a karşı, arkadaşlarınla ya da online, her gün yeni zarlar.",
    },
    fr: {
      title: "Ferme la Boîte : jeu de dés gratuit en ligne",
      description: "Ferme la Boîte en ligne et gratuit : lancez deux dés, abaissez les tuiles qui font le total. Seul, contre Hops, entre amis ou en ligne, et un défi du jour.",
    },
    de: {
      title: "Klappenspiel online: Shut the Box kostenlos",
      description: "Klappenspiel kostenlos online: Würfle mit zwei Würfeln und klappe passende Zahlen zu. Allein, gegen Hops, mit Freunden oder online, plus Tagesspiel.",
    },
    it: {
      title: "Chiudi la scatola: gioca gratis online",
      description: "Gioca a Chiudi la scatola gratis online: tira due dadi e abbassa le tessere che sommano al risultato. Da solo, contro Hops o online.",
    },
    pl: {
      title: "Zamknij pudełko: gra w kości online za darmo",
      description: "Zagraj w Zamknij pudełko online za darmo: rzucaj dwiema kośćmi i zamykaj klapki o pasującej sumie. Solo, przeciwko Hops, na jednym telefonie, online, plus wyzwanie dnia.",
    },
    nl: {
      title: "Shut the Box: gratis dobbelspel online spelen",
      description: "Speel Shut the Box gratis online: gooi twee dobbelstenen en klap tegels om met dezelfde som. Solo, tegen Hops, op één telefoon, online en dagelijks.",
    },
    sv: {
      title: "Shut the Box: Tärningsspelet gratis online",
      description: "Spela Shut the Box gratis online: kasta två tärningar och fäll ner brickor som blir summan. Spela själv, mot Hops, på samma mobil eller online.",
    },
    ja: {
      title: "シャットザボックス：サイコロゲームを無料で",
      description: "シャットザボックスを無料でオンラインで。サイコロ2個を振って、合計になるタイルを倒そう。ひとりで、Hopsと、スマホを回して、オンラインで。デイリーもあります。",
    },
    ko: {
      title: "셧 더 박스: 주사위 게임 무료 온라인",
      description: "셧 더 박스를 무료로: 주사위 두 개를 굴려 합이 맞는 타일을 닫으세요. 혼자, 홉스와, 폰 돌려 가며, 온라인, 그리고 데일리까지.",
    },
  },
  morris: {
    en: {
      title: "Nine Men's Morris: Play Free Online",
      description: "Play Nine Men's Morris free online: make mills, take pieces and block Hops at three levels, play a friend on one device or online. No download.",
    },
    es: {
      title: "Juego del Molino online gratis: Nine Men's Morris",
      description: "Juega al molino gratis: forma molinos, quita fichas y bloquea a Hops en tres niveles, o juega con un amigo en el mismo móvil u online. Sin descargas.",
    },
    pt: {
      title: "Trilha online grátis: o jogo do moinho",
      description: "Jogue Trilha grátis: forme trilhas, tire peças e bloqueie o Hops em três níveis, ou jogue com um amigo no mesmo celular ou online. Sem download.",
    },
    tr: {
      title: "Dokuz Taş oyna: ücretsiz online",
      description: "Dokuz Taş'ı ücretsiz oyna: üçleme yap, taş al ve Hops'u üç seviyede sıkıştır; aynı telefonda ya da online bir arkadaşınla oyna. İndirme yok.",
    },
    fr: {
      title: "Jeu du Moulin en ligne gratuit",
      description: "Jeu du moulin gratuit : formez des moulins, prenez des pions et bloquez Hops en trois niveaux, ou jouez avec un ami sur le même écran ou en ligne.",
    },
    de: {
      title: "Mühle online spielen: kostenlos",
      description: "Mühle kostenlos online spielen: Mühlen bauen, Steine nehmen und Hops in drei Stufen einsperren, oder mit Freunden am Handy oder online. Ohne Download.",
    },
    it: {
      title: "Mulino: gioca gratis online",
      description: "Gioca a Mulino gratis online: forma mulini, cattura le pedine e blocca Hops a tre livelli, o sfida un amico online. Senza download.",
    },
    pl: {
      title: "Młynek online: graj za darmo",
      description: "Zagraj w Młynek za darmo online: twórz młynki, zbijaj pionki i blokuj Hops na trzech poziomach, zagraj ze znajomym na jednym urządzeniu lub online. Bez pobierania.",
    },
    nl: {
      title: "Molenspel: gratis online spelen",
      description: "Speel Molenspel gratis online: maak molens, pak stenen en zet Hops klem op drie niveaus, speel tegen een vriend op één apparaat of online. Geen download.",
    },
    sv: {
      title: "Kvarn: Spela kvarnspelet gratis online",
      description: "Spela Kvarn gratis online: bilda kvarnar, ta brickor och blockera Hops på tre nivåer, spela mot en vän på samma enhet eller online. Ingen nedladdning.",
    },
    ja: {
      title: "ナインメンズモリス：無料でオンラインプレイ",
      description: "ナインメンズモリスを無料でオンラインで。ミルを作って駒を取り、3段階のHopsを封じ込めよう。1台でもオンラインでも友だちと対戦。ダウンロード不要。",
    },
    ko: {
      title: "나인 멘스 모리스: 무료 온라인",
      description: "나인 멘스 모리스를 무료로: 밀을 만들어 말을 잡고 세 단계의 홉스를 막으세요. 한 기기로 친구와 또는 온라인으로. 설치 없이.",
    },
  },  truco: {
    en: {
      title: "Truco: Play the Argentine Card Game Free Online",
      description: "Play Truco free online: Spanish deck, Envido and Truco calls, bluff Hops at three levels or play a friend online. Learn as you play. No download.",
    },
    es: {
      title: "Truco online gratis: juego de cartas argentino",
      description: "Juega al truco gratis: baraja española, envido y truco, farolea contra Hops en tres niveles o juega con un amigo online. Sin descargas.",
    },
    pt: {
      title: "Truco online grátis: jogo de cartas argentino",
      description: "Jogue truco grátis: baralho espanhol, envido e truco, blefe contra o Hops em três níveis ou jogue com um amigo online. Sem download.",
    },
    tr: {
      title: "Truco oyna: ücretsiz online kart oyunu",
      description: "Truco'yu ücretsiz oyna: İspanyol destesi, envido ve truco çağrıları; Hops'a üç seviyede blöf yap ya da bir arkadaşınla online oyna.",
    },
    fr: {
      title: "Truco en ligne gratuit : le jeu de cartes argentin",
      description: "Jouez au truco gratuitement : jeu espagnol, envido et truco, bluffez Hops en trois niveaux ou défiez un ami en ligne. Sans téléchargement.",
    },
    de: {
      title: "Truco online spielen: kostenlos",
      description: "Truco kostenlos spielen: spanisches Blatt, Envido- und Truco-Ansagen, bluffe Hops in drei Stufen oder spiel online mit Freunden.",
    },
    it: {
      title: "Truco: gioca gratis al gioco di carte",
      description: "Gioca a Truco gratis online: mazzo spagnolo, Envido e Truco, bluffa contro Hops su tre livelli o sfida un amico online. Senza scaricare nulla.",
    },
    pl: {
      title: "Truco online za darmo: argentyńska gra karciana",
      description: "Graj w Truco online za darmo: hiszpańska talia, Envido i Truco, blef z Hops na trzech poziomach lub gra ze znajomym online. Uczysz się w trakcie. Bez pobierania.",
    },
    nl: {
      title: "Truco: Argentijns kaartspel gratis online",
      description: "Speel Truco gratis online: Spaanse kaarten, Envido en Truco roepen, bluf Hops op drie niveaus of speel online tegen een vriend. Leer al spelend.",
    },
    sv: {
      title: "Truco: Argentinskt kortspel gratis online",
      description: "Spela Truco gratis online: spansk kortlek, Envido och Truco, bluffa Hops på tre nivåer eller spela mot en vän online. Lär dig medan du spelar.",
    },
    ja: {
      title: "トゥルーコ：アルゼンチンのトランプゲームを無料で",
      description: "トゥルーコを無料でオンラインで。スペイン式デッキ、エンビドとトゥルーコのコール、3段階のHopsにブラフを。友だちとオンライン対戦も。遊びながら覚えられます。ダウンロード不要。",
    },
    ko: {
      title: "트루코: 아르헨티나 카드게임 무료 온라인",
      description: "트루코를 무료로: 스페인식 카드, 엔비도와 트루코 외치기, 세 단계의 홉스에게 블러핑하거나 친구와 온라인으로. 하면서 배워요. 설치 없이.",
    },
  },

  yatzy: {
    en: {
      title: "Yatzy: Play the Dice Game Free Online",
      description: "Play Yatzy free online: five dice, three rolls, 13 boxes. Beat Hops at three levels, play 2 to 4 friends on one phone or online, plus a Daily.",
    },
    es: {
      title: "Yatzy online gratis: el juego de cinco dados",
      description: "Juega a Yatzy gratis: cinco dados, tres tiradas y trece casillas. Contra Hops en tres niveles o con amigos en el mismo móvil u online. Sin descargas.",
    },
    pt: {
      title: "Yatzy online grátis: o jogo de cinco dados",
      description: "Jogue Yatzy grátis: cinco dados, três jogadas e treze casas. Contra o Hops em três níveis ou com amigos no mesmo celular ou online. Sem download.",
    },
    tr: {
      title: "Yatzy oyna: ücretsiz online zar oyunu",
      description: "Yatzy'yi ücretsiz oyna: beş zar, üç atış, on üç kutu. Hops'a karşı üç seviye, aynı telefonda ya da online arkadaşlarınla. Günlük oyun da var.",
    },
    fr: {
      title: "Yams en ligne gratuit : le jeu de 5 dés",
      description: "Jouez au Yams en ligne gratuitement : cinq dés, trois lancers, treize cases. Contre Hops en trois niveaux, entre amis sur un téléphone ou en ligne.",
    },
    de: {
      title: "Yatzy online spielen: Würfelspiel kostenlos",
      description: "Yatzy kostenlos online spielen: fünf Würfel, drei Würfe, 13 Felder. Gegen Hops in drei Stufen, mit Freunden am Handy oder online, dazu ein Tagesspiel.",
    },
    it: {
      title: "Yatzy: gioca gratis online al gioco di dadi",
      description: "Gioca a Yatzy gratis online: cinque dadi, tre lanci, 13 caselle. Batti Hops su tre livelli, gioca in 2-4 sullo stesso telefono o online.",
    },
    pl: {
      title: "Yatzy online za darmo: gra w kości",
      description: "Graj w Yatzy online za darmo: pięć kości, trzy rzuty, 13 pól. Pokonaj Hops na trzech poziomach, zagraj z 2–4 osobami na jednym telefonie lub online. Jest też wyzwanie dnia.",
    },
    nl: {
      title: "Yatzy: gratis dobbelspel online spelen",
      description: "Speel Yatzy gratis online: vijf dobbelstenen, drie worpen, 13 vakjes. Versla Hops op drie niveaus, speel met 2 tot 4 vrienden op één telefoon of online.",
    },
    sv: {
      title: "Yatzy: Spela tärningsspelet gratis online",
      description: "Spela Yatzy gratis online: fem tärningar, tre kast, 13 rutor. Slå Hops på tre nivåer, spela 2 till 4 vänner på en mobil eller online, plus Dagligen.",
    },
    ja: {
      title: "ヤッツィー：サイコロゲームを無料でオンライン",
      description: "ヤッツィーを無料でオンラインで。サイコロ5個、振るのは3回、13個の役。3段階のHopsと対戦、2〜4人で1台でもオンラインでも。デイリーもあります。",
    },
    ko: {
      title: "야추: 주사위 게임 무료 온라인",
      description: "야추를 무료로: 주사위 다섯 개, 세 번 굴리기, 13칸. 세 단계의 홉스를 이기거나 2~4명의 친구와 한 폰이나 온라인으로, 데일리까지.",
    },
  },
  cribbage: {
    en: {
      title: "Cribbage Online Free: Play Hops or a Friend",
      description: "Play cribbage free online: six-card cribbage to 121, fifteens, pairs and runs counted for you. Beat Hops from Easy to Hard or play a friend online.",
    },
    es: {
      title: "Cribbage online gratis: juega contra Hops",
      description: "Juega al cribbage gratis: seis cartas hasta 121, con conteo automático de quinces, parejas y escaleras. Contra Hops de fácil a difícil o con amigos online.",
    },
    pt: {
      title: "Cribbage online grátis: jogue contra o Hops",
      description: "Jogue cribbage grátis: seis cartas até 121, com contagem automática de quinzes, pares e sequências. Contra o Hops do fácil ao difícil ou com amigos online.",
    },
    tr: {
      title: "Cribbage oyna: ücretsiz online kart oyunu",
      description: "Cribbage'ı ücretsiz oyna: 121'e kadar altı kartlı klasik cribbage, on beşler, çiftler ve seriler otomatik sayılır. Hops'a karşı ya da arkadaşlarınla.",
    },
    fr: {
      title: "Cribbage en ligne gratuit : jouez contre Hops",
      description: "Jouez au cribbage gratuitement : six cartes jusqu'à 121, comptage automatique des quinze, paires et suites. Trois niveaux contre Hops ou entre amis.",
    },
    de: {
      title: "Cribbage online spielen: kostenlos, ohne Download",
      description: "Cribbage kostenlos online: sechs Karten bis 121, Fünfzehner, Paare und Folgen zählt das Spiel für dich. Gegen Hops von leicht bis schwer oder mit Freunden.",
    },
    it: {
      title: "Cribbage online gratis: gioca con Hops",
      description: "Gioca a cribbage gratis online: sei carte fino a 121, con quindici, coppie e scale contati per te. Batti Hops da Facile a Difficile o sfida un amico.",
    },
    pl: {
      title: "Cribbage online za darmo: graj z Hops lub znajomym",
      description: "Graj w cribbage online za darmo: sześć kart, gra do 121, piętnastki, pary i sekwencje liczone za ciebie. Pokonaj Hops od poziomu łatwego do trudnego lub zagraj ze znajomym online.",
    },
    nl: {
      title: "Cribbage online gratis: tegen Hops of een vriend",
      description: "Speel cribbage gratis: zes kaarten tot 121, vijftien, paren en reeksen telt het spel voor je. Versla Hops van Makkelijk tot Moeilijk of speel online.",
    },
    sv: {
      title: "Cribbage online gratis: Spela Hops eller vän",
      description: "Spela cribbage gratis: sex kort till 121, femtontal, par och sviter räknas åt dig. Slå Hops från Lätt till Svår eller spela mot en vän online.",
    },
    ja: {
      title: "クリベッジ無料オンライン：Hopsや友だちと対戦",
      description: "クリベッジを無料でオンラインで。6枚配りの121点勝負、フィフティーン・ペア・ランは自動で数えます。Hopsにかんたん〜むずかしいで挑戦、友だちとオンラインでも。",
    },
    ko: {
      title: "크리비지 무료 온라인: 홉스나 친구와",
      description: "크리비지를 무료로: 121점까지 하는 6장 크리비지, 15·페어·런은 자동으로 계산해 줘요. 쉬움부터 어려움까지 홉스를 이기거나 친구와 온라인으로.",
    },
  },
  pinochle: {
    en: {
      title: "Pinochle Online: Play Free Partnership Pinochle",
      description: "Play Pinochle free online: bid, name trumps, show your meld and take counters with your partner. Classic single-deck rules, Easy to Hard and online tables.",
    },
    es: {
      title: "Pinochle online gratis: juego de cartas en pareja",
      description: "Juega al Pinochle gratis: puja, elige el triunfo, canta tus combinaciones y gana puntos con tu pareja. De fácil a difícil y mesas online con amigos.",
    },
    pt: {
      title: "Pinochle online grátis: jogo de cartas em duplas",
      description: "Jogue Pinochle grátis: dê lances, escolha o trunfo, mostre suas combinações e faça pontos com o parceiro. Do fácil ao difícil e mesas online.",
    },
    tr: {
      title: "Pinochle Oyna: Ücretsiz Eşli Kart Oyunu",
      description: "Pinochle oyna, ücretsiz ve indirmeden: ihale ver, kozu seç, perlerini aç ve eşinle puanları topla. Kolaydan zora ve arkadaşlarla online masa.",
    },
    fr: {
      title: "Pinochle en ligne : jeu de cartes en équipe",
      description: "Jouez au Pinochle gratuitement : enchérissez, choisissez l'atout, montrez vos combinaisons et marquez avec votre partenaire. Du facile au difficile.",
    },
    de: {
      title: "Pinochle online spielen: Kartenspiel im Team",
      description: "Pinochle kostenlos spielen: reizen, Trumpf bestimmen, Meldungen zeigen und mit deinem Partner Punkte stechen. Leicht bis schwer und Online-Tische.",
    },
    it: {
      title: "Pinochle online: gioca gratis in coppia",
      description: "Gioca a Pinochle gratis online: dichiara, scegli la briscola, mostra le combinazioni e prendi i punti col compagno. Da Facile a Difficile, online.",
    },
    pl: {
      title: "Pinochle online: darmowy Pinochle w parach",
      description: "Graj w Pinochle online za darmo: licytuj, wybierz atu, pokaż meldunki i zbieraj punkty z partnerem. Klasyczne zasady z jedną talią, poziomy od łatwego do trudnego i stoły online.",
    },
    nl: {
      title: "Pinochle online: gratis met een partner spelen",
      description: "Speel Pinochle gratis online: bied, kies troef, toon je meld en pak punten met je partner. Klassieke regels, Makkelijk tot Moeilijk en online tafels.",
    },
    sv: {
      title: "Pinochle online: Spela partnerspelet gratis",
      description: "Spela Pinochle gratis online: buda, välj trumf, visa dina meld och ta poängkort med din partner. Klassiska regler, Lätt till Svår och onlinebord.",
    },
    ja: {
      title: "ピノクル：パートナー戦を無料でオンライン",
      description: "ピノクルを無料でオンラインで。宣言、切り札、ミールの公開、パートナーとカウンターを取ろう。1デッキの定番ルール、かんたん〜むずかしい、オンライン卓も。",
    },
    ko: {
      title: "피노클 온라인: 무료 파트너 피노클",
      description: "피노클을 무료로: 비딩하고 으뜸패를 정하고 멜드를 보여 준 뒤 파트너와 점수 카드를 따내세요. 클래식 한 덱 규칙, 쉬움부터 어려움까지, 온라인 테이블.",
    },
  },
  briscola: {
    en: {
      title: "Briscola Online: Play the Italian Card Game Free",
      description: "Play Briscola free online: win tricks with trumps, grab the Aces and Threes and reach 61 points. 2 players or 2v2 partners, Easy to Hard, online tables.",
    },
    es: {
      title: "Briscola y Brisca online: juega gratis",
      description: "Juega gratis a la Briscola italiana, prima de la brisca española: gana bazas con triunfos y consigue 61 puntos. 1 contra 1 o por parejas, mesas online.",
    },
    pt: {
      title: "Briscola (Bisca) online: jogue grátis",
      description: "Jogue Briscola grátis, a bisca italiana: ganhe vazas com trunfos, leve Ases e Ternos e chegue a 61 pontos. 1 contra 1 ou em duplas, mesas online.",
    },
    tr: {
      title: "Briscola online: ücretsiz İtalyan kart oyunu",
      description: "Briscola'yı ücretsiz oyna: kozla el kazan, As ve Üçlüleri topla, 61 puana ulaş. Tek kişilik ya da ikili takım, kolaydan zora, online masalar.",
    },
    fr: {
      title: "Briscola en ligne : jouer gratuitement",
      description: "Jouez gratuitement à la Briscola en ligne : gagnez des plis avec l'atout, ramassez les As et les Trois et atteignez 61 points. À 2 ou en équipes.",
    },
    de: {
      title: "Briscola online: kostenlos spielen",
      description: "Briscola kostenlos online spielen: Stiche mit Trumpf gewinnen, Asse und Dreier sammeln und 61 Punkte erreichen. Zu zweit oder im Team, Online-Tische.",
    },
    it: {
      title: "Briscola online: gioca gratis a briscola",
      description: "Gioca gratis a briscola online: vinci le mani con la briscola, prendi Assi e Tre e arriva a 61 punti. In 2 o a coppie, tavoli online.",
    },
    pl: {
      title: "Briscola online: graj za darmo",
      description: "Graj w Briscolę online za darmo: wygrywaj lewy atutem, zbieraj Asy i Trójki i zdobądź 61 punktów. Solo lub w parach, poziomy od łatwego do trudnego.",
    },
    nl: {
      title: "Briscola online: Italiaans kaartspel gratis",
      description: "Speel Briscola gratis: win slagen met troef, pak de azen en drieën en haal 61 punten. 2 spelers of 2 tegen 2, Makkelijk tot Moeilijk, online tafels.",
    },
    sv: {
      title: "Briscola online: Italienskt kortspel gratis",
      description: "Spela Briscola gratis online: vinn stick med trumf, ta ess och treor och nå 61 poäng. 2 spelare eller 2 mot 2 i lag, Lätt till Svår och bord online.",
    },
    ja: {
      title: "ブリスコラ：イタリアのトランプゲームを無料で",
      description: "ブリスコラを無料でオンラインで。切り札でトリックを取り、エースと3を集めて61点を目指そう。1対1もペア戦（2対2）も、かんたん〜むずかしい、オンライン卓も。",
    },
    ko: {
      title: "브리스콜라 온라인: 이탈리아 카드게임 무료",
      description: "브리스콜라를 무료로: 으뜸패로 트릭을 이기고 에이스와 3을 챙겨 61점에 도달하세요. 2인 또는 2대2 파트너, 쉬움부터 어려움까지, 온라인 테이블.",
    },
  },
  karuta: {
    // Ahrefs 21 Nov 2026: JP 百人一首 66K KD 14, 百人一首 ゲーム 1.5K KD 1, かるた 4.5K KD 14; outside Japan under 900
    ja: {
      title: "百人一首 かるたゲーム：無料で遊べるオンラインかるた",
      description: "百人一首のかるたを無料で。読み上げられた上の句を聞いて、下の句の札をHopsより先に取ろう。決まり字の表示、お手つき・送り札あり。札は8枚・12枚・15枚の3段階。",
    },
  },
  shogi: {
    // Ahrefs 21 Nov 2026: JP 将棋 178K KD 35, 将棋ゲーム 82K, 無料将棋 13K, 将棋 無料 9.2K, 将棋ゲーム 無料 2人 1.8K; US shogi 9.7K, shogi game 2.7K;
    // BR 1.4K, FR 1.4K (the term is "shogi" in every market)
    ja: {
      title: "将棋 無料ゲーム：Hopsと対局・ふたりでも遊べるオンライン将棋",
      description: "将棋を無料で。榧の盤で、やさしい・ふつう・むずかしいのHopsと対局。1台でふたり対局、友だちとオンライン対局も。持ち駒・成り・二歩・打ち歩詰めまで本格ルール、待ったとヒントつき。",
    },
    en: {
      title: "Shogi Game: Play Japanese Chess Online Free",
      description: "Play shogi free online: Japanese chess with drops and promotion on a kaya-wood board. Play Hops on three levels, two players on one device, or a friend online. Hints and take-backs for beginners.",
    },
    pt: {
      title: "Shogi: jogue xadrez japonês grátis online",
      description: "Jogue shogi grátis: o xadrez japonês com peças que voltam ao jogo e promoção. Contra o Hops em três níveis, a dois num aparelho ou online.",
    },
    fr: {
      title: "Shogi : jouez aux échecs japonais en ligne gratuitement",
      description: "Jouez au shogi gratuitement : les échecs japonais avec parachutages et promotions. Contre Hops sur trois niveaux, à deux sur un appareil ou en ligne.",
    },
  },
  penalty: {
    // Ahrefs 23 Nov 2026 (project doc gamelake-penalty-shootout): US penalty kick online 17K KD 44, ES/FR penalty shoot out 13K/12K KD 14,
    // IT 5.9K, DE elfmeterschießen 3.5K KD 7, JP PK戦 1.7K KD 1, TR penaltı oyunu 1.3K KD 0, NL penalty 1.3K KD 0, BR jogo de penalti 1.0K.
    // "penalty shoot out" is also a casino game's name: ours has no money, so those descriptions say so.
    en: {
      title: "Penalty Kick Online: Free 3D Penalty Shootout",
      description: "Play penalty kick online free: swipe to curl it into the corner, then dive to save. Beat Hops on three levels or take on a friend live. No download.",
    },
    es: {
      title: "Penalty Shoot Out: tanda de penaltis gratis",
      description: "Juega gratis a una tanda de penaltis en 3D: desliza para colocarla en la escuadra y lánzate a parar. Contra Hops o un amigo en directo. Sin dinero.",
    },
    fr: {
      title: "Penalty Shoot Out : tirs au but gratuits en 3D",
      description: "Tirs au but gratuits en 3D : glisse pour enrouler la frappe en lucarne, puis plonge pour arrêter. Contre Hops ou un ami en direct. Sans argent.",
    },
    it: {
      title: "Penalty Shoot Out: calci di rigore gratis",
      description: "Calci di rigore gratis in 3D: scorri per tirare all'incrocio, poi tuffati per parare. Contro Hops o un amico in diretta. Nessun soldo, solo gioco.",
    },
    de: {
      title: "Elfmeterschießen online: kostenlos in 3D",
      description: "Elfmeterschießen kostenlos in 3D: wisch den Ball ins Eck und hechte als Torwart. Gegen Hops auf drei Stufen oder live gegen einen Freund.",
    },
    pt: {
      title: "Jogo de pênalti online grátis em 3D",
      description: "Jogo de pênalti grátis em 3D: deslize para colocar a bola no ângulo e pule para defender. Contra o Hops ou um amigo ao vivo. Sem download.",
    },
    tr: {
      title: "Penaltı oyunu: ücretsiz 3D penaltı atışları",
      description: "Ücretsiz penaltı oyunu: kaydırıp topu köşeye gönder, sonra kaleci olarak uçarak kurtar. Hops'a karşı üç seviyede ya da canlı bir arkadaşınla.",
    },
    nl: {
      title: "Penalty schieten: gratis online penaltyserie",
      description: "Gratis penalty's schieten in 3D: veeg de bal met effect in de hoek en duik als keeper. Tegen Hops op drie niveaus of live tegen een vriend.",
    },
    ja: {
      title: "PK戦 無料ゲーム：3Dでシュートとセーブ",
      description: "PK戦を無料で。スワイプでカーブをかけて隅へ、キーパーでは跳んでセーブ。Hopsと3段階で対戦、友だちとリアルタイムのオンライン対戦も。",
    },
  },
  guessfootballer: {
    // Each market's own term (Ahrefs in games.ts): guess the footballer, adivina el jugador, adivinhe o jogador, futbolcu bilme oyunu.
    en: {
      title: "Guess the Footballer: Daily Football Guessing Game",
      description: "Guess the footballer in 8 tries, free in your browser. Every guess shows his nation, league, club, position and age. A new mystery player every day, unlimited play and 1v1 matches.",
    },
    es: {
      title: "Adivina el Jugador: juego diario de fútbol gratis",
      description: "Adivina el jugador de fútbol en 8 intentos, gratis en el navegador. Cada intento te dice país, liga, club, posición y edad. Un futbolista nuevo cada día y partidos 1 contra 1.",
    },
    pt: {
      title: "Adivinhe o Jogador: jogo diário de futebol grátis",
      description: "Adivinhe o jogador de futebol em 8 palpites, grátis no navegador. Cada palpite mostra país, liga, clube, posição e idade. Um jogador novo todo dia e partidas 1 contra 1.",
    },
    tr: {
      title: "Futbolcu Bilme Oyunu: Günlük Futbolcu Tahmin Oyunu",
      description: "Futbolcuyu 8 tahminde bil, tarayıcında ücretsiz. Her tahmin ülke, lig, kulüp, mevki ve yaşı gösterir. Her gün yeni bir gizemli oyuncu ve 1'e 1 maçlar.",
    },
  },
  footballbingo: {
    // UK football bingo 27K KD 17, US 2.4K (Ahrefs in games.ts).
    en: {
      title: "Football Bingo: Daily Football Sticker Bingo Game",
      description: "Football bingo, free in your browser: a footballer every 7 seconds, stick him on a slot he fits (club, country, league, trophy) and fill the album page. A new card every day and 1v1 matches.",
    },
  },
  gkquiz: {
    // Each market's head term (Ahrefs in games.ts): general knowledge quiz, quiz culture générale, allgemeinwissen quiz, preguntas de cultura general, genel kültür soruları …
    // 30 Nov 2026: de title also carries quizfragen (24K KD 6) and wissensquiz (3.9K), pl "quizy wiedzy ogólnej (najnowsze)" 7.8K + 3.1K KD 0;
    // the question-list searches go to the guide general-knowledge-questions (en es tr it de fr nl pt ja).
    en: {
      title: "General Knowledge Quiz: 10 Daily Trivia Questions",
      description: "A free daily general knowledge quiz: ten new questions a day on science, history, geography, art, sport, nature, food and space, with a fact after each.",
    },
    fr: {
      title: "Quiz de Culture Générale : 10 questions par jour",
      description: "Un quiz de culture générale gratuit dans le navigateur : dix nouvelles questions chaque jour (sciences, histoire, géographie, arts, sport, nature, cuisine, espace) et une anecdote après chaque réponse. Entraînement et duels.",
    },
    de: {
      title: "Allgemeinwissen Quiz: 10 neue Quizfragen jeden Tag",
      description: "Ein kostenloses Wissensquiz im Browser: jeden Tag zehn neue Quizfragen aus Wissenschaft, Geschichte, Geografie, Kunst, Sport, Natur, Essen und Weltraum, mit einem Fakt nach jeder Antwort. Übungsrunden und Duelle.",
    },
    es: {
      title: "Preguntas de Cultura General: quiz diario gratis",
      description: "Preguntas de cultura general gratis en el navegador: diez nuevas cada día de ciencia, historia, geografía, arte, deporte, naturaleza, comida y espacio, con un dato curioso tras cada respuesta. Práctica y duelos 1 contra 1.",
    },
    tr: {
      title: "Genel Kültür Soruları: Her Gün 10 Yeni Soru",
      description: "Tarayıcında ücretsiz genel kültür soruları: bilim, tarih, coğrafya, sanat, spor, doğa, yemek ve uzaydan her gün on yeni soru, her cevaptan sonra kısa bir bilgi. Alıştırma turları ve birebir maçlar.",
    },
    it: {
      title: "Quiz di Cultura Generale: 10 domande al giorno",
      description: "Un quiz di cultura generale gratis nel browser: dieci domande nuove ogni giorno su scienza, storia, geografia, arte, sport, natura, cibo e spazio, con una curiosità dopo ogni risposta. Allenamento e sfide 1 contro 1.",
    },
    pt: {
      title: "Perguntas de Conhecimentos Gerais: Quiz Diário",
      description: "Perguntas de conhecimentos gerais grátis no navegador: dez novas por dia de ciência, história, geografia, arte, esporte, natureza, comida e espaço, com uma curiosidade depois de cada resposta. Treino e duelos 1 contra 1.",
    },
    ja: {
      title: "雑学クイズ：毎日10問の無料クイズ",
      description: "ブラウザで遊べる無料の雑学クイズ。科学・歴史・地理・芸術・スポーツ・自然・食べ物・宇宙から毎日10問、答えるたびに豆知識つき。練習ラウンドや1対1の対戦も。",
    },
    pl: {
      title: "Quizy Wiedzy Ogólnej: 10 nowych pytań każdego dnia",
      description: "Darmowy quiz wiedzy ogólnej w przeglądarce: codziennie dziesięć nowych pytań z nauki, historii, geografii, sztuki, sportu, przyrody, jedzenia i kosmosu, z ciekawostką po każdej odpowiedzi. Treningi i pojedynki 1 na 1.",
    },
    nl: {
      title: "Algemene Kennis Quiz: elke dag 10 nieuwe vragen",
      description: "Een gratis algemene kennis quiz in je browser: elke dag tien nieuwe vragen over wetenschap, geschiedenis, aardrijkskunde, kunst, sport, natuur, eten en ruimte, met een weetje na elk antwoord. Oefenrondes en 1-tegen-1-duels.",
    },
  },
  footballquiz: {
    // Each market's own term (Ahrefs in games.ts): football quiz, quiz foot, fußball quiz, quiz calcio, quiz de futebol, quiz de fútbol, voetbal quiz.
    en: {
      title: "Football Quiz: Penalty Shootout Football Trivia",
      description: "A football quiz played as a penalty shootout, free in your browser: every kick is a question, pick the right corner to score. Ten new questions every day and 1v1 shootouts.",
    },
    fr: {
      title: "Quiz Foot : séance de tirs au but en questions",
      description: "Un quiz foot en séance de tirs au but, gratuit dans le navigateur : chaque tir est une question, choisis le bon coin pour marquer. Dix questions par jour et des duels en 1 contre 1.",
    },
    de: {
      title: "Fußball Quiz: Elfmeterschießen mit Fragen",
      description: "Ein Fußball-Quiz als Elfmeterschießen, kostenlos im Browser: Jeder Schuss ist eine Frage, wähl die richtige Ecke. Zehn neue Fragen jeden Tag und 1-gegen-1-Duelle.",
    },
    it: {
      title: "Quiz Calcio: rigori a domande sui calciatori",
      description: "Un quiz sul calcio giocato ai rigori, gratis nel browser: ogni tiro è una domanda, scegli l'angolo giusto per segnare. Dieci domande nuove ogni giorno e sfide 1 contro 1.",
    },
    pt: {
      title: "Quiz de Futebol: disputa de pênaltis com perguntas",
      description: "Um quiz de futebol em disputa de pênaltis, grátis no navegador: cada cobrança é uma pergunta, escolha o canto certo para marcar. Dez perguntas novas por dia e duelos 1 contra 1.",
    },
    es: {
      title: "Quiz de Fútbol: tanda de penaltis con preguntas",
      description: "Un quiz de fútbol en tanda de penaltis, gratis en el navegador: cada tiro es una pregunta, elige la esquina correcta para marcar. Diez preguntas nuevas cada día y duelos 1 contra 1.",
    },
    nl: {
      title: "Voetbal Quiz: strafschoppen met vragen",
      description: "Een voetbalquiz als strafschoppenserie, gratis in je browser: elk schot is een vraag, kies de goede hoek om te scoren. Elke dag tien nieuwe vragen en 1-tegen-1-duels.",
    },
  },
  footballgrid: {
    // Each market's term for this kind of game (Ahrefs in games.ts): football tic tac toe, soccer grid, morpion foot, jogo da velha.
    en: {
      title: "Football Tic Tac Toe: Daily Football Grid Game",
      description: "Football tic tac toe, free in your browser: name a player who fits his row and column in today's football grid, then play a 1v1 soccer grid match. Three in a row wins.",
    },
    de: {
      title: "Fußball Tic Tac Toe: Tägliches Fußball-Raster",
      description: "Fußball Tic Tac Toe kostenlos im Browser: Nenne zu jedem Feld einen Spieler, der zu Zeile und Spalte passt. Jeden Tag ein neues Raster und 1-gegen-1-Matches.",
    },
    pt: {
      title: "Jogo da Velha do Futebol: Tabuleiro Diário Grátis",
      description: "Jogo da velha do futebol grátis no navegador: diga um jogador que sirva na linha e na coluna. Um tabuleiro novo todo dia e partidas 1 contra 1.",
    },
    fr: {
      title: "Morpion Foot : la grille foot du jour",
      description: "Morpion foot gratuit dans ton navigateur : trouve un joueur qui colle à sa ligne et à sa colonne. Une nouvelle grille chaque jour et des matchs en 1 contre 1.",
    },
  },
  streetfootball: {
    // Titles lead with the game's own name and "1v1" (29 Nov 2026): the head football terms (サッカーゲーム, futbol oyunları …)
    // belong to the football games hub now (src/lib/footballHub.ts), so the two pages don't compete. English stays on 1 on 1 soccer.
    en: {
      title: "1v1 Soccer: Play 1 on 1 Soccer Online Free",
      description: "1 on 1 soccer in 3D, free in your browser: street football in a warehouse. Head it, volley it, slide in and fire a super shot. Find an opponent in seconds or invite a friend.",
    },
    pt: {
      title: "Futebol de Rua 1x1: Jogue Online Grátis em 3D",
      description: "Jogo de futebol grátis em 3D no navegador: futebol de rua 1x1 num galpão. Cabeceie, chute de primeira, dê carrinho e solte o super chute. Sem download.",
    },
    ja: {
      title: "ストリートサッカー 1対1 | 無料の3D対戦",
      description: "ブラウザで遊べる無料の3Dサッカーゲームです。倉庫のコートで1対1。ヘディング、ボレー、スライディング、スーパーシュートで勝負しましょう。",
    },
    tr: {
      title: "Sokak Futbolu: 1'e 1 Online 3D Maç",
      description: "Tarayıcıda ücretsiz 3D futbol oyunu: depoda 1'e 1 sokak futbolu. Kafa vur, vole vur, kayarak gir ve süper şut çek. İndirme yok.",
    },
    es: {
      title: "Fútbol callejero 1 contra 1: partido online gratis en 3D",
      description: "Juego de fútbol gratis en 3D en el navegador: fútbol callejero 1 contra 1 en un almacén. Cabecea, volea, barre y lanza el súper tiro. Sin descargas.",
    },
    fr: {
      title: "Foot de rue en 1 contre 1 : match en ligne gratuit en 3D",
      description: "Un jeu de foot gratuit en 3D dans ton navigateur : du foot de rue en 1 contre 1 dans un entrepôt. Tête, volée, tacle et super frappe. Sans téléchargement.",
    },
    de: {
      title: "Straßenfußball 1 gegen 1: kostenloses 3D-Match online",
      description: "Kostenloses 3D-Fußballspiel im Browser: Straßenfußball 1 gegen 1 in einer Lagerhalle. Köpfen, volley nehmen, grätschen, Superschuss. Ohne Download.",
    },
    it: {
      title: "Calcio di strada 1 contro 1: partita online gratis in 3D",
      description: "Un gioco di calcio gratis in 3D nel browser: calcio di strada 1 contro 1 in un magazzino. Testa, tiro al volo, scivolata e super tiro. Senza download.",
    },
    nl: {
      title: "Straatvoetbal 1 tegen 1: gratis 3D-wedstrijd online",
      description: "Gratis 3D-voetbalspel in je browser: straatvoetbal 1 tegen 1 in een loods. Koppen, volleys, slidings en een superschot. Zonder download.",
    },
    sv: {
      title: "Gatufotboll 1 mot 1: gratis 3D-match online",
      description: "Gratis fotbollsspel i 3D i webbläsaren: gatufotboll 1 mot 1 i ett lagerhus. Nicka, volleya, glidtackla och skjut ett superskott. Ingen nedladdning.",
    },
    pl: {
      title: "Piłka uliczna 1 na 1: darmowy mecz online w 3D",
      description: "Darmowa gra piłka nożna w 3D w przeglądarce: piłka uliczna 1 na 1 w magazynie. Główka, wolej, wślizg i superstrzał. Bez pobierania.",
    },
    ko: {
      title: "스트리트 축구 1대1: 무료 3D 온라인 대결",
      description: "브라우저에서 바로 하는 무료 3D 축구게임이에요. 창고 코트에서 1대1. 헤딩, 발리, 슬라이딩, 슈퍼 슛으로 겨뤄요. 설치 없이 바로.",
    },
  },
  go: {
    // JP 囲碁 28K KD 30, KR 바둑 4.9K KD 65 (project doc gamelake-ja-ko-game-demand)
    ja: {
      title: "囲碁 無料ゲーム：Hopsと対局・ふたりでも遊べるオンライン囲碁",
      description: "囲碁を無料で。淡い桐の盤で、9路・13路・19路をやさしい・ふつう・むずかしいのHopsと対局。1台でふたり対局、友だちとオンライン対局も。日本ルール・コミ6目半、待ったとヒントつき。",
    },
    ko: {
      title: "바둑 게임 무료: Hops와 대국, 둘이서도 온라인으로도",
      description: "무료로 바둑을 둬요. 9줄·13줄·19줄 바둑판에서 쉬움·보통·어려움 Hops와 대국하거나, 기기 하나로 둘이서, 친구와 온라인으로. 덤 6.5집, 무르기와 힌트까지.",
    },
    en: {
      title: "Go Game: Play the Board Game Online Free",
      description: "Play Go free online on a 9×9, 13×13 or 19×19 board. Play Hops on three levels, two players on one device, or a friend online. Japanese rules, komi 6.5, hints and take-backs for beginners.",
    },
    // Ahrefs 21 Nov 2026: each title leads with the market's biggest term (volumes in games.ts)
    es: {
      title: "Juego Go: juega al go online gratis",
      description: "Juega al go gratis en un tablero de 9×9, 13×13 o 19×19. Contra Hops en tres niveles, a dos en un dispositivo o con un amigo online. Pistas y deshacer.",
    },
    pt: {
      title: "Jogo Go: jogue go online grátis",
      description: "Jogue go grátis num tabuleiro de 9×9, 13×13 ou 19×19. Contra o Hops em três níveis, a dois num aparelho ou com um amigo online. Dicas e desfazer.",
    },
    tr: {
      title: "Go Oyunu: ücretsiz online go oyna",
      description: "Go oyununu ücretsiz oyna: 9×9, 13×13 veya 19×19 tahtada. Üç seviyede Hops'a karşı, tek cihazda iki kişi ya da arkadaşınla online. İpucu ve geri alma.",
    },
    fr: {
      title: "Jeu de go : jouez en ligne gratuitement",
      description: "Jouez au jeu de go gratuitement sur un goban 9×9, 13×13 ou 19×19. Contre Hops sur trois niveaux, à deux sur un appareil ou en ligne avec un ami.",
    },
    de: {
      title: "Go Spiel: kostenlos online spielen",
      description: "Spiele Go kostenlos auf einem 9×9-, 13×13- oder 19×19-Brett. Gegen Hops auf drei Stufen, zu zweit an einem Gerät oder online mit Freunden. Mit Tipps.",
    },
    it: {
      title: "Go gioco: gioca a go online gratis",
      description: "Gioca a go gratis su un goban 9×9, 13×13 o 19×19. Contro Hops su tre livelli, in due sullo stesso dispositivo o online con un amico. Suggerimenti inclusi.",
    },
    pl: {
      title: "Gra Go: graj w go online za darmo",
      description: "Graj w go za darmo na planszy 9×9, 13×13 lub 19×19. Z Hopsem na trzech poziomach, we dwoje na jednym urządzeniu albo online ze znajomym. Z podpowiedziami.",
    },
    nl: {
      title: "Go spel: gratis online go spelen",
      description: "Speel gratis go op een bord van 9×9, 13×13 of 19×19. Tegen Hops op drie niveaus, met z'n tweeën op één apparaat of online met een vriend. Met hints.",
    },
    sv: {
      title: "Go spel: spela go gratis online",
      description: "Spela go gratis på ett bräde med 9×9, 13×13 eller 19×19 linjer. Mot Hops på tre nivåer, två på samma enhet eller online med en vän. Med tips.",
    },
  },
  daifugo: {
    // Ahrefs 21 Nov 2026: JP 大富豪 32K KD 8, 大富豪 オンライン 2.9K KD 8, 大富豪 無料 1.6K KD 2; US president card game 1.1K KD 4
    ja: {
      title: "大富豪 オンライン：無料で遊べるトランプゲーム",
      description: "大富豪（大貧民）を無料でオンラインで。8切り・革命・スペ3ありのルールで、3人の相手と大富豪を目指そう。ダウンロード不要、スマホでもすぐ遊べます。",
    },
    en: {
      title: "President Card Game: Play Online Free",
      description: "Play the President card game free online: beat every play, cut the table with an 8, start a revolution and finish first. Three opponents, three levels.",
    },
  },
  tarot: {
    // Ahrefs 28 Nov 2026: FR jeu de tarot 66K KD 17, jeux de tarot 8.1K KD 9, jeu de tarot en ligne 15K, jeu de tarot gratuit 33K,
    // jeu de tarot en ligne gratuit 4 ou 5 joueurs 6.8K, contre l'ordinateur 6.5K; US french tarot 800 KD 19 (English readers think
    // fortune-telling: the title says card game)
    fr: {
      title: "Jeu de tarot gratuit en ligne : à 3, 4 ou 5 joueurs",
      description: "Joue au tarot gratuitement, contre l'ordinateur ou en ligne avec tes amis, à 3, 4 ou 5 joueurs. Prise, garde, chien, poignée et petit au bout, avec de vraies cartes de tarot.",
    },
    en: {
      title: "French Tarot Card Game: Play Online Free",
      description: "Play French Tarot, the classic French card game, free online: bid, take the dog and win your contract with 3, 4 or 5 players, against Hops or with friends.",
    },
  },
  koikoi: {
    // Ahrefs 21 Nov 2026: JP 花札 58K KD 10, こいこい 10K; US hanafuda 18K KD 42; BR hanafuda 2.9K KD 0; FR hanafuda 1.8K KD 0
    ja: {
      title: "花札 こいこい：無料で遊べる花札ゲーム",
      description: "花札のこいこいを無料で。同じ月の札を合わせて役をそろえ、勝負かこいこいか。三光や萩鹿蝶もルール付きでわかりやすく、Hopsと3段階で対戦。",
    },
    en: {
      title: "Hanafuda Koi-Koi: Play Online Free",
      description: "Play hanafuda free online: Koi-Koi, the classic flower-card game. Match months, build yaku like Three Brights, then stop or call koi-koi against Hops.",
    },
    pt: {
      title: "Hanafuda Koi-Koi: jogue grátis online",
      description: "Jogue hanafuda grátis: o Koi-Koi, clássico japonês das cartas de flores. Junte os meses, forme combinações e pare ou peça koi-koi contra o Hops.",
    },
    fr: {
      title: "Hanafuda Koi-Koi : jouez gratuitement en ligne",
      description: "Jouez au hanafuda gratuitement : le Koi-Koi, classique japonais des cartes à fleurs. Associez les mois, faites des combinaisons ou dites koi-koi.",
    },
  },
  scopa: {
    en: {
      title: "Scopa Online: Play the Italian Card Game Free",
      description: "Play Scopa free online: capture table cards that match or add up, sweep the table for bonus points and race to 11. 2 players or 2v2, online tables.",
    },
    es: {
      title: "Escoba (Scopa) online: juega gratis",
      description: "Juega gratis a la Scopa italiana, parecida a la escoba española: captura cartas que suman, haz escoba y llega a 11 puntos. 1 contra 1 o parejas, online.",
    },
    pt: {
      title: "Scopa online: jogue grátis o jogo italiano",
      description: "Jogue Scopa grátis: capture cartas iguais ou que somem, faça a vassoura e chegue a 11 pontos. 1 contra 1 ou em duplas, do fácil ao difícil e mesas online.",
    },
    tr: {
      title: "Scopa online: ücretsiz İtalyan kart oyunu",
      description: "Scopa'yı ücretsiz oyna: eşleşen ya da toplamı tutan kartları al, masayı süpür ve 11 puana ulaş. Tek kişilik ya da ikili takım, online masalar.",
    },
    fr: {
      title: "Scopa en ligne : jouer gratuitement",
      description: "Jouez gratuitement à la Scopa en ligne : capturez les cartes égales ou dont la somme convient, balayez la table et atteignez 11 points. À 2 ou en équipes.",
    },
    de: {
      title: "Scopa online: kostenlos spielen",
      description: "Scopa kostenlos online spielen: nimm gleiche oder passend addierte Karten, fege den Tisch leer und erreiche 11 Punkte. Zu zweit oder im Team, online.",
    },
    it: {
      title: "Scopa online: gioca gratis a scopa",
      description: "Gioca gratis a scopa online: prendi le carte uguali o che sommano, fai scopa e arriva a 11 punti. Settebello e primiera, in 2 o a coppie, tavoli online.",
    },
    pl: {
      title: "Scopa online: graj za darmo",
      description: "Graj w Scopę online za darmo: zbieraj karty o tej samej wartości lub w sumie, zamiataj stół i zdobądź 11 punktów. Solo lub w parach, stoły online.",
    },
    nl: {
      title: "Scopa online: Italiaans kaartspel gratis",
      description: "Speel Scopa gratis: pak tafelkaarten die passen of optellen, veeg de tafel leeg voor bonuspunten en race naar 11. 2 spelers of 2 tegen 2, online tafels.",
    },
    sv: {
      title: "Scopa online: Italienskt kortspel gratis",
      description: "Spela Scopa gratis online: ta bordskort som matchar eller ger summan, sopa bordet för bonuspoäng och nå 11. 2 spelare eller 2 mot 2, onlinebord.",
    },
    ja: {
      title: "スコパ：イタリアのトランプゲームを無料で",
      description: "スコパを無料でオンラインで。場のカードと同じ数、または合計が合うカードを取り、場を一掃してボーナス、11点を目指そう。1対1も2対2も、オンライン卓も。",
    },
    ko: {
      title: "스코파 온라인: 이탈리아 카드게임 무료",
      description: "스코파를 무료로: 같거나 합이 맞는 테이블 카드를 가져오고, 싹쓸이로 보너스를 얻어 11점까지. 2인 또는 2대2, 온라인 테이블.",
    },
  },
  burraco: {
    en: {
      title: "Burraco Online: Free Italian Rummy Game",
      description: "Play Burraco free online: meld sets and runs, build a burraco of seven cards and take the pot. Italian rummy for 2 players or partners, Easy to Hard.",
    },
    es: {
      title: "Burraco online gratis: rummy italiano",
      description: "Juega gratis al Burraco online: baja tríos y escaleras, forma un burraco de siete cartas y coge el pozo. 2 jugadores o por parejas, de fácil a difícil.",
    },
    pt: {
      title: "Buraco online grátis: jogue com Hops",
      description: "Jogue Buraco grátis online: baixe trincas e sequências, forme uma canastra de sete cartas e pegue o morto. Em duplas ou 1 contra 1, do fácil ao difícil.",
    },
    tr: {
      title: "Burraco online: ücretsiz İtalyan remi oyunu",
      description: "Burraco'yu ücretsiz oyna: set ve seri aç, yedi kartlık burraco yap, havuzu al. İki kişilik ya da ortaklı, kolaydan zora, online masalar.",
    },
    fr: {
      title: "Burraco en ligne : jouer gratuitement",
      description: "Jouez gratuitement au Burraco en ligne : posez des brelans et des suites, formez un burraco de sept cartes et prenez le talon. À 2 ou en équipes.",
    },
    de: {
      title: "Burraco online: kostenlos spielen",
      description: "Burraco kostenlos online spielen: Sätze und Folgen auslegen, einen Burraco aus sieben Karten bilden und den Pot nehmen. Zu zweit oder im Team.",
    },
    it: {
      title: "Burraco online: gioca gratis a burraco",
      description: "Gioca gratis a burraco online: cala tris e scale, forma un burraco di sette carte e prendi il pozzetto. In 2 o in coppia, da Facile a Difficile, online.",
    },
    pl: {
      title: "Burraco online: graj za darmo",
      description: "Graj w Burraco online za darmo: wykładaj zestawy i sekwencje, zbuduj burraco z siedmiu kart i weź stos. Solo lub w parach, stoły online.",
    },
    nl: {
      title: "Burraco online: gratis Italiaans rummyspel",
      description: "Speel Burraco gratis online: leg sets en reeksen neer, bouw een burraco van zeven kaarten en pak de pot. Italiaanse rummy, Makkelijk tot Moeilijk.",
    },
    sv: {
      title: "Burraco online: Gratis italiensk rummy",
      description: "Spela Burraco gratis: lägg ut set och serier, bygg en burraco på sju kort och ta potten. Italiensk rummy, 2 spelare eller lag, Lätt till Svår.",
    },
    ja: {
      title: "ブラッコ：イタリア生まれのラミーを無料で",
      description: "ブラッコを無料でオンラインで。セットとランを出し、7枚のブラッコを作ってポットを取ろう。1対1もペア戦もできるイタリアのラミー。かんたん〜むずかしい。",
    },
    ko: {
      title: "부라코 온라인: 무료 이탈리아 러미",
      description: "부라코를 무료로: 세트와 연속을 내려놓고 일곱 장짜리 부라코를 만들어 포트를 가져가세요. 2인 또는 파트너용 이탈리아 러미, 쉬움부터 어려움까지.",
    },
  },
  crazyeights: {
    en: {
      title: "Crazy Eights: Play the Card Game Online Free",
      description: "Play Crazy Eights free online: match the suit or number, play wild 8s, call your last card. Classic, Action, Mau Mau and Makao rules vs Hops or friends.",
    },
    es: {
      title: "Ocho locos: juego de cartas gratis online",
      description: "Juega a Ocho locos gratis: iguala palo o número, usa los ochos comodín y avisa tu última carta. Reglas clásicas y de acción, contra Hops o con amigos.",
    },
    pt: {
      title: "Oito maluco: jogo de cartas grátis online",
      description: "Jogue Oito maluco grátis: combine naipe ou número, use os oitos coringa e avise a última carta. Regras clássicas e de ação, contra o Hops ou amigos.",
    },
    tr: {
      title: "Çılgın Sekizler: kart oyunu ücretsiz oyna",
      description: "Çılgın Sekizler'i ücretsiz oyna: renge ya da sayıya uy, joker 8'leri kullan, son kartını söyle. Klasik ve aksiyon kuralları, Hops'a ya da dostlara karşı.",
    },
    fr: {
      title: "8 américain : jeu de cartes gratuit en ligne",
      description: "Jouez au 8 américain gratuitement : même couleur ou valeur, 8 jokers, +2 et changements de sens. Annoncez votre dernière carte, contre Hops ou entre amis.",
    },
    de: {
      title: "Mau Mau online spielen: kostenlos mit Regeln",
      description: "Mau Mau kostenlos online spielen: Farbe oder Wert bedienen, Buben wünschen, 7 zieht 2, 8 setzt aus. Gegen Hops oder Freunde, mit Makao und Crazy Eights.",
    },
    pl: {
      title: "Makao online: gra w karty za darmo, zasady",
      description: "Zagraj w Makao online za darmo: karty bojowe, czwórki, żądania waleta i zmiana koloru asem. Zasady w grze, przeciw Hopsowi lub ze znajomymi.",
    },
    it: {
      title: "Crazy Eights: gioco di carte gratis online",
      description: "Gioca a Crazy Eights gratis: stesso seme o numero, 8 jolly, +2, salta turno e cambio giro. Dichiara l'ultima carta, contro Hops o con gli amici.",
    },
    nl: {
      title: "Pesten: gratis kaartspel online spelen",
      description: "Speel Pesten gratis: volg kleur of waarde, speel wilde achtjes en roep je laatste kaart. Klassiek, Actie, Mau Mau of Makao, tegen Hops of vrienden.",
    },
    sv: {
      title: "Vändåtta: Spela kortspelet gratis online",
      description: "Spela Vändåtta gratis: matcha färg eller siffra, lägg åttor som byter färg, säg till på sista kortet. Klassisk, Action, Mau Mau och Makao mot Hops eller vänner.",
    },
    ja: {
      title: "クレイジーエイト：トランプゲームを無料でオンライン",
      description: "クレイジーエイトを無料でオンラインで。同じマークか数字を出し、ワイルドの8を使い、最後の1枚をコール。クラシック、アクション、マウマウ、マカオのルールでHopsや友だちと。",
    },
    ko: {
      title: "원카드: 카드게임 무료 온라인",
      description: "원카드를 무료로: 무늬나 숫자를 맞추고, 8로 무늬를 바꾸고, 마지막 한 장을 외치세요. 클래식, 공격, 마우마우, 마카오 규칙으로 홉스나 친구와.",
    },
  },
  scala40: {
    en: {
      title: "Scala 40 Online: Free Italian Rummy",
      description: "Play Scala 40 free online: open with 40 points, meld sets and runs, use the jokers and go out first. Italian rummy, Easy to Hard, with online tables.",
    },
    es: {
      title: "Scala 40 online gratis: rummy italiano",
      description: "Juega gratis a Scala 40 online: abre con 40 puntos, baja tríos y escaleras, usa los comodines y sé el primero en cerrar. De fácil a difícil, mesas online.",
    },
    pt: {
      title: "Scala 40 online grátis: rummy italiano",
      description: "Jogue Scala 40 grátis online: abra com 40 pontos, baixe trincas e sequências, use os coringas e saia primeiro. Do fácil ao difícil e mesas online.",
    },
    tr: {
      title: "Scala 40 online: ücretsiz İtalyan remi",
      description: "Scala 40'ı ücretsiz oyna: 40 puanla aç, set ve seri indir, jokerleri kullan ve eli ilk bitiren ol. Kolaydan zora, online masalar.",
    },
    fr: {
      title: "Scala 40 en ligne : rami italien gratuit",
      description: "Jouez gratuitement à la Scala 40 en ligne : ouvrez avec 40 points, posez brelans et suites, utilisez les jokers et sortez le premier. Tables en ligne.",
    },
    de: {
      title: "Scala 40 online: kostenlos spielen",
      description: "Scala 40 kostenlos online spielen: mit 40 Punkten auslegen, Sätze und Folgen ablegen, Joker nutzen und als Erster aussteigen. Online-Tische.",
    },
    it: {
      title: "Scala 40 online: gioca gratis a scala 40",
      description: "Gioca gratis a scala 40 online: apri con 40 punti, cala tris e scale, usa i jolly e chiudi per primo. Da Facile a Difficile, con tavoli online.",
    },
    pl: {
      title: "Scala 40 online: graj za darmo",
      description: "Graj w Scala 40 online za darmo: wyłóż 40 punktów, układaj zestawy i sekwencje, używaj jokerów i skończ pierwszy. Stoły online.",
    },
    nl: {
      title: "Scala 40 online: gratis Italiaans rummyspel",
      description: "Speel Scala 40 gratis: open met 40 punten, leg sets en reeksen neer, gebruik de jokers en ga als eerste uit. Italiaanse rummy, Makkelijk tot Moeilijk.",
    },
    sv: {
      title: "Scala 40 online: Gratis italiensk rummy",
      description: "Spela Scala 40 gratis: öppna med 40 poäng, lägg ut set och serier, använd jokrarna och bli först klar. Italiensk rummy, Lätt till Svår, med bord online.",
    },
    ja: {
      title: "スカラ40：無料で遊べるイタリア式ラミー",
      description: "スカラ40を無料でオンラインプレイ。40点以上で最初のメルドを出し、セットとランを作り、ジョーカーを活用して一番に上がろう。イタリア式ラミーをかんたん〜むずかしいで、オンライン対戦も。",
    },
    ko: {
      title: "스칼라 40 온라인: 무료 이탈리아 러미",
      description: "스칼라 40을 무료로: 40점으로 등록하고 세트와 연속을 내려놓고 조커를 써서 먼저 나가세요. 이탈리아 러미, 쉬움부터 어려움까지, 온라인 테이블.",
    },
  },
  machiavelli: {
    en: {
      title: "Machiavelli Online: Free Card Game",
      description: "Play Machiavelli free online: rearrange every set and run on the table, add your cards and be first to empty your hand. Easy to Hard, with online tables.",
    },
    es: {
      title: "Machiavelli online: juego de cartas gratis",
      description: "Juega gratis a Machiavelli online: reorganiza todos los tríos y escaleras de la mesa, añade tus cartas y sé el primero en quedarte sin ellas.",
    },
    pt: {
      title: "Machiavelli online: jogo de cartas grátis",
      description: "Jogue Machiavelli grátis online: reorganize todas as trincas e sequências da mesa, junte suas cartas e seja o primeiro a ficar sem elas.",
    },
    tr: {
      title: "Machiavelli online: ücretsiz kart oyunu",
      description: "Machiavelli'yi ücretsiz oyna: masadaki tüm set ve serileri yeniden düzenle, kartlarını ekle ve elini ilk bitiren ol. Kolaydan zora.",
    },
    fr: {
      title: "Machiavelli en ligne : jeu de cartes gratuit",
      description: "Jouez gratuitement au Machiavelli en ligne : réorganisez tous les brelans et suites de la table, ajoutez vos cartes et videz votre main en premier.",
    },
    de: {
      title: "Machiavelli online: kostenlos spielen",
      description: "Machiavelli kostenlos online spielen: ordne alle Sätze und Folgen auf dem Tisch neu, lege deine Karten an und werde sie als Erster los.",
    },
    it: {
      title: "Machiavelli online: gioca gratis a carte",
      description: "Gioca gratis a Machiavelli online: riordina tutte le combinazioni sul tavolo, aggiungi le tue carte e liberati per primo della mano. Tavoli online.",
    },
    pl: {
      title: "Machiavelli online: graj za darmo",
      description: "Graj w Machiavelli online za darmo: przestawiaj wszystkie zestawy i sekwencje na stole, dokładaj karty i pozbądź się ich pierwszy.",
    },
    nl: {
      title: "Machiavelli online: gratis kaartspel",
      description: "Speel Machiavelli gratis: schik elke set en reeks op tafel om, voeg je kaarten toe en leeg als eerste je hand. Makkelijk tot Moeilijk, online tafels.",
    },
    sv: {
      title: "Machiavelli online: Gratis kortspel",
      description: "Spela Machiavelli gratis online: ordna om alla set och serier på bordet, lägg till dina kort och bli först med tom hand. Lätt till Svår, onlinebord.",
    },
    ja: {
      title: "マキャベリ：無料で遊べるトランプゲーム",
      description: "マキャベリを無料でオンラインプレイ。場のセットやランを自由に組み替え、手札を足して一番に手札を出し切ろう。かんたん〜むずかしい、オンライン対戦もOK。",
    },
    ko: {
      title: "마키아벨리 온라인: 무료 카드게임",
      description: "마키아벨리를 무료로: 테이블의 모든 세트와 연속을 다시 짜고 내 카드를 붙여 손패를 먼저 비우세요. 쉬움부터 어려움까지, 온라인 테이블.",
    },
  },
  tressette: {
    en: {
      title: "Tressette Online: Free Italian Card Game",
      description: "Play Tressette free online: no trumps, the Three beats the Ace, follow suit and win the last trick. 2 players or 2v2 partners, Easy to Hard, online tables.",
    },
    es: {
      title: "Tressette online gratis: cartas italiano",
      description: "Juega gratis al Tressette online: sin triunfos, el Tres vence al As, hay que servir al palo y la última baza vale un punto. 1 contra 1 o parejas.",
    },
    pt: {
      title: "Tressette online grátis: jogo de cartas",
      description: "Jogue Tressette grátis online: sem trunfos, o Três vence o Ás, é preciso seguir o naipe e a última vaza vale um ponto. 1 contra 1 ou em duplas.",
    },
    tr: {
      title: "Tressette online: ücretsiz İtalyan kart oyunu",
      description: "Tressette'i ücretsiz oyna: kozsuz, Üçlü Ası yener, renge uymak zorundasın, son el bir puan. Tek kişilik ya da ikili takım, kolaydan zora, online masalar.",
    },
    fr: {
      title: "Tressette en ligne : jouer gratuitement",
      description: "Jouez gratuitement au Tressette en ligne : sans atout, le Trois bat l'As, il faut fournir la couleur et le dernier pli vaut un point. À 2 ou en équipes.",
    },
    de: {
      title: "Tressette online: kostenlos spielen",
      description: "Tressette kostenlos online spielen: ohne Trumpf, die Drei schlägt das Ass, Farbe bedienen und der letzte Stich zählt einen Punkt. Zu zweit oder im Team.",
    },
    it: {
      title: "Tressette online: gioca gratis a tressette",
      description: "Gioca gratis a tressette online: senza briscola, il Tre batte l'Asso, rispondi al seme e l'ultima presa vale un punto. In 2 o a coppie, tavoli online.",
    },
    pl: {
      title: "Tressette online: graj za darmo",
      description: "Graj w Tressette online za darmo: bez atutu, Trójka bije Asa, trzeba dokładać do koloru, ostatnia lewa to punkt. Solo lub w parach, stoły online.",
    },
    nl: {
      title: "Tressette online: Italiaans kaartspel gratis",
      description: "Speel Tressette gratis: geen troef, de drie verslaat de aas, volg de kleur en win de laatste slag. 2 spelers of 2 tegen 2, Makkelijk tot Moeilijk.",
    },
    sv: {
      title: "Tressette online: Italienskt kortspel gratis",
      description: "Spela Tressette gratis online: ingen trumf, trean slår esset, följ färg och ta sista sticket. 2 spelare eller 2 mot 2 i lag, Lätt till Svår, onlinebord.",
    },
    ja: {
      title: "トレセッテ：無料で遊べるイタリアのトランプ",
      description: "トレセッテを無料でオンラインプレイ。切り札なし、3がAより強い、同じスートを出して最後のトリックを取ろう。2人対戦もペア戦（2対2）も、かんたん〜むずかしい、オンライン対戦も。",
    },
    ko: {
      title: "트레세테 온라인: 무료 이탈리아 카드게임",
      description: "트레세테를 무료로: 으뜸패 없이 3이 에이스를 이기고, 같은 무늬를 내고 마지막 트릭을 이기세요. 2인 또는 2대2 파트너, 쉬움부터 어려움까지, 온라인 테이블.",
    },
  },
  flags: {
    en: {
      title: "Flag Quiz: Guess the Flag & the Country",
      description: "Guess the flags of the world: pick from 4 countries or type the name, 194 flags in all. Plus a free Daily: name the country from its outline in 6 tries.",
    },
    es: {
      title: "Juego de banderas: adivina la bandera y el país",
      description: "Adivina las banderas del mundo: elige entre 4 países o escribe el nombre, 194 banderas. Y un reto diario: adivina el país por su forma en 6 intentos.",
    },
    pt: {
      title: "Quiz de Bandeiras: adivinhe a bandeira e o país",
      description: "Adivinhe as bandeiras dos países: escolha entre 4 opções ou digite o nome, 194 bandeiras. E um desafio diário: o país pelo formato em 6 tentativas.",
    },
    tr: {
      title: "Bayrak Bilmece: Ülke Bayrakları Bilme Oyunu",
      description: "Ülke bayraklarını bil: 4 ülke arasından seç ya da adını yaz, toplam 194 bayrak. Her gün yeni bir ülke bilmece: ülkeyi şeklinden 6 denemede bul.",
    },
    fr: {
      title: "Quiz des drapeaux : devine le drapeau et le pays",
      description: "Devinez les drapeaux du monde : 4 pays au choix ou tapez le nom, 194 drapeaux en tout. Et un défi du jour : trouvez le pays par sa forme en 6 essais.",
    },
    de: {
      title: "Flaggen-Quiz: Flaggen raten & Länder raten",
      description: "Flaggen der Welt raten: wähle aus 4 Ländern oder tippe den Namen, 194 Flaggen. Dazu ein tägliches Rätsel: errate das Land am Umriss in 6 Versuchen.",
    },
    it: {
      title: "Quiz bandiere: indovina la bandiera e il paese",
      description: "Indovina le bandiere del mondo: scegli tra 4 paesi o scrivi il nome, 194 bandiere. E una sfida del giorno: il paese dalla forma in 6 tentativi.",
    },
    pl: {
      title: "Flagi quiz: quiz flagi świata i zgadnij kraj",
      description: "Zgadnij flagi państw świata: wybierz z 4 krajów albo wpisz nazwę, 194 flagi. Do tego codzienna zagadka: zgadnij kraj po kształcie w 6 próbach.",
    },
    nl: {
      title: "Vlaggenquiz: raad de vlag en het land",
      description: "Vlaggenquiz met 194 vlaggen: kies uit 4 landen of typ de naam. Plus een gratis dagelijkse puzzel: raad het land aan zijn omtrek in 6 pogingen.",
    },
    sv: {
      title: "Flaggquiz: Gissa flaggan och landet",
      description: "Gissa världens flaggor: välj bland 4 länder eller skriv namnet, 194 flaggor. Plus en gratis dagsutmaning: gissa landet från konturen på 6 försök.",
    },
    ja: {
      title: "国旗クイズ：国旗から国名を当てよう",
      description: "世界の国旗クイズ。4択または入力で国名を当てよう、全194か国。無料のデイリーは、国の形から6回以内に国名を当てるチャレンジです。",
    },
    ko: {
      title: "국기 맞추기: 국기 퀴즈로 나라 맞히기",
      description: "세계 국기를 맞혀 보세요: 4개 나라 중에서 고르거나 이름을 입력해요. 국기 194개. 무료 데일리도 있어요: 나라 모양을 보고 6번 안에 맞히기.",
    },
  },
  mapquiz: {
    en: {
      title: "Map Quiz: Countries of the World Map Game",
      description: "Tap the country on the map: Europe, Africa, Asia, the Americas, Oceania and the whole world, level by level. Hard mode, zoom and a free Daily.",
    },
    es: {
      title: "Juego de mapas: adivina el país en el mapa",
      description: "Juego de países del mundo: toca el país en el mapa de Europa, África, Asia, América, Oceanía o el mundo, nivel a nivel. Modo Difícil, zoom y reto diario.",
    },
    pt: {
      title: "Quiz de países: jogo dos países no mapa-múndi",
      description: "Jogo dos países grátis: toque no país certo no mapa. Europa, África, Ásia, Américas, Oceania e o mundo todo, fase por fase, com modo Difícil e Diário.",
    },
    tr: {
      title: "Harita Oyunu: Dünya Haritası Ülke Bulma Oyunu",
      description: "Haritada ülkeyi bul ve dokun: Avrupa, Afrika, Asya, Amerika, Okyanusya ve tüm dünya, seviye seviye. Zor mod, yakınlaştırma ve ücretsiz Günlük.",
    },
    fr: {
      title: "Quiz pays du monde : géographie sur la carte",
      description: "Quiz géographie gratuit : touchez le pays sur la carte, en Europe, Afrique, Asie, Amériques, Océanie ou le monde entier. Mode Difficile et défi du jour.",
    },
    de: {
      title: "Länder-Quiz: Länder der Welt auf der Karte raten",
      description: "Länder-Quiz kostenlos: Tippe die Länder der Welt auf der Karte an, von Europa bis Ozeanien, Level für Level. Mit Modus Schwer, Zoom und Tagesrätsel.",
    },
    it: {
      title: "Quiz geografia: gli stati del mondo sulla cartina",
      description: "Quiz di geografia sugli stati del mondo: tocca lo stato sulla cartina di Europa, Africa, Asia, Americhe e Oceania. Livelli, Difficile e sfida quotidiana.",
    },
    pl: {
      title: "Quiz geograficzny: państwa świata na mapie",
      description: "Mapa świata quiz za darmo: wskaż państwo na mapie. Europa, Afryka, Azja, obie Ameryki, Oceania i cały świat, poziom po poziomie. Tryb Trudny i Codziennie.",
    },
    nl: {
      title: "Topografie quiz: landen op de wereldkaart",
      description: "Tik het land aan op de kaart: Europa, Afrika, Azië, Amerika, Oceanië en de wereld, level voor level. Moeilijke modus, zoom en gratis Dagelijks.",
    },
    sv: {
      title: "Geografiquiz: Gissa länderna på världskartan",
      description: "Tryck på landet på kartan: Europa, Afrika, Asien, Amerika, Oceanien och hela världen, nivå för nivå. Svårt läge, zoom och en gratis dagsutmaning.",
    },
    ja: {
      title: "地図クイズ：世界の国を当てる地図ゲーム",
      description: "地図上の国をタップ。ヨーロッパ、アフリカ、アジア、アメリカ、オセアニア、世界全体をレベル別に挑戦。むずかしいモード、ズーム、無料のデイリーもあります。",
    },
    ko: {
      title: "나라 맞추기: 세계 지도 퀴즈 게임",
      description: "지도에서 나라를 누르세요: 유럽, 아프리카, 아시아, 아메리카, 오세아니아, 전 세계를 레벨별로. 어려움 모드, 확대, 무료 데일리.",
    },
  },
  wordquad: {
    en: {
      title: "Word Guess Quad: Free 4-Word Guessing Game",
      description: "Guess 4 hidden 5-letter words at once in 9 tries, or 8 words in 13. One keyboard, every guess on every board, a free Daily and Teach me hints.",
    },
    es: {
      title: "Adivina 4 palabras: juego de adivinar palabras",
      description: "Adivina 4 palabras ocultas de 5 letras a la vez en 9 intentos, u 8 en 13. Un teclado, cada intento en todos los tableros y un reto diario gratis.",
    },
    pt: {
      title: "Quarteto de Palavras: jogo de adivinhar palavras",
      description: "Adivinhe 4 palavras secretas de 5 letras ao mesmo tempo em 9 tentativas, ou 8 em 13. Um teclado, cada palpite em todos os tabuleiros e desafio diário.",
    },
    tr: {
      title: "Dörtlü Kelime Tahmin: 5 Harfli Kelime Oyunu",
      description: "4 gizli 5 harfli kelimeyi aynı anda 9 denemede bul, ya da 13 denemede 8 kelime. Tek klavye, her tahmin tüm tahtalarda ve ücretsiz günlük bulmaca.",
    },
    fr: {
      title: "Mot mystère x4 : jeu de mots à deviner en ligne",
      description: "Trouvez 4 mots cachés de 5 lettres à la fois en 9 essais, ou 8 mots en 13. Un seul clavier, chaque essai sur toutes les grilles et un défi du jour.",
    },
    de: {
      title: "Vier Wörter raten: Wortspiel mit 5 Buchstaben",
      description: "Errate 4 versteckte Wörter mit 5 Buchstaben gleichzeitig in 9 Versuchen, oder 8 in 13. Eine Tastatur, jeder Versuch auf allen Feldern, tägliches Rätsel.",
    },
    it: {
      title: "Indovina 4 parole: gioco indovina la parola",
      description: "Indovina 4 parole nascoste di 5 lettere insieme in 9 tentativi, o 8 in 13. Una tastiera, ogni tentativo su tutte le griglie e una sfida al giorno.",
    },
    pl: {
      title: "Zgadnij 4 słowa: gra w słowa po polsku",
      description: "Zgadnij 4 ukryte 5-literowe słowa naraz w 9 próbach albo 8 słów w 13. Jedna klawiatura, każda próba na wszystkich planszach i codzienne wyzwanie.",
    },
    nl: {
      title: "Vier woorden raden: gratis woordspel",
      description: "Raad 4 woorden van 5 letters tegelijk in 9 pogingen, of 8 woorden in 13. Eén toetsenbord, elke gok op elk bord, gratis Dagelijks en Leer het me-hints.",
    },
    sv: {
      title: "Gissa fyra ord: Gratis ordspel med 4 ord",
      description: "Gissa 4 dolda 5-bokstavsord på 9 försök, eller 8 ord på 13. Ett tangentbord, varje gissning gäller alla brädor, gratis dagsutmaning och Lär mig-tips.",
    },
    ja: {
      title: "ことば当て4：4つ同時に当てる無料ゲーム",
      description: "ひらがな5文字のことば4つを9回で同時に当てよう。8つなら13回。キーボードは1つで、推測はすべての盤面に反映。無料のデイリーと「教えて」ヒント付き。",
    },
    ko: {
      title: "단어 맞추기 쿼드: 무료 4단어 맞히기",
      description: "숨은 단어 4개를 9번 안에, 또는 8개를 13번 안에 한꺼번에 맞히세요. 키보드 하나에 추측은 모든 판에. 무료 데일리와 알려 줘 힌트.",
    },
  },
  snake: {
    en: {
      title: "Snake Game: Play the Classic Free Online",
      description: "Play the classic snake game free online: eat, grow longer and don't bite your tail. Smooth controls on phone and desktop, beat your high score.",
    },
    es: {
      title: "Juego de la serpiente: Snake gratis online",
      description: "Juega gratis al juego de la serpiente: come, crece y no te muerdas la cola. Controles suaves en el móvil y el ordenador; supera tu récord.",
    },
    pt: {
      title: "Jogo da Cobrinha: jogue grátis online",
      description: "Jogue o clássico jogo da cobrinha grátis: coma, cresça e não morda o próprio rabo. Controles suaves no celular e no PC; bata o seu recorde.",
    },
    tr: {
      title: "Yılan Oyunu: ücretsiz oyna",
      description: "Klasik yılan oyununu ücretsiz oyna: ye, uza ve kuyruğunu ısırma. Telefonda ve bilgisayarda akıcı kontroller; rekorunu kır.",
    },
    fr: {
      title: "Jeu du serpent : Snake gratuit en ligne",
      description: "Jouez gratuitement au jeu du serpent : mangez, grandissez et ne vous mordez pas la queue. Sur mobile et ordinateur : battez votre record.",
    },
    de: {
      title: "Snake spielen: das Schlangenspiel kostenlos",
      description: "Snake spielen, kostenlos und ohne Download: steuere die Schlange über den Gartenrasen, friss Äpfel und Birnen und werde länger, ohne dich zu beißen.",
    },
    it: {
      title: "Gioco del serpente: Snake gratis online",
      description: "Gioca gratis al gioco del serpente: mangia, cresci e non morderti la coda. Comandi fluidi su telefono e computer: batti il tuo record.",
    },
    pl: {
      title: "Gra w węża: Snake za darmo online",
      description: "Graj za darmo w klasycznego węża: jedz, rośnij i nie gryź własnego ogona. Płynne sterowanie na telefonie i komputerze, pobij swój rekord.",
    },
    nl: {
      title: "Snake: speel de klassieker gratis online",
      description: "Speel de klassieke snake gratis online: eet, groei en bijt niet in je eigen staart. Soepele besturing op telefoon en computer, verbeter je record.",
    },
    sv: {
      title: "Snake: Spela det klassiska spelet gratis",
      description: "Spela klassiska Snake gratis online: ät, bli längre och bit dig inte i svansen. Smidig styrning på mobil och dator, slå ditt rekord.",
    },
    ja: {
      title: "スネークゲーム：無料で遊べる定番ヘビゲーム",
      description: "定番のスネークゲームを無料でオンラインプレイ。エサを食べて長くなり、しっぽにかみつかないように。スマホでもパソコンでもなめらか操作、ハイスコアを目指そう。",
    },
    ko: {
      title: "스네이크 게임: 고전 뱀 게임 무료 온라인",
      description: "고전 스네이크 게임을 무료로: 먹고 길어지고 꼬리는 물지 마세요. 폰과 컴퓨터에서 부드러운 조작, 최고 기록에 도전하세요.",
    },
  },
  blockpuzzle: {
    en: {
      title: "Block Puzzle: Free Block Game Online",
      description: "Play Block Puzzle free online: drag blocks onto the 9×9 board, clear rows, columns and squares and chain combos. No download, plus a Daily.",
    },
    es: {
      title: "Block Puzzle: juego de bloques gratis",
      description: "Juega gratis a Block Puzzle: arrastra bloques al tablero de 9×9, borra filas, columnas y cuadrados y encadena combos. Sin descargas y con reto diario.",
    },
    pt: {
      title: "Jogo de Blocos: Block Puzzle grátis",
      description: "Jogue Block Puzzle grátis: arraste blocos para o tabuleiro 9×9, limpe linhas, colunas e quadrados e faça combos. Sem download e com desafio diário.",
    },
    tr: {
      title: "Blok Oyunu: ücretsiz blok bulmaca",
      description: "Blok oyununu ücretsiz oyna: blokları 9×9 tahtaya sürükle, satır, sütun ve kareleri temizle, kombo yap. İndirme yok, her gün yeni bulmaca.",
    },
    fr: {
      title: "Jeu de blocs : Block Puzzle gratuit",
      description: "Jouez gratuitement au jeu de blocs : glissez des blocs sur la grille 9×9, effacez lignes, colonnes et carrés et enchaînez les combos. Défi du jour.",
    },
    de: {
      title: "Block Puzzle: Blockspiel kostenlos",
      description: "Spiele Block Puzzle kostenlos: Blöcke aufs 9×9-Feld ziehen, Reihen, Spalten und Quadrate leeren und Kombos sammeln. Ohne Download, mit Tagesrätsel.",
    },
    it: {
      title: "Blocchi: Block Puzzle gratis online",
      description: "Gioca gratis a Block Puzzle: trascina i blocchi sulla griglia 9×9, svuota righe, colonne e quadrati e fai combo. Senza download, con sfida del giorno.",
    },
    pl: {
      title: "Klocki: Block Puzzle za darmo",
      description: "Graj za darmo w Block Puzzle: przeciągaj klocki na planszę 9×9, czyść rzędy, kolumny i kwadraty, rób kombosy. Bez pobierania, z codziennym wyzwaniem.",
    },
    nl: {
      title: "Blokpuzzel: gratis blokkenspel online",
      description: "Speel Blokpuzzel gratis online: sleep blokken op het 9×9-bord, ruim rijen, kolommen en vierkanten op en maak combo's. Zonder download, plus Dagelijks.",
    },
    sv: {
      title: "Blockpussel: Gratis blockspel online",
      description: "Spela Blockpussel gratis online: dra block till 9×9-brädet, rensa rader, kolumner och rutor och kedja kombos. Ingen nedladdning, plus en dagsutmaning.",
    },
    ja: {
      title: "ブロックパズル：無料で遊べるブロックゲーム",
      description: "ブロックパズルを無料でオンラインプレイ。9×9のボードにブロックをドラッグして、行・列・四角を消してコンボをつなごう。ダウンロード不要、デイリーもあります。",
    },
    ko: {
      title: "블록 퍼즐: 무료 블록 게임 온라인",
      description: "블록 퍼즐을 무료로: 9×9 판에 블록을 끌어 놓고 가로줄, 세로줄, 칸을 지워 콤보를 이으세요. 설치 없이, 데일리까지.",
    },
  },
};

export function gameSeoFor(id: string, locale: Locale) {
  return gameSeo[id]?.[locale];
}

/** The search title for a game page in another language when `gameSeo` has none: "<name>: play free online" in that
 *  language, or just the name if that would run past 49 characters. */
const PLAY_FREE: Record<Exclude<Locale, "en">, (name: string) => string> = {
  es: (n) => `${n}: juega gratis online`,
  pt: (n) => `${n}: jogue grátis online`,
  tr: (n) => `${n}: ücretsiz online oyna`,
  fr: (n) => `${n} : jouer gratuitement en ligne`,
  de: (n) => `${n}: kostenlos online spielen`,
  pl: (n) => `${n}: graj online za darmo`,
  it: (n) => `${n}: gioca gratis online`,
  nl: (n) => `${n}: gratis online spelen`,
  sv: (n) => `${n}: spela gratis online`,
  ja: (n) => `${n}｜無料オンラインゲーム`,
  ko: (n) => `${n} - 무료 온라인 게임`,
};
const PLAY_ANYWHERE: Record<Exclude<Locale, "en">, string> = {
  es: "Juega gratis en el navegador, en el móvil o el ordenador, sin descargas.",
  pt: "Jogue grátis no navegador, no celular ou no computador, sem download.",
  tr: "Tarayıcında ücretsiz oyna; telefonda ya da bilgisayarda, indirme yok.",
  fr: "Jouez gratuitement dans votre navigateur, sur mobile ou ordinateur, sans téléchargement.",
  de: "Kostenlos im Browser spielen, auf Handy oder Computer, ohne Download.",
  pl: "Graj za darmo w przeglądarce, na telefonie lub komputerze, bez pobierania.",
  it: "Gioca gratis nel browser, su telefono o computer, senza scaricare nulla.",
  nl: "Speel gratis in je browser, op je telefoon of computer, zonder downloads.",
  sv: "Spela gratis i webbläsaren, på mobilen eller datorn, utan nedladdning.",
  ja: "ブラウザで無料で遊べます。スマホでもパソコンでも、ダウンロード不要。",
  ko: "브라우저에서 무료로, 휴대폰이나 컴퓨터로 설치 없이 바로 즐겨요.",
};
export function defaultGameTitle(name: string, locale: Exclude<Locale, "en">) {
  const t = PLAY_FREE[locale](name);
  return t.length <= 49 ? t : name;
}
export function defaultGameDescription(blurb: string, locale: Exclude<Locale, "en">) {
  const d = `${blurb} ${PLAY_ANYWHERE[locale]}`;
  return d.length <= 155 ? d : padDescription(blurb, locale);
}

/**
 * Game and variation pages: a description under ~110 characters (Ahrefs: "Meta description too short") gets the page's
 * plain facts added (plays in the browser, free, no download), saying only what the text doesn't already say and
 * never past 160 characters. Japanese and Korean are left as they are: their characters take twice the room in a
 * search result, so 60-90 of them already fill it.
 */
const PAD: Record<Exclude<Locale, "ja" | "ko">, { browser: string; both: string; free: string; nodl: string }> = {
  en: { browser: "Play in your browser on phone or computer.", both: "Free, no download.", free: "Free to play.", nodl: "No download." },
  es: { browser: "Juega en el navegador, en el móvil o el ordenador.", both: "Gratis y sin descargas.", free: "Gratis.", nodl: "Sin descargas." },
  pt: { browser: "Jogue no navegador, no celular ou no computador.", both: "Grátis e sem download.", free: "Grátis.", nodl: "Sem download." },
  tr: { browser: "Tarayıcında oyna; telefonda ya da bilgisayarda.", both: "Ücretsiz, indirme yok.", free: "Ücretsiz.", nodl: "İndirme yok." },
  fr: { browser: "Jouez dans votre navigateur, sur mobile ou ordinateur.", both: "Gratuit, sans téléchargement.", free: "Gratuit.", nodl: "Sans téléchargement." },
  de: { browser: "Im Browser spielen, auf Handy oder Computer.", both: "Kostenlos, ohne Download.", free: "Kostenlos.", nodl: "Ohne Download." },
  pl: { browser: "Graj w przeglądarce, na telefonie lub komputerze.", both: "Za darmo, bez pobierania.", free: "Za darmo.", nodl: "Bez pobierania." },
  it: { browser: "Gioca nel browser, su telefono o computer.", both: "Gratis, senza scaricare nulla.", free: "Gratis.", nodl: "Senza scaricare nulla." },
  nl: { browser: "Speel in je browser, op je telefoon of computer.", both: "Gratis, zonder downloads.", free: "Gratis.", nodl: "Zonder downloads." },
  sv: { browser: "Spela i webbläsaren, på mobilen eller datorn.", both: "Gratis, utan nedladdning.", free: "Gratis.", nodl: "Utan nedladdning." },
};
const SAYS_FREE = /\bfree\b|gratis|grátis|gratuit|ücretsiz|kostenlos|za darmo|darmow|bezpłat/i;
const SAYS_NODL = /download|descarga|baixar|indir|téléchar|pobier|scaric|nedladd/i;
const SAYS_BROWSER = /browser|navegador|navigateur|tarayıc|przeglądark|webbläsar/i;
export function padDescription(full: string, locale: Locale): string {
  // trim first: a long description cut back to its first sentence can end up short
  const text = fitDescription(full);
  if (locale === "ja" || locale === "ko" || text.length >= 110) return text;
  const w = PAD[locale];
  const free = SAYS_FREE.test(text);
  const nodl = SAYS_NODL.test(text);
  const tags = !free && !nodl ? [w.both] : !free ? [w.free] : !nodl ? [w.nodl] : [];
  const parts = [...(SAYS_BROWSER.test(text) ? [] : [w.browser]), ...tags];
  let out = text.trim();
  if (!/[.!?。]$/.test(out)) out += ".";
  for (const p of parts) if (`${out} ${p}`.length <= 160) out = `${out} ${p}`;
  return out;
}
