"use client";

import { useState } from "react";
import { supportMe as changeSupport } from "@/lib/account";
import type { Locale } from "@/lib/i18n";
import { supportMe } from "@/lib/supportMe";
import { useSupport } from "@/lib/useSupport";
import m from "./me.module.css";

/** Me › Settings › Supporter: name on the supporters wall and unlinking Patreon. Only for someone who linked Patreon,
 *  and only while the program is on (Admin › Supporters). */
export function SupporterSettings({ locale }: { locale: Locale }) {
  const t = supportMe[locale];
  const { pieces, me } = useSupport();
  const [busy, setBusy] = useState(false);
  if (!pieces || !me) return null;
  const change = async (c: { wall: boolean } | { unlink: true }) => {
    setBusy(true);
    await changeSupport(c).catch(() => {});
    setBusy(false);
  };
  return (
    <div className={m.group}>
      <h3 className={m.groupTitle}>{t.settingsTitle}</h3>
      {pieces.wall && (
        <div className={m.li}>
          <span className={m.liText}>{t.showOnWall}</span>
          <button
            type="button"
            role="switch"
            aria-checked={me.wall}
            aria-label={t.showOnWall}
            className={m.switch}
            disabled={busy}
            onClick={() => void change({ wall: !me.wall })}
          >
            <span />
          </button>
        </div>
      )}
      <div className={m.inlineRow}>
        <button type="button" className={m.btnGhost} disabled={busy} onClick={() => window.confirm(t.unlinkSure) && void change({ unlink: true })}>
          {t.unlink}
        </button>
      </div>
    </div>
  );
}
