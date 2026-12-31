// An article's ID is permanent. Its section can change as the journal evolves.
export const sections = ["philosophy", "nature", "tech", "society", "games"] as const;
export type Category = (typeof sections)[number];

export const categoryIcons: Record<Category, string> = {
  philosophy: "◎",
  nature: "❧",
  tech: "⌘",
  society: "⚖︎",
  games: "◈",
};

export const topics = ["ai", "math", "engineering"] as const;
export type Topic = (typeof topics)[number];

export function noteSection(id: string): {category: Category; topics?: Topic[]} {
  switch (id) {
    case "hn-002": return { category: "society" };
    case "hn-005": return { category: "nature" };
    case "hn-008": return { category: "tech", topics: ["ai", "math"] };
    default: return { category: "philosophy" };
  }
}

export function selection(params: URLSearchParams) {
  const key = params.get("section");
  // Keep the old ML label useful as a shortcut to its new home.
  if (key === "ml") return { category: "tech", topic: "ai" } as const;
  const category = sections.find(s => s === key) ?? "all" as const;
  const topic = category === "tech"
    ? topics.find(t => t === params.get("topic"))
    : undefined;
  return { category, topic };
}
