/**
 * Where a visit came from, as the admin shows it: a channel (Search, AI assistants, Social …) and the precise source
 * (Google, ChatGPT, reddit.com …). The stored value comes from src/lib/visit.ts `source()`:
 *   "direct" (the browser passed no referrer: typed, bookmarks, and most chat and email apps), "app" (GameLake's Android
 *   app), "shared" (a table link or invite), "utm:<source>|<medium>|<campaign>" (a tagged link; older rows hold only the
 *   source), "ref:<host>" (the linking site) or "ref:android:<package>" (the Android app that opened the link).
 */
import { games } from "@/lib/games";

export type Channel = "Search" | "AI assistants" | "Social" | "Chat and email apps" | "Shared links and invites" | "Android app" | "Campaigns" | "Other websites" | "Direct / apps (no link info)";
export const CHANNELS: Channel[] = ["Search", "AI assistants", "Social", "Chat and email apps", "Shared links and invites", "Android app", "Campaigns", "Other websites", "Direct / apps (no link info)"];
export const CHANNEL_COLOR: Record<Channel, string> = {
  Search: "#2bd4c0",
  "AI assistants": "#b69cff",
  Social: "#ff8fb3",
  "Chat and email apps": "#7ee2a8",
  "Shared links and invites": "#c8f53b",
  "Android app": "#ffc76b",
  Campaigns: "#ff9a6e",
  "Other websites": "#6fb7ff",
  "Direct / apps (no link info)": "#3b5878",
};

/** Sites and apps by their host, Android package or campaign tag. */
const KNOWN: [RegExp, Channel, string][] = [
  [/(^|\.)bing\.com$/, "Search", "Bing"],
  [/duckduckgo\.com$|^com\.duckduckgo/, "Search", "DuckDuckGo"],
  [/(^|\.)yahoo\.[a-z.]+$/, "Search", "Yahoo"],
  [/(^|\.)yandex\.[a-z.]+$|^ya\.ru$/, "Search", "Yandex"],
  [/ecosia\.org$/, "Search", "Ecosia"],
  [/(^|\.)baidu\.com$/, "Search", "Baidu"],
  [/(^|\.)naver\.com$/, "Search", "Naver"],
  [/(^|\.)seznam\.cz$/, "Search", "Seznam"],
  [/(^|\.)qwant\.com$/, "Search", "Qwant"],
  [/(^|\.)brave\.com$|search\.brave/, "Search", "Brave Search"],
  [/startpage\.com$/, "Search", "Startpage"],
  [/(^|\.)aol\.com$/, "Search", "AOL"],
  [/(chatgpt\.com|chat\.openai\.com|openai\.com)$|^com\.openai\.chatgpt$/, "AI assistants", "ChatGPT"],
  [/perplexity\.ai$|^ai\.perplexity/, "AI assistants", "Perplexity"],
  [/gemini\.google\.com$|bard\.google\.com$/, "AI assistants", "Gemini"],
  [/copilot\.microsoft\.com$|^com\.microsoft\.copilot/, "AI assistants", "Copilot"],
  [/claude\.ai$/, "AI assistants", "Claude"],
  [/(^|\.)you\.com$/, "AI assistants", "You.com"],
  [/chat\.deepseek\.com$|deepseek\.com$/, "AI assistants", "DeepSeek"],
  [/(^|\.)phind\.com$/, "AI assistants", "Phind"],
  [/(^|\.)reddit\.com$|^com\.reddit/, "Social", "Reddit"],
  [/(^|\.)(t\.co|x\.com|twitter\.com)$|^com\.twitter/, "Social", "X (Twitter)"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$|^com\.facebook\.katana$/, "Social", "Facebook"],
  [/(^|\.)instagram\.com$|^com\.instagram/, "Social", "Instagram"],
  [/(^|\.)pinterest\.[a-z.]+$|^pin\.it$|^com\.pinterest/, "Social", "Pinterest"],
  [/(^|\.)(youtube\.com|youtu\.be)$|^com\.google\.android\.youtube$/, "Social", "YouTube"],
  [/(^|\.)tiktok\.com$|musically|^com\.zhiliaoapp/, "Social", "TikTok"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$|^com\.linkedin/, "Social", "LinkedIn"],
  [/(^|\.)threads\.net$/, "Social", "Threads"],
  [/(^|\.)bsky\.app$/, "Social", "Bluesky"],
  [/(^|\.)snapchat\.com$|^com\.snapchat/, "Social", "Snapchat"],
  [/(^|\.)tumblr\.com$/, "Social", "Tumblr"],
  [/(^|\.)quora\.com$/, "Social", "Quora"],
  [/(^|\.)twitch\.tv$/, "Social", "Twitch"],
  [/(^|\.)vk\.com$/, "Social", "VK"],
  [/(^|\.)(discord\.com|discordapp\.com|discord\.gg)$|^com\.discord$/, "Chat and email apps", "Discord"],
  [/(^|\.)(whatsapp\.com|wa\.me)$|^com\.whatsapp/, "Chat and email apps", "WhatsApp"],
  [/(^|\.)(telegram\.org|t\.me)$|^org\.telegram/, "Chat and email apps", "Telegram"],
  [/^com\.facebook\.orca$|messenger\.com$/, "Chat and email apps", "Messenger"],
  [/^com\.google\.android\.gm$|mail\.google\.com$/, "Chat and email apps", "Gmail"],
  [/outlook\.(live|office)\.com$|^com\.microsoft\.office\.outlook$/, "Chat and email apps", "Outlook"],
  [/mail\.yahoo\.com$|^com\.yahoo\.mobile\.client\.android\.mail$/, "Chat and email apps", "Yahoo Mail"],
  [/^com\.slack$|slack\.com$/, "Chat and email apps", "Slack"],
  [/^jp\.naver\.line|line\.me$/, "Chat and email apps", "LINE"],
  [/^com\.google\.android\.apps\.messaging$/, "Chat and email apps", "Messages (SMS)"],
  [/^org\.thoughtcrime\.securesms$|signal\.org$/, "Chat and email apps", "Signal"],
  [/^com\.viber|viber\.com$/, "Chat and email apps", "Viber"],
  [/^news\.google\.|^com\.google\.android\.apps\.magazines$/, "Social", "Google News"],
  [/^(docs|drive|sites|classroom)\.google\.com$|^com\.google\.android\.apps\.(docs|classroom)/, "Other websites", "Google Docs, Drive, Classroom"],
  // last: every other google.* is the search page
  [/(^|\.)google\.(com|[a-z]{2,3})(\.[a-z]{2})?$|^com\.google\.android\.googlequicksearchbox$/, "Search", "Google"],
];

export type SourceInfo = { channel: Channel; name: string; detail: string };

export function classify(src: string): SourceInfo {
  if (!src || src === "direct") return { channel: "Direct / apps (no link info)", name: "No link info", detail: "Typed, bookmarks, and apps that hide where links come from" };
  if (src === "app") return { channel: "Android app", name: "GameLake app", detail: "" };
  if (src === "shared") return { channel: "Shared links and invites", name: "Table links and invites", detail: "/t/ links and ?table= invites" };
  if (src.startsWith("utm:")) {
    const [source = "", medium = "", campaign = ""] = src.slice(4).split("|");
    const tag = [medium && `medium ${medium}`, campaign && `campaign ${campaign}`].filter(Boolean).join(" · ");
    const k = known(source.toLowerCase());
    // ChatGPT and others tag the links they show; those are the AI's own tags, not a campaign of ours
    if (k) return { channel: k[1], name: k[2], detail: `${source} · tagged link${tag ? ` · ${tag}` : ""}` };
    return { channel: "Campaigns", name: source || "untagged", detail: tag };
  }
  const host = src.replace(/^ref:/, "");
  if (host.startsWith("android:")) {
    const pkg = host.slice(8);
    const k = known(pkg);
    return k ? { channel: k[1], name: k[2], detail: `Android app ${pkg}` } : { channel: "Other websites", name: pkg, detail: `Android app ${pkg}` };
  }
  const k = known(host);
  if (k) return { channel: k[1], name: k[2], detail: host };
  return { channel: "Other websites", name: host || "Other", detail: "" };
}
const known = (x: string) => KNOWN.find(([re]) => re.test(x));

/** "Typed or bookmarked" kept for older wording: the precise source name. */
export const sourceName = (src: string) => classify(src).name;

const bySlug = new Map<string, string>();
for (const g of games) for (const s of Object.values(g.slug)) bySlug.set(s, g.name.en);
/** A landing path in words: the game it opens, Home, or the path itself. */
export function pageName(path: string) {
  if (!path || path === "/") return "Home";
  const parts = path.split("/").filter(Boolean);
  if (parts.length === 1 && parts[0].length === 2) return `Home (${parts[0]})`;
  const last = parts[parts.length - 1];
  const game = bySlug.get(last);
  return game ? `${game}${parts[0]?.length === 2 ? ` (${parts[0]})` : ""}` : path;
}
