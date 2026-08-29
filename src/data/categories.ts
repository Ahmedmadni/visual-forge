import type { Category } from "./types";

export const categories: Category[] = [
  {
    id: "cat-buttons",
    slug: "buttons",
    name: "Buttons",
    icon: "MousePointerClick",
    count: 128,
    blurb: "CTAs, icon buttons, magnetic and shimmer variants",
  },
  {
    id: "cat-navigation",
    slug: "navigation",
    name: "Navigation",
    icon: "Menu",
    count: 96,
    blurb: "Navbars, docks, sidebars, breadcrumbs",
  },
  {
    id: "cat-cards",
    slug: "cards",
    name: "Cards",
    icon: "Square",
    count: 210,
    blurb: "Content cards, stat cards, bordered surfaces",
  },
  {
    id: "cat-forms",
    slug: "forms",
    name: "Forms",
    icon: "TextCursorInput",
    count: 84,
    blurb: "Inputs, selects, validation states",
  },
  {
    id: "cat-hero",
    slug: "hero",
    name: "Hero",
    icon: "Sparkles",
    count: 64,
    blurb: "Above-the-fold sections and spotlights",
  },
  {
    id: "cat-pricing",
    slug: "pricing",
    name: "Pricing",
    icon: "BadgeDollarSign",
    count: 52,
    blurb: "Tier tables, toggles, feature grids",
  },
  {
    id: "cat-testimonials",
    slug: "testimonials",
    name: "Testimonials",
    icon: "Quote",
    count: 48,
    blurb: "Quotes, marquees, social proof blocks",
  },
  {
    id: "cat-footers",
    slug: "footers",
    name: "Footers",
    icon: "PanelBottom",
    count: 73,
    blurb: "Sitemap footers, minimal bars",
  },
  {
    id: "cat-loaders",
    slug: "loaders",
    name: "Loaders",
    icon: "LoaderCircle",
    count: 112,
    blurb: "Spinners, skeletons, progress states",
  },
  {
    id: "cat-tables",
    slug: "tables",
    name: "Tables",
    icon: "Table",
    count: 88,
    blurb: "Data grids, sortable rows, dense tables",
  },
  {
    id: "cat-modals",
    slug: "modals",
    name: "Modals",
    icon: "Layers",
    count: 61,
    blurb: "Dialogs, sheets, command surfaces",
  },
  {
    id: "cat-tabs",
    slug: "tabs",
    name: "Tabs",
    icon: "Rows3",
    count: 77,
    blurb: "Segmented controls, underline tabs",
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

export const totalAssetCount = 4182;
