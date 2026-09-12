import type { LibraryAsset, VerifiedLibraryAsset } from "../../data/types";
import { hasLazyVerifiedImplementation } from "../../data/verified-implementation-registry";
import { VERIFIED_PREVIEW_REGISTRY } from "../../data/verified-preview-registry";

const nonEmpty = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

/**
 * The single authority for whether an asset may be presented or counted as verified.
 * Status labels, public totals, category totals and intake validation all use this predicate.
 */
export function isVerifiedAsset(asset: LibraryAsset): asset is VerifiedLibraryAsset {
  const contract = asset.verification;
  if (
    asset.maturity !== "verified" ||
    (asset.origin !== "fabrik-original" && asset.origin !== "oss-adapted") ||
    !contract ||
    contract.status !== "verified" ||
    contract.origin !== asset.origin ||
    contract.previewKey !== asset.preview ||
    !(contract.previewKey in VERIFIED_PREVIEW_REGISTRY) ||
    !asset.preview.startsWith("verified:") ||
    !nonEmpty(contract.functionalFamily) ||
    !nonEmpty(contract.functionalSpec) ||
    !nonEmpty(contract.previewBehavior) ||
    !nonEmpty(contract.accessibility) ||
    !nonEmpty(contract.reducedMotion) ||
    !nonEmpty(contract.mobileTouch) ||
    !nonEmpty(contract.license.spdx) ||
    !nonEmpty(contract.license.name) ||
    contract.evidence.length === 0 ||
    !contract.evidence.every((item) => nonEmpty(item.validator) && nonEmpty(item.assertion))
  ) {
    return false;
  }

  if (
    contract.origin === "oss-adapted" &&
    (!contract.source ||
      !nonEmpty(contract.source.repositoryUrl) ||
      !nonEmpty(contract.source.revision) ||
      !nonEmpty(contract.source.sourcePath) ||
      contract.license.kind !== "open-source" ||
      !nonEmpty(contract.license.url))
  ) {
    return false;
  }

  const hasInlineImplementation =
    asset.frameworks.includes("react") &&
    asset.frameworks.includes("tailwind") &&
    Array.isArray(asset.code) &&
    asset.code.some(
      (sample) =>
        sample.framework === "react" &&
        sample.label === "React + Tailwind" &&
        sample.language === "tsx" &&
        sample.code.includes("export function") &&
        sample.code.includes("className=") &&
        sample.code.includes(contract.previewKey),
    );
  const hasLazyImplementation =
    asset.frameworks.includes("react") &&
    asset.frameworks.includes("tailwind") &&
    contract.implementationKey === contract.previewKey &&
    hasLazyVerifiedImplementation(contract.implementationKey);

  return hasInlineImplementation || hasLazyImplementation;
}

export function isConceptAsset(asset: LibraryAsset) {
  return asset.maturity === "concept" && asset.origin === "generated-concept";
}
