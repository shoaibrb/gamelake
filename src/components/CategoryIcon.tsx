import type { Category } from "@/lib/games";

export const catColors: Record<Category, string> = {
  puzzle: "var(--splash)",
  word: "var(--ripple)",
  board: "#FFC93C",
  cards: "#FF8FB1",
  arcade: "var(--buoy)",
  io: "#7be0a8",
  idle: "#ffb54a",
  couples: "#ffb8c9",
};

export function CategoryIcon({ category }: { category: Category }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (category === "couples")
    return (
      <svg {...common}>
        <path d="M12 20s-7-4.4-9-8.6C1.5 8.3 3.4 5 6.6 5c2 0 3.5 1.1 4.4 2.6C12 6.1 13.4 5 15.4 5c3.2 0 5.1 3.3 3.6 6.4C17 15.6 12 20 12 20z" />
      </svg>
    );
  if (category === "io")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <circle cx="5" cy="6" r="1.6" />
        <circle cx="19" cy="7" r="1.6" />
        <circle cx="6" cy="18" r="1.6" />
        <circle cx="18" cy="18" r="1.6" />
      </svg>
    );
  if (category === "idle")
    return (
      <svg {...common}>
        <path d="M7 3 H17 M7 21 H17 M8 3 C8 8 16 9 16 12 S8 16 8 21 M16 3 C16 8 8 9 8 12 S16 16 16 21" />
      </svg>
    );
  if (category === "puzzle")
    return (
      <svg {...common}>
        <path d="M5 8 H9 a2.5 2.5 0 1 1 5 0 H18 V12 a2.5 2.5 0 1 1 0 5 V20 H5 Z" />
      </svg>
    );
  if (category === "word")
    return (
      <svg {...common}>
        <path d="M3 18 L8 6 L13 18 M5 14 H11 M16 10 h3 a2 2 0 0 1 2 2 v6 h-3 a2 2 0 0 1 0 -4 h3" />
      </svg>
    );
  if (category === "cards")
    return (
      <svg {...common}>
        <rect x="3" y="6" width="11" height="15" rx="2" transform="rotate(-10 8 13)" />
        <rect x="10" y="4" width="11" height="15" rx="2" />
      </svg>
    );
  if (category === "board")
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 12 H20 M12 4 V20" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="3" y="14" width="18" height="6" rx="2" />
      <path d="M12 14 V8" />
      <circle cx="12" cy="6" r="2.5" fill="currentColor" />
    </svg>
  );
}

