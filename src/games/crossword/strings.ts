import type { Locale } from "@/lib/i18n";
import type { Lesson } from "./engine";

/** "Teach me" text: which clue Hops picked and the solving technique that fits it. */
export const crosswordTeach: Record<Locale, (l: Lesson) => string> = {
  en: (l) => {
    const w = `${l.entry.num} ${l.entry.dir === "across" ? "Across" : "Down"}`;
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `${w} is full, but a letter in it is wrong. Read the clue again and test each square against the word crossing it: the one that doesn't fit both is the mistake.`;
      case "oneLeft": return `Just one square left in ${w}: ${pat}. Run through the alphabet in your head and keep the letter that makes a real word matching the clue.`;
      case "pattern": return `${l.have} of ${l.len} letters in ${w} are already there from crossing words. Think of ${l.len}-letter words that fit ${pat} and match the clue.`;
      case "blank": return `Start with ${w}: fill-in-the-blank clues are the easiest way in. Say the phrase out loud and the missing word often pops right out.`;
      case "short": return `No letters to go on yet, so start small: ${w} has only ${l.len} letters${l.crosses > 1 ? ` and crosses ${l.crosses} other words` : ""}. Solve it and its letters give you a head start on the words crossing it.`;
    }
  },
  es: (l) => {
    const w = `el ${l.entry.num} ${l.entry.dir === "across" ? "horizontal" : "vertical"}`;
    const W = w.charAt(0).toUpperCase() + w.slice(1);
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `${W} está completo, pero tiene una letra mal. Vuelve a leer la pista y compara cada casilla con la palabra que la cruza: la que no encaja en las dos es el error.`;
      case "oneLeft": return `Solo falta una casilla en ${w}: ${pat}. Repasa el abecedario mentalmente y quédate con la letra que forme una palabra real que encaje con la pista.`;
      case "pattern": return `Ya tienes ${l.have} de ${l.len} letras de ${w} gracias a las palabras que lo cruzan. Piensa en palabras de ${l.len} letras que encajen con ${pat} y con la pista.`;
      case "blank": return `Empieza por ${w}: las pistas de completar la frase son la entrada más fácil. Dila en voz alta y la palabra que falta suele salir sola.`;
      case "short": return `Aún no hay letras de ayuda, así que empieza por lo corto: ${w} solo tiene ${l.len} letras${l.crosses > 1 ? ` y cruza ${l.crosses} palabras` : ""}. Al resolverlo, sus letras te dan ventaja en las palabras que lo cruzan.`;
    }
  },
  pt: (l) => {
    const w = `o ${l.entry.num} ${l.entry.dir === "across" ? "horizontal" : "vertical"}`;
    const W = w.charAt(0).toUpperCase() + w.slice(1);
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `${W} está completo, mas tem uma letra errada. Leia a dica de novo e confira cada quadrado com a palavra que o cruza: o que não serve para as duas é o erro.`;
      case "oneLeft": return `Falta só um quadrado n${w}: ${pat}. Passe o alfabeto na cabeça e fique com a letra que forma uma palavra de verdade que combina com a dica.`;
      case "pattern": return `Você já tem ${l.have} de ${l.len} letras d${w} graças às palavras que o cruzam. Pense em palavras de ${l.len} letras que encaixem em ${pat} e combinem com a dica.`;
      case "blank": return `Comece pel${w}: dicas de completar a frase são a entrada mais fácil. Diga a frase em voz alta e a palavra que falta costuma aparecer sozinha.`;
      case "short": return `Ainda não há letras para ajudar, então comece pelo curto: ${w} tem só ${l.len} letras${l.crosses > 1 ? ` e cruza ${l.crosses} palavras` : ""}. Resolvendo, as letras dele adiantam as palavras que o cruzam.`;
    }
  },
  tr: (l) => {
    const w = `${l.entry.num} ${l.entry.dir === "across" ? "soldan sağa" : "yukarıdan aşağı"}`;
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `${w} dolu ama içinde yanlış bir harf var. İpucunu yeniden oku ve her kareyi onu kesen kelimeyle karşılaştır: ikisine birden uymayan kare hatalı olandır.`;
      case "oneLeft": return `${w} kelimesinde tek kare kaldı: ${pat}. Alfabeyi aklından geçir ve ipucuna uyan gerçek bir kelime oluşturan harfi seç.`;
      case "pattern": return `${w} kelimesinin ${l.len} harfinden ${l.have} tanesi kesişen kelimelerden geldi bile. ${pat} kalıbına ve ipucuna uyan ${l.len} harfli kelimeleri düşün.`;
      case "blank": return `${w} ile başla: boşluk doldurmalı ipuçları en kolay giriş noktasıdır. Cümleyi yüksek sesle söyle, eksik kelime çoğu zaman kendiliğinden gelir.`;
      case "short": return `Henüz yardımcı harf yok, kısa kelimeyle başla: ${w} sadece ${l.len} harfli${l.crosses > 1 ? ` ve ${l.crosses} kelimeyle kesişiyor` : ""}. Onu çözünce harfleri, kesişen kelimelerde sana avantaj sağlar.`;
    }
  },
  fr: (l) => {
    const w = `le ${l.entry.num} ${l.entry.dir === "across" ? "horizontal" : "vertical"}`;
    const W = w.charAt(0).toUpperCase() + w.slice(1);
    const pat = spaced(l.pattern);
    const of = `du ${l.entry.num} ${l.entry.dir === "across" ? "horizontal" : "vertical"}`;
    switch (l.kind) {
      case "recheck": return `${W} est rempli, mais une lettre est fausse. Relisez la définition et vérifiez chaque case avec le mot qui la croise : celle qui ne va pas aux deux est l'erreur.`;
      case "oneLeft": return `Il ne reste qu'une case dans ${w} : ${pat}. Passez l'alphabet en revue dans votre tête et gardez la lettre qui donne un vrai mot collant à la définition.`;
      case "pattern": return `${l.have} lettres sur ${l.len} ${of} sont déjà là grâce aux mots croisés. Cherchez des mots de ${l.len} lettres qui collent à ${pat} et à la définition.`;
      case "blank": return `Commencez par ${w} : les définitions à trou sont la porte d'entrée la plus facile. Dites la phrase à voix haute, le mot manquant vient souvent tout seul.`;
      case "short": return `Pas encore de lettres pour vous aider, alors commencez petit : ${w} n'a que ${l.len} lettres${l.crosses > 1 ? ` et croise ${l.crosses} mots` : ""}. Une fois trouvé, ses lettres vous donnent une longueur d'avance sur les mots qui le croisent.`;
    }
  },
  de: (l) => {
    const w = `${l.entry.num} ${l.entry.dir === "across" ? "waagerecht" : "senkrecht"}`;
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `${w} ist voll, aber ein Buchstabe stimmt nicht. Lies den Hinweis nochmal und prüfe jedes Feld mit dem Wort, das es kreuzt: Das Feld, das nicht zu beiden passt, ist der Fehler.`;
      case "oneLeft": return `Bei ${w} fehlt nur noch ein Feld: ${pat}. Geh im Kopf das Alphabet durch und nimm den Buchstaben, der ein echtes Wort ergibt, das zum Hinweis passt.`;
      case "pattern": return `Von ${w} stehen schon ${l.have} von ${l.len} Buchstaben, dank der kreuzenden Wörter. Überleg dir Wörter mit ${l.len} Buchstaben, die zu ${pat} und zum Hinweis passen.`;
      case "blank": return `Fang mit ${w} an: Lückentext-Hinweise sind der leichteste Einstieg. Sag den Satz laut, dann fällt dir das fehlende Wort oft von selbst ein.`;
      case "short": return `Noch keine Buchstaben als Hilfe, also fang klein an: ${w} hat nur ${l.len} Buchstaben${l.crosses > 1 ? ` und kreuzt ${l.crosses} andere Wörter` : ""}. Ist es gelöst, helfen dir seine Buchstaben bei den Wörtern, die es kreuzen.`;
    }
  },
  it: (l) => {
    const w = `${l.entry.num} ${l.entry.dir === "across" ? "Orizzontale" : "Verticale"}`;
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `${w} è completa, ma c’è una lettera sbagliata. Rileggi la definizione e controlla ogni casella con la parola che la incrocia: quella che non va bene per entrambe è l’errore.`;
      case "oneLeft": return `Ti manca una sola casella in ${w}: ${pat}. Scorri l’alfabeto a mente e tieni la lettera che forma una parola vera che corrisponde alla definizione.`;
      case "pattern": return `${l.have} lettere su ${l.len} in ${w} ci sono già grazie alle parole che si incrociano. Pensa a parole di ${l.len} lettere che stanno in ${pat} e corrispondono alla definizione.`;
      case "blank": return `Parti da ${w}: le definizioni da completare sono il modo più facile per iniziare. Dì la frase ad alta voce e spesso la parola mancante viene fuori da sola.`;
      case "short": return `Non hai ancora nessuna lettera di appoggio, quindi comincia in piccolo: ${w} ha solo ${l.len} lettere${l.crosses > 1 ? ` e incrocia altre ${l.crosses} parole` : ""}. Risolvila e le sue lettere ti daranno un vantaggio sulle parole che la incrociano.`;
    }
  },
  pl: (l) => {
    const w = `${l.entry.num} ${l.entry.dir === "across" ? "poziomo" : "pionowo"}`;
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `Hasło ${w} jest pełne, ale jedna litera jest w nim zła. Przeczytaj podpowiedź jeszcze raz i sprawdź każde pole z hasłem, które je przecina: to, które nie pasuje do obu, jest błędne.`;
      case "oneLeft": return `W haśle ${w} zostało tylko jedno pole: ${pat}. Przejdź w myślach przez alfabet i wybierz literę, która da prawdziwe słowo pasujące do podpowiedzi.`;
      case "pattern": return `W haśle ${w} masz już ${l.have} z ${l.len} liter dzięki przecinającym się hasłom. Pomyśl o słowie o długości ${l.len}, które pasuje do wzoru ${pat} i do podpowiedzi.`;
      case "blank": return `Zacznij od hasła ${w}: podpowiedzi z luką to najłatwiejszy start. Powiedz całe zdanie na głos, a brakujące słowo często samo się nasunie.`;
      case "short": return `Nie masz jeszcze żadnych liter, więc zacznij od czegoś małego: hasło ${w} jest krótkie (liter: ${l.len})${l.crosses > 1 ? `, a przecina się z innymi hasłami (${l.crosses})` : ""}. Rozwiąż je, a jego litery pomogą ci w hasłach, które je przecinają.`;
    }
  },
  nl: (l) => {
    const w = `${l.entry.num} ${l.entry.dir === "across" ? "horizontaal" : "verticaal"}`;
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `${w} is vol, maar er staat een verkeerde letter in. Lees de omschrijving nog eens en vergelijk elk vakje met het woord dat het kruist: de letter die niet bij allebei past, is de fout.`;
      case "oneLeft": return `Nog maar één vakje over bij ${w}: ${pat}. Loop in gedachten het alfabet af en kies de letter die een echt woord vormt dat bij de omschrijving past.`;
      case "pattern": return `${l.have} van de ${l.len} letters van ${w} staan er al dankzij kruisende woorden. Bedenk woorden van ${l.len} letters die bij ${pat} en bij de omschrijving passen.`;
      case "blank": return `Begin met ${w}: omschrijvingen met een open plek zijn de makkelijkste ingang. Zeg de zin hardop en het ontbrekende woord komt er vaak meteen uit.`;
      case "short": return `Je hebt nog geen letters om op door te gaan, dus begin klein: ${w} heeft maar ${l.len} letters${l.crosses > 1 ? ` en kruist ${l.crosses} andere woorden` : ""}. Los het op en de letters helpen je op weg met de woorden die het kruisen.`;
    }
  },
  sv: (l) => {
    const w = `${l.entry.num} ${l.entry.dir === "across" ? "vågrätt" : "lodrätt"}`;
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `Alla rutor i ${w} är ifyllda, men en bokstav är fel. Läs ledtråden igen och testa varje ruta mot ordet som korsar den: den som inte passar båda är felet.`;
      case "oneLeft": return `Bara en ruta kvar i ${w}: ${pat}. Gå igenom alfabetet i huvudet och behåll bokstaven som ger ett riktigt ord som passar ledtråden.`;
      case "pattern": return `${l.have} av ${l.len} bokstäver i ${w} finns redan tack vare korsande ord. Fundera på ord med ${l.len} bokstäver som passar ${pat} och ledtråden.`;
      case "blank": return `Börja med ${w}: ledtrådar med ett ord som saknas är det lättaste sättet att komma igång. Säg frasen högt, så dyker det saknade ordet ofta upp av sig självt.`;
      case "short": return `Inga bokstäver att utgå från än, så börja smått: ${w} har bara ${l.len} bokstäver${l.crosses > 1 ? ` och korsar ${l.crosses} andra ord` : ""}. Lös det, så får du ett försprång på orden som korsar det.`;
    }
  },
  ja: (l) => {
    const w = `${l.entry.num}${l.entry.dir === "across" ? "ヨコ" : "タテ"}`;
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `${w}はすべて埋まっていますが、まちがった文字があります。ヒントをもう一度読んで、交差することばと照らし合わせてみましょう。両方に合わないマスがまちがいです。`;
      case "oneLeft": return `${w}はあと1マスです：${pat}。五十音を頭の中で順に当てはめて、ヒントに合うことばになる文字を選びましょう。`;
      case "pattern": return `${w}の${l.len}文字のうち${l.have}文字は、交差することばからすでに入っています。${pat}に当てはまる${l.len}文字のことばで、ヒントに合うものを考えてみましょう。`;
      case "blank": return `まずは${w}から。穴埋めのヒントはいちばん入りやすいです。声に出して読んでみると、入ることばがひらめくことがあります。`;
      case "short": return `まだ手がかりの文字がないので、短いところから始めましょう。${w}は${l.len}文字${l.crosses > 1 ? `で、ほかの${l.crosses}つのことばと交差しています` : "だけです"}。解けば、交差することばの手がかりになります。`;
    }
  },
  ko: (l) => {
    const w = `${l.entry.num}번 ${l.entry.dir === "across" ? "가로" : "세로"}`;
    const pat = spaced(l.pattern);
    switch (l.kind) {
      case "recheck": return `${w}은(는) 다 찼지만 틀린 글자가 있어요. 힌트를 다시 읽고 칸마다 교차하는 단어와 맞춰 보세요. 둘 다에 맞지 않는 칸이 틀린 곳이에요.`;
      case "oneLeft": return `${w}에 한 칸만 남았어요: ${pat}. 힌트에 맞는 진짜 단어가 되는 글자를 떠올려 보세요.`;
      case "pattern": return `${w}의 ${l.len}칸 중 ${l.have}칸은 교차하는 단어로 이미 채워졌어요. ${pat}에 맞고 힌트와도 맞는 ${l.len}글자 단어를 떠올려 보세요.`;
      case "blank": return `${w}부터 시작하세요. 빈칸 채우기 힌트가 가장 쉬워요. 소리 내어 말하면 빠진 단어가 바로 떠오르곤 해요.`;
      case "short": return `아직 실마리가 없으니 작게 시작하세요: ${w}은(는) ${l.len}글자뿐이고${l.crosses > 1 ? ` 다른 단어 ${l.crosses}개와 교차해요` : "예요"}. 풀면 교차하는 단어들의 글자도 생겨요.`;
    }
  },
};

/** "_A_E_" → "_ A _ E _", easier to count. */
function spaced(p: string) {
  return Array.from(p).join(" ");
}
