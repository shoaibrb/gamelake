import type { Locale } from "./i18n";

/**
 * The few supporter-program words used on every page (footer link, badge, the line under guide ads), kept apart from
 * supportStrings.ts so game pages don't carry the support page's text. Shown only while Admin › Supporters has them on.
 */
export type SupportMini = { link: string; badge: string; badgeLong: string; hideAds: string; pwywShort: string };

export const supportMini: Record<Locale, SupportMini> = {
  en: { link: "Support GameLake", badge: "Supporter", badgeLong: "Supports GameLake", hideAds: "Hide ads", pwywShort: "pay what you want" },
  es: { link: "Apoya GameLake", badge: "Apoyo", badgeLong: "Apoya GameLake", hideAds: "Quitar anuncios", pwywShort: "paga lo que quieras" },
  pt: { link: "Apoie o GameLake", badge: "Apoiador", badgeLong: "Apoia o GameLake", hideAds: "Tirar anúncios", pwywShort: "pague quanto quiser" },
  tr: { link: "GameLake'i destekle", badge: "Destekçi", badgeLong: "GameLake'i destekliyor", hideAds: "Reklamları kaldır", pwywShort: "istediğin kadar öde" },
  fr: { link: "Soutenir GameLake", badge: "Soutien", badgeLong: "Soutient GameLake", hideAds: "Masquer les pubs", pwywShort: "paie ce que tu veux" },
  de: { link: "GameLake unterstützen", badge: "Unterstützer", badgeLong: "Unterstützt GameLake", hideAds: "Werbung ausblenden", pwywShort: "zahl, was du willst" },
  pl: { link: "Wesprzyj GameLake", badge: "Wspiera", badgeLong: "Wspiera GameLake", hideAds: "Ukryj reklamy", pwywShort: "płać, ile chcesz" },
  it: { link: "Sostieni GameLake", badge: "Sostenitore", badgeLong: "Sostiene GameLake", hideAds: "Togli la pubblicità", pwywShort: "paga quanto vuoi" },
  nl: { link: "Steun GameLake", badge: "Supporter", badgeLong: "Steunt GameLake", hideAds: "Reclame weg", pwywShort: "betaal wat je wilt" },
  sv: { link: "Stöd GameLake", badge: "Supporter", badgeLong: "Stöder GameLake", hideAds: "Dölj annonser", pwywShort: "betala vad du vill" },
  ja: { link: "GameLake を応援する", badge: "サポーター", badgeLong: "GameLake のサポーター", hideAds: "広告を消す", pwywShort: "金額は自由" },
  ko: { link: "GameLake 후원하기", badge: "후원자", badgeLong: "GameLake 후원자", hideAds: "광고 없애기", pwywShort: "원하는 만큼" },
};
