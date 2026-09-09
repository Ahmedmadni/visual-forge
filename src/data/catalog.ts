import { componentAssets as curatedAssets } from "./components";
import { generatedCatalogAssets } from "./generated-catalog";

/**
 * Unified browsing catalog during the staged Supabase migration.
 * Curated assets remain first-class records; research-led expansion assets are
 * deterministic original pattern entries with implementation prompts.
 */
export const componentAssets = [...curatedAssets, ...generatedCatalogAssets];

export const assetBySlug = (slug: string) => componentAssets.find((asset) => asset.slug === slug);

export const trendingAssets = [...componentAssets].sort((a, b) => b.trendScore - a.trendScore);
export const newestAssets = [...componentAssets].sort((a, b) => b.addedAt.localeCompare(a.addedAt));
export const popularAssets = [...componentAssets].sort((a, b) => b.popularity - a.popularity);

export const generatedAssetCount = generatedCatalogAssets.length;
export const totalBrowsableDesignCount = componentAssets.length;
