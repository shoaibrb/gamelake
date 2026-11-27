import { getAccount } from "./account";

/** Longest report text, shared with the API (functions/api/[[path]].ts). */
export const REPORT_MAX = 1200;

export type SendResult = { ok: true } | { ok: false; reason: "slow" | "field" | "offline"; field?: string };

/**
 * POST /api/reports: a "Report a problem" from a game page. Sends the sign-in token when there is one, so staff can
 * see whose report it is; guests send it anonymously.
 */
export async function sendReport(body: Record<string, unknown>): Promise<SendResult> {
  const headers: Record<string, string> = { "content-type": "application/json" };
  const acc = getAccount();
  if (acc) headers.authorization = `Bearer ${acc.token}`;
  try {
    const res = await fetch("/api/reports", { method: "POST", headers, body: JSON.stringify(body) });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; field?: string } | null;
    if (res.ok && data?.ok) return { ok: true };
    if (res.status === 429) return { ok: false, reason: "slow" };
    if (data?.field) return { ok: false, reason: "field", field: data.field };
    return { ok: false, reason: "offline" };
  } catch {
    return { ok: false, reason: "offline" };
  }
}
