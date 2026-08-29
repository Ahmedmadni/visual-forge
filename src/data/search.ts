import { componentAssets } from "./components";
import { animationAssets } from "./animations";
import { iconAssets } from "./icons";
import { palettes } from "./palettes";
import type { AssetType } from "./types";

export interface SearchHit {
  id: string;
  title: string;
  subtitle: string;
  group: "Components" | "Animations" | "Icons" | "Colors";
  type: AssetType;
  to: string;
  params?: Record<string, string>;
  /** thumbnail descriptor consumed by the palette renderer */
  thumb:
    | { kind: "preview"; value: string }
    | { kind: "icon"; value: string }
    | { kind: "colors"; value: string[] };
  keywords: string[];
}

export const searchIndex: SearchHit[] = [
  ...componentAssets.map<SearchHit>((asset) => ({
    id: asset.id,
    title: asset.name,
    subtitle: asset.categoryName,
    group: "Components",
    type: asset.type,
    to: "/components/$slug",
    params: { slug: asset.slug },
    thumb: { kind: "preview", value: asset.preview },
    keywords: [asset.name, asset.categoryName, ...asset.tags, ...asset.frameworks],
  })),
  ...animationAssets.map<SearchHit>((asset) => ({
    id: asset.id,
    title: asset.name,
    subtitle: `Animation · ${asset.category}`,
    group: "Animations",
    type: "animation",
    to: "/animations",
    thumb: { kind: "icon", value: "Play" },
    keywords: [asset.name, asset.category, ...asset.tags],
  })),
  ...iconAssets.map<SearchHit>((asset) => ({
    id: asset.id,
    title: asset.name,
    subtitle: `Icon · ${asset.animated ? "animated" : "static"}`,
    group: "Icons",
    type: "icon",
    to: "/icons",
    thumb: { kind: "icon", value: asset.icon },
    keywords: [asset.name, asset.variant, ...asset.tags],
  })),
  ...palettes.map<SearchHit>((palette) => ({
    id: palette.id,
    title: palette.name,
    subtitle: "Palette · 5 colors",
    group: "Colors",
    type: "palette",
    to: "/colors",
    thumb: { kind: "colors", value: palette.colors },
    keywords: [palette.name, "palette", "colors", ...palette.tags],
  })),
];

export function searchAssets(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return searchIndex.slice(0, 8);
  return searchIndex.filter((hit) =>
    [hit.title, hit.subtitle, ...hit.keywords].join(" ").toLowerCase().includes(q),
  );
}

export const searchSuggestions = [
  "Buttons",
  "Hero Sections",
  "Hover Effects",
  "Animated Icons",
  "Dark UI",
  "Color Palettes",
];
