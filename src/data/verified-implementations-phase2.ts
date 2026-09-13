import { buildVerifiedImplementation } from "./verified-implementation-builder";
import { verifiedAssetBlueprintsPhase2 } from "./verified-assets-phase2";
import type { CodeSample, VerifiedPreviewKey } from "./types";

export function getPhase2Implementation(key: VerifiedPreviewKey): CodeSample | undefined {
  const item = verifiedAssetBlueprintsPhase2.find(
    (candidate) => `verified:${candidate.category}:${candidate.slug}` === key,
  );
  if (!item) return undefined;
  const semantic =
    item.category === "content-publishing"
      ? "article"
      : item.category === "maps-location"
        ? "section"
        : "div";
  return buildVerifiedImplementation(item, key, semantic);
}
