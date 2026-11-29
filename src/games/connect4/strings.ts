import type { Locale } from "@/lib/i18n";
import type { LessonKind } from "./engine";

/** 4 in a Row text beyond gameStrings: "Teach me". */
export type C4Strings = {
  /**
   * "Teach me": why Hops lights up that column (`col` is 1–7, `avoid` the column not to drop in).
   * Hops is speaking, so "I" is Hops. Only shown when playing against Hops.
   */
  teach: Record<LessonKind, (col: number, avoid: number) => string>;
};

export const c4Strings: Record<Locale, C4Strings> = {
  en: {
    teach: {
      win: (c) => `Win now! Drop in column ${c}: it lands next to your three and makes four in a row.`,
      block: (c) => `Block column ${c}! I have three lined up, and that hole is my fourth. Fill it before I do.`,
      blockOne: (c) =>
        `Oh no, I have two winning holes and you can only fill one. Block column ${c} and hope I miss the other!`,
      double: (c) =>
        `Drop in column ${c} to make two winning holes at once (the dashed rings). I can only block one of them, so you win with the other!`,
      notUnder: (c, a) =>
        `Don't drop in column ${a}! The dashed hole above it would win for me, and your disc would lift my disc onto it. Play column ${c} instead.`,
      build: (c) =>
        `Column ${c} gives you three with a gap: the dashed hole would make four. It isn't playable yet, so I can't just fill it. Keep it for later!`,
      centre: (c) =>
        `Take column ${c}, the middle. A middle disc can join more fours than any other: across, up and both diagonals.`,
      solid: (c) => `Nothing urgent right now. Column ${c} keeps your discs connected and gives me nothing to win with.`,
      tough: (c) =>
        `Tricky! Every column lets me win on top of it. Column ${c} holds out the longest, so look for safer moves earlier next game.`,
    },
  },
  es: {
    teach: {
      win: (c) => `¡Gana ya! Suelta en la columna ${c}: cae junto a tus tres y hace cuatro en raya.`,
      block: (c) => `¡Tapa la columna ${c}! Tengo tres seguidas y ese hueco es mi cuarta. Llénalo antes que yo.`,
      blockOne: (c) =>
        `Uy, tengo dos huecos ganadores y solo puedes tapar uno. ¡Tapa la columna ${c} y cruza los dedos!`,
      double: (c) =>
        `Suelta en la columna ${c} y tendrás dos huecos ganadores a la vez (los aros punteados). Solo puedo tapar uno, ¡así que ganas con el otro!`,
      notUnder: (c, a) =>
        `¡No sueltes en la columna ${a}! El hueco punteado de encima me daría la victoria y tu ficha me dejaría caer justo ahí. Juega la columna ${c}.`,
      build: (c) =>
        `La columna ${c} te deja tres con un hueco: el hueco punteado haría cuatro. Aún no se puede jugar, así que no puedo taparlo ya. ¡Guárdalo para luego!`,
      centre: (c) =>
        `Coge la columna ${c}, la del medio. Una ficha en el centro entra en más cuatros que ninguna: en horizontal, en vertical y en las dos diagonales.`,
      solid: (c) => `Nada urgente ahora. La columna ${c} mantiene tus fichas unidas y no me da nada para ganar.`,
      tough: (c) =>
        `¡Qué difícil! Cualquier columna me deja ganar encima. La ${c} aguanta más; la próxima vez busca jugadas seguras antes.`,
    },
  },
  pt: {
    teach: {
      win: (c) => `Ganhe agora! Solte na coluna ${c}: a peça cai junto das suas três e faz quatro em linha.`,
      block: (c) => `Bloqueie a coluna ${c}! Tenho três alinhadas e aquele buraco é a minha quarta. Preencha antes de mim.`,
      blockOne: (c) =>
        `Ih, tenho dois buracos vencedores e você só pode tapar um. Bloqueie a coluna ${c} e torça!`,
      double: (c) =>
        `Solte na coluna ${c} e você terá dois buracos vencedores de uma vez (os anéis tracejados). Só consigo bloquear um, então você ganha com o outro!`,
      notUnder: (c, a) =>
        `Não solte na coluna ${a}! O buraco tracejado acima me daria a vitória, e sua peça me deixaria cair bem ali. Jogue na coluna ${c}.`,
      build: (c) =>
        `A coluna ${c} te dá três com um vão: o buraco tracejado faria quatro. Ele ainda não dá para jogar, então não consigo tapá-lo agora. Guarde para depois!`,
      centre: (c) =>
        `Pegue a coluna ${c}, a do meio. Uma peça no centro entra em mais quadras do que qualquer outra: na horizontal, na vertical e nas duas diagonais.`,
      solid: (c) => `Nada urgente agora. A coluna ${c} mantém suas peças juntas e não me dá nada para vencer.`,
      tough: (c) =>
        `Difícil! Qualquer coluna me deixa ganhar em cima. A ${c} resiste mais; no próximo jogo procure jogadas seguras mais cedo.`,
    },
  },
  tr: {
    teach: {
      win: (c) => `Hemen kazan! ${c}. sütuna bırak: pul üç pulunun yanına düşer ve dördü birleştirir.`,
      block: (c) => `${c}. sütunu kapat! Üç pulum dizili ve o boşluk benim dördüncüm. Benden önce doldur.`,
      blockOne: (c) =>
        `Eyvah, iki kazanma boşluğum var ve sen sadece birini kapatabilirsin. ${c}. sütunu kapat ve şansını dene!`,
      double: (c) =>
        `${c}. sütuna bırakırsan aynı anda iki kazanma boşluğun olur (kesikli halkalar). Ben sadece birini kapatabilirim, sen diğeriyle kazanırsın!`,
      notUnder: (c, a) =>
        `${a}. sütuna bırakma! Üstündeki kesikli boşluk beni kazandırır ve senin pulun benimkini tam oraya çıkarır. Onun yerine ${c}. sütunu oyna.`,
      build: (c) =>
        `${c}. sütun sana arada boşluklu üç pul verir: kesikli boşluk dördü tamamlar. Henüz oynanamıyor, yani hemen kapatamam. Sonraya sakla!`,
      centre: (c) =>
        `Ortadaki ${c}. sütunu al. Ortadaki bir pul her yönde (yatay, dikey ve iki çapraz) diğerlerinden daha çok dörtlüye katılır.`,
      solid: (c) => `Şu an acil bir şey yok. ${c}. sütun pullarını bir arada tutar ve bana kazanacak bir şey vermez.`,
      tough: (c) =>
        `Zor durum! Hangi sütuna bıraksan üstünde ben kazanırım. ${c}. sütun en uzun dayanır; bir dahaki oyunda güvenli hamleleri daha erken ara.`,
    },
  },
  fr: {
    teach: {
      win: (c) => `Gagnez tout de suite ! Lâchez en colonne ${c} : le jeton tombe à côté de vos trois et en aligne quatre.`,
      block: (c) => `Bloquez la colonne ${c} ! J'en ai trois alignés et ce trou serait mon quatrième. Remplissez-le avant moi.`,
      blockOne: (c) =>
        `Aïe, j'ai deux trous gagnants et vous ne pouvez en boucher qu'un. Bloquez la colonne ${c} en croisant les doigts !`,
      double: (c) =>
        `Lâchez en colonne ${c} pour avoir deux trous gagnants d'un coup (les anneaux pointillés). Je ne peux en bloquer qu'un, vous gagnez avec l'autre !`,
      notUnder: (c, a) =>
        `Ne jouez pas en colonne ${a} ! Le trou pointillé au-dessus me ferait gagner, et votre jeton m'y ferait monter. Jouez plutôt la colonne ${c}.`,
      build: (c) =>
        `La colonne ${c} vous donne trois jetons avec un trou : le trou pointillé en ferait quatre. Il n'est pas encore jouable, donc je ne peux pas le boucher tout de suite. Gardez-le pour plus tard !`,
      centre: (c) =>
        `Prenez la colonne ${c}, celle du milieu. Un jeton au centre entre dans plus d'alignements que n'importe quel autre : à l'horizontale, à la verticale et sur les deux diagonales.`,
      solid: (c) => `Rien d'urgent pour l'instant. La colonne ${c} garde vos jetons groupés et ne me donne rien pour gagner.`,
      tough: (c) =>
        `Difficile ! Chaque colonne me laisse gagner juste au-dessus. La colonne ${c} tient le plus longtemps ; la prochaine fois, cherchez des coups sûrs plus tôt.`,
    },
  },
  de: {
    teach: {
      win: (c) => `Jetzt gewinnen! Wirf in Spalte ${c}: Der Stein landet neben deinen drei und macht vier in einer Reihe.`,
      block: (c) => `Blockier Spalte ${c}! Ich habe drei in einer Reihe, und dieses Loch wäre mein vierter. Füll es vor mir.`,
      blockOne: (c) =>
        `Oje, ich habe zwei Gewinnlöcher und du kannst nur eins stopfen. Blockier Spalte ${c} und drück die Daumen!`,
      double: (c) =>
        `Wirf in Spalte ${c}, dann hast du zwei Gewinnlöcher auf einmal (die gestrichelten Ringe). Ich kann nur eins blockieren, mit dem anderen gewinnst du!`,
      notUnder: (c, a) =>
        `Nicht in Spalte ${a}! Das gestrichelte Loch darüber wäre mein Sieg, und dein Stein würde meinen genau dorthin heben. Spiel lieber Spalte ${c}.`,
      build: (c) =>
        `Spalte ${c} gibt dir drei mit einer Lücke: Das gestrichelte Loch würde vier machen. Es ist noch nicht spielbar, also kann ich es nicht sofort stopfen. Heb es dir auf!`,
      centre: (c) =>
        `Nimm Spalte ${c}, die Mitte. Ein Stein in der Mitte gehört zu mehr Vierern als jeder andere: waagerecht, senkrecht und in beiden Diagonalen.`,
      solid: (c) => `Gerade nichts Dringendes. Spalte ${c} hält deine Steine zusammen und gibt mir nichts zum Gewinnen.`,
      tough: (c) =>
        `Knifflig! Jede Spalte lässt mich obendrauf gewinnen. Spalte ${c} hält am längsten; such nächstes Spiel früher nach sicheren Zügen.`,
    },
  },
  it: {
    teach: {
      win: (c) => `Vinci subito! Lascia cadere il gettone nella colonna ${c}: finisce accanto ai tuoi tre e fa quattro in fila.`,
      block: (c) => `Blocca la colonna ${c}! Ho tre gettoni allineati e quel buco è il mio quarto. Riempilo prima di me.`,
      blockOne: (c) =>
        `Oh no, ho due buchi vincenti e tu puoi riempirne solo uno. Blocca la colonna ${c} e spera che io sbagli con l’altro!`,
      double: (c) =>
        `Lascia cadere il gettone nella colonna ${c} per creare due buchi vincenti insieme (gli anelli tratteggiati). Io posso bloccarne solo uno, così vinci con l’altro!`,
      notUnder: (c, a) =>
        `Non giocare nella colonna ${a}! Il buco tratteggiato sopra vincerebbe per me, e il tuo gettone mi porterebbe il mio proprio lì sopra. Gioca nella colonna ${c}.`,
      build: (c) =>
        `La colonna ${c} ti dà tre gettoni con un vuoto: il buco tratteggiato farebbe quattro. Non si può ancora giocare lì, quindi non posso riempirlo io. Tienilo per dopo!`,
      centre: (c) =>
        `Scegli la colonna ${c}, quella centrale. Un gettone al centro può far parte di più quaterne di qualsiasi altro: in orizzontale, in verticale e in entrambe le diagonali.`,
      solid: (c) => `Per ora niente di urgente. La colonna ${c} tiene collegati i tuoi gettoni e non mi dà nulla con cui vincere.`,
      tough: (c) =>
        `Che brutta situazione! Ogni colonna mi fa vincere con il gettone sopra. La colonna ${c} resiste più a lungo, quindi la prossima partita cerca mosse più sicure prima.`,
    },
  },
  pl: {
    teach: {
      win: (c) => `Wrzuć do kolumny ${c} i wygraj: krążek ląduje obok twoich trzech i robi cztery w rzędzie.`,
      block: (c) => `Zablokuj kolumnę ${c}! Mam trzy w linii, a to wolne pole to mój czwarty. Zapełnij je, zanim ja to zrobię.`,
      blockOne: (c) =>
        `Oj, mam dwa wygrywające pola, a ty zapełnisz tylko jedno. Zablokuj kolumnę ${c} i miej nadzieję, że drugiego nie zauważę!`,
      double: (c) =>
        `Wrzuć do kolumny ${c}, a powstaną naraz dwa wygrywające pola (przerywane kółka). Zablokuję tylko jedno, więc drugim wygrasz!`,
      notUnder: (c, a) =>
        `Nie wrzucaj do kolumny ${a}! Przerywane pole nad nią dałoby mi wygraną, a po twoim krążku mój wpadnie dokładnie tam. Zagraj lepiej w kolumnę ${c}.`,
      build: (c) =>
        `Kolumna ${c} da ci trzy z luką: przerywane pole zrobiłoby czwórkę. Nie można tam jeszcze zagrać, więc nie mogę go po prostu zapełnić. Zachowaj je na później!`,
      centre: (c) =>
        `Weź kolumnę ${c}, środkową. Środkowy krążek może wejść w więcej czwórek niż każdy inny: poziomo, pionowo i na obu skosach.`,
      solid: (c) => `Nic pilnego. Kolumna ${c} trzyma twoje krążki razem i nie daje mi szansy na wygraną.`,
      tough: (c) =>
        `Ciężko! W każdej kolumnie mogę wygrać zaraz nad twoim krążkiem. Kolumna ${c} wytrzyma najdłużej, więc w następnej grze wcześniej szukaj bezpieczniejszych ruchów.`,
    },
  },
  nl: {
    teach: {
      win: (c) => `Win nu! Laat een schijf in kolom ${c} vallen: die komt naast je drie andere en maakt vier op een rij.`,
      block: (c) => `Blokkeer kolom ${c}! Ik heb er drie op een rij en dat gat is mijn vierde. Vul het voordat ik het doe.`,
      blockOne: (c) =>
        `Oei, ik heb twee winnende gaten en jij kunt er maar één vullen. Blokkeer kolom ${c} en hoop dat ik het andere mis!`,
      double: (c) =>
        `Laat een schijf in kolom ${c} vallen voor twee winnende gaten tegelijk (de gestippelde ringen). Ik kan er maar één blokkeren, dus jij wint met de andere!`,
      notUnder: (c, a) =>
        `Niet in kolom ${a}! Het gestippelde gat erboven zou mij laten winnen, en jouw schijf brengt mijn schijf er precies naartoe. Speel liever kolom ${c}.`,
      build: (c) =>
        `Kolom ${c} geeft je drie met een gat: het gestippelde gat maakt er vier van. Het kan nog niet gespeeld worden, dus ik kan het niet zomaar vullen. Bewaar het voor later!`,
      centre: (c) =>
        `Kies kolom ${c}, het midden. Een schijf in het midden kan in meer vieren meedoen dan elke andere: horizontaal, verticaal en op beide diagonalen.`,
      solid: (c) => `Niets dringends nu. Kolom ${c} houdt je schijven verbonden en geeft mij niets om mee te winnen.`,
      tough: (c) =>
        `Lastig! Elke kolom laat mij erbovenop winnen. Kolom ${c} houdt het langst stand, dus zoek de volgende keer eerder naar veiliger zetten.`,
    },
  },
  sv: {
    teach: {
      win: (c) => `Vinn nu! Släpp i kolumn ${c}: brickan hamnar bredvid dina tre och blir fyra i rad.`,
      block: (c) => `Blockera kolumn ${c}! Jag har tre på rad och den luckan blir min fjärde. Fyll den före mig.`,
      blockOne: (c) =>
        `Oj, jag har två vinnande luckor och du kan bara fylla en. Blockera kolumn ${c} och hoppas att jag missar den andra!`,
      double: (c) =>
        `Släpp i kolumn ${c} så får du två vinnande luckor på en gång (de streckade ringarna). Jag kan bara blockera en av dem, så du vinner med den andra!`,
      notUnder: (c, a) =>
        `Släpp inte i kolumn ${a}! Den streckade luckan ovanför skulle ge mig vinsten, och din bricka gör att min hamnar precis där. Spela kolumn ${c} i stället.`,
      build: (c) =>
        `Kolumn ${c} ger dig tre med en lucka: den streckade luckan skulle bli fyra. Den går inte att spela än, så jag kan inte bara fylla den. Spara den till senare!`,
      centre: (c) =>
        `Ta kolumn ${c}, mitten. En bricka i mitten kan ingå i fler fyror än någon annan: vågrätt, lodrätt och i båda diagonalerna.`,
      solid: (c) => `Inget brådskar just nu. Kolumn ${c} håller dina brickor ihop och ger mig inget att vinna med.`,
      tough: (c) =>
        `Svårt! Varje kolumn låter mig vinna ovanpå. Kolumn ${c} håller ut längst, så leta efter säkrare drag tidigare nästa spel.`,
    },
  },
  ja: {
    teach: {
      win: (c) => `今すぐ勝てます！${c}列目に入れましょう。3つ並んだ隣に置けて、4つ並びます。`,
      block: (c) => `${c}列目を止めて！こっちは3つ並んでいて、その穴が4つ目になります。先に埋めてしまいましょう。`,
      blockOne: (c) =>
        `あちゃ、勝てる穴が2つあって、埋められるのは1つだけですね。${c}列目を止めて、もう1つを外してくれるのを祈りましょう！`,
      double: (c) =>
        `${c}列目に入れると、勝てる穴（点線の丸）が同時に2つできます。相手は片方しか止められないので、もう片方であなたの勝ちです！`,
      notUnder: (c, a) =>
        `${a}列目に入れてはだめです！その上の点線の穴は相手の勝ちになる場所で、あなたのコマに押し上げられてそこに置かれてしまいます。${c}列目にしましょう。`,
      build: (c) =>
        `${c}列目に置くと、すき間のある3つ並びになります。点線の穴が埋まれば4つです。まだ置けない場所なので、相手にも埋められません。取っておきましょう！`,
      centre: (c) =>
        `真ん中の${c}列目を取りましょう。中央のコマは横、縦、斜め2方向と、いちばん多くの4つ並びに加われます。`,
      solid: (c) => `今は急ぐ場面ではありません。${c}列目ならコマがつながり、相手に勝てる場所を与えません。`,
      tough: (c) =>
        `むずかしい！どの列に入れても、その上に置かれて負けてしまいます。${c}列目がいちばん長く持ちこたえられるので、次はもっと早めに安全な手を探しましょう。`,
    },
  },
  ko: {
    teach: {
      win: (c) => `지금 이겨요! ${c}열에 떨어뜨리면 셋 옆에 놓여 넷이 이어져요.`,
      block: (c) => `${c}열을 막으세요! 내가 셋을 이어 놨고 그 구멍이 넷째 자리야. 내가 채우기 전에 막아.`,
      blockOne: (c) =>
        `이런, 내 승리 구멍이 두 개인데 하나만 막을 수 있어. ${c}열을 막고 내가 다른 걸 놓치길 바라!`,
      double: (c) =>
        `${c}열에 떨어뜨리면 승리 구멍이 한꺼번에 두 개 생겨요(점선 고리). 나는 하나만 막을 수 있으니 다른 하나로 이겨요!`,
      notUnder: (c, a) =>
        `${a}열에 떨어뜨리지 마세요! 그 위 점선 구멍이 내 승리 자리인데, 네 원판이 내 원판을 그 자리에 올려 줘. 대신 ${c}열에 두세요.`,
      build: (c) =>
        `${c}열을 두면 틈이 있는 셋이 돼요. 점선 구멍이 넷째 자리예요. 아직 놓을 수 없는 자리라 내가 막을 수도 없어요. 나중을 위해 아껴 두세요!`,
      centre: (c) =>
        `가운데인 ${c}열을 차지하세요. 가운데 원판은 가로, 세로, 양쪽 대각선으로 가장 많은 넷에 들어갈 수 있어요.`,
      solid: (c) => `지금은 급한 게 없어요. ${c}열은 원판을 이어 주고 나에게 이길 기회도 안 줘요.`,
      tough: (c) =>
        `까다롭네요! 어느 열이든 그 위에서 내가 이길 수 있어요. ${c}열이 가장 오래 버티니 다음엔 더 일찍 안전한 수를 찾아보세요.`,
    },
  },
};

/** The standalone layout's words (Shoaib approved the canvas "4 in a Row: start, game, online and chat", 30 Nov 2026). */
export type C4Ui = {
  you: string;
  p1: string;
  p2: string;
  /** under the title on the start screen */
  tagline: string;
  vsHops: string;
  twoHere: string;
  playOnline: string;
  /** under the turn line: what to do now */
  dropRed: string;
  dropYellow: string;
  wait: string;
  /** a tube's label for screen readers */
  left: (n: number) => string;
  resign: string;
  sure: string;
  youResigned: string;
  resigned: (name: string) => string;
  /** the online plaque: game number, then you and them */
  game: (n: number) => string;
  youShort: string;
  them: string;
  /** a finished game, waiting for the end card */
  over: string;
};

export const c4Ui: Record<Locale, C4Ui> = {
  en: {
    you: "You", p1: "Player 1", p2: "Player 2", tagline: "Drop your red discs. Line up four before Hops does.", vsHops: "vs Hops",
    twoHere: "2 players on this device", playOnline: "Play a friend online", dropRed: "Tap a column to drop a red disc.",
    dropYellow: "Tap a column to drop a yellow disc.", wait: "Wait for their disc to drop.", left: (n) => `${n} discs left`,
    resign: "Resign", sure: "Sure? Tap again", youResigned: "You resigned", resigned: (n) => `${n} resigned`, game: (n) => `Game ${n}`,
    youShort: "You", them: "Them", over: "Game over",
  },
  es: {
    you: "Tú", p1: "Jugador 1", p2: "Jugador 2", tagline: "Suelta tus fichas rojas. Haz cuatro en raya antes que Hops.", vsHops: "contra Hops",
    twoHere: "2 jugadores en este dispositivo", playOnline: "Juega con un amigo en línea", dropRed: "Toca una columna para soltar una ficha roja.",
    dropYellow: "Toca una columna para soltar una ficha amarilla.", wait: "Espera a que caiga su ficha.", left: (n) => `Quedan ${n} fichas`,
    resign: "Rendirse", sure: "¿Seguro? Toca otra vez", youResigned: "Te rendiste", resigned: (n) => `Rendición: ${n}`, game: (n) => `Partida ${n}`,
    youShort: "Tú", them: "Rival", over: "Fin de la partida",
  },
  pt: {
    you: "Você", p1: "Jogador 1", p2: "Jogador 2", tagline: "Solte suas peças vermelhas. Faça quatro em linha antes do Hops.", vsHops: "contra o Hops",
    twoHere: "2 jogadores neste aparelho", playOnline: "Jogue com um amigo online", dropRed: "Toque numa coluna para soltar uma peça vermelha.",
    dropYellow: "Toque numa coluna para soltar uma peça amarela.", wait: "Espere a peça dele cair.", left: (n) => `Faltam ${n} peças`,
    resign: "Desistir", sure: "Certeza? Toque de novo", youResigned: "Você desistiu", resigned: (n) => `Desistência: ${n}`, game: (n) => `Partida ${n}`,
    youShort: "Você", them: "Rival", over: "Fim de jogo",
  },
  tr: {
    you: "Sen", p1: "1. oyuncu", p2: "2. oyuncu", tagline: "Kırmızı pullarını bırak. Hops'tan önce dörtlü yap.", vsHops: "Hops'a karşı",
    twoHere: "Bu cihazda 2 oyuncu", playOnline: "Bir arkadaşla çevrim içi oyna", dropRed: "Kırmızı pul bırakmak için bir sütuna dokun.",
    dropYellow: "Sarı pul bırakmak için bir sütuna dokun.", wait: "Onun pulunun düşmesini bekle.", left: (n) => `${n} pul kaldı`,
    resign: "Pes et", sure: "Emin misin? Tekrar dokun", youResigned: "Pes ettin", resigned: (n) => `${n} pes etti`, game: (n) => `${n}. oyun`,
    youShort: "Sen", them: "Rakip", over: "Oyun bitti",
  },
  fr: {
    you: "Toi", p1: "Joueur 1", p2: "Joueur 2", tagline: "Lâche tes jetons rouges. Aligne-en quatre avant Hops.", vsHops: "contre Hops",
    twoHere: "2 joueurs sur cet appareil", playOnline: "Joue avec un ami en ligne", dropRed: "Touche une colonne pour lâcher un jeton rouge.",
    dropYellow: "Touche une colonne pour lâcher un jeton jaune.", wait: "Attends que son jeton tombe.", left: (n) => `Il reste ${n} jetons`,
    resign: "Abandonner", sure: "Sûr ? Touche encore", youResigned: "Tu as abandonné", resigned: (n) => `${n} a abandonné`, game: (n) => `Partie ${n}`,
    youShort: "Toi", them: "Rival", over: "Partie finie",
  },
  de: {
    you: "Du", p1: "Spieler 1", p2: "Spieler 2", tagline: "Wirf deine roten Steine ein. Bilde vier in einer Reihe vor Hops.", vsHops: "gegen Hops",
    twoHere: "2 Spieler an diesem Gerät", playOnline: "Online mit Freunden spielen", dropRed: "Tippe auf eine Spalte, um einen roten Stein einzuwerfen.",
    dropYellow: "Tippe auf eine Spalte, um einen gelben Stein einzuwerfen.", wait: "Warte, bis sein Stein fällt.", left: (n) => `Noch ${n} Steine`,
    resign: "Aufgeben", sure: "Sicher? Nochmal tippen", youResigned: "Du hast aufgegeben", resigned: (n) => `${n} hat aufgegeben`, game: (n) => `Spiel ${n}`,
    youShort: "Du", them: "Gegner", over: "Spiel vorbei",
  },
  pl: {
    you: "Ty", p1: "Gracz 1", p2: "Gracz 2", tagline: "Wrzucaj czerwone krążki. Ułóż cztery w rzędzie przed Hopsem.", vsHops: "z Hopsem",
    twoHere: "2 graczy na tym urządzeniu", playOnline: "Zagraj ze znajomym online", dropRed: "Stuknij kolumnę, by wrzucić czerwony krążek.",
    dropYellow: "Stuknij kolumnę, by wrzucić żółty krążek.", wait: "Poczekaj, aż spadnie jego krążek.", left: (n) => `Zostało krążków: ${n}`,
    resign: "Poddaj się", sure: "Na pewno? Stuknij znowu", youResigned: "Poddałeś się", resigned: (n) => `${n} się poddaje`, game: (n) => `Gra ${n}`,
    youShort: "Ty", them: "Rywal", over: "Koniec gry",
  },
  it: {
    you: "Tu", p1: "Giocatore 1", p2: "Giocatore 2", tagline: "Lascia cadere le pedine rosse. Fai quattro in fila prima di Hops.", vsHops: "contro Hops",
    twoHere: "2 giocatori su questo dispositivo", playOnline: "Gioca con un amico online", dropRed: "Tocca una colonna per far cadere una pedina rossa.",
    dropYellow: "Tocca una colonna per far cadere una pedina gialla.", wait: "Aspetta che cada la sua pedina.", left: (n) => `Restano ${n} pedine`,
    resign: "Arrenditi", sure: "Sicuro? Tocca ancora", youResigned: "Ti sei arreso", resigned: (n) => `${n} si è arreso`, game: (n) => `Partita ${n}`,
    youShort: "Tu", them: "Rivale", over: "Partita finita",
  },
  nl: {
    you: "Jij", p1: "Speler 1", p2: "Speler 2", tagline: "Laat je rode schijven vallen. Maak vier op een rij vóór Hops.", vsHops: "tegen Hops",
    twoHere: "2 spelers op dit apparaat", playOnline: "Speel online met een vriend", dropRed: "Tik op een kolom om een rode schijf te laten vallen.",
    dropYellow: "Tik op een kolom om een gele schijf te laten vallen.", wait: "Wacht tot zijn schijf valt.", left: (n) => `Nog ${n} schijven`,
    resign: "Opgeven", sure: "Zeker? Tik nog eens", youResigned: "Je gaf op", resigned: (n) => `${n} gaf op`, game: (n) => `Spel ${n}`,
    youShort: "Jij", them: "Zij", over: "Spel voorbij",
  },
  sv: {
    you: "Du", p1: "Spelare 1", p2: "Spelare 2", tagline: "Släpp dina röda brickor. Få fyra i rad före Hops.", vsHops: "mot Hops",
    twoHere: "2 spelare på den här enheten", playOnline: "Spela med en vän online", dropRed: "Tryck på en kolumn för att släppa en röd bricka.",
    dropYellow: "Tryck på en kolumn för att släppa en gul bricka.", wait: "Vänta tills deras bricka faller.", left: (n) => `${n} brickor kvar`,
    resign: "Ge upp", sure: "Säker? Tryck igen", youResigned: "Du gav upp", resigned: (n) => `${n} gav upp`, game: (n) => `Parti ${n}`,
    youShort: "Du", them: "Motståndare", over: "Spelet är slut",
  },
  ja: {
    you: "あなた", p1: "プレイヤー1", p2: "プレイヤー2", tagline: "赤いコマを落として、Hopsより先に4つ並べよう。", vsHops: "Hopsと対戦",
    twoHere: "この端末で2人プレイ", playOnline: "友だちとオンライン対戦", dropRed: "列をタップして赤いコマを落とします。",
    dropYellow: "列をタップして黄色いコマを落とします。", wait: "相手のコマが落ちるのを待ちましょう。", left: (n) => `残り${n}枚`,
    resign: "投了", sure: "本当に？もう一度タップ", youResigned: "投了しました", resigned: (n) => `${n}が投了しました`, game: (n) => `第${n}局`,
    youShort: "あなた", them: "相手", over: "ゲーム終了",
  },
  ko: {
    you: "나", p1: "플레이어 1", p2: "플레이어 2", tagline: "빨간 칩을 떨어뜨려 Hops보다 먼저 네 개를 이어요.", vsHops: "Hops와 대결",
    twoHere: "이 기기에서 2인 플레이", playOnline: "친구와 온라인으로 하기", dropRed: "열을 눌러 빨간 칩을 떨어뜨려요.",
    dropYellow: "열을 눌러 노란 칩을 떨어뜨려요.", wait: "상대 칩이 떨어질 때까지 기다려요.", left: (n) => `${n}개 남음`,
    resign: "기권", sure: "정말요? 한 번 더 누르세요", youResigned: "기권했어요", resigned: (n) => `${n} 님이 기권했어요`, game: (n) => `${n}번째 판`,
    youShort: "나", them: "상대", over: "게임 끝",
  },
};
