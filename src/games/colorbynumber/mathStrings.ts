import type { Locale } from "@/lib/i18n";

/** The maths page (variant colorbynumber-math): every square shows a sum, its answer is the colour's number. */
type M = {
  title: string;
  help: string;
  sums: string;
  plus: string;
  minus: string;
  times: string;
  /** Hops when a square is tapped with the wrong colour: the sum and its answer. */
  wrong: (sum: string, k: number) => string;
};

export const cbnMath: Record<Locale, M> = {
  en: { title: "Math Color by Number", help: "Every square has a sum. Work it out: the answer is the colour's number. Pick that colour and paint the square.", sums: "Sums", plus: "Adding", minus: "Adding and taking away", times: "Times and divide", wrong: (s, k) => `${s} is ${k}, so that square is a ${k}.` },
  es: { title: "Colorear por números con sumas", help: "Cada casilla tiene una operación. Resuélvela: el resultado es el número del color. Elige ese color y pinta la casilla.", sums: "Operaciones", plus: "Sumas", minus: "Sumas y restas", times: "Multiplicar y dividir", wrong: (s, k) => `${s} es ${k}: esa casilla es un ${k}.` },
  pt: { title: "Pintar por números com contas", help: "Cada quadrado tem uma conta. Resolva: o resultado é o número da cor. Escolha essa cor e pinte o quadrado.", sums: "Contas", plus: "Adição", minus: "Adição e subtração", times: "Multiplicação e divisão", wrong: (s, k) => `${s} dá ${k}: esse quadrado é um ${k}.` },
  tr: { title: "İşlemli sayılarla boyama", help: "Her karede bir işlem var. Çöz: sonuç rengin numarası. O rengi seç ve kareyi boya.", sums: "İşlemler", plus: "Toplama", minus: "Toplama ve çıkarma", times: "Çarpma ve bölme", wrong: (s, k) => `${s} = ${k}, yani o kare ${k}.` },
  fr: { title: "Coloriage magique calcul", help: "Chaque case contient un calcul. Fais-le : le résultat est le numéro de la couleur. Choisis cette couleur et colorie la case.", sums: "Calculs", plus: "Additions (CP)", minus: "Additions et soustractions (CE1)", times: "Multiplications et divisions (CE2)", wrong: (s, k) => `${s} = ${k}, donc cette case est un ${k}.` },
  de: { title: "Malen nach Zahlen mit Rechnen", help: "In jedem Kästchen steht eine Aufgabe. Rechne sie aus: Das Ergebnis ist die Nummer der Farbe. Nimm diese Farbe und mal das Kästchen aus.", sums: "Aufgaben", plus: "Plus", minus: "Plus und Minus", times: "Mal und geteilt", wrong: (s, k) => `${s} ist ${k}, das Kästchen ist also eine ${k}.` },
  it: { title: "Colora con i numeri e le operazioni", help: "In ogni casella c'è un'operazione. Risolvila: il risultato è il numero del colore. Scegli quel colore e colora la casella.", sums: "Operazioni", plus: "Addizioni", minus: "Addizioni e sottrazioni", times: "Moltiplicazioni e divisioni", wrong: (s, k) => `${s} fa ${k}: quella casella è un ${k}.` },
  pl: { title: "Kolorowanka matematyczna", help: "W każdym kwadracie jest działanie. Policz je: wynik to numer koloru. Wybierz ten kolor i pomaluj kwadrat.", sums: "Działania", plus: "Dodawanie", minus: "Dodawanie i odejmowanie", times: "Mnożenie i dzielenie", wrong: (s, k) => `${s} to ${k}, więc ten kwadrat to ${k}.` },
  nl: { title: "Kleuren op nummer met sommen", help: "In elk vakje staat een som. Reken hem uit: het antwoord is het nummer van de kleur. Kies die kleur en kleur het vakje.", sums: "Sommen", plus: "Plussommen", minus: "Plus- en minsommen", times: "Keer en delen", wrong: (s, k) => `${s} is ${k}, dus dat vakje is een ${k}.` },
  sv: { title: "Måla efter nummer med matte", help: "I varje ruta står ett tal. Räkna ut det: svaret är färgens nummer. Välj den färgen och måla rutan.", sums: "Tal", plus: "Plus", minus: "Plus och minus", times: "Gånger och delat", wrong: (s, k) => `${s} är ${k}, så den rutan är en ${k}.` },
  ja: { title: "計算ぬりえ", help: "どのマスにも計算があります。答えが色の番号です。その色を選んでマスをぬりましょう。", sums: "計算", plus: "たし算", minus: "たし算とひき算", times: "かけ算とわり算", wrong: (s, k) => `${s}は${k}。このマスは${k}番です。` },
  ko: { title: "계산 숫자 색칠하기", help: "칸마다 계산 문제가 있어요. 답이 색깔 번호예요. 그 색을 골라 칸을 칠해요.", sums: "계산", plus: "덧셈", minus: "덧셈과 뺄셈", times: "곱셈과 나눗셈", wrong: (s, k) => `${s} = ${k}, 그래서 이 칸은 ${k}번이에요.` },
};
