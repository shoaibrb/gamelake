import { TwoPlayerGamesView, twoMetadata } from "@/components/TwoPlayerGamesView";

export const metadata = twoMetadata("en");

export default function Page() {
  return <TwoPlayerGamesView locale="en" />;
}
