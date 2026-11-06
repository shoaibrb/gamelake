import type { Category } from "@/lib/games";

export const catColors: Record<Category, string> = {
  puzzle: "var(--splash)",
  word: "var(--ripple)",
  board: "#FFC93C",
  cards: "#FF8FB1",
  arcade: "var(--buoy)",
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

