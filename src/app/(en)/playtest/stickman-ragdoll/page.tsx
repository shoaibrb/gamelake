import type { Metadata } from "next";
import { StickRagdollPlaytest } from "@/games/stickragdoll/Playtest";

export const metadata: Metadata = {
  title: "Stickman Ragdoll (playtest)",
  robots: { index: false, follow: false },
};

export default function StickRagdollPlaytestPage() {
  return <StickRagdollPlaytest />;
}
