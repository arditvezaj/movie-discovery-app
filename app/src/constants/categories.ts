export const categories = [
  { name: "Popular", path: "popular" },
  { name: "Now playing", path: "now_playing" },
  { name: "Top rated", path: "top_rated" },
  { name: "Upcoming", path: "upcoming" },
] as const;

export type CategoryPath = (typeof categories)[number]["path"];

export const categoryName = (path: CategoryPath) =>
  categories.find((category) => category.path === path)!.name;
