import type { Json } from "@/integrations/supabase/types";
import type { AssetVariant, CanonicalValue, CanonicalValues, CustomizationControl } from "./types";

const canonicalKeys: Record<string, string> = {
  first_label: "firstLabel",
  second_label: "secondLabel",
  third_label: "thirdLabel",
  accent_color: "accentColor",
  animation_duration: "animationDuration",
  padding_x: "paddingX",
  padding_y: "paddingY",
  background_color: "backgroundColor",
  text_color: "textColor",
  disable_motion: "disableMotion",
};
const databaseKeys = Object.fromEntries(
  Object.entries(canonicalKeys).map(([database, canonical]) => [canonical, database]),
);
export const toCanonicalKey = (key: string) => canonicalKeys[key] ?? key;
export const toDatabaseKey = (key: string) => databaseKeys[key] ?? key;
export function toCanonicalValues(value: Json): CanonicalValues {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const result: CanonicalValues = {};
  for (const [key, item] of Object.entries(value))
    if (typeof item === "string" || typeof item === "number" || typeof item === "boolean")
      result[toCanonicalKey(key)] = item;
  return result;
}
export function toCanonicalValue(value: Json, fallback: CanonicalValue = ""): CanonicalValue {
  return typeof value === "string" || typeof value === "number" || typeof value === "boolean"
    ? value
    : fallback;
}
export function mergeCustomizationDefaults(
  controls: CustomizationControl[],
  variantValues: CanonicalValues,
): CanonicalValues {
  const shared = Object.fromEntries(controls.map((control) => [control.key, control.defaultValue]));
  return { ...shared, ...variantValues };
}

export function selectInitialVariant(variants: AssetVariant[]): AssetVariant | null {
  const configuredDefault = variants.find((variant) => variant.isDefault);
  if (configuredDefault) return configuredDefault;

  // Malformed/legacy assets may have no configured default. Use deterministic catalog ordering
  // rather than assuming the API array position or hardcoding a variant slug.
  return variants.reduce<AssetVariant | null>(
    (selected, variant) =>
      !selected || variant.sortOrder < selected.sortOrder ? variant : selected,
    null,
  );
}
