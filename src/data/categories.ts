import { componentAssets } from "./components";
import type { Category } from "./types";

const categoryDefinitions: Omit<Category, "count">[] = [
  {
    id: "cat-buttons",
    slug: "buttons",
    name: "Buttons",
    icon: "MousePointerClick",
    blurb: "CTAs, icon buttons, magnetic, beam, ripple and spatial variants",
  },
  {
    id: "cat-navigation",
    slug: "navigation",
    name: "Navigation",
    icon: "Menu",
    blurb: "Navbars, docks, sidebars, mega menus and command navigation",
  },
  {
    id: "cat-cards",
    slug: "cards",
    name: "Cards",
    icon: "Square",
    blurb: "Content, analytics, bento, media, profile and spatial cards",
  },
  {
    id: "cat-forms",
    slug: "forms",
    name: "Forms",
    icon: "TextCursorInput",
    blurb: "Inputs, uploaders, validation, search and multi-step flows",
  },
  {
    id: "cat-hero",
    slug: "hero",
    name: "Hero",
    icon: "Sparkles",
    blurb: "Spotlights, terminals, bento, device, spatial and editorial heroes",
  },
  {
    id: "cat-pricing",
    slug: "pricing",
    name: "Pricing",
    icon: "BadgeDollarSign",
    blurb: "Tier cards, usage pricing, calculators and comparison matrices",
  },
  {
    id: "cat-testimonials",
    slug: "testimonials",
    name: "Testimonials",
    icon: "Quote",
    blurb: "Quote walls, carousels, case-study metrics and social proof",
  },
  {
    id: "cat-footers",
    slug: "footers",
    name: "Footers",
    icon: "PanelBottom",
    blurb: "Sitemaps, newsletters, directories, trust and global footers",
  },
  {
    id: "cat-loaders",
    slug: "loaders",
    name: "Loaders",
    icon: "LoaderCircle",
    blurb: "Spinners, skeletons, progress, AI thinking and streaming states",
  },
  {
    id: "cat-tables",
    slug: "tables",
    name: "Tables",
    icon: "Table",
    blurb: "Data grids, ledgers, editable rows, matrices and realtime tables",
  },
  {
    id: "cat-modals",
    slug: "modals",
    name: "Modals",
    icon: "Layers",
    blurb: "Dialogs, sheets, command surfaces, workflows and lightboxes",
  },
  {
    id: "cat-tabs",
    slug: "tabs",
    name: "Tabs",
    icon: "Rows3",
    blurb: "Segmented, underline, vertical, workspace and responsive tabs",
  },
];

export const categories: Category[] = categoryDefinitions.map((category) => ({
  ...category,
  count: componentAssets.filter((asset) => asset.categorySlug === category.slug).length,
}));

export const categoryBySlug = (slug: string) =>
  categories.find((category) => category.slug === slug);

/**
 * Exact size of the local component/section/effect catalog currently loaded by the browser.
 * This intentionally does not claim to include separate animation, icon, palette, typography,
 * template or Supabase production datasets.
 */
export const componentCatalogCount = componentAssets.length;

/** @deprecated Prefer componentCatalogCount so the scope is explicit. */
export const totalAssetCount = componentCatalogCount;
