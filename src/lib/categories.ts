export type CategoryMeta = {
  label: string;
  bg: string;
  fg: string;
  icon: string;
};

export const CATEGORY_META: Record<string, CategoryMeta> = {
  Electronics: { label: "Electronics", bg: "var(--color-pastel-blue)", fg: "#2c4a63", icon: "headphones" },
  Fashion: { label: "Fashion", bg: "var(--color-pastel-pink)", fg: "#7a3f45", icon: "shirt" },
  "Home & Kitchen": { label: "Home & Kitchen", bg: "var(--color-pastel-sand)", fg: "#6b551f", icon: "lamp" },
  Beauty: { label: "Beauty", bg: "var(--color-pastel-lilac)", fg: "#583f70", icon: "sparkles" },
  Sports: { label: "Sports", bg: "var(--color-pastel-mint)", fg: "#2f5c3e", icon: "footprints" },
  Accessories: { label: "Accessories", bg: "var(--color-pastel-clay)", fg: "#7a4a26", icon: "watch" },
};

export const CATEGORY_ORDER = [
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Beauty",
  "Sports",
  "Accessories",
];
