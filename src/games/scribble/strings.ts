import type { Locale } from "@/lib/i18n";

/* Scribble Scuffle: the few words the page around the game needs (the game itself is drawn in English pencil for this
   playtest). */
export const scribbleStrings: Record<Locale, { title: string; help: string; quip: string; frame: string }> = {
  en: { title: "Scribble Scuffle", help: "Draw a fighter in 20 seconds. It comes to life and fights on its own.", quip: "Draw something brave!", frame: "Scribble Scuffle game" },
  es: { title: "Scribble Scuffle", help: "Dibuja un luchador en 20 segundos. Cobra vida y pelea solo.", quip: "¡Dibuja algo valiente!", frame: "Juego Scribble Scuffle" },
  pt: { title: "Scribble Scuffle", help: "Desenhe um lutador em 20 segundos. Ele ganha vida e luta sozinho.", quip: "Desenhe algo corajoso!", frame: "Jogo Scribble Scuffle" },
  tr: { title: "Scribble Scuffle", help: "20 saniyede bir dövüşçü çiz. Canlanır ve kendi kendine dövüşür.", quip: "Cesur bir şey çiz!", frame: "Scribble Scuffle oyunu" },
  fr: { title: "Scribble Scuffle", help: "Dessine un combattant en 20 secondes. Il prend vie et se bat tout seul.", quip: "Dessine quelque chose de courageux !", frame: "Jeu Scribble Scuffle" },
  de: { title: "Scribble Scuffle", help: "Zeichne in 20 Sekunden einen Kämpfer. Er wird lebendig und kämpft von selbst.", quip: "Zeichne etwas Mutiges!", frame: "Spiel Scribble Scuffle" },
  it: { title: "Scribble Scuffle", help: "Disegna un lottatore in 20 secondi. Prende vita e combatte da solo.", quip: "Disegna qualcosa di coraggioso!", frame: "Gioco Scribble Scuffle" },
  pl: { title: "Scribble Scuffle", help: "Narysuj wojownika w 20 sekund. Ożywa i walczy sam.", quip: "Narysuj coś odważnego!", frame: "Gra Scribble Scuffle" },
  nl: { title: "Scribble Scuffle", help: "Teken in 20 seconden een vechter. Hij komt tot leven en vecht zelf.", quip: "Teken iets dappers!", frame: "Spel Scribble Scuffle" },
  sv: { title: "Scribble Scuffle", help: "Rita en kämpe på 20 sekunder. Den vaknar till liv och slåss själv.", quip: "Rita något modigt!", frame: "Spelet Scribble Scuffle" },
  ja: { title: "スクリブル・スカッフル", help: "20秒でファイターを描こう。命が宿って、ひとりでに戦います。", quip: "強そうなのを描いてみて！", frame: "スクリブル・スカッフルのゲーム" },
  ko: { title: "스크리블 스커플", help: "20초 안에 파이터를 그려요. 살아 움직이며 스스로 싸워요.", quip: "용감한 걸 그려 봐요!", frame: "스크리블 스커플 게임" },
};
