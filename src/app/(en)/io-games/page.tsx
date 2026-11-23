import { IoGamesView, ioMetadata } from "@/components/IoGamesView";

export const metadata = ioMetadata("en");

export default function Page() {
  return <IoGamesView locale="en" />;
}
