import { QuizGamesView, quizMetadata } from "@/components/QuizGamesView";

export const metadata = quizMetadata("en");

export default function Page() {
  return <QuizGamesView locale="en" />;
}
