import { readFileSync } from "node:fs";
import { componentAssets } from "../src/data/components";
import { verifiedAssetsPhase2 } from "../src/data/verified-assets-phase2";
import { verifiedAssetsPhase3 } from "../src/data/verified-assets-phase3";
import { PHASE_3_IMPLEMENTATIONS } from "../src/data/verified-implementations-phase3";
import { VERIFIED_PREVIEW_REGISTRY } from "../src/data/verified-preview-registry";
import { isVerifiedAsset } from "../src/domain/catalog/verified";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const verified = componentAssets.filter(isVerifiedAsset);
assert(verified.length === 300, `Expected 300 verified assets, received ${verified.length}`);
assert(verifiedAssetsPhase2.length === 100, "Phase 2 must remain exactly 100 assets");
assert(verifiedAssetsPhase3.length === 100, "Phase 3 must remain exactly 100 assets");

for (const asset of verifiedAssetsPhase2) {
  const sample = asset.code.find((entry) => entry.framework === "react")?.code ?? "";
  assert(sample.includes("min-h-11"), `${asset.id} has no 44px-equivalent primary target`);
  assert(sample.includes("focus-visible:"), `${asset.id} has no visible keyboard focus style`);
  assert(sample.includes("aria-label="), `${asset.id} has no programmatic name`);
  assert(sample.includes('aria-live="polite"'), `${asset.id} has no state announcement channel`);
  assert(sample.includes("motion-reduce:"), `${asset.id} does not encode reduced-motion behavior`);
  assert(
    asset.verification.evidence.some((evidence) => evidence.validator === "phase-2-browser-a11y"),
    `${asset.id} is missing Phase 2 accessibility evidence`,
  );
}

for (const asset of verifiedAssetsPhase3) {
  const sample = PHASE_3_IMPLEMENTATIONS[asset.preview]?.code ?? "";
  assert(sample.includes("min-h-11"), `${asset.id} has no 44px-equivalent primary target`);
  assert(sample.includes("focus-visible:"), `${asset.id} has no visible keyboard focus style`);
  assert(/aria-(label|pressed|live)=/.test(sample), `${asset.id} has no programmatic state`);
  assert(sample.includes('aria-live="polite"'), `${asset.id} has no state announcement channel`);
  assert(sample.includes("motion-reduce:"), `${asset.id} does not encode reduced-motion behavior`);
  assert(
    asset.verification.evidence.some((evidence) => evidence.validator === "phase-3-browser-a11y"),
    `${asset.id} is missing Phase 3 accessibility evidence`,
  );
}

const loader = readFileSync("src/components/library/VerifiedAssetPreviewLoader.tsx", "utf8");
assert(loader.includes("lazy(() =>"), "Verified previews must be loaded lazily");
assert(loader.includes("Suspense"), "Lazy previews must expose a stable loading state");
assert(
  loader.includes("motion-reduce:animate-none"),
  "Preview fallback must respect reduced motion",
);

for (const file of [
  "src/components/library/VerifiedAssetPreview.tsx",
  "src/components/library/Phase2VerifiedAssetPreview.tsx",
  "src/components/library/Phase3VerifiedAssetPreview.tsx",
]) {
  const source = readFileSync(file, "utf8");
  assert(source.includes("data-verified-preview"), `${file} is not tied to verified preview keys`);
  assert(source.includes("motion-reduce:"), `${file} has no reduced-motion override`);
  assert(/aria-|role=/.test(source), `${file} has no accessibility semantics`);
  assert(/min-h-11|size-11/.test(source), `${file} has no touch-sized interaction`);
}

assert(
  Object.keys(VERIFIED_PREVIEW_REGISTRY).length === verified.length,
  "Every verified asset must retain exactly one registered preview",
);

console.log(
  `Verified accessibility contracts for ${verifiedAssetsPhase2.length + verifiedAssetsPhase3.length} Phase 2–3 assets and lazy preview loading for ${verified.length} total assets.`,
);
