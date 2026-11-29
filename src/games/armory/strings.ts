import type { Locale } from "@/lib/i18n";

/* Armory Range: the few words the page around the game needs (the game draws its own words from public/armory-range/js/l/). */
export const armoryStrings: Record<Locale, { title: string; help: string; frame: string }> = {
  en: { title: "Armory Range", help: "Upgrade your guns in the armory, then clear the range. Every target warns before it fires.", frame: "Armory Range game" },
  es: { title: "Armory Range", help: "Mejora tus armas en la armería y limpia el campo de tiro. Cada objetivo avisa antes de disparar.", frame: "Juego Armory Range" },
  pt: { title: "Armory Range", help: "Melhore suas armas no arsenal e limpe o estande de tiro. Cada alvo avisa antes de atirar.", frame: "Jogo Armory Range" },
  tr: { title: "Armory Range", help: "Cephanende silahlarını yükselt, sonra atış alanını temizle. Her hedef ateş etmeden önce uyarır.", frame: "Armory Range oyunu" },
  fr: { title: "Armory Range", help: "Améliore tes armes à l'armurerie, puis nettoie le stand de tir. Chaque cible prévient avant de tirer.", frame: "Jeu Armory Range" },
  de: { title: "Armory Range", help: "Rüste deine Waffen in der Waffenkammer auf und räum den Schießstand. Jedes Ziel warnt vor dem Schuss.", frame: "Spiel Armory Range" },
  it: { title: "Armory Range", help: "Potenzia le armi in armeria e ripulisci il poligono. Ogni bersaglio avvisa prima di sparare.", frame: "Gioco Armory Range" },
  pl: { title: "Armory Range", help: "Ulepszaj broń w zbrojowni i oczyść strzelnicę. Każdy cel ostrzega przed strzałem.", frame: "Gra Armory Range" },
  nl: { title: "Armory Range", help: "Upgrade je wapens in de wapenkamer en ruim de schietbaan op. Elk doelwit waarschuwt voor het schiet.", frame: "Spel Armory Range" },
  sv: { title: "Armory Range", help: "Uppgradera dina vapen i vapenförrådet och rensa skjutbanan. Varje mål varnar innan det skjuter.", frame: "Spelet Armory Range" },
  ja: { title: "アーモリー・レンジ", help: "武器庫で銃をアップグレードして射撃場を制圧。敵は撃つ前に必ず合図します。", frame: "アーモリー・レンジのゲーム" },
  ko: { title: "아머리 레인지", help: "무기고에서 총을 업그레이드하고 사격장을 정리해요. 모든 적은 쏘기 전에 신호를 보내요.", frame: "아머리 레인지 게임" },
};
