/**
 * Database row -> domain model mappers. Nothing else in the app should read
 * Supabase column names.
 */
import type { Json } from "@/integrations/supabase/types";
import { toCanonicalKey, toCanonicalValues } from "./normalize";
import type {
  AssetImplementation,
  AssetPreviewConfig,
  AssetSummary,
  AssetTag,
  AssetVariant,
  CatalogControlType,
  CustomizationControl,
  ImplementationTarget,
  PromptAgent,
  PromptTemplate,
} from "./types";

export interface AssetRowWithRefs {
  id: string;
  slug: string;
  name: string;
  short_description: string | null;
  long_description: string | null;
  status: string;
  visibility: string;
  is_animated: boolean | null;
  supports_dark_mode: boolean | null;
  supports_rtl: boolean | null;
  is_responsive: boolean | null;
  published_at: string | null;
  updated_at: string;
  asset_types: { id: string; key: string; name: string } | null;
  categories: { id: string; slug: string; name: string } | null;
}

export function mapAssetSummary(row: AssetRowWithRefs): AssetSummary {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortDescription: row.short_description,
    status: row.status,
    visibility: row.visibility,
    type: row.asset_types
      ? { id: row.asset_types.id, key: row.asset_types.key, name: row.asset_types.name }
      : { id: "", key: "unknown", name: "Unknown" },
    category: row.categories
      ? { id: row.categories.id, slug: row.categories.slug, name: row.categories.name }
      : null,
    isAnimated: row.is_animated ?? false,
    supportsDarkMode: row.supports_dark_mode ?? false,
    supportsRtl: row.supports_rtl ?? false,
    isResponsive: row.is_responsive ?? false,
    publishedAt: row.published_at,
    updatedAt: row.updated_at,
  };
}

export interface VariantRow {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  is_default: boolean;
  status: string;
  default_values: Json;
}

export function mapVariant(row: VariantRow): AssetVariant {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    sortOrder: row.sort_order,
    isDefault: row.is_default,
    status: row.status,
    defaultValues: toCanonicalValues(row.default_values),
  };
}

export interface AssetTagRow {
  tags: { id: string; slug: string; display_name: string; group_key: string | null } | null;
}

export function mapAssetTags(rows: AssetTagRow[]): AssetTag[] {
  return rows.flatMap((row) =>
    row.tags
      ? [
          {
            id: row.tags.id,
            slug: row.tags.slug,
            displayName: row.tags.display_name,
            groupKey: row.tags.group_key,
          },
        ]
      : [],
  );
}

export interface PreviewConfigRow {
  id: string;
  preview_key: string;
  preview_kind: string;
  props: Json;
  default_theme: string;
  background: string;
  viewport_width: number | null;
  viewport_height: number | null;
  trigger: string;
  playback_mode: string;
  is_primary: boolean;
  variant_id: string | null;
}

export function mapPreviewConfig(row: PreviewConfigRow): AssetPreviewConfig {
  return {
    id: row.id,
    previewKey: row.preview_key,
    previewKind: row.preview_kind,
    props: toCanonicalValues(row.props),
    defaultTheme: row.default_theme,
    background: row.background,
    viewportWidth: row.viewport_width,
    viewportHeight: row.viewport_height,
    trigger: row.trigger,
    playbackMode: row.playback_mode,
    isPrimary: row.is_primary,
    variantId: row.variant_id,
  };
}

export interface ControlRow {
  id: string;
  key: string;
  label: string;
  description: string | null;
  control_type: string;
  group_key: string | null;
  sort_order: number;
  default_value: Json;
  min_value: number | null;
  max_value: number | null;
  step_value: number | null;
  unit: string | null;
  options: Json;
  is_required: boolean;
  variant_id: string | null;
}

const CONTROL_TYPES: CatalogControlType[] = [
  "text",
  "range",
  "color",
  "boolean",
  "select",
  "toggle",
];

function mapControlType(value: string): CatalogControlType {
  return CONTROL_TYPES.find((type) => type === value) ?? "text";
}

function mapDefaultValue(value: Json, controlType: CatalogControlType): string | number | boolean {
  if (typeof value === "string") {
    if (controlType === "range") {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : 0;
    }
    if (controlType === "boolean" || controlType === "toggle") return value === "true";
    return value;
  }
  if (typeof value === "number" || typeof value === "boolean") return value;
  return controlType === "boolean" || controlType === "toggle" ? false : "";
}

function mapOptions(value: Json): { value: string; label: string }[] | null {
  if (!Array.isArray(value)) return null;
  const options = value.flatMap((entry) => {
    if (entry && typeof entry === "object" && !Array.isArray(entry)) {
      const record = entry as Record<string, Json | undefined>;
      const optionValue = record["value"];
      const optionLabel = record["label"];
      if (typeof optionValue === "string") {
        return [{ value: optionValue, label: typeof optionLabel === "string" ? optionLabel : optionValue }];
      }
    }
    if (typeof entry === "string") return [{ value: entry, label: entry }];
    return [];
  });
  return options.length > 0 ? options : null;
}

export function mapControl(row: ControlRow): CustomizationControl {
  const controlType = mapControlType(row.control_type);
  return {
    id: row.id,
    key: toCanonicalKey(row.key),
    databaseKey: row.key,
    label: row.label,
    description: row.description,
    controlType,
    groupKey: row.group_key,
    sortOrder: row.sort_order,
    defaultValue: mapDefaultValue(row.default_value, controlType),
    min: row.min_value,
    max: row.max_value,
    step: row.step_value,
    unit: row.unit,
    options: mapOptions(row.options),
    isRequired: row.is_required,
    variantId: row.variant_id,
  };
}

export interface TargetRow {
  id: string;
  key: string;
  name: string;
  language: string;
  sort_order: number;
}

export function mapTarget(row: TargetRow): ImplementationTarget {
  return {
    id: row.id,
    key: row.key,
    name: row.name,
    language: row.language,
    sortOrder: row.sort_order,
  };
}

export interface ImplementationRow {
  id: string;
  title: string;
  source_code: string;
  language: string;
  usage_example: string | null;
  filename_hint: string | null;
  install_instructions: string | null;
  framework_version_constraint: string | null;
  status: string;
  variant_id: string | null;
  implementation_targets: TargetRow | null;
}

export function mapImplementations(rows: ImplementationRow[]): AssetImplementation[] {
  return rows.flatMap((row) =>
    row.implementation_targets
      ? [
          {
            id: row.id,
            title: row.title,
            sourceCode: row.source_code,
            language: row.language,
            usageExample: row.usage_example,
            filenameHint: row.filename_hint,
            installInstructions: row.install_instructions,
            frameworkVersionConstraint: row.framework_version_constraint,
            status: row.status,
            target: mapTarget(row.implementation_targets),
            variantId: row.variant_id,
          },
        ]
      : [],
  );
}

export interface PromptAgentRow {
  id: string;
  key: string;
  display_name: string;
  description: string | null;
  sort_order: number;
}

export function mapPromptAgent(row: PromptAgentRow): PromptAgent {
  return {
    id: row.id,
    key: row.key,
    displayName: row.display_name,
    description: row.description,
    sortOrder: row.sort_order,
  };
}

export interface PromptTemplateRow {
  id: string;
  title: string;
  template_text: string;
  locale: string;
  project_context_key: string;
  allowed_placeholders: string[];
  required_placeholders: string[];
  status: string;
  implementation_target_id: string | null;
  variant_id: string | null;
  prompt_agents: PromptAgentRow | null;
}

export function mapPromptTemplates(rows: PromptTemplateRow[]): PromptTemplate[] {
  return rows.flatMap((row) =>
    row.prompt_agents
      ? [
          {
            id: row.id,
            title: row.title,
            templateText: row.template_text,
            locale: row.locale,
            projectContextKey: row.project_context_key,
            allowedPlaceholders: row.allowed_placeholders ?? [],
            requiredPlaceholders: row.required_placeholders ?? [],
            status: row.status,
            agent: mapPromptAgent(row.prompt_agents),
            targetId: row.implementation_target_id,
            variantId: row.variant_id,
          },
        ]
      : [],
  );
}
