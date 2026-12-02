"use client";

import { useCallback, useEffect, useState } from "react";
import { ApiError, api } from "@/lib/account";
import x from "./seo.module.css";
import s from "../admin.module.css";

/**
 * Admin › Search indexing (perm "seo"): the index plan after Google's November 2026 core update (src/lib/indexPlan.ts,
 * server/indexWatch.ts). What is held back, the daily check that says when the next step is due (Google search visits against
 * the week before the drop), and one button to release it; the site then rebuilds by itself.
 */
type Step = { id: string; kind: "guides" | "language"; label: string; locale: string | null; paths: string[] };
type Check = { label: string; ok: boolean; detail: string };
type Data = {
  plan: { made: string; merged: { from: string; to: string }[]; noindex: Record<string, number>; steps: Step[] };
  state: { steps: string[]; at: Record<string, number>; by: Record<string, string>; told: Record<string, number>; notify: string; checked?: { day: string; ok: boolean; why: string } };
  check: { today: string; baseline: number; last7: number; prev7: number; share: number; next: { id: string; label: string; count: number } | null; due: boolean; why: string; checks: Check[]; series: { day: string; n: number }[] };
  rebuild: { wanted: number; why: string; by: string; started?: number; error?: string } | null;
};

const when = (t: number) => new Date(t * 1000).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const ERR: Record<string, string> = { already: "That step is already released.", not_released: "That step isn't released.", bad_email: "That email address doesn't look right." };
const errText = (e: unknown) => (e instanceof ApiError && ERR[e.code]) || "Couldn't save. Check your connection.";

/** Google visits a day as bars, the baseline as a dashed line. */
function Chart({ series, baseline }: { series: { day: string; n: number }[]; baseline: number }) {
  if (!series.length) return null;
  if (!baseline && series.every((p) => !p.n)) return <p className={x.noData}>No Google search visits counted from {series[0].day} to {series.at(-1)!.day}.</p>;
  const W = 720;
  const H = 160;
  const max = Math.max(baseline, ...series.map((p) => p.n), 1);
  const bw = W / series.length;
  const y = (n: number) => H - 18 - (n / max) * (H - 30);
  return (
    <>
      <svg className={x.chart} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`Google search visits a day, ${series[0].day} to ${series.at(-1)!.day}`}>
        {series.map((p, i) => (
          <rect key={p.day} x={i * bw + bw * 0.15} y={y(p.n)} width={bw * 0.7} height={H - 18 - y(p.n)} rx={Math.min(3, bw * 0.2)} fill="var(--a-teal)">
            <title>{`${p.day}: ${p.n}`}</title>
          </rect>
        ))}
        <line x1="0" x2={W} y1={y(baseline)} y2={y(baseline)} stroke="var(--a-acc)" strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
        <text x="4" y={H - 4} fill="var(--a-muted)" fontSize="12">
          {series[0].day}
        </text>
        <text x={W - 4} y={H - 4} fill="var(--a-muted)" fontSize="12" textAnchor="end">
          {series.at(-1)!.day}
        </text>
      </svg>
      <p className={x.legend}>
        <span>
          <i />
          Google search visits a day (real people)
        </span>
        <span>
          <i data-k="base" />
          Before the drop: {baseline} a day
        </span>
      </p>
    </>
  );
}

function StepRow({ step, n, done, next, at, by, busy, onRelease, onUndo }: { step: Step; n: number; done: boolean; next: boolean; at?: number; by?: string; busy: boolean; onRelease: () => void; onUndo: () => void }) {
  const [open, setOpen] = useState(false);
  const shown = open ? step.paths : [];
  return (
    <li className={x.step} data-done={done || undefined} data-next={next || undefined}>
      <div className={x.stepHead}>
        <span className={x.num}>{done ? "✓" : n}</span>
        <div>
          <p className={x.stepName}>{step.label}</p>
          <p className={x.stepInfo}>
            {step.paths.length} pages{done ? ` · released ${at ? when(at) : ""}${by ? ` by ${by}` : ""}` : ""}
          </p>
        </div>
        <span className={x.stTag} data-st={done ? "done" : next ? "next" : "held"}>
          {done ? "Released" : next ? "Next to come back" : "Held"}
        </span>
        <div className={x.stepBtns}>
          <button type="button" className={s.btnGhost} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
            {open ? "Hide pages" : "Show pages"}
          </button>
          {done ? (
            <button type="button" className={s.btnDanger} disabled={busy} onClick={onUndo}>
              Hold again
            </button>
          ) : (
            next && (
              <button type="button" className={s.btnGhost} disabled={busy} onClick={onRelease}>
                Release now
              </button>
            )
          )}
        </div>
      </div>
      {open && (
        <ul className={x.paths}>
          {shown.map((p) => (
            <li key={p}>
              <a href={p} target="_blank" rel="noopener">
                {p}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function IndexingPanel() {
  const [d, setD] = useState<Data | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [email, setEmail] = useState("");
  const [showMerged, setShowMerged] = useState(false);

  const load = useCallback(() => {
    api<Data>("admin/indexing")
      .then((r) => {
        setD(r);
        setEmail(r.state.notify);
      })
      .catch(() => setErr("Couldn't load the plan."));
  }, []);
  useEffect(load, [load]);

  const act = (path: string, body: unknown, done: string, method = "POST") => {
    setBusy(true);
    setMsg("");
    setErr("");
    api(path, { method, body })
      .then(() => {
        setMsg(done);
        load();
      })
      .catch((e) => setErr(errText(e)))
      .finally(() => setBusy(false));
  };
  const release = (step: Step, due: boolean) => {
    if (!due && !window.confirm(`The checks don't say it's time yet. Release "${step.label}" anyway?`)) return;
    act("admin/indexing/release", { step: step.id }, `Released "${step.label}". The site rebuilds within about 20 minutes, then the pages are back in the sitemap.`);
  };
  const undo = (step: Step) => {
    if (!window.confirm(`Hold "${step.label}" again? Its pages go back to noindex with the next build.`)) return;
    act("admin/indexing/undo", { step: step.id }, `"${step.label}" is held again from the next build.`);
  };

  if (!d) return <div className={s.card}>{err ? <p className={x.err}>{err}</p> : <p className={s.muted}>Loading…</p>}</div>;
  const { plan, state, check, rebuild } = d;
  const nextStep = plan.steps.find((p) => !state.steps.includes(p.id)) ?? null;
  const held = plan.steps.filter((p) => !state.steps.includes(p.id)).reduce((n, p) => n + p.paths.length, 0);
  const permanent = Object.values(plan.noindex).reduce((a, b) => a + b, 0);

  return (
    <div className={x.page}>
      <section className={s.card}>
        <div className={x.status}>
          <div>
            <p className={x.state} data-due={check.due || undefined} data-done={!nextStep || undefined}>
              {!nextStep ? "Plan finished" : check.due ? "Time to release" : "Waiting"}
            </p>
            <h2 className={x.headline}>{check.why}</h2>
            <p className={x.sub}>
              {nextStep
                ? `Next: ${nextStep.label} (${nextStep.paths.length} pages). The site checks this every day and emails ${state.notify} when it's time.`
                : "Every held page is back in search."}
            </p>
          </div>
          {nextStep && (
            <div className={x.actions}>
              <button type="button" className={check.due ? s.btn : s.btnGhost} disabled={busy} onClick={() => release(nextStep, check.due)}>
                {check.due ? `Release ${nextStep.label.toLowerCase()}` : "Release anyway"}
              </button>
            </div>
          )}
        </div>
        <ol className={x.stepper} aria-label={`${state.steps.length} of ${plan.steps.length} steps released`}>
          {plan.steps.map((p, i) => {
            const done = state.steps.includes(p.id);
            const next = nextStep?.id === p.id;
            return (
              <li key={p.id} data-done={done || undefined} data-next={next || undefined} title={`${p.label} · ${p.paths.length} pages`}>
                <i aria-hidden="true" />
                <span>
                  {i + 1}. {p.label.replace(/^Translated guides, /, "Guides ")}
                </span>
              </li>
            );
          })}
        </ol>
        <p className={x.stepperNote}>
          {state.steps.length} of {plan.steps.length} steps released · {held} pages held
        </p>
        {msg && <p className={x.msg}>{msg}</p>}
        {err && <p className={x.err}>{err}</p>}
      </section>

      <section className={`${s.card} ${x.strip}`} aria-label="Google search visits">
        <div>
          <b>{check.last7}</b>
          <span>Google visits a day, last 7 days</span>
        </div>
        <div>
          <b>{check.prev7}</b>
          <span>a day, the 7 before</span>
        </div>
        <div>
          <b>{check.baseline}</b>
          <span>a day before the drop</span>
        </div>
        <div>
          <b>{check.baseline ? `${Math.round(check.share * 100)}%` : "—"}</b>
          <span>of the old level</span>
        </div>
      </section>

      <div className={x.duo}>
        <section className={s.card}>
          <h2>Google search visits a day</h2>
          <p className={s.muted}>From GameLake&apos;s own visit counts: people who came from Google search, bots and the team left out.</p>
          <Chart series={check.series} baseline={check.baseline} />
        </section>

        <section className={s.card}>
          <h2>When the next step is due</h2>
          <p className={s.muted}>Every line needs a ✓ before the next step comes back by itself.</p>
          <ul className={x.checks}>
            {check.checks.map((c) => (
              <li key={c.label}>
                <span className={c.ok ? x.ok : x.no} aria-label={c.ok ? "yes" : "not yet"}>
                  {c.ok ? "✓" : "✗"}
                </span>
                <span>{c.label}</span>
                <span>{c.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className={s.card}>
        <h2>Pages held back</h2>
        <p className={s.muted}>
          {held} pages say noindex for now and are out of the sitemap. They still work for players. They come back in this order, one step a week at most, while
          Google visits keep growing.
        </p>
        <ol className={x.steps}>
          {plan.steps.map((p, i) => (
            <StepRow
              key={p.id}
              step={p}
              n={i + 1}
              done={state.steps.includes(p.id)}
              next={nextStep?.id === p.id}
              at={state.at[p.id]}
              by={state.by[p.id]}
              busy={busy}
              onRelease={() => release(p, check.due)}
              onUndo={() => undo(p)}
            />
          ))}
        </ol>
      </section>

      <div className={x.duo}>
        <section className={s.card}>
          <h2>Permanent changes</h2>
          <p className={s.muted}>These don&apos;t come back: they were decided once and stay.</p>
          <div className={x.kpis} style={{ marginTop: 12 }}>
            <div className={x.kpi}>
              <b>{plan.merged.length}</b>
              <span>guides merged (301 to a stronger page of the same game)</span>
            </div>
            <div className={x.kpi}>
              <b>{plan.noindex.offtopic ?? 0}</b>
              <span>off-topic guides kept out of search (couples, party, geography)</span>
            </div>
            <div className={x.kpi}>
              <b>{plan.noindex.utility ?? 0}</b>
              <span>translated About, Privacy, Terms and Developers pages</span>
            </div>
            <div className={x.kpi}>
              <b>{permanent + plan.merged.length}</b>
              <span>in all</span>
            </div>
          </div>
          <div className={x.actions} style={{ marginTop: 12 }}>
            <button type="button" className={s.btnGhost} onClick={() => setShowMerged((v) => !v)} aria-expanded={showMerged}>
              {showMerged ? "Hide merged guides" : "Show merged guides"}
            </button>
          </div>
          {showMerged && (
            <ul className={x.paths} style={{ paddingLeft: 0, marginTop: 12 }}>
              {plan.merged.map((m) => (
                <li key={m.from}>
                  <a href={m.to} target="_blank" rel="noopener">
                    {m.from} → {m.to}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={s.card}>
          <h2>Reminders and rebuilds</h2>
          <form
            className={x.inline}
            onSubmit={(e) => {
              e.preventDefault();
              act("admin/indexing/notify", { email }, "Saved. Reminders go there from now on.", "PUT");
            }}
          >
            <label className={x.field}>
              Email the reminder to
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={120} />
              <small>Sent from hello@gamelake.com when the next step is due, and again a week later if it&apos;s still waiting.</small>
            </label>
            <button type="submit" className={s.btnGhost} disabled={busy || email === state.notify}>
              Save
            </button>
          </form>
          <p className={s.muted} style={{ marginTop: 16 }}>
            Last daily check: {state.checked ? `${state.checked.day}: ${state.checked.why}` : "not run yet today (runs every few minutes until it has)"}.
          </p>
          <p className={s.muted}>
            Site rebuild:{" "}
            {!rebuild
              ? "none asked for yet."
              : rebuild.error === "no_token"
                ? "waiting: the tables Worker has no PAGES_TOKEN secret, so start a deploy by hand (Cloudflare › Pages › gamelake › Deployments) or push any commit."
                : rebuild.error
                  ? `failed (${rebuild.error}). Start a deploy by hand or push any commit.`
                  : rebuild.started
                    ? `started ${when(rebuild.started)} (${rebuild.why}). It takes about 5 minutes.`
                    : `asked for ${when(rebuild.wanted)} (${rebuild.why}); it starts within 15 minutes.`}
          </p>
          <p className={x.note} style={{ marginTop: 12 }}>
            The plan itself (which pages, in which order, and the rules above) lives in the code: src/data/indexing/plan.json. Released steps are kept here, and
            every build reads them.
          </p>
        </section>
      </div>
    </div>
  );
}
