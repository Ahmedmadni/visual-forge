import type { StyleTrait, Tag, Framework, AssetType } from "./types";

export const tags: Tag[] = [
  { id: "tag-hover", label: "hover", count: 214 },
  { id: "tag-dark", label: "dark", count: 186 },
  { id: "tag-motion", label: "motion", count: 173 },
  { id: "tag-cta", label: "cta", count: 121 },
  { id: "tag-saas", label: "saas", count: 118 },
  { id: "tag-dashboard", label: "dashboard", count: 97 },
  { id: "tag-glass", label: "glass", count: 76 },
  { id: "tag-gradient", label: "gradient", count: 71 },
  { id: "tag-minimal", label: "minimal", count: 154 },
  { id: "tag-physics", label: "physics", count: 34 },
  { id: "tag-marketing", label: "marketing", count: 88 },
  { id: "tag-data", label: "data", count: 63 },
];

export const frameworks: { value: Framework; label: string }[] = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "html", label: "HTML" },
  { value: "tailwind", label: "Tailwind" },
  { value: "blade", label: "Blade" },
  { value: "svelte", label: "Svelte" },
];

export const styleTraits: { value: StyleTrait; label: string }[] = [
  { value: "minimal", label: "Minimal" },
  { value: "bold", label: "Bold" },
  { value: "glass", label: "Glass" },
  { value: "neo", label: "Neo" },
  { value: "editorial", label: "Editorial" },
  { value: "playful", label: "Playful" },
];

export const assetTypes: { value: AssetType; label: string }[] = [
  { value: "component", label: "UI Components" },
  { value: "section", label: "Sections" },
  { value: "animation", label: "Animations" },
  { value: "icon", label: "Animated Icons" },
  { value: "palette", label: "Palettes" },
  { value: "effect", label: "Effects" },
];
