import type { LibraryAsset, VerifiedLibraryAsset } from "@/data/types";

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
    !asset.preview.startsWith("verified:") ||
    !nonEmpty(contract.functionalFamily) ||
    !nonEmpty(contract.functionalSpec) ||
    !nonEmpty(contract.previewBehavior) ||
    !nonEmpty(contract.accessibility) ||
    !nonEmpty(contract.reducedMotion) ||
    !nonEmpty(contract.mobileTouch) ||
    !nonEmpty(contract.license.spdx) ||
    !nonEmpty(contract.license.name) ||
    !Array.isArray(asset.code) ||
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

  return (
    asset.frameworks.includes("react") &&
    asset.frameworks.includes("tailwind") &&
    asset.code!.some(
      (sample) =>
        sample.framework === "react" &&
        sample.label === "React + Tailwind" &&
        sample.language === "tsx" &&
        sample.code.includes("export function") &&
        sample.code.includes("className=") &&
        sample.code.includes(contract.previewKey),
    )
  );
}

export function isConceptAsset(asset: LibraryAsset) {
  return asset.maturity === "concept" && asset.origin === "generated-concept";
}
