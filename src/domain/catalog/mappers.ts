import type { Tables } from "@/integrations/supabase/types";
import { toCanonicalKey, toCanonicalValue, toCanonicalValues } from "./normalize";
import type {
  AssetImplementation,
  AssetPreviewConfig,
  AssetSummary,
  AssetTag,
  AssetVariant,
  CustomizationControl,
  ImplementationTarget,
  PromptAgent,
  PromptTemplate,
} from "./types";

type AssetRow = Tables<"assets">;
type TypeRow = Tables<"asset_types">;
type CategoryRow = Tables<"categories">;

export function mapAsset(row: AssetRow, type: TypeRow, category: CategoryRow | null): AssetSummary {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.short_description ?? row.long_description ?? "",
    longDescription: row.long_description,
    type: { id: type.id, key: type.key, name: type.name },
    primaryCategory: category
      ? { id: category.id, slug: category.slug, name: category.name }
      : null,
    isAnimated: row.is_animated ?? false,
    supportsDarkMode: row.supports_dark_mode ?? false,
    supportsRtl: row.supports_rtl ?? false,
    supportsReducedMotion: row.supports_reduced_motion ?? false,
    publishedAt: row.published_at,
  };
}

export const mapVariant = (row: Tables<"asset_variants">): AssetVariant => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  description: row.description,
  isDefault: row.is_default,
  defaultValues: toCanonicalValues(row.default_values),
  sortOrder: row.sort_order,
});

export const mapTag = (row: Tables<"tags">, sortOrder: number): AssetTag => ({
  id: row.id,
  slug: row.slug,
  name: row.display_name,
  sortOrder,
});

export const mapPreview = (row: Tables<"preview_configs">): AssetPreviewConfig => ({
  id: row.id,
  previewKey: row.preview_key,
  config: row.props,
  isPrimary: row.is_primary,
  variantId: row.variant_id,
  sortOrder: row.sort_order,
});

export function mapControl(row: Tables<"customization_controls">): CustomizationControl {
  const type =
    row.control_type === "boolean"
      ? "boolean"
      : row.control_type === "range"
        ? "range"
        : row.control_type === "color"
          ? "color"
          : "text";

  return {
    id: row.id,
    key: toCanonicalKey(row.key),
    label: row.label,
    type,
    defaultValue: toCanonicalValue(row.default_value),
    min: row.min_value,
    max: row.max_value,
    step: row.step_value,
    unit: row.unit,
    helpText: row.description,
    sortOrder: row.sort_order,
  };
}

export const mapTarget = (row: Tables<"implementation_targets">): ImplementationTarget => ({
  id: row.id,
  key: row.key,
  name: row.name,
  framework: row.framework_key,
  language: row.language,
  sortOrder: row.sort_order,
});

export function mapImplementation(
  row: Tables<"implementations">,
  target: ImplementationTarget,
): AssetImplementation {
  return {
    id: row.id,
    title: row.title,
    sourceCode: row.source_code,
    usageExample: row.usage_example,
    filenameHint: row.filename_hint,
    installInstructions: row.install_instructions,
    frameworkVersionConstraint: row.framework_version_constraint,
    target,
    sortOrder: target.sortOrder,
  };
}

export const mapAgent = (row: Tables<"prompt_agents">): PromptAgent => ({
  id: row.id,
  key: row.key,
  name: row.display_name,
  description: row.description,
  sortOrder: row.sort_order,
});

export function mapPrompt(row: Tables<"prompt_templates">, agent: PromptAgent): PromptTemplate {
  const required = Array.isArray(row.required_placeholders)
    ? row.required_placeholders.filter((item): item is string => typeof item === "string")
    : [];

  return {
    id: row.id,
    title: row.title,
    templateText: row.template_text,
    requiredPlaceholders: required,
    targetId: row.implementation_target_id,
    agent,
    sortOrder: agent.sortOrder,
  };
}
