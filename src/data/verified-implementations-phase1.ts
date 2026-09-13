import { buildVerifiedImplementation } from "./verified-implementation-builder";
import { verifiedAssetBlueprints } from "./verified-assets";
import type { CodeSample, VerifiedPreviewKey } from "./types";

export function getPhase1Implementation(key: VerifiedPreviewKey): CodeSample | undefined {
  const item = verifiedAssetBlueprints.find(
    (candidate) => `verified:${candidate.category}:${candidate.slug}` === key,
  );
  if (!item) return undefined;
  const semantic =
    item.category === "verified-navigation"
      ? "nav"
      : item.category === "marketing-sections"
        ? "section"
        : "div";
  return buildVerifiedImplementation(item, key, semantic);
}
