import type { Metadata } from "next";
import { RooftopRushPlaytest } from "@/games/rooftoprush/Playtest";

export const metadata: Metadata = {
  title: "Rooftop Rush (playtest)",
  robots: { index: false, follow: false },
};

export default function RooftopRushPlaytestPage() {
  return <RooftopRushPlaytest />;
}
