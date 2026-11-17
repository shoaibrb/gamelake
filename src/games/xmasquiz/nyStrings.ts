import type { Locale } from "@/lib/i18n";
import type { XqStrings } from "./strings";

/**
 * The New Year's Eve Quiz (variant page xmasquiz-newyear): the Christmas Quiz's lines that talk about
 * Christmas, said for New Year's Eve instead, plus the little countdown on its start card.
 */
export type NyStrings = Pick<XqStrings, "introSolo" | "hopsStart" | "hopsRight" | "hopsWrong" | "bands" | "partyWin" | "onlineIntro"> & {
  midnightIn: string;
  happy: string;
  /** days, hours, minutes, seconds */
  left: (d: number, h: number, m: number, s: number) => string;
};

const pad = (n: number) => String(n).padStart(2, "0");
const clock = (h: number, m: number, s: number) => `${pad(h)}:${pad(m)}:${pad(s)}`;

export const nyStrings: Record<Locale, NyStrings> = {
  en: {
    introSolo: "40 questions on New Year traditions, the calendar, food, luck and fireworks. Four answers, one is right; answer fast for bonus points.",
    hopsStart: "Ready for some New Year's Eve trivia?",
    hopsRight: ["Spot on!", "Cheers to that!", "Right on the stroke of midnight!", "Nailed it!", "Happy and correct!"],
    hopsWrong: ["So close! Next one's yours.", "Good guess, though!", "Now you know a new New Year fact!", "Shake it off: new year, new answer."],
    bands: { top: "New Year's Eve quiz champion!", good: "Brilliant: you know your New Year", mid: "Nicely done!", low: "A fresh start next round!" },
    partyWin: (n) => `${n} wins the New Year's Eve quiz!`,
    onlineIntro: "Play the New Year's Eve quiz with up to 8 people online: everyone answers the same questions at once, each on their own phone.",
    midnightIn: "Midnight in",
    happy: "Happy New Year!",
    left: (d, h, m, s) => (d > 0 ? `${d}d ${clock(h, m, s)}` : clock(h, m, s)),
  },
  es: {
    introSolo: "40 preguntas sobre tradiciones de Año Nuevo, el calendario, la comida, la suerte y los fuegos artificiales. Cuatro respuestas, una es la buena; responde rápido para sumar más.",
    hopsStart: "¿Listo para unas preguntas de Año Nuevo?",
    hopsRight: ["¡Exacto!", "¡Brindemos por eso!", "¡Justo a las doce!", "¡Clavado!", "¡Feliz y correcto!"],
    hopsWrong: ["¡Casi! La próxima es tuya.", "¡Buen intento!", "¡Ya sabes algo nuevo del Año Nuevo!", "Año nuevo, respuesta nueva."],
    bands: { top: "¡Campeón del quiz de Año Nuevo!", good: "Genial: sabes mucho del Año Nuevo", mid: "¡Bien hecho!", low: "¡Borrón y cuenta nueva en la próxima!" },
    partyWin: (n) => `¡${n} gana el quiz de Año Nuevo!`,
    onlineIntro: "Juega el quiz de Año Nuevo online hasta con 8 personas: todos responden las mismas preguntas a la vez, cada uno en su móvil.",
    midnightIn: "Medianoche en",
    happy: "¡Feliz Año Nuevo!",
    left: (d, h, m, s) => (d > 0 ? `${d} d ${clock(h, m, s)}` : clock(h, m, s)),
  },
  pt: {
    introSolo: "40 perguntas sobre tradições de Ano-Novo, o calendário, comida, sorte e fogos de artifício. Quatro respostas, uma é a certa; responda rápido para ganhar mais pontos.",
    hopsStart: "Pronto para umas perguntas de Ano-Novo?",
    hopsRight: ["Na mosca!", "Um brinde a isso!", "Bem na virada!", "Mandou bem!", "Feliz e certo!"],
    hopsWrong: ["Quase! A próxima é sua.", "Bom palpite!", "Agora você sabe mais uma do Ano-Novo!", "Ano novo, resposta nova."],
    bands: { top: "Campeão do quiz de Ano-Novo!", good: "Brilhante: você entende de Ano-Novo", mid: "Muito bem!", low: "Na próxima rodada, vida nova!" },
    partyWin: (n) => `${n} vence o quiz de Ano-Novo!`,
    onlineIntro: "Jogue o quiz de Ano-Novo online com até 8 pessoas: todos respondem às mesmas perguntas ao mesmo tempo, cada um no seu celular.",
    midnightIn: "Meia-noite em",
    happy: "Feliz Ano-Novo!",
    left: (d, h, m, s) => (d > 0 ? `${d} d ${clock(h, m, s)}` : clock(h, m, s)),
  },
  tr: {
    introSolo: "Yeni yıl gelenekleri, takvim, yemekler, şans ve havai fişekler üzerine 40 soru. Dört cevaptan biri doğru; hızlı cevapla, fazla puan al.",
    hopsStart: "Yılbaşı sorularına hazır mısın?",
    hopsRight: ["Tam isabet!", "Buna kadeh kaldırılır!", "Tam gece yarısında!", "Bildin!", "Mutlu ve doğru!"],
    hopsWrong: ["Az kaldı! Sıradaki senin.", "Yine de iyi tahmin!", "Artık yeni yılla ilgili yeni bir şey biliyorsun!", "Yeni yıl, yeni cevap."],
    bands: { top: "Yeni yıl yarışması şampiyonu!", good: "Harika: yeni yılı iyi biliyorsun", mid: "Güzel iş!", low: "Sonraki turda yeni bir başlangıç!" },
    partyWin: (n) => `Yeni yıl yarışmasını ${n} kazandı!`,
    onlineIntro: "Yeni yıl bilgi yarışmasını 8 kişiye kadar çevrimiçi oyna: herkes aynı soruları aynı anda, kendi telefonunda cevaplar.",
    midnightIn: "Gece yarısına",
    happy: "Mutlu yıllar!",
    left: (d, h, m, s) => (d > 0 ? `${d} gün ${clock(h, m, s)}` : clock(h, m, s)),
  },
  fr: {
    introSolo: "40 questions sur les traditions du Nouvel An, le calendrier, les repas, la chance et les feux d'artifice. Quatre réponses, une seule est bonne ; répondez vite pour des points en plus.",
    hopsStart: "Prêt pour un quiz du Nouvel An ?",
    hopsRight: ["Exact !", "On trinque à ça !", "Pile à minuit !", "Bien joué !", "Joyeux et juste !"],
    hopsWrong: ["Presque ! La prochaine est pour toi.", "Bien tenté !", "Tu connais une tradition de plus !", "Nouvelle année, nouvelle réponse."],
    bands: { top: "Champion du quiz du Nouvel An !", good: "Bravo : le Nouvel An n'a plus de secrets pour vous", mid: "Bien joué !", low: "Nouvelle manche, nouveau départ !" },
    partyWin: (n) => `${n} gagne le quiz du Nouvel An !`,
    onlineIntro: "Jouez au quiz du Nouvel An en ligne jusqu'à 8 : tout le monde répond aux mêmes questions en même temps, chacun sur son téléphone.",
    midnightIn: "Minuit dans",
    happy: "Bonne année !",
    left: (d, h, m, s) => (d > 0 ? `${d} j ${clock(h, m, s)}` : clock(h, m, s)),
  },
  de: {
    introSolo: "40 Fragen zu Silvesterbräuchen, Kalender, Essen, Glück und Feuerwerk. Vier Antworten, eine stimmt; wer schnell antwortet, bekommt Bonuspunkte.",
    hopsStart: "Bereit für ein paar Silvesterfragen?",
    hopsRight: ["Genau!", "Darauf stoßen wir an!", "Punktlandung um Mitternacht!", "Volltreffer!", "Richtig und frohes Fest!"],
    hopsWrong: ["Knapp! Die nächste gehört dir.", "Gut geraten trotzdem!", "Jetzt kennst du einen Silvesterbrauch mehr!", "Neues Jahr, neue Antwort."],
    bands: { top: "Silvester-Quiz-Champion!", good: "Klasse: Silvester kennst du dich aus", mid: "Gut gemacht!", low: "Nächste Runde, neuer Vorsatz!" },
    partyWin: (n) => `${n} gewinnt das Silvester-Quiz!`,
    onlineIntro: "Spiel das Silvester-Quiz online mit bis zu 8 Leuten: Alle beantworten dieselben Fragen gleichzeitig, jeder am eigenen Handy.",
    midnightIn: "Mitternacht in",
    happy: "Frohes neues Jahr!",
    left: (d, h, m, s) => (d > 0 ? `${d} T ${clock(h, m, s)}` : clock(h, m, s)),
  },
  it: {
    introSolo: "40 domande su tradizioni di Capodanno, calendario, cibo, fortuna e fuochi d'artificio. Quattro risposte, una è giusta; rispondi in fretta per avere più punti.",
    hopsStart: "Pronto per qualche domanda di Capodanno?",
    hopsRight: ["Esatto!", "Brindiamo!", "Proprio allo scoccare della mezzanotte!", "Centrato!", "Giusto e buon anno!"],
    hopsWrong: ["Quasi! La prossima è tua.", "Bel tentativo!", "Ora conosci una tradizione in più!", "Anno nuovo, risposta nuova."],
    bands: { top: "Campione del quiz di Capodanno!", good: "Bravissimo: di Capodanno ne sai", mid: "Ben fatto!", low: "Nuovo giro, nuovo inizio!" },
    partyWin: (n) => `${n} vince il quiz di Capodanno!`,
    onlineIntro: "Gioca al quiz di Capodanno online fino a 8 persone: tutti rispondono alle stesse domande insieme, ognuno dal suo telefono.",
    midnightIn: "Mezzanotte tra",
    happy: "Buon anno!",
    left: (d, h, m, s) => (d > 0 ? `${d} g ${clock(h, m, s)}` : clock(h, m, s)),
  },
  pl: {
    introSolo: "40 pytań o tradycje noworoczne, kalendarz, jedzenie, szczęście i fajerwerki. Cztery odpowiedzi, jedna dobra; odpowiadaj szybko, a dostaniesz więcej punktów.",
    hopsStart: "Gotowy na sylwestrowe pytania?",
    hopsRight: ["Dokładnie!", "Za to wypijmy!", "Równo o północy!", "Trafione!", "Dobrze i szczęśliwego!"],
    hopsWrong: ["Prawie! Następne twoje.", "Niezły strzał!", "Teraz znasz jeszcze jedną tradycję!", "Nowy rok, nowa odpowiedź."],
    bands: { top: "Mistrz quizu sylwestrowego!", good: "Świetnie: znasz się na Sylwestrze", mid: "Dobra robota!", low: "Następna runda, nowy start!" },
    partyWin: (n) => `${n} wygrywa quiz sylwestrowy!`,
    onlineIntro: "Zagraj w quiz sylwestrowy online z maksymalnie 8 osobami: wszyscy odpowiadają na te same pytania naraz, każdy na swoim telefonie.",
    midnightIn: "Do północy",
    happy: "Szczęśliwego Nowego Roku!",
    left: (d, h, m, s) => (d > 0 ? `${d} d ${clock(h, m, s)}` : clock(h, m, s)),
  },
  nl: {
    introSolo: "40 vragen over nieuwjaarstradities, de kalender, eten, geluk en vuurwerk. Vier antwoorden, één is goed; antwoord snel voor bonuspunten.",
    hopsStart: "Klaar voor een quiz over oud en nieuw?",
    hopsRight: ["Raak!", "Proost!", "Precies om middernacht!", "Goed gedaan!", "Gelukkig én goed!"],
    hopsWrong: ["Bijna! De volgende is voor jou.", "Goed geraden, toch!", "Nu weet je weer een nieuwjaarsfeitje!", "Schud het van je af: nieuw jaar, nieuw antwoord."],
    bands: { top: "Kampioen van de oudejaarsquiz!", good: "Briljant: jij kent oud en nieuw", mid: "Mooi gedaan!", low: "Volgende ronde een frisse start!" },
    partyWin: (n) => `${n} wint de oudejaarsquiz!`,
    onlineIntro: "Speel de oudejaarsquiz online met maximaal 8 spelers: iedereen beantwoordt tegelijk dezelfde vragen, elk op de eigen telefoon.",
    midnightIn: "Middernacht over",
    happy: "Gelukkig nieuwjaar!",
    left: (d, h, m, s) => (d > 0 ? `${d}d ${clock(h, m, s)}` : clock(h, m, s)),
  },
  sv: {
    introSolo: "40 frågor om nyårstraditioner, almanackan, mat, tur och fyrverkerier. Fyra svarsalternativ, ett är rätt. Svara snabbt för bonuspoäng.",
    hopsStart: "Redo för lite nyårsquiz?",
    hopsRight: ["Mitt i prick!", "Skål för det!", "Rätt på slaget tolv!", "Där satt den!", "Glatt och rätt!"],
    hopsWrong: ["Så nära! Nästa är din.", "Bra gissat ändå!", "Nu kan du ett nytt nyårsfaktum!", "Skaka av dig det: nytt år, nytt svar."],
    bands: { top: "Mästare i nyårsquizen!", good: "Strålande: du kan din nyårsafton", mid: "Snyggt jobbat!", low: "Ett nytt avstamp nästa runda!" },
    partyWin: (n) => `${n} vinner nyårsquizen!`,
    onlineIntro: "Spela nyårsquizen online med upp till 8 personer: alla svarar på samma frågor samtidigt, var och en på sin egen telefon.",
    midnightIn: "Midnatt om",
    happy: "Gott nytt år!",
    left: (d, h, m, s) => (d > 0 ? `${d}d ${clock(h, m, s)}` : clock(h, m, s)),
  },
  ja: {
    introSolo: "お正月の風習、暦、食べ物、運勢、花火など、新年にまつわる40問のクイズです。4つの選択肢から正解を選びましょう。早く答えるとボーナスポイントがもらえます。",
    hopsStart: "年越しクイズ、準備はいいですか？",
    hopsRight: ["大正解！", "乾杯！", "0時ぴったりの正解！", "お見事！", "めでたく正解！"],
    hopsWrong: ["おしい！次はきっと正解です。", "いい線いってました！", "年越しの豆知識がひとつ増えましたね！", "気にしない、気にしない。新しい年、新しい答えです。"],
    bands: { top: "年越しクイズ王！", good: "すばらしい！新年の知識はバッチリです", mid: "よくできました！", low: "次のラウンドで仕切り直し！" },
    partyWin: (n) => `${n}さんが年越しクイズで優勝！`,
    onlineIntro: "最大8人でオンライン年越しクイズ。全員が同じ問題に同時に、それぞれのスマホで答えます。",
    midnightIn: "0時まであと",
    happy: "あけましておめでとうございます！",
    left: (d, h, m, s) => (d > 0 ? `${d}日${clock(h, m, s)}` : clock(h, m, s)),
  },
};
