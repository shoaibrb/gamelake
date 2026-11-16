import type { Locale } from "@/lib/i18n";
import type { MatchBand } from "./engine";

/** The Compatibility Test's own lines (the shared couples/This or That strings cover the rest). */
export type MatchStrings = {
  question: (i: number, n: number) => string;
  turn: (name: string) => string;
  lookAway: (name: string) => string;
  hidden: string;
  lockMine: string;
  passNext: (name: string) => string;
  /** Same phone: after player 1 has answered everything. */
  handTitle: (name: string) => string;
  handBody: (name: string, n: number) => string;
  handGo: (name: string) => string;
  names: string;
  namePh: (n: number) => string;
  area: string;
  qCount: (n: number) => string;
  sameTitle: string;
  diffTitle: string;
  diffSub: string;
  waitThem: (name: string) => string;
  match: string;
  bands: Record<MatchBand, [string, string]>;
  click: string;
  chat: string;
  noChat: string;
  again: string;
  nextArea: (name: string) => string;
  share: string;
  shareText: (pct: number) => string;
  copied: string;
  allAnswers: string;
  backToResult: string;
  results: string;
  hopsStart: string;
  hopsMid: string;
  hopsHand: string;
  hopsResult: Record<MatchBand, string>;
};

const en: MatchStrings = {
  question: (i, n) => `Question ${i} of ${n}`,
  turn: (n) => `${n}'s turn`,
  lookAway: (n) => `${n}, look away for a moment`,
  hidden: "Answers stay hidden until you have both answered.",
  lockMine: "Lock in my answer",
  passNext: (n) => `Same phone · ${n} answers next`,
  handTitle: (n) => `Over to ${n}`,
  handBody: (n, k) => `All ${k} answers are locked away. ${n}, it's your turn: the same questions, your own answers.`,
  handGo: (n) => `I'm ${n}, let's go`,
  names: "Your names",
  namePh: (n) => `Player ${n}`,
  area: "Area",
  qCount: (n) => `${n} questions`,
  sameTitle: "Same answer!",
  diffTitle: "Different picks",
  diffSub: "Worth a quick chat?",
  waitThem: (n) => `Waiting for ${n} to answer…`,
  match: "MATCH",
  bands: {
    twin: ["Two of a kind", "You see the world the same way, almost every time."],
    close: ["Right in step", "You agree on the big things and keep it interesting on the small ones."],
    balanced: ["A perfect blend", "Half the same, half different: plenty to share and plenty to discover."],
    spice: ["Opposites attract", "You bring different things to the table. That's where the good stories come from."],
  },
  click: "WHERE YOU CLICK",
  chat: "WORTH A CHAT",
  noChat: "You matched on every single one. Pick a new area and test it again.",
  again: "Play again",
  nextArea: (n) => `Next area: ${n}`,
  share: "Share result",
  shareText: (p) => `We're ${p}% compatible on GameLake's Couple Compatibility Test. How about you two?`,
  copied: "Copied!",
  allAnswers: "See all answers",
  backToResult: "Back to the result",
  results: "Your answers side by side",
  hopsStart: "Answer for yourself. No peeking at the other phone!",
  hopsMid: "Halfway there. Honest answers make the best result.",
  hopsHand: "Hand it over. No hints!",
  hopsResult: { twin: "Wow. You two are in sync!", close: "Lovely match!", balanced: "The best mix, if you ask me.", spice: "Opposites! Now ask each other why." },
};

const es: MatchStrings = {
  question: (i, n) => `Pregunta ${i} de ${n}`,
  turn: (n) => `Turno de ${n}`,
  lookAway: (n) => `${n}, no mires un momento`,
  hidden: "Las respuestas se ocultan hasta que los dos hayan respondido.",
  lockMine: "Confirmar mi respuesta",
  passNext: (n) => `Mismo móvil · luego responde ${n}`,
  handTitle: (n) => `Te toca, ${n}`,
  handBody: (n, k) => `Las ${k} respuestas están guardadas. ${n}, es tu turno: las mismas preguntas, tus propias respuestas.`,
  handGo: (n) => `Soy ${n}, vamos`,
  names: "Sus nombres",
  namePh: (n) => `Jugador ${n}`,
  area: "Área",
  qCount: (n) => `${n} preguntas`,
  sameTitle: "¡La misma respuesta!",
  diffTitle: "Respuestas distintas",
  diffSub: "¿Lo hablamos un momento?",
  waitThem: (n) => `Esperando la respuesta de ${n}…`,
  match: "COINCIDEN",
  bands: {
    twin: ["Tal para cual", "Ven el mundo igual, casi siempre."],
    close: ["Muy en sintonía", "Coinciden en lo importante y le ponen chispa a lo pequeño."],
    balanced: ["La mezcla perfecta", "Mitad iguales, mitad distintos: mucho que compartir y mucho por descubrir."],
    spice: ["Los opuestos se atraen", "Cada uno aporta algo distinto. De ahí salen las mejores historias."],
  },
  click: "EN QUÉ CONECTAN",
  chat: "PARA HABLARLO",
  noChat: "Coincidieron en todas. Elijan otra área y pruébenlo de nuevo.",
  again: "Jugar otra vez",
  nextArea: (n) => `Siguiente área: ${n}`,
  share: "Compartir",
  shareText: (p) => `Somos compatibles al ${p} % en el test de compatibilidad de pareja de GameLake. ¿Y ustedes?`,
  copied: "¡Copiado!",
  allAnswers: "Ver todas las respuestas",
  backToResult: "Volver al resultado",
  results: "Sus respuestas, lado a lado",
  hopsStart: "Responde por ti. ¡Nada de mirar!",
  hopsMid: "Ya van por la mitad. Las respuestas sinceras dan el mejor resultado.",
  hopsHand: "Pásalo. ¡Sin pistas!",
  hopsResult: { twin: "¡Vaya, qué sintonía!", close: "¡Qué bonita coincidencia!", balanced: "La mejor mezcla, si me preguntan.", spice: "¡Opuestos! Ahora pregúntense por qué." },
};

const pt: MatchStrings = {
  question: (i, n) => `Pergunta ${i} de ${n}`,
  turn: (n) => `Vez de ${n}`,
  lookAway: (n) => `${n}, não olhe por um instante`,
  hidden: "As respostas ficam escondidas até os dois responderem.",
  lockMine: "Confirmar minha resposta",
  passNext: (n) => `Mesmo celular · depois é a vez de ${n}`,
  handTitle: (n) => `Sua vez, ${n}`,
  handBody: (n, k) => `As ${k} respostas estão guardadas. ${n}, é sua vez: as mesmas perguntas, suas próprias respostas.`,
  handGo: (n) => `Sou ${n}, vamos`,
  names: "Seus nomes",
  namePh: (n) => `Jogador ${n}`,
  area: "Área",
  qCount: (n) => `${n} perguntas`,
  sameTitle: "Mesma resposta!",
  diffTitle: "Escolhas diferentes",
  diffSub: "Vale uma conversinha?",
  waitThem: (n) => `Esperando ${n} responder…`,
  match: "COMBINAM",
  bands: {
    twin: ["Feitos um para o outro", "Vocês veem o mundo do mesmo jeito, quase sempre."],
    close: ["Bem em sintonia", "Concordam no que importa e deixam o resto interessante."],
    balanced: ["A mistura perfeita", "Metade igual, metade diferente: muito para dividir e muito para descobrir."],
    spice: ["Os opostos se atraem", "Cada um traz algo diferente. É daí que saem as melhores histórias."],
  },
  click: "ONDE COMBINAM",
  chat: "VALE UMA CONVERSA",
  noChat: "Vocês combinaram em todas. Escolham outra área e testem de novo.",
  again: "Jogar de novo",
  nextArea: (n) => `Próxima área: ${n}`,
  share: "Compartilhar",
  shareText: (p) => `Somos ${p}% compatíveis no teste de compatibilidade de casal do GameLake. E vocês?`,
  copied: "Copiado!",
  allAnswers: "Ver todas as respostas",
  backToResult: "Voltar ao resultado",
  results: "Suas respostas lado a lado",
  hopsStart: "Responda por você. Nada de espiar!",
  hopsMid: "Metade já foi. Respostas sinceras dão o melhor resultado.",
  hopsHand: "Passa adiante. Sem dicas!",
  hopsResult: { twin: "Uau, que sintonia!", close: "Que combinação linda!", balanced: "A melhor mistura, na minha opinião.", spice: "Opostos! Agora perguntem o porquê." },
};

const tr: MatchStrings = {
  question: (i, n) => `Soru ${i} / ${n}`,
  turn: (n) => `Sıra ${n}'da`,
  lookAway: (n) => `${n}, bir an başka yere bak`,
  hidden: "İkiniz de cevaplayana kadar cevaplar gizli kalır.",
  lockMine: "Cevabımı onayla",
  passNext: (n) => `Aynı telefon · sonra ${n} cevaplar`,
  handTitle: (n) => `Sıra sende, ${n}`,
  handBody: (n, k) => `${k} cevabın hepsi kilitlendi. ${n}, sıra sende: aynı sorular, kendi cevapların.`,
  handGo: (n) => `Ben ${n}, başlayalım`,
  names: "İsimleriniz",
  namePh: (n) => `Oyuncu ${n}`,
  area: "Alan",
  qCount: (n) => `${n} soru`,
  sameTitle: "Aynı cevap!",
  diffTitle: "Farklı seçimler",
  diffSub: "Biraz konuşalım mı?",
  waitThem: (n) => `${n} cevabını bekliyor…`,
  match: "UYUM",
  bands: {
    twin: ["Tıpatıp aynı", "Dünyaya neredeyse her zaman aynı gözle bakıyorsunuz."],
    close: ["Tam uyum içinde", "Büyük konularda anlaşıyor, küçüklerde işi renkli tutuyorsunuz."],
    balanced: ["Mükemmel karışım", "Yarı aynı, yarı farklı: paylaşacak da keşfedecek de çok şey var."],
    spice: ["Zıtlar birbirini çeker", "Her biriniz farklı bir şey katıyor. En güzel hikâyeler buradan çıkar."],
  },
  click: "NEREDE UYUŞUYORSUNUZ",
  chat: "KONUŞMAYA DEĞER",
  noChat: "Hepsinde aynı cevabı verdiniz. Yeni bir alan seçip tekrar deneyin.",
  again: "Tekrar oyna",
  nextArea: (n) => `Sıradaki alan: ${n}`,
  share: "Paylaş",
  shareText: (p) => `GameLake'in Çift Uyum Testi'nde %${p} uyumluyuz. Ya siz?`,
  copied: "Kopyalandı!",
  allAnswers: "Tüm cevapları gör",
  backToResult: "Sonuca dön",
  results: "Cevaplarınız yan yana",
  hopsStart: "Kendin için cevapla. Kopya yok!",
  hopsMid: "Yarıladınız. Dürüst cevaplar en iyi sonucu verir.",
  hopsHand: "Telefonu ver. İpucu yok!",
  hopsResult: { twin: "Vay, ne uyum!", close: "Ne güzel bir eşleşme!", balanced: "Bence en güzel karışım.", spice: "Zıtlar! Şimdi birbirinize nedenini sorun." },
};

const fr: MatchStrings = {
  question: (i, n) => `Question ${i} sur ${n}`,
  turn: (n) => `À ${n} de jouer`,
  lookAway: (n) => `${n}, détourne les yeux un instant`,
  hidden: "Les réponses restent cachées tant que vous n'avez pas répondu tous les deux.",
  lockMine: "Valider ma réponse",
  passNext: (n) => `Même téléphone · ensuite c'est à ${n}`,
  handTitle: (n) => `À toi, ${n}`,
  handBody: (n, k) => `Les ${k} réponses sont bien cachées. ${n}, à ton tour : les mêmes questions, tes propres réponses.`,
  handGo: (n) => `C'est moi, ${n}, c'est parti`,
  names: "Vos prénoms",
  namePh: (n) => `Joueur ${n}`,
  area: "Domaine",
  qCount: (n) => `${n} questions`,
  sameTitle: "Même réponse !",
  diffTitle: "Choix différents",
  diffSub: "On en parle deux minutes ?",
  waitThem: (n) => `En attente de la réponse de ${n}…`,
  match: "MATCH",
  bands: {
    twin: ["Les deux font la paire", "Vous voyez le monde pareil, presque à chaque fois."],
    close: ["En parfait accord", "D'accord sur l'essentiel, et juste ce qu'il faut de piment sur le reste."],
    balanced: ["Le mélange parfait", "Moitié pareils, moitié différents : de quoi partager et de quoi découvrir."],
    spice: ["Les contraires s'attirent", "Chacun apporte autre chose. C'est là que naissent les meilleures histoires."],
  },
  click: "VOS POINTS COMMUNS",
  chat: "À DISCUTER",
  noChat: "Vous avez répondu pareil à tout. Choisissez un autre domaine et refaites le test.",
  again: "Rejouer",
  nextArea: (n) => `Domaine suivant : ${n}`,
  share: "Partager",
  shareText: (p) => `Nous sommes compatibles à ${p} % au test de compatibilité amoureuse de GameLake. Et vous ?`,
  copied: "Copié !",
  allAnswers: "Voir toutes les réponses",
  backToResult: "Retour au résultat",
  results: "Vos réponses côte à côte",
  hopsStart: "Réponds pour toi. On ne regarde pas !",
  hopsMid: "À mi-chemin. Les réponses sincères donnent le meilleur résultat.",
  hopsHand: "Passe le téléphone. Pas d'indice !",
  hopsResult: { twin: "Waouh, quelle complicité !", close: "Joli match !", balanced: "Le meilleur mélange, si vous voulez mon avis.", spice: "Des contraires ! Demandez-vous pourquoi." },
};

const de: MatchStrings = {
  question: (i, n) => `Frage ${i} von ${n}`,
  turn: (n) => `${n} ist dran`,
  lookAway: (n) => `${n}, schau kurz weg`,
  hidden: "Die Antworten bleiben verdeckt, bis ihr beide geantwortet habt.",
  lockMine: "Antwort festlegen",
  passNext: (n) => `Ein Handy · danach antwortet ${n}`,
  handTitle: (n) => `Jetzt du, ${n}`,
  handBody: (n, k) => `Alle ${k} Antworten sind weggeschlossen. ${n}, du bist dran: dieselben Fragen, deine eigenen Antworten.`,
  handGo: (n) => `Ich bin ${n}, los geht's`,
  names: "Eure Namen",
  namePh: (n) => `Spieler ${n}`,
  area: "Bereich",
  qCount: (n) => `${n} Fragen`,
  sameTitle: "Gleiche Antwort!",
  diffTitle: "Verschiedene Antworten",
  diffSub: "Kurz drüber reden?",
  waitThem: (n) => `Warte auf die Antwort von ${n} …`,
  match: "MATCH",
  bands: {
    twin: ["Ein Herz und eine Seele", "Ihr seht die Welt fast immer gleich."],
    close: ["Voll im Gleichklang", "Einig bei den großen Dingen, spannend bei den kleinen."],
    balanced: ["Die perfekte Mischung", "Halb gleich, halb verschieden: viel zu teilen und viel zu entdecken."],
    spice: ["Gegensätze ziehen sich an", "Jeder bringt etwas anderes mit. Daraus entstehen die besten Geschichten."],
  },
  click: "WO IHR EUCH EINIG SEID",
  chat: "GESPRÄCHSSTOFF",
  noChat: "Ihr habt überall gleich geantwortet. Nehmt einen neuen Bereich und testet es nochmal.",
  again: "Nochmal spielen",
  nextArea: (n) => `Nächster Bereich: ${n}`,
  share: "Teilen",
  shareText: (p) => `Wir sind beim Paar-Kompatibilitätstest auf GameLake zu ${p} % kompatibel. Und ihr?`,
  copied: "Kopiert!",
  allAnswers: "Alle Antworten ansehen",
  backToResult: "Zurück zum Ergebnis",
  results: "Eure Antworten nebeneinander",
  hopsStart: "Antworte für dich. Nicht spicken!",
  hopsMid: "Halbzeit. Ehrliche Antworten geben das beste Ergebnis.",
  hopsHand: "Weiterreichen. Keine Tipps!",
  hopsResult: { twin: "Wow, ihr tickt gleich!", close: "Schönes Match!", balanced: "Die beste Mischung, wenn ihr mich fragt.", spice: "Gegensätze! Fragt euch mal, warum." },
};

const it: MatchStrings = {
  question: (i, n) => `Domanda ${i} di ${n}`,
  turn: (n) => `Tocca a ${n}`,
  lookAway: (n) => `${n}, non guardare per un attimo`,
  hidden: "Le risposte restano nascoste finché non avete risposto entrambi.",
  lockMine: "Conferma la mia risposta",
  passNext: (n) => `Stesso telefono · poi risponde ${n}`,
  handTitle: (n) => `Tocca a te, ${n}`,
  handBody: (n, k) => `Tutte le ${k} risposte sono al sicuro. ${n}, tocca a te: stesse domande, risposte tue.`,
  handGo: (n) => `Sono ${n}, via`,
  names: "I vostri nomi",
  namePh: (n) => `Giocatore ${n}`,
  area: "Area",
  qCount: (n) => `${n} domande`,
  sameTitle: "Stessa risposta!",
  diffTitle: "Scelte diverse",
  diffSub: "Due chiacchiere?",
  waitThem: (n) => `In attesa della risposta di ${n}…`,
  match: "MATCH",
  bands: {
    twin: ["Due gocce d'acqua", "Vedete il mondo allo stesso modo, quasi sempre."],
    close: ["In perfetta sintonia", "D'accordo sulle cose importanti, e un po' di pepe su quelle piccole."],
    balanced: ["Il mix perfetto", "Metà uguali, metà diversi: tanto da condividere e tanto da scoprire."],
    spice: ["Gli opposti si attraggono", "Ognuno porta qualcosa di diverso. Da lì nascono le storie migliori."],
  },
  click: "DOVE VI TROVATE",
  chat: "DA PARLARNE",
  noChat: "Avete risposto uguale a tutto. Scegliete un'altra area e riprovate.",
  again: "Gioca ancora",
  nextArea: (n) => `Prossima area: ${n}`,
  share: "Condividi",
  shareText: (p) => `Siamo compatibili al ${p}% nel test di compatibilità di coppia di GameLake. E voi?`,
  copied: "Copiato!",
  allAnswers: "Vedi tutte le risposte",
  backToResult: "Torna al risultato",
  results: "Le vostre risposte a confronto",
  hopsStart: "Rispondi per te. Niente sbirciate!",
  hopsMid: "Siete a metà. Le risposte sincere danno il risultato migliore.",
  hopsHand: "Passa il telefono. Niente suggerimenti!",
  hopsResult: { twin: "Wow, che sintonia!", close: "Che bel match!", balanced: "Il mix migliore, secondo me.", spice: "Opposti! Ora chiedetevi perché." },
};

const pl: MatchStrings = {
  question: (i, n) => `Pytanie ${i} z ${n}`,
  turn: (n) => `Kolej: ${n}`,
  lookAway: (n) => `${n}, nie patrz przez chwilę`,
  hidden: "Odpowiedzi są ukryte, dopóki oboje nie odpowiecie.",
  lockMine: "Zatwierdź odpowiedź",
  passNext: (n) => `Jeden telefon · potem odpowiada ${n}`,
  handTitle: (n) => `Twoja kolej, ${n}`,
  handBody: (n, k) => `Wszystkie ${k} odpowiedzi są schowane. ${n}, teraz ty: te same pytania, twoje własne odpowiedzi.`,
  handGo: (n) => `Jestem ${n}, zaczynamy`,
  names: "Wasze imiona",
  namePh: (n) => `Gracz ${n}`,
  area: "Obszar",
  qCount: (n) => `${n} pytań`,
  sameTitle: "Ta sama odpowiedź!",
  diffTitle: "Różne wybory",
  diffSub: "Pogadacie o tym chwilę?",
  waitThem: (n) => `Czekamy na odpowiedź: ${n}…`,
  match: "ZGODNOŚĆ",
  bands: {
    twin: ["Dwie połówki", "Prawie zawsze widzicie świat tak samo."],
    close: ["Świetnie zgrani", "Zgadzacie się w ważnych sprawach, a drobiazgi dodają smaku."],
    balanced: ["Idealna mieszanka", "Pół na pół: dużo do dzielenia i dużo do odkrycia."],
    spice: ["Przeciwieństwa się przyciągają", "Każde wnosi coś innego. Stąd biorą się najlepsze historie."],
  },
  click: "W CZYM SIĘ ZGADZACIE",
  chat: "WARTO POGADAĆ",
  noChat: "Zgodziliście się we wszystkim. Wybierzcie inny obszar i sprawdźcie jeszcze raz.",
  again: "Zagraj jeszcze raz",
  nextArea: (n) => `Następny obszar: ${n}`,
  share: "Udostępnij",
  shareText: (p) => `W teście zgodności par na GameLake mamy ${p}% zgodności. A wy?`,
  copied: "Skopiowano!",
  allAnswers: "Zobacz wszystkie odpowiedzi",
  backToResult: "Wróć do wyniku",
  results: "Wasze odpowiedzi obok siebie",
  hopsStart: "Odpowiadaj za siebie. Bez podglądania!",
  hopsMid: "Połowa za wami. Szczere odpowiedzi dają najlepszy wynik.",
  hopsHand: "Podaj dalej. Bez podpowiedzi!",
  hopsResult: { twin: "Wow, co za zgranie!", close: "Piękna zgodność!", balanced: "Najlepsza mieszanka, moim zdaniem.", spice: "Przeciwieństwa! Zapytajcie się dlaczego." },
};

const ALL: Record<Locale, MatchStrings> = { en, es, pt, tr, fr, de, it, pl };
export const matchStrings = (l: Locale) => ALL[l] ?? en;
