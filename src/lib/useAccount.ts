"use client";

import { useCallback, useEffect, useState } from "react";
import { ACCOUNT_EVENT, ensureSession, getAccount, refreshMe, type AccountUser } from "./account";

/** The signed-in player (a guest has an account too, just without a username). `online` is false when accounts are down. */
export function useAccount() {
  const [user, setUser] = useState<AccountUser | null>(null);
  const [online, setOnline] = useState<boolean | null>(null);

  const sync = useCallback(async () => {
    const acc = getAccount() ?? (await ensureSession());
    if (!acc) {
      setOnline(false);
      return;
    }
    setOnline(true);
    setUser(acc.user);
    try {
      const u = await refreshMe();
      if (u) setUser(u);
    } catch {
      /* keep what we have */
    }
  }, []);

  useEffect(() => {
    void sync();
    const onAcc = () => setUser(getAccount()?.user ?? null);
    window.addEventListener(ACCOUNT_EVENT, onAcc);
    return () => window.removeEventListener(ACCOUNT_EVENT, onAcc);
  }, [sync]);

  return { user, online, sync };
}

const LATER = "gl-signup-later";

/**
 * Guests get the sign-up sheet when they open Me or the Leaderboard (accounts are what put people on the boards).
 * "Not now" keeps it closed until the next visit (this browser tab's session).
 */
export function useSignupPrompt(user: AccountUser | null, online: boolean | null) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!online || !user || user.claimed) return;
    try {
      if (sessionStorage.getItem(LATER)) return;
    } catch {
      /* no storage: ask anyway */
    }
    const t = setTimeout(() => setOpen(true), 500);
    return () => clearTimeout(t);
  }, [user, online]);
  const later = useCallback(() => {
    try {
      sessionStorage.setItem(LATER, "1");
    } catch {
      /* fine */
    }
    setOpen(false);
  }, []);
  return { open, show: () => setOpen(true), later, close: () => setOpen(false) };
}
