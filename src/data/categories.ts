import type { Category } from "./types";

export const categories: Category[] = [
  {
    id: "cat-buttons",
    slug: "buttons",
    name: "Buttons",
    icon: "MousePointerClick",
    count: 252,
    blurb: "CTAs, icon buttons, magnetic, beam, ripple and spatial variants",
  },
  {
    id: "cat-navigation",
    slug: "navigation",
    name: "Navigation",
    icon: "Menu",
    count: 252,
    blurb: "Navbars, docks, sidebars, mega menus and command navigation",
  },
  {
    id: "cat-cards",
    slug: "cards",
    name: "Cards",
    icon: "Square",
    count: 252,
    blurb: "Content, analytics, bento, media, profile and spatial cards",
  },
  {
    id: "cat-forms",
    slug: "forms",
    name: "Forms",
    icon: "TextCursorInput",
    count: 250,
    blurb: "Inputs, uploaders, validation, search and multi-step flows",
  },
  {
    id: "cat-hero",
    slug: "hero",
    name: "Hero",
    icon: "Sparkles",
    count: 251,
    blurb: "Spotlights, terminals, bento, device, spatial and editorial heroes",
  },
  {
    id: "cat-pricing",
    slug: "pricing",
    name: "Pricing",
    icon: "BadgeDollarSign",
    count: 251,
    blurb: "Tier cards, usage pricing, calculators and comparison matrices",
  },
  {
    id: "cat-testimonials",
    slug: "testimonials",
    name: "Testimonials",
    icon: "Quote",
    count: 250,
    blurb: "Quote walls, carousels, case-study metrics and social proof",
  },
  {
    id: "cat-footers",
    slug: "footers",
    name: "Footers",
    icon: "PanelBottom",
    count: 250,
    blurb: "Sitemaps, newsletters, directories, trust and global footers",
  },
  {
    id: "cat-loaders",
    slug: "loaders",
    name: "Loaders",
    icon: "LoaderCircle",
    count: 251,
    blurb: "Spinners, skeletons, progress, AI thinking and streaming states",
  },
  {
    id: "cat-tables",
    slug: "tables",
    name: "Tables",
    icon: "Table",
    count: 251,
    blurb: "Data grids, ledgers, editable rows, matrices and realtime tables",
  },
  {
    id: "cat-modals",
    slug: "modals",
    name: "Modals",
    icon: "Layers",
    count: 251,
    blurb: "Dialogs, sheets, command surfaces, workflows and lightboxes",
  },
  {
    id: "cat-tabs",
    slug: "tabs",
    name: "Tabs",
    icon: "Rows3",
    count: 251,
    blurb: "Segmented, underline, vertical, workspace and responsive tabs",
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

/** Current component/section/effect design records in the unified mock catalog. */
export const totalAssetCount = 3012;
