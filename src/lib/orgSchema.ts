import { hreflang, locales } from "./i18n";
import { siteUrl } from "./seo";

/**
 * Who GameLake is, for search engines and answer engines (Organization + WebSite JSON-LD).
 *
 * Why (29 Nov 2026): an answer engine mixed GameLake up with other "GameLake" sites (gamelake.net, the old flash
 * portal that used to live at gamelake.com) and described it wrongly. One @id-linked Organization with
 * `disambiguatingDescription` and `sameAs` tells them which profiles are ours and which sites are not.
 *
 * `sameAs`: ADD every official GameLake profile or listing here once its exact address is confirmed (social accounts,
 * directory listings, Wikidata, Crunchbase, press pages). Only pages that belong to GameLake and link back to it;
 * a wrong link does more harm than a missing one. Candidates still to confirm are listed under "Organization schema" in the repo notes.
 */
export const ORG_ID = `${siteUrl}/#org`;
export const SITE_ID = `${siteUrl}/#site`;

export const ORG_SAME_AS: string[] = [
  "https://www.instagram.com/gamelake_/",
  "https://www.pinterest.com/gamelake_/",
  "https://www.producthunt.com/products/gamelake",
  "https://alternativeto.net/software/gamelake/about/",
  "https://peerlist.io/soshoaibanjum/project/gamelake",
  "https://www.indiehackers.com/product/gamelake",
  "https://www.saashub.com/gamelake",
  "https://launchbuff.com/products/gamelake-sa5mv8",
];

const LANGS = locales.map((l) => hreflang[l]);

/** Small reference for `publisher` on other pages: points at the full node on the home page. */
export const orgRef = { "@type": "Organization", "@id": ORG_ID, name: "GameLake", url: siteUrl } as const;

export const orgNode = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "GameLake",
  alternateName: "gamelake.com",
  url: `${siteUrl}/`,
  logo: { "@type": "ImageObject", url: `${siteUrl}/icon-512.png`, width: 512, height: 512 },
  slogan: "Come play by the lake.",
  foundingDate: "2026-11-05",
  description:
    "GameLake is a free browser games site: puzzle, word, card, board, arcade and online multiplayer games that play on phones and computers, in 12 languages.",
  disambiguatingDescription:
    "GameLake (gamelake.com, launched November 2026) designs and programs its own games. It is not connected to gamelake.net or to earlier websites that used the gamelake.com address.",
  knowsLanguage: LANGS,
  founder: { "@type": "Person", "@id": `${siteUrl}/authors/shoaib-anjum/#person`, name: "Shoaib Anjum", url: `${siteUrl}/authors/shoaib-anjum/` },
  parentOrganization: { "@type": "Organization", name: "Escenders", url: "https://escenders.com" },
  email: "hello@gamelake.com",
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "hello@gamelake.com", availableLanguage: LANGS },
  sameAs: ORG_SAME_AS,
} as const;

/** Full graph for the home page (every language) and the About page. */
export function orgGraph(pageUrl: string, lang: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      orgNode,
      { "@type": "WebSite", "@id": SITE_ID, name: "GameLake", url: `${siteUrl}/`, inLanguage: LANGS, publisher: { "@id": ORG_ID } },
      { "@type": "WebPage", "@id": `${pageUrl}#page`, url: pageUrl, inLanguage: lang, isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID } },
    ],
  };
}
