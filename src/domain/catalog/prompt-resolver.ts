import { toCanonicalKey, toDatabaseKey } from "./normalize";
import type { CanonicalValues } from "./types";

export interface PromptResolution {
  resolvedText: string;
  missingRequiredPlaceholders: string[];
  unresolvedPlaceholders: string[];
  isValid: boolean;
}
const placeholderPattern = /{{\s*([a-zA-Z0-9_]+)\s*}}/g;
function placeholderKey(value: string): string {
  const match = /^{{\s*([a-zA-Z0-9_]+)\s*}}$/.exec(value);
  return match?.[1] ?? value;
}

function isMissing(value: string | number | boolean | undefined): boolean {
  return value === undefined || (typeof value === "string" && value.trim() === "");
}

export function resolvePrompt(
  templateText: string,
  requiredPlaceholders: string[],
  values: CanonicalValues,
): PromptResolution {
  const databaseValues = Object.fromEntries(
    Object.entries(values).map(([key, value]) => [toDatabaseKey(key), value]),
  );
  const missingRequiredPlaceholders = requiredPlaceholders.filter((key) => {
    const value = databaseValues[toDatabaseKey(toCanonicalKey(placeholderKey(key)))];
    return isMissing(value);
  });
  const resolvedText = templateText.replace(placeholderPattern, (match, key: string) => {
    const value = databaseValues[toDatabaseKey(toCanonicalKey(key))];
    return isMissing(value) ? match : String(value);
  });
  const unresolvedPlaceholders = [...resolvedText.matchAll(placeholderPattern)]
    .map((match) => match[1])
    .filter((key): key is string => Boolean(key));
  return {
    resolvedText,
    missingRequiredPlaceholders,
    unresolvedPlaceholders,
    isValid: missingRequiredPlaceholders.length === 0 && unresolvedPlaceholders.length === 0,
  };
}
