/**
 * FABRIK catalog domain models.
 *
 * These are the ONLY catalog shapes the UI is allowed to consume. Raw Supabase
 * row types never leave `src/domain/catalog/*`. Field names are ergonomic
 * camelCase; database columns keep their snake_case names untouched.
 */

export type CatalogControlType = "text" | "range" | "color" | "boolean" | "select" | "toggle";

/** Canonical (camelCase) customization value map, e.g. `{ paddingX: 24 }`. */
export type CanonicalValues = Record<string, string | number | boolean>;

export interface AssetTypeRef {
  id: string;
  key: string;
  name: string;
}

export interface CategoryRef {
  id: string;
  slug: string;
  name: string;
}

export interface AssetTag {
  id: string;
  slug: string;
  displayName: string;
  groupKey: string | null;
}

export interface AssetSummary {
  id: string;
  slug: string;
  name: string;
  shortDescription: string | null;
  status: string;
  visibility: string;
  type: AssetTypeRef;
  category: CategoryRef | null;
  isAnimated: boolean;
  supportsDarkMode: boolean;
  supportsRtl: boolean;
  isResponsive: boolean;
  publishedAt: string | null;
  updatedAt: string;
}

export interface AssetVariant {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sortOrder: number;
  isDefault: boolean;
  status: string;
  /** Normalized to canonical camelCase keys by the mapper. */
  defaultValues: CanonicalValues;
}

export interface AssetPreviewConfig {
  id: string;
  /** Allowlisted key resolved by the frontend preview registry. */
  previewKey: string;
  previewKind: string;
  props: CanonicalValues;
  defaultTheme: string;
  background: string;
  viewportWidth: number | null;
  viewportHeight: number | null;
  trigger: string;
  playbackMode: string;
  isPrimary: boolean;
  variantId: string | null;
}

export interface CustomizationControl {
  id: string;
  /** Canonical camelCase key, e.g. `paddingX` (database key: `padding_x`). */
  key: string;
  /** Original database key, kept for placeholder resolution. */
  databaseKey: string;
  label: string;
  description: string | null;
  controlType: CatalogControlType;
  groupKey: string | null;
  sortOrder: number;
  defaultValue: string | number | boolean;
  min: number | null;
  max: number | null;
  step: number | null;
  unit: string | null;
  options: { value: string; label: string }[] | null;
  isRequired: boolean;
  variantId: string | null;
}

export interface ImplementationTarget {
  id: string;
  key: string;
  name: string;
  language: string;
  sortOrder: number;
}

export interface AssetImplementation {
  id: string;
  title: string;
  sourceCode: string;
  language: string;
  usageExample: string | null;
  filenameHint: string | null;
  installInstructions: string | null;
  frameworkVersionConstraint: string | null;
  status: string;
  target: ImplementationTarget;
  variantId: string | null;
}

export interface PromptAgent {
  id: string;
  key: string;
  displayName: string;
  description: string | null;
  sortOrder: number;
}

export interface PromptTemplate {
  id: string;
  title: string;
  templateText: string;
  locale: string;
  projectContextKey: string;
  /** Database placeholder names (snake_case), unchanged. */
  allowedPlaceholders: string[];
  requiredPlaceholders: string[];
  status: string;
  agent: PromptAgent;
  targetId: string | null;
  variantId: string | null;
}

export interface AssetDetail {
  asset: AssetSummary;
  longDescription: string | null;
  variants: AssetVariant[];
  tags: AssetTag[];
  previewConfigs: AssetPreviewConfig[];
  controls: CustomizationControl[];
  implementations: AssetImplementation[];
  promptTemplates: PromptTemplate[];
  /** True when this detail came from the isolated local fallback, not Supabase. */
  isFallback: boolean;
}
