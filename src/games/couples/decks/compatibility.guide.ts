import type { DeckGuide } from "../types";
import type { Locale } from "@/lib/i18n";

/** Rules under the game page (no strategy guide: it's a quiz, there is nothing to solve). */
export const GUIDE: Record<Locale, DeckGuide> = {
  en: {
    intro:
      "Take the Couple Compatibility Test free online, together. Each of you answers the same questions in secret, and the test shows how often you picked the same thing, overall and in four areas: Fun, Home life, Future and Love. Play on one phone by passing it over, or on two phones with an invite link. No download, no account.",
    howTo: [
      "Pick 20 or 12 questions and an area (or Mix for all four), then press Start.",
      "Answer each question for yourself. On one phone, the other looks away and then takes a turn; online you both answer at the same time.",
      "When you have both locked in, the two answers appear. Same answer: a match. Different: something to talk about.",
      "At the end you get your match score, a bar for each area, where you click and the answers worth a chat.",
    ],
    tips: [
      "Answer honestly, not what you think your partner hopes for. A real 60% says more than a fake 100%.",
      "The differences are the fun part: ask each other why.",
      "Play the areas one by one on different nights for a deeper look.",
    ],
    faq: [
      ["How does the couple compatibility test work?", "You both answer the same questions on your own, in secret. Every time you pick the same answer counts as a match, and your score is the share of matches, overall and per area."],
      ["Can we take it on two phones?", "Yes. Choose Online, then invite your partner with the link. You each answer on your own phone and see the answers at the same time."],
      ["What is a good compatibility score?", "Anything over 50% means you agree more often than not. No couple matches on everything, and the questions where you differ are often the best ones to talk about."],
    ],
  },
  es: {
    intro:
      "Hagan gratis el test de compatibilidad de pareja en línea. Cada uno responde las mismas preguntas en secreto y el test muestra cuántas veces eligieron lo mismo, en total y en cuatro áreas: Ocio, Hogar, Futuro y Amor. En un solo móvil pasándoselo o en dos móviles con un enlace. Sin descargas ni cuenta.",
    howTo: [
      "Elijan 20 o 12 preguntas y un área (o Mezcla para las cuatro) y pulsen Empezar.",
      "Responde cada pregunta por ti. En un solo móvil, el otro no mira y luego le toca; en línea responden a la vez.",
      "Cuando los dos confirman, aparecen las respuestas. Iguales: coincidencia. Distintas: algo de qué hablar.",
      "Al final verán su porcentaje, una barra por área, en qué conectan y las respuestas que merecen una charla.",
    ],
    tips: [
      "Responde con sinceridad, no lo que crees que tu pareja espera. Un 60 % real dice más que un 100 % falso.",
      "Las diferencias son lo divertido: pregúntense por qué.",
      "Jueguen un área cada noche para conocerse más a fondo.",
    ],
    faq: [
      ["¿Cómo funciona el test de compatibilidad de pareja?", "Los dos responden las mismas preguntas por separado y en secreto. Cada respuesta igual cuenta como coincidencia, y el resultado es el porcentaje de coincidencias, total y por área."],
      ["¿Podemos hacerlo en dos móviles?", "Sí. Elijan En línea e invita a tu pareja con el enlace. Cada uno responde en su móvil y ven las respuestas a la vez."],
      ["¿Qué es un buen porcentaje?", "Más del 50 % significa que coinciden más de lo que no. Ninguna pareja coincide en todo, y las preguntas en las que difieren suelen ser las mejores para hablar."],
    ],
  },
  pt: {
    intro:
      "Façam de graça o teste de compatibilidade de casal online. Cada um responde as mesmas perguntas em segredo e o teste mostra quantas vezes vocês escolheram igual, no total e em quatro áreas: Lazer, Casa, Futuro e Amor. Num celular só, passando de mão em mão, ou em dois celulares com um link. Sem download, sem conta.",
    howTo: [
      "Escolham 20 ou 12 perguntas e uma área (ou Mistura para as quatro) e toquem em Começar.",
      "Responda cada pergunta por você. Num celular só, o outro não olha e depois é a vez dele; online vocês respondem ao mesmo tempo.",
      "Quando os dois confirmam, as respostas aparecem. Iguais: combinou. Diferentes: assunto para conversar.",
      "No fim vocês veem a compatibilidade, uma barra por área, onde combinam e as respostas que valem uma conversa.",
    ],
    tips: [
      "Responda com sinceridade, não o que acha que seu par espera. Um 60% verdadeiro diz mais que um 100% falso.",
      "As diferenças são a parte divertida: perguntem o porquê.",
      "Joguem uma área por noite para se conhecerem melhor.",
    ],
    faq: [
      ["Como funciona o teste de compatibilidade de casal?", "Vocês dois respondem as mesmas perguntas separadamente, em segredo. Cada resposta igual conta como combinação, e o resultado é a porcentagem de combinações, no total e por área."],
      ["Dá para fazer em dois celulares?", "Sim. Escolham Online e convide seu par com o link. Cada um responde no seu celular e vocês veem as respostas ao mesmo tempo."],
      ["O que é uma boa compatibilidade?", "Acima de 50% quer dizer que vocês concordam mais do que discordam. Nenhum casal combina em tudo, e as perguntas em que diferem costumam render as melhores conversas."],
    ],
  },
  tr: {
    intro:
      "Çift Uyum Testi'ni birlikte, çevrimiçi ve ücretsiz yapın. Her biriniz aynı soruları gizlice cevaplar; test ne sıklıkla aynı şeyi seçtiğinizi gösterir: toplamda ve dört alanda (Eğlence, Ev hayatı, Gelecek, Aşk). Tek telefonda sırayla ya da iki telefonda bir davet bağlantısıyla oynayın. İndirme yok, hesap yok.",
    howTo: [
      "20 ya da 12 soru ve bir alan seçin (ya da dördü için Karışık), sonra Başla'ya basın.",
      "Her soruyu kendin için cevapla. Tek telefonda diğeri bakmaz, sonra sırası gelir; çevrimiçi aynı anda cevaplarsınız.",
      "İkiniz de onaylayınca cevaplar görünür. Aynıysa eşleşme, farklıysa konuşacak bir konu.",
      "Sonunda uyum puanınızı, her alan için bir çubuğu, nerede uyuştuğunuzu ve konuşmaya değer cevapları görürsünüz.",
    ],
    tips: [
      "Partnerinin beklediğini değil, dürüst cevabı ver. Gerçek bir %60, sahte bir %100'den çok şey söyler.",
      "Asıl eğlence farklılıklarda: birbirinize nedenini sorun.",
      "Daha derin bir bakış için her akşam bir alan oynayın.",
    ],
    faq: [
      ["Çift uyum testi nasıl çalışır?", "İkiniz de aynı soruları ayrı ayrı ve gizlice cevaplarsınız. Her aynı cevap bir eşleşme sayılır; puanınız toplamda ve alan bazında eşleşme oranıdır."],
      ["İki telefonda yapabilir miyiz?", "Evet. Çevrimiçi'yi seçin ve partnerinizi bağlantıyla davet edin. Her biriniz kendi telefonunda cevaplar ve cevapları aynı anda görürsünüz."],
      ["İyi bir uyum puanı nedir?", "%50'nin üstü, çoğu zaman aynı fikirde olduğunuz anlamına gelir. Hiçbir çift her şeyde uyuşmaz; farklı cevap verdiğiniz sorular genellikle en güzel sohbetleri açar."],
    ],
  },
  fr: {
    intro:
      "Faites gratuitement le test de compatibilité amoureuse en ligne, à deux. Chacun répond en secret aux mêmes questions, et le test montre combien de fois vous avez choisi pareil, au total et dans quatre domaines : Loisirs, Maison, Avenir et Amour. Sur un seul téléphone en se le passant, ou sur deux avec un lien d'invitation. Sans téléchargement ni compte.",
    howTo: [
      "Choisissez 20 ou 12 questions et un domaine (ou Mélange pour les quatre), puis appuyez sur Commencer.",
      "Réponds à chaque question pour toi. Sur un téléphone, l'autre détourne les yeux puis joue à son tour ; en ligne, vous répondez en même temps.",
      "Quand vous avez validé tous les deux, les réponses s'affichent. Pareil : un match. Différent : un sujet de discussion.",
      "À la fin, vous voyez votre score, une barre par domaine, vos points communs et les réponses qui méritent une discussion.",
    ],
    tips: [
      "Réponds sincèrement, pas ce que l'autre espère. Un vrai 60 % en dit plus qu'un faux 100 %.",
      "Les différences, c'est le meilleur : demandez-vous pourquoi.",
      "Jouez un domaine par soir pour aller plus loin.",
    ],
    faq: [
      ["Comment fonctionne le test de compatibilité amoureuse ?", "Vous répondez tous les deux aux mêmes questions, chacun de votre côté et en secret. Chaque réponse identique compte comme un match, et le score est la part de matchs, au total et par domaine."],
      ["Peut-on le faire sur deux téléphones ?", "Oui. Choisissez En ligne et invite l'autre avec le lien. Chacun répond sur son téléphone et vous voyez les réponses en même temps."],
      ["C'est quoi, un bon score ?", "Au-dessus de 50 %, vous êtes d'accord plus souvent que l'inverse. Aucun couple n'est d'accord sur tout, et les questions où vous différez sont souvent les meilleures à discuter."],
    ],
  },
  de: {
    intro:
      "Macht den Paar-Kompatibilitätstest kostenlos online, zu zweit. Jeder beantwortet heimlich dieselben Fragen, und der Test zeigt, wie oft ihr dasselbe gewählt habt, insgesamt und in vier Bereichen: Freizeit, Zuhause, Zukunft und Liebe. Auf einem Handy zum Weiterreichen oder auf zwei Handys per Einladungslink. Ohne Download und ohne Konto.",
    howTo: [
      "Wählt 20 oder 12 Fragen und einen Bereich (oder Mix für alle vier) und tippt auf Start.",
      "Beantworte jede Frage für dich. Auf einem Handy schaut der andere weg und ist dann dran; online antwortet ihr gleichzeitig.",
      "Wenn ihr beide bestätigt habt, erscheinen die Antworten. Gleich: ein Match. Unterschiedlich: Gesprächsstoff.",
      "Am Ende seht ihr euren Wert, einen Balken pro Bereich, wo ihr euch einig seid und die Antworten, über die es sich zu reden lohnt.",
    ],
    tips: [
      "Antworte ehrlich, nicht so, wie dein Schatz es sich wünscht. Echte 60 % sagen mehr als falsche 100 %.",
      "Die Unterschiede sind das Spannende: Fragt euch nach dem Warum.",
      "Spielt jeden Abend einen Bereich, um tiefer einzutauchen.",
    ],
    faq: [
      ["Wie funktioniert der Paar-Kompatibilitätstest?", "Ihr beantwortet beide dieselben Fragen, jeder für sich und heimlich. Jede gleiche Antwort zählt als Match, und euer Wert ist der Anteil der Matches, insgesamt und pro Bereich."],
      ["Können wir ihn auf zwei Handys machen?", "Ja. Wählt Online und lade deinen Schatz mit dem Link ein. Jeder antwortet auf seinem Handy, und ihr seht die Antworten gleichzeitig."],
      ["Was ist ein guter Kompatibilitätswert?", "Über 50 % heißt, dass ihr öfter einer Meinung seid als nicht. Kein Paar stimmt in allem überein, und gerade die Fragen, bei denen ihr verschieden antwortet, sind oft die besten Gesprächsthemen."],
    ],
  },
  it: {
    intro:
      "Fate gratis il test di compatibilità di coppia online, insieme. Ognuno risponde in segreto alle stesse domande e il test mostra quante volte avete scelto la stessa cosa, in totale e in quattro aree: Svago, Casa, Futuro e Amore. Su un solo telefono passandovelo, o su due con un link d'invito. Niente download, niente account.",
    howTo: [
      "Scegliete 20 o 12 domande e un'area (o Mix per tutte e quattro), poi premete Inizia.",
      "Rispondi a ogni domanda per te. Su un telefono l'altro non guarda e poi tocca a lui; online rispondete nello stesso momento.",
      "Quando avete confermato entrambi, compaiono le risposte. Uguali: un match. Diverse: qualcosa di cui parlare.",
      "Alla fine vedete il punteggio, una barra per area, dove siete in sintonia e le risposte che meritano due chiacchiere.",
    ],
    tips: [
      "Rispondi sinceramente, non quello che pensi voglia sentire il partner. Un 60% vero dice più di un 100% finto.",
      "Le differenze sono il bello: chiedetevi il perché.",
      "Giocate un'area per sera per conoscervi più a fondo.",
    ],
    faq: [
      ["Come funziona il test di compatibilità di coppia?", "Rispondete entrambi alle stesse domande, ognuno per conto suo e in segreto. Ogni risposta uguale conta come match e il punteggio è la percentuale di match, in totale e per area."],
      ["Possiamo farlo su due telefoni?", "Sì. Scegliete Online e invita il partner con il link. Ognuno risponde sul proprio telefono e vedete le risposte nello stesso momento."],
      ["Qual è un buon punteggio?", "Sopra il 50% vuol dire che siete d'accordo più spesso che no. Nessuna coppia coincide su tutto, e le domande in cui siete diversi sono spesso le migliori di cui parlare."],
    ],
  },
  pl: {
    intro:
      "Zróbcie razem darmowy test zgodności par online. Każde z was odpowiada w tajemnicy na te same pytania, a test pokazuje, jak często wybraliście to samo, ogólnie i w czterech obszarach: Rozrywka, Dom, Przyszłość i Miłość. Na jednym telefonie podawanym z rąk do rąk albo na dwóch z linkiem zaproszenia. Bez pobierania i bez konta.",
    howTo: [
      "Wybierzcie 20 albo 12 pytań i obszar (albo Mix dla wszystkich czterech), potem naciśnijcie Start.",
      "Odpowiadaj na każde pytanie za siebie. Na jednym telefonie druga osoba nie patrzy, potem jest jej kolej; online odpowiadacie jednocześnie.",
      "Gdy oboje zatwierdzicie, pojawiają się odpowiedzi. Takie same: zgodność. Różne: temat do rozmowy.",
      "Na końcu widzicie wynik, pasek dla każdego obszaru, w czym się zgadzacie i odpowiedzi warte rozmowy.",
    ],
    tips: [
      "Odpowiadaj szczerze, nie tak, jak chciałby partner. Prawdziwe 60% mówi więcej niż udawane 100%.",
      "Różnice to najlepsza część: pytajcie się nawzajem dlaczego.",
      "Grajcie jeden obszar na wieczór, żeby poznać się głębiej.",
    ],
    faq: [
      ["Jak działa test zgodności par?", "Oboje odpowiadacie na te same pytania osobno i w tajemnicy. Każda taka sama odpowiedź to zgodność, a wynik to odsetek zgodności, ogólnie i w każdym obszarze."],
      ["Czy możemy zrobić go na dwóch telefonach?", "Tak. Wybierzcie Online i zaproś partnera linkiem. Każde odpowiada na swoim telefonie, a odpowiedzi widzicie w tej samej chwili."],
      ["Jaki wynik jest dobry?", "Powyżej 50% znaczy, że częściej się zgadzacie niż nie. Żadna para nie zgadza się we wszystkim, a pytania, w których się różnicie, często dają najlepsze rozmowy."],
    ],
  },
  nl: {
    intro:
      "Doe de relatietest voor koppels gratis online, samen. Jullie beantwoorden allebei dezelfde vragen in het geheim, en de test laat zien hoe vaak jullie hetzelfde kozen, in totaal en in vier onderdelen: Plezier, Thuis, Toekomst en Liefde. Speel op één telefoon door hem door te geven, of op twee telefoons met een uitnodigingslink. Geen download, geen account.",
    howTo: [
      "Kies 20 of 12 vragen en een onderdeel (of Mix voor alle vier), en druk op Start.",
      "Beantwoord elke vraag voor jezelf. Op één telefoon kijkt de ander weg en is daarna zelf aan de beurt; online antwoorden jullie tegelijk.",
      "Als jullie allebei hebben gekozen, verschijnen de twee antwoorden. Zelfde antwoord: een match. Verschillend: iets om over te praten.",
      "Aan het eind zie je je matchscore, een balk per onderdeel, waar het klikt en de antwoorden die een gesprek waard zijn.",
    ],
    tips: [
      "Antwoord eerlijk, niet wat je denkt dat je partner hoopt. Een echte 60% zegt meer dan een valse 100%.",
      "De verschillen zijn het leukst: vraag elkaar waarom.",
      "Speel de onderdelen één voor één op verschillende avonden voor een dieper inzicht.",
    ],
    faq: [
      ["Hoe werkt de relatietest voor koppels?", "Jullie beantwoorden allebei dezelfde vragen, apart en in het geheim. Elke keer dat jullie hetzelfde antwoord kiezen telt als een match. Je score is het percentage matches, in totaal en per onderdeel."],
      ["Kunnen we de test op twee telefoons doen?", "Ja. Kies Online en nodig je partner uit met de link. Jullie antwoorden elk op je eigen telefoon en zien de antwoorden tegelijk."],
      ["Wat is een goede score voor de relatietest?", "Alles boven de 50% betekent dat jullie het vaker eens zijn dan oneens. Geen enkel koppel komt overal overeen, en de vragen waarop jullie verschillen zijn vaak juist de leukste om over te praten."],
    ],
  },
  sv: {
    intro:
      "Gör partestet Passar vi ihop? gratis online, tillsammans. Ni svarar på samma frågor i hemlighet, och testet visar hur ofta ni valde samma sak, totalt och inom fyra områden: Kul, Vardag, Framtid och Kärlek. Spela på en telefon genom att lämna över den, eller på två telefoner med en inbjudningslänk. Ingen nedladdning, inget konto.",
    howTo: [
      "Välj 20 eller 12 frågor och ett område (eller Mix för alla fyra) och tryck på Starta.",
      "Svara på varje fråga för dig själv. På en telefon tittar den andra bort och tar sedan sin tur. Online svarar ni båda samtidigt.",
      "När ni båda har låst era svar visas de. Samma svar: en match. Olika svar: något att prata om.",
      "Till slut får ni er matchpoäng, en stapel för varje område, var ni klickar och de svar som är värda ett snack.",
    ],
    tips: [
      "Svara ärligt, inte det du tror att din partner hoppas på. En äkta 60 % säger mer än en fejkad 100 %.",
      "Skillnaderna är det roliga: fråga varandra varför.",
      "Spela ett område i taget på olika kvällar om ni vill gräva djupare.",
    ],
    faq: [
      ["Hur fungerar partestet Passar vi ihop?", "Ni svarar båda på samma frågor på egen hand, i hemlighet. Varje gång ni väljer samma svar räknas det som en match, och er poäng är andelen matchningar, totalt och per område."],
      ["Kan vi göra testet på två telefoner?", "Ja. Välj Online och bjud in din partner med länken. Ni svarar var och en på er egen telefon och ser svaren samtidigt."],
      ["Vad är en bra poäng i partestet?", "Över 50 % betyder att ni oftare är överens än inte. Inget par matchar på allt, och frågorna där ni skiljer er åt är ofta de bästa att prata om."],
    ],
  },
  ja: {
    intro:
      "カップル相性診断を、ふたりで無料でオンラインで遊べます。同じ質問にそれぞれ内緒で答えると、同じ答えを選んだ割合が全体と4つのジャンル（遊び・暮らし・未来・恋愛）ごとにわかります。1台のスマホを回して遊ぶことも、招待リンクで2台で遊ぶこともできます。ダウンロードもアカウント登録も不要です。",
    howTo: [
      "20問か12問、そしてジャンル（4つ全部ならミックス）を選んで、スタートを押します。",
      "質問には自分の答えを選びます。1台で遊ぶときは、相手は目をそらして、そのあと交代します。オンラインならふたり同時に答えられます。",
      "ふたりとも決定すると、ふたつの答えが表示されます。同じなら一致、違えばおしゃべりのきっかけです。",
      "最後に、一致スコア、ジャンルごとのバー、気が合うところ、話してみたい答えが見られます。",
    ],
    tips: [
      "相手が望みそうな答えではなく、本音で答えましょう。正直な60%は、うその100%よりずっと多くを語ります。",
      "違いこそ楽しいところです。お互いに「どうして？」と聞いてみましょう。",
      "別の日にジャンルをひとつずつ遊ぶと、より深く知り合えます。",
    ],
    faq: [
      ["カップル相性診断はどんな仕組みですか？", "ふたりが同じ質問にそれぞれ内緒で答えます。同じ答えを選ぶたびに一致となり、その割合が全体とジャンルごとのスコアになります。"],
      ["2台のスマホで遊べますか？", "はい。オンラインを選んで、リンクで相手を招待してください。それぞれ自分のスマホで答えて、答えは同時に表示されます。"],
      ["相性スコアはどのくらいなら良いですか？", "50%を超えていれば、意見が合うことのほうが多いということです。すべてが一致するカップルはいませんし、答えが分かれた質問こそ話すと盛り上がります。"],
    ],
  },
  ko: {
    intro:
      "커플 궁합 테스트를 둘이 함께 무료로 해 보세요. 각자 같은 질문에 몰래 답하면, 테스트가 둘이 같은 걸 고른 비율을 전체와 네 가지 영역(재미, 집안일, 미래, 사랑)별로 보여 줘요. 폰 하나를 넘겨 가며 하거나 초대 링크로 두 폰에서 해도 돼요. 설치도 계정도 필요 없어요.",
    howTo: [
      "질문 20개 또는 12개와 영역(네 영역 모두는 섞기)을 고르고 시작을 누르세요.",
      "질문마다 내 답을 고르세요. 폰 하나라면 상대는 눈을 돌렸다가 차례를 받고, 온라인이라면 둘이 동시에 답해요.",
      "둘 다 확정하면 두 답이 함께 보여요. 같으면 일치, 다르면 이야깃거리예요.",
      "마지막에 궁합 점수, 영역별 막대, 잘 맞는 부분, 이야기해 볼 만한 답이 나와요.",
    ],
    tips: [
      "상대가 바랄 것 같은 답 말고 솔직하게 답하세요. 진짜 60%가 가짜 100%보다 더 많은 걸 알려 줘요.",
      "다른 점이 제일 재미있어요. 서로 이유를 물어보세요.",
      "영역을 하나씩 다른 날 밤에 해 보면 더 깊이 알 수 있어요.",
    ],
    faq: [
      ["커플 궁합 테스트는 어떻게 하나요?", "둘이 각자 몰래 같은 질문에 답해요. 같은 답을 고를 때마다 일치로 세고, 점수는 전체와 영역별 일치 비율이에요."],
      ["두 폰으로 할 수 있나요?", "네. 온라인을 고르고 링크로 상대를 초대하세요. 각자 자기 폰에서 답하고 답을 동시에 확인해요."],
      ["궁합 점수는 몇 점이면 좋은 건가요?", "50%가 넘으면 다른 것보다 같은 게 많다는 뜻이에요. 모든 게 맞는 커플은 없고, 답이 다른 질문이 이야기하기 가장 좋은 질문인 경우가 많아요."],
    ],
  },
};
