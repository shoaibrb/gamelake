import { getAccount } from "./account";

/** What a contribution can be. Shared by the forms, the API (functions/api/[[path]].ts) and the admin tab. */
export const CONTRIBUTION_KINDS = ["translation", "bug", "game_idea", "idea", "correction"] as const;
export type ContributionKind = (typeof CONTRIBUTION_KINDS)[number];

/** Limits shared with the API. */
export const CONTRIBUTE_MAX = { text: 1200, short: 160, line: 600, email: 254 };

export type SendResult = { ok: true } | { ok: false; reason: "slow" | "field" | "offline"; field?: string };

/**
 * POST /api/contributions. Sends the sign-in token when there is one, so the server can link the
 * contribution to the account (for the Thank-you wall); guests and signed-out visitors send it anonymously.
 */
export async function sendContribution(body: Record<string, unknown>): Promise<SendResult> {
  const headers: Record<string, string> = { "content-type": "application/json" };
  const acc = getAccount();
  if (acc) headers.authorization = `Bearer ${acc.token}`;
  try {
    const res = await fetch("/api/contributions", { method: "POST", headers, body: JSON.stringify(body) });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; field?: string } | null;
    if (res.ok && data?.ok) return { ok: true };
    if (res.status === 429) return { ok: false, reason: "slow" };
    if (data?.field) return { ok: false, reason: "field", field: data.field };
    return { ok: false, reason: "offline" };
  } catch {
    return { ok: false, reason: "offline" };
  }
}
