/** The three "How it goes" lines on the title card of the couples games that are not decks (copied from content/quickstart.ts, kept small for the game chunk). */
import type { Locale } from "@/lib/i18n";

export const VSTEPS: Record<string, Record<Locale, readonly [string, string, string]>> = {
  thisorthat: {
    en: ["Pick the card you like more. Only you see it.", "Then guess which card your partner picked.", "See your matches, your surprises and what to ask each other."],
    es: ["Elige la carta que más te guste. Solo tú la ves.", "Luego adivina cuál eligió tu pareja.", "Mira tus coincidencias, tus sorpresas y qué preguntarse."],
    pt: ["Escolha o cartão de que mais gosta. Só você vê.", "Depois adivinhe qual cartão seu par escolheu.", "Veja os acertos, as surpresas e o que perguntar um ao outro."],
    tr: ["En çok sevdiğin kartı seç. Sadece sen görürsün.", "Sonra partnerinin hangisini seçtiğini tahmin et.", "Eşleşmeleri, sürprizleri ve birbirinize soracaklarınızı gör."],
    fr: ["Choisissez la carte que vous préférez. Vous seul la voyez.", "Devinez ensuite celle de l'autre.", "Voyez vos accords, vos surprises et quoi vous demander."],
    de: ["Wähle die Karte, die dir besser gefällt. Nur du siehst sie.", "Rate dann, welche Karte dein Partner gewählt hat.", "Sieh Übereinstimmungen, Überraschungen und was ihr euch fragen könnt."],
    it: ["Scegli la carta che ti piace di più. La vedi solo tu.", "Poi indovina quale carta ha scelto il tuo partner.", "Scopri cosa avete in comune, le sorprese e cosa chiedervi."],
    pl: ["Wybierz kartę, która bardziej ci się podoba. Widzisz ją tylko ty.", "Potem zgadnij, którą kartę wybrała druga osoba.", "Sprawdź, w czym się zgadzacie, co was zaskoczyło i o co zapytać."],
    nl: ["Kies de kaart die je het leukst vindt. Alleen jij ziet hem.", "Raad dan welke kaart je partner koos.", "Bekijk je matches, je verrassingen en wat je elkaar kunt vragen."],
    sv: ["Välj det kort du gillar mest. Bara du ser det.", "Gissa sedan vilket kort din partner valde.", "Se era matchningar, överraskningar och vad ni kan fråga varandra."],
    ja: ["好きなほうのカードを選びます。選んだカードはあなただけに見えます。", "次に、パートナーが選んだカードを予想します。", "ふたりの一致、意外な答え、聞いてみたいことがわかります。"],
    ko: ["더 마음에 드는 카드를 고르세요. 나만 볼 수 있어요.", "그다음 상대가 어떤 카드를 골랐을지 맞혀 보세요.", "통한 것, 의외인 것, 서로 물어볼 거리를 확인해요."],
  },
  drawtogether: {
    en: ["Pick a tool and a colour, then draw with your finger, mouse or pen.", "Online, you both paint the same canvas and see each other's lines live.", "Tap Save to keep the picture on your device."],
    es: ["Elige una herramienta y un color, y dibuja con el dedo, el ratón o un lápiz óptico.", "Online, los dos pintan el mismo lienzo y ven los trazos del otro en directo.", "Toca Guardar para conservar la imagen en tu dispositivo."],
    pt: ["Escolha uma ferramenta e uma cor e desenhe com o dedo, o mouse ou uma caneta.", "Online, vocês pintam a mesma tela e veem os traços um do outro ao vivo.", "Toque em Salvar para guardar a imagem no seu aparelho."],
    tr: ["Bir araç ve renk seç, sonra parmağınla, fareyle ya da kalemle çiz.", "Çevrimiçi ikiniz aynı tuvale boyar, birbirinizin çizgilerini canlı görürsünüz.", "Resmi cihazında saklamak için Kaydet'e dokun."],
    fr: ["Choisissez un outil et une couleur, puis dessinez au doigt, à la souris ou au stylet.", "En ligne, vous peignez la même toile et voyez les traits de l'autre en direct.", "Touchez Enregistrer pour garder l'image sur votre appareil."],
    de: ["Wähl ein Werkzeug und eine Farbe und zeichne mit dem Finger, der Maus oder einem Stift.", "Online malt ihr auf derselben Leinwand und seht die Striche des anderen live.", "Tippe auf Speichern, um das Bild auf deinem Gerät zu behalten."],
    it: ["Scegli uno strumento e un colore, poi disegna con il dito, il mouse o una penna.", "Online dipingete sulla stessa tela e vedete i tratti dell'altro dal vivo.", "Tocca Salva per tenere l'immagine sul tuo dispositivo."],
    pl: ["Wybierz narzędzie i kolor, a potem rysuj palcem, myszką albo rysikiem.", "Online malujecie na tym samym płótnie i widzicie swoje linie na żywo.", "Dotknij Zapisz, by zachować obraz na urządzeniu."],
    nl: ["Kies een gereedschap en een kleur en teken met je vinger, muis of pen.", "Online schilder je samen op hetzelfde canvas en zie je elkaars lijnen live.", "Tik op Opslaan om de tekening op je apparaat te bewaren."],
    sv: ["Välj verktyg och färg och rita sedan med fingret, musen eller pennan.", "Online målar ni på samma duk och ser varandras streck live.", "Tryck på Spara för att behålla bilden på din enhet."],
    ja: ["ツールと色を選んで、指やマウス、ペンで描きましょう。", "オンラインなら、ふたりで同じキャンバスに描いて、相手の線がリアルタイムで見えます。", "「保存」をタップすると、絵を端末に残せます。"],
    ko: ["도구와 색을 고르고 손가락, 마우스, 펜으로 그리세요.", "온라인에서는 둘이 같은 캔버스에 그리고 서로의 선이 바로 보여요.", "저장을 누르면 그림이 기기에 남아요."],
  },
};

/** Draw Together's title card: its name and the start button. */
export const DRAW_TITLE: Record<Locale, { name: string; go: string }> = {
  en: { name: "Draw Together", go: "Start drawing" },
  es: { name: "Dibujar juntos", go: "Empezar a dibujar" },
  pt: { name: "Desenhar juntos", go: "Começar a desenhar" },
  tr: { name: "Birlikte Çiz", go: "Çizmeye başla" },
  fr: { name: "Dessiner à deux", go: "Commencer à dessiner" },
  de: { name: "Zusammen malen", go: "Losmalen" },
  it: { name: "Disegnare insieme", go: "Inizia a disegnare" },
  pl: { name: "Rysujcie razem", go: "Zacznij rysować" },
  nl: { name: "Samen tekenen", go: "Begin met tekenen" },
  sv: { name: "Rita tillsammans", go: "Börja rita" },
  ja: { name: "いっしょにお絵かき", go: "描きはじめる" },
  ko: { name: "함께 그리기", go: "그리기 시작" },
};
