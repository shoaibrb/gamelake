import type { Locale } from "@/lib/i18n";

/** Shown in place of a 3D game when the browser can't start WebGL (GPU switched off or blocked, too many 3D tabs). */
export const NO3D: Record<Locale, { line: string; reload: string }> = {
  en: { line: "This browser couldn't start the 3D graphics. Close other tabs and reload, or turn on hardware acceleration in its settings.", reload: "Reload" },
  es: { line: "Este navegador no pudo iniciar los gráficos 3D. Cierra otras pestañas y recarga, o activa la aceleración por hardware en sus ajustes.", reload: "Recargar" },
  pt: { line: "Este navegador não conseguiu iniciar os gráficos 3D. Feche outras abas e recarregue, ou ative a aceleração de hardware nas configurações.", reload: "Recarregar" },
  tr: { line: "Bu tarayıcı 3D grafikleri başlatamadı. Diğer sekmeleri kapatıp sayfayı yenile ya da ayarlarından donanım hızlandırmayı aç.", reload: "Yenile" },
  fr: { line: "Ce navigateur n'a pas pu lancer les graphismes 3D. Fermez les autres onglets et rechargez, ou activez l'accélération matérielle dans ses réglages.", reload: "Recharger" },
  de: { line: "Dieser Browser konnte die 3D-Grafik nicht starten. Schließe andere Tabs und lade neu, oder schalte in den Einstellungen die Hardwarebeschleunigung ein.", reload: "Neu laden" },
  pl: { line: "Ta przeglądarka nie mogła uruchomić grafiki 3D. Zamknij inne karty i odśwież stronę albo włącz w ustawieniach akcelerację sprzętową.", reload: "Odśwież" },
  it: { line: "Questo browser non è riuscito ad avviare la grafica 3D. Chiudi le altre schede e ricarica, oppure attiva l'accelerazione hardware nelle impostazioni.", reload: "Ricarica" },
  nl: { line: "Deze browser kon de 3D-graphics niet starten. Sluit andere tabbladen en laad opnieuw, of zet hardwareversnelling aan in de instellingen.", reload: "Opnieuw laden" },
  sv: { line: "Webbläsaren kunde inte starta 3D-grafiken. Stäng andra flikar och ladda om, eller slå på maskinvaruacceleration i inställningarna.", reload: "Ladda om" },
  ja: { line: "このブラウザで3Dグラフィックスを開始できませんでした。ほかのタブを閉じて再読み込みするか、設定でハードウェアアクセラレーションをオンにしてください。", reload: "再読み込み" },
  ko: { line: "이 브라우저에서 3D 그래픽을 시작하지 못했어요. 다른 탭을 닫고 새로고침하거나 설정에서 하드웨어 가속을 켜 주세요.", reload: "새로고침" },
};
