"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// the framed avatar (and its art) loads only for someone wearing one, so the header stays light for everyone else
const FramedAvatar = dynamic(() => import("./Flair").then((m) => m.FramedAvatar), { ssr: false });

/** The header's "Me" icon: your own avatar in its frame once you wear one, a plain person icon otherwise (and for guests). */
export function HeaderMe({ className }: { className?: string }) {
  const [look, setLook] = useState<{ name: string; avatar: string; frame: string } | null>(null);
  useEffect(() => {
    try {
      const eq = (JSON.parse(localStorage.getItem("gl-profile") ?? "null") as { eq?: { avatar?: string; frame?: string } } | null)?.eq;
      const name = (JSON.parse(localStorage.getItem("gl-account") ?? "null") as { user?: { name?: string } } | null)?.user?.name ?? "";
      const avatar = eq?.avatar ?? "letter";
      const frame = eq?.frame ?? "none";
      if (avatar !== "letter" || frame !== "none") setLook({ name: name || "?", avatar, frame });
    } catch {
      /* no profile yet */
    }
  }, []);
  if (look)
    return (
      <span className={className} aria-hidden="true">
        <FramedAvatar name={look.name} avatar={look.avatar} frame={look.frame} size="sm" />
      </span>
    );
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="10" r="3.2" />
      <path d="M6.5 18.2c1.3-2.3 3.2-3.4 5.5-3.4s4.2 1.1 5.5 3.4" />
    </svg>
  );
}
