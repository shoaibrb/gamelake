"use client";

import { useSwipeDown } from "@/lib/useSwipeDown";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./LogoMark";
import s from "./site.module.css";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

let deferred: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e as BeforeInstallPromptEvent;
    listeners.forEach((l) => l());
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    listeners.forEach((l) => l());
  });
}

function isStandalone() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function isIOS() {
  if (typeof navigator === "undefined") return false;
  return (
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

/** Registers the service worker once per page load. */
export function ServiceWorker() {
  useEffect(() => {
    if ("serviceWorker" in navigator && location.hostname !== "localhost") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}

export type InstallStrings = {
  title: string;
  body: string;
  button: string;
  iosTitle: string;
  iosSteps: [string, string, string];
  close: string;
  installed: string;
};

/**
 * "Add to home screen" card. Android/desktop Chrome: triggers the native prompt.
 * iOS: shows the Share → Add to Home Screen steps. Hidden once installed or
 * after the user dismisses it (remembered for 14 days).
 */
export function InstallCard({
  t,
  compact,
}: {
  t: InstallStrings;
  compact?: boolean;
}) {
  const [canPrompt, setCanPrompt] = useState(false);
  const [ios, setIos] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [showIos, setShowIos] = useState(false);

  useEffect(() => {
    const refresh = () => setCanPrompt(!!deferred);
    refresh();
    listeners.add(refresh);
    setIos(isIOS());
    let dismissed = false;
    try {
      const until = Number(localStorage.getItem("gl-install-dismissed") || 0);
      dismissed = until > Date.now();
    } catch {
      /* storage unavailable */
    }
    setHidden(isStandalone() || dismissed);
    return () => {
      listeners.delete(refresh);
    };
  }, []);

  if (hidden) return null;
  // Browsers that neither fire the prompt nor are iOS (e.g. Firefox Android) get nothing rather than a dead button.
  if (!canPrompt && !ios) return null;

  const dismiss = () => {
    setHidden(true);
    try {
      localStorage.setItem(
        "gl-install-dismissed",
        String(Date.now() + 14 * 86400000),
      );
    } catch {
      /* storage unavailable */
    }
  };

  const install = async () => {
    if (deferred) {
      await deferred.prompt();
      const { outcome } = await deferred.userChoice;
      if (outcome === "accepted") setHidden(true);
      deferred = null;
      setCanPrompt(false);
    } else if (ios) {
      setShowIos(true);
    }
  };

  if (compact) {
    return (
      <>
        <button type="button" className={s.installBtn} onClick={install} aria-label={t.button} title={t.button}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 4 V15 M7 10 L12 15 L17 10 M5 20 H19" />
          </svg>
        </button>
        {showIos && <IosSheet t={t} onClose={() => setShowIos(false)} />}
      </>
    );
  }

  return (
    <div className={s.installCard}>
      <LogoMark size={44} />
      <span className={s.installText}>
        <strong>{t.title}</strong> {t.body}
      </span>
      <button type="button" className={s.installAdd} onClick={install}>
        {t.button}
      </button>
      <button
        type="button"
        className={s.installClose}
        aria-label={t.close}
        onClick={dismiss}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 6 L18 18 M18 6 L6 18" />
        </svg>
      </button>
      {showIos && <IosSheet t={t} onClose={() => setShowIos(false)} />}
    </div>
  );
}

function IosSheet({ t, onClose }: { t: InstallStrings; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  useSwipeDown(box, onClose);
  return (
    <div className={s.sheetBackdrop} onClick={onClose}>
      <div
        ref={box}
        className={s.sheet}
        role="dialog"
        aria-label={t.iosTitle}
        onClick={(e) => e.stopPropagation()}
      >
        <LogoMark size={56} />
        <h2 className={s.sheetTitle}>{t.iosTitle}</h2>
        <ol className={s.sheetSteps}>
          <li>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3 V14 M8 7 L12 3 L16 7 M5 11 V20 H19 V11" />
            </svg>
            {t.iosSteps[0]}
          </li>
          <li>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="16" height="16" rx="4" />
              <path d="M12 8 V16 M8 12 H16" />
            </svg>
            {t.iosSteps[1]}
          </li>
          <li>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12 L10 17 L19 7" />
            </svg>
            {t.iosSteps[2]}
          </li>
        </ol>
        <button type="button" className={s.installAdd} onClick={onClose}>
          {t.close}
        </button>
      </div>
    </div>
  );
}
