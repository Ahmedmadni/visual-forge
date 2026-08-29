import type { Palette, SemanticToken, SemanticTokenName } from "./types";

export const defaultPalette = ["#0F172A", "#2563EB", "#38BDF8", "#F8FAFC", "#FFFFFF"];

export const palettes: Palette[] = [
  {
    id: "pal-console",
    slug: "console-blue",
    name: "Console Blue",
    colors: defaultPalette,
    tags: ["saas", "dark"],
    saves: 3210,
  },
  {
    id: "pal-ember",
    slug: "ember-slate",
    name: "Ember Slate",
    colors: ["#101014", "#EA5A17", "#F9A870", "#F4F4F5", "#FFFFFF"],
    tags: ["bold"],
    saves: 2140,
  },
  {
    id: "pal-forest",
    slug: "forest-mist",
    name: "Forest Mist",
    colors: ["#0B2018", "#128C5A", "#7BD8A8", "#EEF6F1", "#FFFFFF"],
    tags: ["nature"],
    saves: 1180,
  },
  {
    id: "pal-noir",
    slug: "noir-brass",
    name: "Noir Brass",
    colors: ["#0E0D0B", "#C6A24A", "#E7D9A8", "#F2EEE5", "#FFFFFF"],
    tags: ["editorial"],
    saves: 970,
  },
  {
    id: "pal-violet",
    slug: "violet-ink",
    name: "Violet Ink",
    colors: ["#140F26", "#6D4AFF", "#B39CFF", "#F3F0FF", "#FFFFFF"],
    tags: ["saas"],
    saves: 1490,
  },
  {
    id: "pal-clay",
    slug: "clay-sand",
    name: "Clay Sand",
    colors: ["#2B1E17", "#B4552D", "#E0A87C", "#F7EFE7", "#FFFFFF"],
    tags: ["warm"],
    saves: 780,
  },
];

export const tokenRoles: { name: SemanticTokenName; role: string; sourceIndex: number }[] = [
  { name: "primary", role: "Primary actions, active states", sourceIndex: 1 },
  { name: "secondary", role: "Secondary buttons, chips", sourceIndex: 0 },
  { name: "accent", role: "Highlights, charts, badges", sourceIndex: 2 },
  { name: "background", role: "Page background", sourceIndex: 4 },
  { name: "surface", role: "Cards and panels", sourceIndex: 3 },
  { name: "text", role: "Body and heading text", sourceIndex: 0 },
  { name: "muted", role: "Secondary text", sourceIndex: 2 },
  { name: "border", role: "Hairlines and dividers", sourceIndex: 3 },
];

export function buildTokens(colors: string[]): SemanticToken[] {
  return tokenRoles.map(({ name, role, sourceIndex }) => ({
    name,
    role,
    value: colors[Math.min(sourceIndex, colors.length - 1)] ?? "#000000",
  }));
}

export const visualizerTabs = [
  { value: "saas", label: "SaaS" },
  { value: "dashboard", label: "Dashboard" },
  { value: "ecommerce", label: "Ecommerce" },
] as const;

export type VisualizerTab = (typeof visualizerTabs)[number]["value"];

export const collectionPresets = ["My Website", "Dashboard Ideas", "Animations", "Favorites"];
