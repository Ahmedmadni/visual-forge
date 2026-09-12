import type { CodeSample, VerifiedCategorySlug, VerifiedPreviewKey } from "./types";
import { VERIFIED_PREVIEW_REGISTRY } from "./verified-preview-registry";

const phase3Categories = new Set<VerifiedCategorySlug>([
  "customer-support",
  "finance-billing",
  "developer-tools",
  "healthcare-wellness",
  "learning-assessment",
  "travel-hospitality",
  "logistics-operations",
  "hr-people",
  "legal-compliance",
  "iot-device-control",
]);

export function hasLazyVerifiedImplementation(key: unknown): key is VerifiedPreviewKey {
  if (typeof key !== "string") return false;
  const entry = VERIFIED_PREVIEW_REGISTRY[key as VerifiedPreviewKey];
  return Boolean(entry && phase3Categories.has(entry.category));
}

export async function loadVerifiedImplementation(key: VerifiedPreviewKey): Promise<CodeSample[]> {
  if (!hasLazyVerifiedImplementation(key)) {
    throw new Error(`Unknown lazy verified implementation: ${key}`);
  }
  const { PHASE_3_IMPLEMENTATIONS } = await import("./verified-implementations-phase3");
  const sample = PHASE_3_IMPLEMENTATIONS[key];
  if (!sample) throw new Error(`Missing lazy verified implementation: ${key}`);
  return [sample];
}
