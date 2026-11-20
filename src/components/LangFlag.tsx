import type { Locale } from "@/lib/i18n";

/** Small round flag for each site language (drawn, not emoji: Windows shows emoji flags as letters). */
export function LangFlag({ locale, size = 20 }: { locale: Locale; size?: number }) {
  const id = `fl-${locale}`;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <clipPath id={id}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>{FLAGS[locale]}</g>
      <circle cx="12" cy="12" r="11.5" fill="none" stroke="rgba(255,255,255,0.25)" />
    </svg>
  );
}

const FLAGS: Record<Locale, React.ReactNode> = {
  // English: United Kingdom (the site uses British spelling)
  en: (
    <>
      <rect width="24" height="24" fill="#012169" />
      <path d="M0 0 L24 24 M24 0 L0 24" stroke="#fff" strokeWidth="5" />
      <path d="M0 0 L24 24 M24 0 L0 24" stroke="#C8102E" strokeWidth="2" />
      <path d="M12 0 V24 M0 12 H24" stroke="#fff" strokeWidth="7" />
      <path d="M12 0 V24 M0 12 H24" stroke="#C8102E" strokeWidth="4" />
    </>
  ),
  es: (
    <>
      <rect width="24" height="24" fill="#AA151B" />
      <rect y="6" width="24" height="12" fill="#F1BF00" />
    </>
  ),
  // Portuguese: Brazil (the site uses Brazilian Portuguese)
  pt: (
    <>
      <rect width="24" height="24" fill="#009C3B" />
      <path d="M12 4 L22 12 L12 20 L2 12 Z" fill="#FFDF00" />
      <circle cx="12" cy="12" r="4.5" fill="#002776" />
    </>
  ),
  tr: (
    <>
      <rect width="24" height="24" fill="#E30A17" />
      <circle cx="10" cy="12" r="5" fill="#fff" />
      <circle cx="11.3" cy="12" r="4" fill="#E30A17" />
      <path d="M16.5 12 l-2.6 0.85 1.6 -2.2 0 2.7 -1.6 -2.2 z" fill="#fff" />
    </>
  ),
  fr: (
    <>
      <rect width="24" height="24" fill="#fff" />
      <rect width="8" height="24" fill="#002395" />
      <rect x="16" width="8" height="24" fill="#ED2939" />
    </>
  ),
  de: (
    <>
      <rect width="24" height="24" fill="#000" />
      <rect y="8" width="24" height="8" fill="#DD0000" />
      <rect y="16" width="24" height="8" fill="#FFCE00" />
    </>
  ),
  // Italian: green, white, red
  it: (
    <>
      <rect width="8" height="24" fill="#009246" />
      <rect x="8" width="8" height="24" fill="#fff" />
      <rect x="16" width="8" height="24" fill="#CE2B37" />
    </>
  ),
  // Polish: white over red
  pl: (
    <>
      <rect width="24" height="12" fill="#fff" />
      <rect y="12" width="24" height="12" fill="#DC143C" />
    </>
  ),
  // Dutch: red, white, blue
  nl: (
    <>
      <rect width="24" height="8" fill="#AE1C28" />
      <rect y="8" width="24" height="8" fill="#fff" />
      <rect y="16" width="24" height="8" fill="#21468B" />
    </>
  ),
  // Swedish: yellow Nordic cross on blue
  sv: (
    <>
      <rect width="24" height="24" fill="#006AA7" />
      <rect x="7" width="4" height="24" fill="#FECC02" />
      <rect y="10" width="24" height="4" fill="#FECC02" />
    </>
  ),
  // Japanese: red disc on white
  ja: (
    <>
      <rect width="24" height="24" fill="#fff" />
      <circle cx="12" cy="12" r="6" fill="#BC002D" />
    </>
  ),
  ko: (
    <>
      <rect width="24" height="24" fill="#fff" />
      <path d="M7.4 9.4 A5.6 5.6 0 0 1 16.6 14.6 A2.8 2.8 0 0 1 12 12 A2.8 2.8 0 0 0 7.4 9.4 Z" fill="#CD2E3A" />
      <path d="M7.4 9.4 A2.8 2.8 0 0 0 12 12 A2.8 2.8 0 0 1 16.6 14.6 A5.6 5.6 0 0 1 7.4 9.4 Z" fill="#0047A0" />
      <path d="M2.6 6.2 L5.2 2.6 M3.4 6.8 L6 3.2 M4.2 7.4 L6.8 3.8 M17.2 20.2 L19.8 16.6 M18 20.8 L20.6 17.2 M18.8 21.4 L21.4 17.8 M17.2 3.8 L19.8 7.4 M18 3.2 L20.6 6.8 M18.8 2.6 L21.4 6.2 M2.6 17.8 L5.2 21.4 M3.4 17.2 L6 20.8 M4.2 16.6 L6.8 20.2" stroke="#000" strokeWidth="0.6" />
    </>
  ),
};
