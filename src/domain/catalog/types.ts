import type { Json } from "@/integrations/supabase/types";

export type CanonicalValue = string | number | boolean;
export type CanonicalValues = Record<string, CanonicalValue>;

export interface AssetType {
  id: string;
  key: string;
  name: string;
}
export interface AssetCategory {
  id: string;
  slug: string;
  name: string;
}
export interface AssetSummary {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string | null;
  type: AssetType;
  primaryCategory: AssetCategory | null;
  isAnimated: boolean;
  supportsDarkMode: boolean;
  supportsRtl: boolean;
  supportsReducedMotion: boolean;
  publishedAt: string | null;
}
export interface AssetVariant {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  isDefault: boolean;
  defaultValues: CanonicalValues;
  sortOrder: number;
}
export interface AssetTag {
  id: string;
  slug: string;
  name: string;
  sortOrder: number;
}
export interface AssetPreviewConfig {
  id: string;
  previewKey: string;
  config: Json;
  isPrimary: boolean;
  variantId: string | null;
  sortOrder: number;
}
export interface CustomizationControl {
  id: string;
  key: string;
  label: string;
  type: "text" | "range" | "color" | "boolean";
  defaultValue: CanonicalValue;
  min: number | null;
  max: number | null;
  step: number | null;
  unit: string | null;
  helpText: string | null;
  sortOrder: number;
}
export interface ImplementationTarget {
  id: string;
  key: string;
  name: string;
  framework: string | null;
  language: string;
  sortOrder: number;
}
export interface AssetImplementation {
  id: string;
  title: string;
  sourceCode: string;
  usageExample: string | null;
  filenameHint: string | null;
  installInstructions: string | null;
  frameworkVersionConstraint: string | null;
  target: ImplementationTarget;
  /** Derived from the target ordering because implementations no longer have sort_order. */
  sortOrder: number;
}
export interface PromptAgent {
  id: string;
  key: string;
  name: string;
  description: string | null;
  sortOrder: number;
}
export interface PromptTemplate {
  id: string;
  title: string;
  templateText: string;
  requiredPlaceholders: string[];
  targetId: string | null;
  agent: PromptAgent;
  /** Derived from the prompt-agent ordering because prompt_templates has no sort_order. */
  sortOrder: number;
}
export interface AssetDetail extends AssetSummary {
  variants: AssetVariant[];
  tags: AssetTag[];
  previewConfigs: AssetPreviewConfig[];
  customizationControls: CustomizationControl[];
  implementations: AssetImplementation[];
  promptTemplates: PromptTemplate[];
  source: "supabase" | "fallback";
}
