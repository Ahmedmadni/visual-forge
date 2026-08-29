/**
 * Key normalization between the database and the frontend domain.
 *
 * The catalog currently stores two conventions side by side:
 *   - `customization_controls.key`     -> snake_case  (`padding_x`)
 *   - `asset_variants.default_values`  -> camelCase   (`paddingX`)
 *   - `prompt_templates` placeholders  -> snake_case  (`{{padding_x}}`)
 *
 * We do NOT migrate the database. Instead the frontend picks ONE canonical
 * convention — camelCase — and normalizes on read:
 *
 *   label, strength, radius, paddingX, paddingY,
 *   backgroundColor, textColor, disableMotion
 *
 * Placeholder resolution converts back to the stored snake_case names, so
 * `paddingX -> padding_x`, `backgroundColor -> background_color`, etc.
 */

/** `padding_x` / `padding-x` -> `paddingX`. Already-camelCase keys pass through. */
export function toCanonicalKey(key: string): string {
  return key.replace(/[-_]+([a-z0-9])/gi, (_match, char: string) => char.toUpperCase());
}

/** `paddingX` -> `padding_x`. Already-snake_case keys pass through. */
export function toDatabaseKey(key: string): string {
  return key.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase();
}

/** Normalizes an arbitrary JSON object into canonical camelCase scalar values. */
export function toCanonicalValues(input: unknown): Record<string, string | number | boolean> {
  if (!input || typeof input !== "object" || Array.isArray(input)) return {};
  const out: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      out[toCanonicalKey(key)] = value;
    }
  }
  return out;
}
