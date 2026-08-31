import { supabase } from "@/integrations/supabase/client";
import { getCatalogFallback } from "./fallback";
import {
  mapAgent,
  mapAsset,
  mapControl,
  mapImplementation,
  mapPreview,
  mapPrompt,
  mapTag,
  mapTarget,
  mapVariant,
} from "./mappers";
import type {
  AssetDetail,
  AssetImplementation,
  AssetPreviewConfig,
  AssetSummary,
  AssetTag,
  AssetVariant,
  CustomizationControl,
  PromptTemplate,
} from "./types";

function failure(message: string): Error {
  return new Error(`Catalog request failed: ${message}`);
}
export async function getPublishedAssets(): Promise<AssetSummary[]> {
  const { data: rows, error } = await supabase
    .from("assets")
    .select("*")
    .eq("status", "published")
    .eq("visibility", "public")
    .order("published_at", { ascending: false });
  if (error) throw failure(error.message);
  if (!rows.length) return [];
  const typeIds = [...new Set(rows.map((row) => row.asset_type_id))];
  const categoryIds = [
    ...new Set(
      rows.map((row) => row.primary_category_id).filter((id): id is string => Boolean(id)),
    ),
  ];
  const [typesResult, categoriesResult] = await Promise.all([
    supabase.from("asset_types").select("*").in("id", typeIds),
    categoryIds.length
      ? supabase.from("categories").select("*").in("id", categoryIds)
      : Promise.resolve({ data: [], error: null }),
  ]);
  if (typesResult.error || categoriesResult.error)
    throw failure(
      typesResult.error?.message ?? categoriesResult.error?.message ?? "related rows unavailable",
    );
  return rows.flatMap((row) => {
    const type = typesResult.data.find((item) => item.id === row.asset_type_id);
    if (!type) return [];
    return [
      mapAsset(
        row,
        type,
        categoriesResult.data.find((item) => item.id === row.primary_category_id) ?? null,
      ),
    ];
  });
}
export async function getPublishedAssetsByType(typeKey: string): Promise<AssetSummary[]> {
  const typeResult = await supabase
    .from("asset_types")
    .select("*")
    .eq("key", typeKey)
    .eq("is_active", true)
    .maybeSingle();
  if (typeResult.error) throw failure(typeResult.error.message);
  if (!typeResult.data) return [];
  const assetType = typeResult.data;

  const assetsResult = await supabase
    .from("assets")
    .select("*")
    .eq("asset_type_id", assetType.id)
    .eq("status", "published")
    .eq("visibility", "public")
    .order("published_at", { ascending: false });
  if (assetsResult.error) throw failure(assetsResult.error.message);

  const categoryIds = [
    ...new Set(
      assetsResult.data
        .map((row) => row.primary_category_id)
        .filter((id): id is string => Boolean(id)),
    ),
  ];
  const categoriesResult = categoryIds.length
    ? await supabase.from("categories").select("*").in("id", categoryIds)
    : { data: [], error: null };
  if (categoriesResult.error) throw failure(categoriesResult.error.message);

  return assetsResult.data.map((row) =>
    mapAsset(
      row,
      assetType,
      categoriesResult.data.find((category) => category.id === row.primary_category_id) ?? null,
    ),
  );
}
export async function getAssetBySlug(slug: string): Promise<AssetSummary | null> {
  const { data: row, error } = await supabase
    .from("assets")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .eq("visibility", "public")
    .maybeSingle();
  if (error) throw failure(error.message);
  if (!row) return null;
  const [typeResult, categoryResult] = await Promise.all([
    supabase.from("asset_types").select("*").eq("id", row.asset_type_id).single(),
    row.primary_category_id
      ? supabase.from("categories").select("*").eq("id", row.primary_category_id).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
  ]);
  if (typeResult.error || categoryResult.error)
    throw failure(
      typeResult.error?.message ?? categoryResult.error?.message ?? "asset relations unavailable",
    );
  return mapAsset(row, typeResult.data, categoryResult.data);
}
export async function getAssetVariants(assetId: string): Promise<AssetVariant[]> {
  const { data, error } = await supabase
    .from("asset_variants")
    .select("*")
    .eq("asset_id", assetId)
    .eq("status", "published")
    .order("sort_order");
  if (error) throw failure(error.message);
  return data.map(mapVariant);
}
export async function getAssetTags(assetId: string): Promise<AssetTag[]> {
  const { data: links, error } = await supabase
    .from("asset_tags")
    .select("*")
    .eq("asset_id", assetId)
    .order("sort_order");
  if (error) throw failure(error.message);
  if (!links.length) return [];
  const tags = await supabase
    .from("tags")
    .select("*")
    .in(
      "id",
      links.map((link) => link.tag_id),
    );
  if (tags.error) throw failure(tags.error.message);
  return links.flatMap((link) => {
    const tag = tags.data.find((item) => item.id === link.tag_id);
    return tag ? [mapTag(tag, link.sort_order)] : [];
  });
}
export async function getAssetPreviewConfigs(assetId: string): Promise<AssetPreviewConfig[]> {
  const { data, error } = await supabase
    .from("preview_configs")
    .select("*")
    .eq("asset_id", assetId)
    .order("sort_order");
  if (error) throw failure(error.message);
  return data.map(mapPreview);
}
export async function getAssetCustomizationControls(
  assetId: string,
): Promise<CustomizationControl[]> {
  const { data, error } = await supabase
    .from("customization_controls")
    .select("*")
    .eq("asset_id", assetId)
    .order("sort_order");
  if (error) throw failure(error.message);
  return data.map(mapControl);
}
export async function getAssetImplementations(assetId: string): Promise<AssetImplementation[]> {
  const { data: rows, error } = await supabase
    .from("implementations")
    .select("*")
    .eq("asset_id", assetId)
    .eq("status", "published")
    .order("sort_order");
  if (error) throw failure(error.message);
  if (!rows.length) return [];
  const targets = await supabase
    .from("implementation_targets")
    .select("*")
    .eq("is_active", true)
    .in("id", [...new Set(rows.map((row) => row.implementation_target_id))]);
  if (targets.error) throw failure(targets.error.message);
  return rows.flatMap((row) => {
    const target = targets.data.find((item) => item.id === row.implementation_target_id);
    return target ? [mapImplementation(row, mapTarget(target))] : [];
  });
}
export async function getAssetPromptTemplates(assetId: string): Promise<PromptTemplate[]> {
  const { data: rows, error } = await supabase
    .from("prompt_templates")
    .select("*")
    .eq("asset_id", assetId)
    .eq("status", "published")
    .order("sort_order");
  if (error) throw failure(error.message);
  if (!rows.length) return [];
  const agents = await supabase
    .from("prompt_agents")
    .select("*")
    .eq("is_active", true)
    .in("id", [...new Set(rows.map((row) => row.prompt_agent_id))]);
  if (agents.error) throw failure(agents.error.message);
  return rows.flatMap((row) => {
    const agent = agents.data.find((item) => item.id === row.prompt_agent_id);
    return agent ? [mapPrompt(row, mapAgent(agent))] : [];
  });
}
export async function getAssetDetail(slug: string): Promise<AssetDetail | null> {
  try {
    const asset = await getAssetBySlug(slug);
    if (!asset) return null;
    const [
      variants,
      tags,
      previewConfigs,
      customizationControls,
      implementations,
      promptTemplates,
    ] = await Promise.all([
      getAssetVariants(asset.id),
      getAssetTags(asset.id),
      getAssetPreviewConfigs(asset.id),
      getAssetCustomizationControls(asset.id),
      getAssetImplementations(asset.id),
      getAssetPromptTemplates(asset.id),
    ]);
    return {
      ...asset,
      variants,
      tags,
      previewConfigs,
      customizationControls,
      implementations,
      promptTemplates,
      source: "supabase",
    };
  } catch (error) {
    // Production failures must reach the route error boundary. Only development may substitute
    // the complete, isolated local aggregate; partial remote results are never merged into it.
    if (!import.meta.env.DEV) throw error;
    const fallback = await getCatalogFallback(slug);
    if (!fallback) throw error;
    console.warn(
      "[FABRIK catalog] Supabase unavailable; using isolated development-only Magnetic Button fallback.",
      error,
    );
    return fallback;
  }
}
