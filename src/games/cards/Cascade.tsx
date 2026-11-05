/**
 * Celebrate a solitaire or card-table win: the game's own fireworks and cheer, then the end card.
 */
export function celebrate(o: { cheer: () => void; lake: () => void; show: () => void }) {
  setTimeout(() => {
    o.cheer();
    o.lake();
  }, 250);
  setTimeout(o.show, 1300);
}
