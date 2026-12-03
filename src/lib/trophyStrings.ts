/** Trophy words used only by the trophy room and the unlock toast (both load later), kept out of the shared strings. */
import type { Locale } from "./i18n";

export const trophyStrings: Record<Locale, { wear: string; ready: string; line: string }> = {
  en: { wear: "Wear title", ready: "title ready", line: "Its title is yours to wear." },
  es: { wear: "Llevar título", ready: "título listo", line: "Su título ya es tuyo para llevar." },
  pt: { wear: "Usar título", ready: "título liberado", line: "O título dele já é seu para usar." },
  tr: { wear: "Unvanı tak", ready: "unvan hazır", line: "Unvanı artık senin, takabilirsin." },
  fr: { wear: "Porter le titre", ready: "titre prêt", line: "Son titre est à toi, tu peux le porter." },
  de: { wear: "Titel tragen", ready: "Titel bereit", line: "Sein Titel gehört dir, du kannst ihn tragen." },
  it: { wear: "Indossa titolo", ready: "titolo pronto", line: "Il suo titolo è tuo, puoi indossarlo." },
  pl: { wear: "Noś tytuł", ready: "tytuł gotowy", line: "Jego tytuł jest twój, możesz go nosić." },
  nl: { wear: "Titel dragen", ready: "titel klaar", line: "De titel is van jou, je kunt hem dragen." },
  sv: { wear: "Bär titeln", ready: "titel redo", line: "Titeln är din att bära." },
  ja: { wear: "称号をつける", ready: "称号あり", line: "称号をつけられるようになりました。" },
  ko: { wear: "칭호 달기", ready: "칭호 준비됨", line: "칭호를 달 수 있어요." },
};
