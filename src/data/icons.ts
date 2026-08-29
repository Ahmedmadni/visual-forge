import type { IconAsset } from "./types";

export const iconAssets: IconAsset[] = [
  { id: "ico-menu", slug: "menu", name: "Menu", icon: "Menu", variant: "outline", animated: true, motion: "morph", tags: ["nav"] },
  { id: "ico-search", slug: "search", name: "Search", icon: "Search", variant: "outline", animated: true, motion: "pulse", tags: ["nav", "input"] },
  { id: "ico-close", slug: "close", name: "Close", icon: "X", variant: "outline", animated: true, motion: "morph", tags: ["nav"] },
  { id: "ico-heart", slug: "heart", name: "Heart", icon: "Heart", variant: "filled", animated: true, motion: "bounce", tags: ["social"] },
  { id: "ico-bookmark", slug: "bookmark", name: "Bookmark", icon: "Bookmark", variant: "filled", animated: true, motion: "bounce", tags: ["social"] },
  { id: "ico-bell", slug: "bell", name: "Bell", icon: "Bell", variant: "outline", animated: true, motion: "pulse", tags: ["alerts"] },
  { id: "ico-download", slug: "download", name: "Download", icon: "Download", variant: "outline", animated: true, motion: "bounce", tags: ["files"] },
  { id: "ico-upload", slug: "upload", name: "Upload", icon: "Upload", variant: "outline", animated: true, motion: "bounce", tags: ["files"] },
  { id: "ico-settings", slug: "settings", name: "Settings", icon: "Settings", variant: "outline", animated: true, motion: "spin", tags: ["system"] },
  { id: "ico-arrow", slug: "arrow", name: "Arrow", icon: "ArrowRight", variant: "outline", animated: true, motion: "morph", tags: ["nav"] },
  { id: "ico-check", slug: "check", name: "Check", icon: "Check", variant: "outline", animated: true, motion: "draw", tags: ["feedback"] },
  { id: "ico-loader", slug: "loader", name: "Loader", icon: "LoaderCircle", variant: "outline", animated: true, motion: "spin", tags: ["loading"] },
  { id: "ico-star", slug: "star", name: "Star", icon: "Star", variant: "filled", animated: false, motion: "none", tags: ["social"] },
  { id: "ico-user", slug: "user", name: "User", icon: "User", variant: "outline", animated: false, motion: "none", tags: ["account"] },
  { id: "ico-copy", slug: "copy", name: "Copy", icon: "Copy", variant: "outline", animated: true, motion: "bounce", tags: ["system"] },
  { id: "ico-trash", slug: "trash", name: "Trash", icon: "Trash2", variant: "filled", animated: false, motion: "none", tags: ["system"] },
];

export const iconFilters = [
  { value: "all", label: "All" },
  { value: "static", label: "Static" },
  { value: "animated", label: "Animated" },
  { value: "outline", label: "Outline" },
  { value: "filled", label: "Filled" },
] as const;

export type IconFilter = (typeof iconFilters)[number]["value"];
