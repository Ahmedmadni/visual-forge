import { componentAssets } from "./components";
import type { Category } from "./types";
import { isConceptAsset, isVerifiedAsset } from "@/domain/catalog/verified";

const categoryDefinitions: Omit<Category, "count">[] = [
  {
    id: "cat-actions-buttons",
    slug: "actions-buttons",
    name: "Actions / Buttons",
    icon: "MousePointerClick",
    blurb: "Async, guarded, toggle, recording and reversible actions",
  },
  {
    id: "cat-verified-navigation",
    slug: "verified-navigation",
    name: "Navigation",
    icon: "Navigation",
    blurb: "Hierarchy, workspaces, pagination, trees and direction switching",
  },
  {
    id: "cat-forms-inputs",
    slug: "forms-inputs",
    name: "Forms / Inputs",
    icon: "TextCursorInput",
    blurb: "OTP, tags, currency, date ranges, validation and comboboxes",
  },
  {
    id: "cat-data-tables",
    slug: "data-tables",
    name: "Data / Tables",
    icon: "Table",
    blurb: "Sorting, selection, editing, grouping and server pagination",
  },
  {
    id: "cat-overlays-modals",
    slug: "overlays-modals",
    name: "Overlays / Modals",
    icon: "Layers",
    blurb: "Dialogs, drawers, popovers, lightboxes, sheets and guided flows",
  },
  {
    id: "cat-marketing-sections",
    slug: "marketing-sections",
    name: "Marketing / Sections",
    icon: "Megaphone",
    blurb: "Conversion, pricing, proof, comparison and case-study sections",
  },
  {
    id: "cat-authentication-account",
    slug: "authentication-account",
    name: "Authentication / Account",
    icon: "ShieldCheck",
    blurb: "Sign-in, passkeys, sessions, invitations and account protection",
  },
  {
    id: "cat-ai-chat",
    slug: "ai-chat",
    name: "AI / Chat Interfaces",
    icon: "Bot",
    blurb: "Streaming, tools, sources, branching, voice and safety states",
  },
  {
    id: "cat-file-media",
    slug: "file-media",
    name: "File / Media Management",
    icon: "FolderOpen",
    blurb: "Upload, crop, gallery, playback, permissions and version history",
  },
  {
    id: "cat-scheduling-workflow",
    slug: "scheduling-workflow",
    name: "Scheduling / Workflow",
    icon: "CalendarClock",
    blurb: "Calendars, booking, recurrence, approvals and automation rules",
  },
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

export const verifiedAssetCount = componentAssets.filter(isVerifiedAsset).length;
export const conceptAssetCount = componentAssets.filter(isConceptAsset).length;

export const verifiedCountsByCategory = Object.fromEntries(
  categories
    .map((category): [string, number] => [
      category.slug,
      componentAssets.filter(
        (asset) => isVerifiedAsset(asset) && asset.categorySlug === category.slug,
      ).length,
    ])
    .filter((entry) => entry[1] > 0),
) as Record<string, number>;

/** @deprecated Prefer componentCatalogCount so the scope is explicit. */
export const totalAssetCount = componentCatalogCount;
