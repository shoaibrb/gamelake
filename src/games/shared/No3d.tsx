"use client";
import type { Locale } from "@/lib/i18n";
import { NO3D } from "./no3d";

/** Covers a 3D game's canvas when WebGL couldn't start: says why and offers a reload (which frees the tab's old contexts). */
export function No3d({ locale }: { locale: Locale }) {
  const t = NO3D[locale] ?? NO3D.en;
  return (
    <div
      role="alert"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 30,
        display: "grid",
        placeContent: "center",
        justifyItems: "center",
        gap: 14,
        padding: 24,
        textAlign: "center",
        color: "#fff",
        background: "rgba(8, 12, 20, 0.92)",
      }}
    >
      <p style={{ margin: 0, maxWidth: 420, lineHeight: 1.45 }}>{t.line}</p>
      <button
        type="button"
        onClick={() => location.reload()}
        style={{ font: "inherit", fontWeight: 700, padding: "10px 22px", borderRadius: 999, border: 0, background: "#fff", color: "#0d1420", cursor: "pointer" }}
      >
        {t.reload}
      </button>
    </div>
  );
}
