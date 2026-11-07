import r from "./results.module.css";

export type ResultBox = {
  /** Whose box: "Player 1", "You", a name. */
  name: string;
  /** What they answered. */
  answer: string;
  /** "Guess for Player 2" / "Guess for you". */
  guessLabel: string;
  /** What they thought the other one answered. */
  guess: string;
  ok: boolean;
};

/**
 * After both have answered and guessed: one box per player with their own answer and their guess for the other,
 * so it is clear at a glance who said what and who read whom right.
 */
export function GuessResults({ boxes, answerLabel, spot, miss }: { boxes: ResultBox[]; answerLabel: string; spot: string; miss: string }) {
  return (
    <div className={r.results}>
      {boxes.map((b, k) => (
        <div key={k} className={`${r.box} ${b.ok ? r.ok : r.no}`}>
          <b className={r.name}>{b.name}</b>
          <div className={r.row}>
            <small>{answerLabel}</small>
            <span>{b.answer}</span>
          </div>
          <div className={r.row}>
            <small>{b.guessLabel}</small>
            <span>
              {b.guess}
              <i className={r.mark} aria-hidden="true">
                {b.ok ? "✓" : "✗"}
              </i>
            </span>
          </div>
          <em className={r.verdict}>{b.ok ? spot : miss}</em>
        </div>
      ))}
    </div>
  );
}
