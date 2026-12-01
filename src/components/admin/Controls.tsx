"use client";

/**
 * The admin's shared controls (approved design "GameLake admin redesign", board 6): a switch for on/off settings and
 * a drop box for pictures. Dropdowns, inputs and filters are styled in admin.module.css, so plain elements match.
 */
import { useId, useState, type ReactNode } from "react";
import s from "../admin.module.css";

export function Switch({ on, onChange, label, disabled }: { on: boolean; onChange: (on: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={s.switch} disabled={disabled} onClick={() => onChange(!on)}>
      <span />
    </button>
  );
}

/** A setting with a title, a line under it and a switch on the right. */
export function SwitchRow({ title, hint, on, onChange, disabled, thumb }: { title: string; hint?: ReactNode; on: boolean; onChange: (on: boolean) => void; disabled?: boolean; thumb?: string }) {
  return (
    <div className={s.switchRow}>
      {thumb && (
        <span className={s.thumb} aria-hidden="true">
          {thumb}
        </span>
      )}
      <span>
        <b>{title}</b>
        {hint && <small>{hint}</small>}
      </span>
      <Switch on={on} onChange={onChange} label={title} disabled={disabled} />
    </div>
  );
}

const UP = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--a-ink2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
  </svg>
);

/** "Drop a picture or choose one": a dashed box with a preview of the chosen picture. */
export function Drop({ title = "Drop a picture or choose one", hint = "PNG, JPG or WebP", preview, onFile, accept = "image/png,image/jpeg,image/webp", big }: {
  big?: boolean;
  title?: string;
  hint?: string;
  preview?: string | null;
  onFile: (f: File) => void;
  accept?: string;
}) {
  const id = useId();
  const [over, setOver] = useState(false);
  return (
    <label
      htmlFor={id}
      className={s.drop}
      data-over={over}
      data-big={big || undefined}
      data-pic={(big && !!preview) || undefined}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const f = e.dataTransfer.files?.[0];
        if (f) onFile(f);
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- a local preview (object URL) */}
      <span className={s.dropIcon}>{preview ? <img src={preview} alt="" /> : UP}</span>
      <span>
        <b>{title}</b>
        <small>{hint}</small>
      </span>
      <input
        id={id}
        type="file"
        accept={accept}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = "";
        }}
      />
    </label>
  );
}
