"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import type { SignUpSheetBody } from "./auth/SignUpPanel";

/**
 * The sign-up sheet and form (Google, Discord, a username, "Forgot password?"): the code loads only when one opens, so game
 * pages that can show the sheet (table chat, end cards) don't carry it in their first scripts.
 */
const Body = dynamic(() => import("./auth/SignUpPanel").then((x) => x.SignUpSheetBody), { ssr: false });
export const SignUpForm = dynamic(() => import("./auth/SignUpPanel").then((x) => x.SignUpForm), { ssr: false });

export function SignUpSheet(props: ComponentProps<typeof SignUpSheetBody>) {
  return props.open ? <Body {...props} /> : null;
}
