import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { componentAssets } from "../src/data/components";
import { generatedCatalogAssets } from "../src/data/generated-catalog";
import { verifiedAssetBlueprints } from "../src/data/verified-assets";
import { verifiedAssetBlueprintsPhase2 } from "../src/data/verified-assets-phase2";
import {
  PHASE_3_OSS_LICENSE_URL,
  PHASE_3_OSS_REVISION,
  PHASE_3_OSS_SOURCES,
  verifiedAssetBlueprintsPhase3,
  verifiedAssetsPhase3,
} from "../src/data/verified-assets-phase3";
import {
  verifiedAssetBlueprintsPhase4,
  verifiedAssetsPhase4,
} from "../src/data/verified-assets-phase4";
import {
  verifiedAssetBlueprintsPhase5,
  verifiedAssetsPhase5,
} from "../src/data/verified-assets-phase5";
import {
  verifiedAssetBlueprintsPhase6,
  verifiedAssetsPhase6,
} from "../src/data/verified-assets-phase6";
import {
  verifiedAssetBlueprintsPhase7,
  verifiedAssetsPhase7,
} from "../src/data/verified-assets-phase7";
import {
  verifiedAssetBlueprintsPhase8,
  verifiedAssetsPhase8,
} from "../src/data/verified-assets-phase8";
import {
  verifiedAssetBlueprintsPhase9,
  verifiedAssetsPhase9,
} from "../src/data/verified-assets-phase9";
import {
  verifiedAssetBlueprintsPhase10,
  verifiedAssetsPhase10,
} from "../src/data/verified-assets-phase10";
import { libraryBlueprints, verifiedAssetsPhase11 } from "../src/data/verified-assets-phase11";
import { audioBlueprints, verifiedAssetsPhase11b } from "../src/data/verified-assets-phase11b";
import { botanicalBlueprints, verifiedAssetsPhase11c } from "../src/data/verified-assets-phase11c";
import {
  observatoryBlueprints,
  verifiedAssetsPhase11d,
} from "../src/data/verified-assets-phase11d";
import {
  archaeologyBlueprints,
  verifiedAssetsPhase11e,
} from "../src/data/verified-assets-phase11e";
import { geologyBlueprints, verifiedAssetsPhase11f } from "../src/data/verified-assets-phase11f";
import { filmBlueprints, verifiedAssetsPhase11g } from "../src/data/verified-assets-phase11g";
import { liveEventBlueprints, verifiedAssetsPhase11h } from "../src/data/verified-assets-phase11h";
import { shelterBlueprints, verifiedAssetsPhase11i } from "../src/data/verified-assets-phase11i";
import {
  museumLogisticsBlueprints,
  verifiedAssetsPhase11j,
} from "../src/data/verified-assets-phase11j";
import {
  localizationBlueprints,
  verifiedAssetsPhase11k,
} from "../src/data/verified-assets-phase11k";
import { garmentBlueprints, verifiedAssetsPhase11l } from "../src/data/verified-assets-phase11l";
import { publishingBlueprints, verifiedAssetsPhase11m } from "../src/data/verified-assets-phase11m";
import {
  seedProductionBlueprints,
  verifiedAssetsPhase11n,
} from "../src/data/verified-assets-phase11n";
import { hasLazyVerifiedImplementation } from "../src/data/verified-implementation-registry";
import { VERIFIED_PREVIEW_REGISTRY } from "../src/data/verified-preview-registry";
import { isConceptAsset, isVerifiedAsset } from "../src/domain/catalog/verified";

const EXPECTED_CATEGORY_SIZE = 10;
const EXPECTED_PHASE_SIZE = 100;
const EXPECTED_CATEGORY_COUNT =
  100 +
  Number(libraryBlueprints.length > 0) +
  Number(audioBlueprints.length > 0) +
  Number(botanicalBlueprints.length > 0) +
  Number(observatoryBlueprints.length > 0) +
  Number(archaeologyBlueprints.length > 0) +
  Number(geologyBlueprints.length > 0) +
  Number(filmBlueprints.length > 0) +
  Number(liveEventBlueprints.length > 0) +
  Number(shelterBlueprints.length > 0) +
  Number(museumLogisticsBlueprints.length > 0) +
  Number(localizationBlueprints.length > 0) +
  Number(garmentBlueprints.length > 0) +
  Number(publishingBlueprints.length > 0) +
  Number(seedProductionBlueprints.length > 0);
const EXPECTED_VERIFIED_TOTAL =
  EXPECTED_CATEGORY_SIZE * 100 +
  libraryBlueprints.length +
  audioBlueprints.length +
  botanicalBlueprints.length +
  observatoryBlueprints.length +
  archaeologyBlueprints.length +
  geologyBlueprints.length +
  filmBlueprints.length +
  liveEventBlueprints.length +
  shelterBlueprints.length +
  museumLogisticsBlueprints.length +
  localizationBlueprints.length +
  garmentBlueprints.length +
  publishingBlueprints.length +
  seedProductionBlueprints.length;

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const verified = componentAssets.filter(isVerifiedAsset);
const concepts = componentAssets.filter(isConceptAsset);

assert(
  verified.length === EXPECTED_VERIFIED_TOTAL,
  `Expected ${EXPECTED_VERIFIED_TOTAL} verified assets, got ${verified.length}`,
);
assert(
  verifiedAssetBlueprints.length === EXPECTED_PHASE_SIZE,
  `Phase 1 must remain exactly ${EXPECTED_PHASE_SIZE} verified assets`,
);
assert(
  verifiedAssetBlueprintsPhase2.length === EXPECTED_PHASE_SIZE,
  `Phase 2 must contain exactly ${EXPECTED_PHASE_SIZE} verified assets`,
);
assert(
  verifiedAssetBlueprintsPhase3.length === EXPECTED_PHASE_SIZE,
  `Phase 3 must contain exactly ${EXPECTED_PHASE_SIZE} verified assets`,
);
assert(
  verifiedAssetBlueprintsPhase4.length === EXPECTED_PHASE_SIZE,
  `Phase 4 must contain exactly ${EXPECTED_PHASE_SIZE} verified assets`,
);
assert(
  verifiedAssetBlueprintsPhase5.length === EXPECTED_PHASE_SIZE,
  `Phase 5 must contain exactly ${EXPECTED_PHASE_SIZE} verified assets`,
);
assert(
  verifiedAssetBlueprintsPhase6.length === EXPECTED_PHASE_SIZE,
  `Phase 6 must contain exactly ${EXPECTED_PHASE_SIZE} verified assets`,
);
assert(
  verifiedAssetBlueprintsPhase7.length === EXPECTED_PHASE_SIZE,
  `Phase 7 must contain exactly ${EXPECTED_PHASE_SIZE} verified assets`,
);
assert(
  verifiedAssetBlueprintsPhase8.length === EXPECTED_PHASE_SIZE,
  `Phase 8 must contain exactly ${EXPECTED_PHASE_SIZE} verified assets`,
);
assert(
  verifiedAssetBlueprintsPhase9.length === EXPECTED_PHASE_SIZE,
  `Phase 9 must contain exactly ${EXPECTED_PHASE_SIZE} verified assets`,
);
assert(
  verifiedAssetBlueprintsPhase10.length === EXPECTED_PHASE_SIZE,
  `Phase 10 must contain exactly ${EXPECTED_PHASE_SIZE} verified assets`,
);
assert(
  libraryBlueprints.length === 10,
  "Phase 11 public-library batch must contain ten complete designs",
);
assert(audioBlueprints.length === 10, "Phase 11b audio batch must contain ten complete designs");
assert(
  botanicalBlueprints.length === 10,
  "Phase 11c botanical batch must contain ten complete designs",
);
assert(
  observatoryBlueprints.length === 10,
  "Phase 11d observatory batch must contain ten complete designs",
);
assert(
  archaeologyBlueprints.length === 10,
  "Phase 11e archaeology batch must contain ten complete designs",
);
assert(
  geologyBlueprints.length === 10,
  "Phase 11f geology batch must contain ten complete designs",
);
assert(
  filmBlueprints.length === 10,
  "Phase 11g film-production batch must contain ten complete designs",
);
assert(
  liveEventBlueprints.length === 10,
  "Phase 11h live-event batch must contain ten complete designs",
);
assert(
  shelterBlueprints.length === 10,
  "Phase 11i emergency-shelter batch must contain ten complete designs",
);
assert(
  museumLogisticsBlueprints.length === 10,
  "Phase 11j museum-logistics batch must contain ten complete designs",
);
assert(
  localizationBlueprints.length === 10,
  "Phase 11k localization batch must contain ten complete designs",
);
assert(
  garmentBlueprints.length === 10,
  "Phase 11l garment batch must contain ten complete designs",
);
assert(
  publishingBlueprints.length === 10,
  "Phase 11m publishing batch must contain ten complete designs",
);
assert(
  seedProductionBlueprints.length === 10,
  "Phase 11n seed-production batch must contain ten complete designs",
);
assert(
  verifiedAssetBlueprints.length +
    verifiedAssetBlueprintsPhase2.length +
    verifiedAssetBlueprintsPhase3.length +
    verifiedAssetBlueprintsPhase4.length +
    verifiedAssetBlueprintsPhase5.length +
    verifiedAssetBlueprintsPhase6.length +
    verifiedAssetBlueprintsPhase7.length +
    verifiedAssetBlueprintsPhase8.length +
    verifiedAssetBlueprintsPhase9.length +
    verifiedAssetBlueprintsPhase10.length +
    libraryBlueprints.length +
    audioBlueprints.length +
    botanicalBlueprints.length +
    observatoryBlueprints.length +
    archaeologyBlueprints.length +
    geologyBlueprints.length +
    filmBlueprints.length +
    liveEventBlueprints.length +
    shelterBlueprints.length +
    museumLogisticsBlueprints.length +
    localizationBlueprints.length +
    garmentBlueprints.length +
    publishingBlueprints.length +
    seedProductionBlueprints.length ===
    EXPECTED_VERIFIED_TOTAL,
  "The deterministic intake manifests and loaded verified dataset must have the same size",
);
assert(
  concepts.length === generatedCatalogAssets.length,
  "Every generated concept must remain a concept",
);
assert(concepts.length === 3000, `Expected the existing 3000 concepts, got ${concepts.length}`);
assert(
  generatedCatalogAssets.every((asset) => !isVerifiedAsset(asset)),
  "A concept leaked into verified results",
);

const unique = (values: string[], label: string) => {
  const seen = new Set<string>();
  for (const value of values) {
    assert(!seen.has(value), `${label} must be unique: ${value}`);
    seen.add(value);
  }
};

unique(
  componentAssets.map((asset) => asset.id),
  "Catalog IDs",
);
unique(
  componentAssets.map((asset) => asset.slug),
  "Catalog slugs",
);
unique(
  verified.map((asset) => asset.verification.functionalFamily),
  "Verified functional families",
);
unique(
  verified.map((asset) => asset.verification.functionalSpec),
  "Verified functional specs",
);
unique(
  verified.map((asset) => asset.verification.previewKey),
  "Verified preview keys",
);

const categoryCounts = new Map<string, number>();
for (const asset of verified) {
  categoryCounts.set(asset.categorySlug, (categoryCounts.get(asset.categorySlug) ?? 0) + 1);

  const contract = asset.verification;
  assert(
    contract.previewKey in VERIFIED_PREVIEW_REGISTRY,
    `${asset.id} has no preview registry entry`,
  );
  assert(
    contract.previewBehavior.trim().length >= 40,
    `${asset.id} has an incomplete preview behavior`,
  );
  assert(
    contract.functionalSpec.trim().length >= 40,
    `${asset.id} has an incomplete functional spec`,
  );
  assert(
    contract.accessibility.trim().length >= 30,
    `${asset.id} is missing accessibility consideration`,
  );
  assert(
    contract.reducedMotion.trim().length >= 30,
    `${asset.id} is missing reduced-motion consideration`,
  );
  assert(
    contract.mobileTouch.trim().length >= 30,
    `${asset.id} is missing mobile/touch consideration`,
  );
  assert(contract.evidence.length >= 2, `${asset.id} is missing validation evidence`);

  if (contract.origin === "oss-adapted") {
    assert(contract.source, `${asset.id} is adapted but has no exact source metadata`);
    assert(
      /^https:\/\/github\.com\//.test(contract.source.repositoryUrl),
      `${asset.id} has an invalid source repository URL`,
    );
    assert(
      /^[0-9a-f]{7,40}$/i.test(contract.source.revision),
      `${asset.id} has an invalid source revision`,
    );
    assert(contract.source.sourcePath.trim().length > 0, `${asset.id} has no source path`);
    assert(
      contract.license.kind === "open-source",
      `${asset.id} has incompatible license metadata`,
    );
    assert(/^https:\/\//.test(contract.license.url ?? ""), `${asset.id} has no license URL`);
  } else {
    assert(!contract.source, `${asset.id} is original and must not imply an external source`);
    assert(
      contract.license.kind === "project-original",
      `${asset.id} must use project-original license metadata`,
    );
    assert(
      contract.license.spdx === "LicenseRef-FABRIK-Original",
      `${asset.id} has invalid original license metadata`,
    );
  }

  const implementations = asset.code?.filter((sample) => sample.framework !== "prompt") ?? [];
  const hasLazyImplementation =
    contract.implementationKey === contract.previewKey &&
    hasLazyVerifiedImplementation(contract.implementationKey);
  assert(
    implementations.length >= 1 || hasLazyImplementation,
    `${asset.id} has no real implementation sample`,
  );
  assert(
    asset.frameworks.includes("react") && asset.frameworks.includes("tailwind"),
    `${asset.id} must declare React and Tailwind`,
  );
  if (implementations.length > 0) {
    assert(
      implementations.some(
        (sample) =>
          sample.framework === "react" &&
          sample.language === "tsx" &&
          sample.code.includes("export function") &&
          sample.code.includes("className=") &&
          sample.code.includes("onClick=") &&
          sample.code.includes(`data-fabrik-preview=${JSON.stringify(asset.preview)}`),
      ),
      `${asset.id} does not contain a concrete React + Tailwind sample tied to its preview`,
    );
  }
}

assert(verifiedAssetsPhase3.length === EXPECTED_PHASE_SIZE, "Phase 3 dataset is incomplete");
assert(verifiedAssetsPhase4.length === EXPECTED_PHASE_SIZE, "Phase 4 dataset is incomplete");
assert(verifiedAssetsPhase5.length === EXPECTED_PHASE_SIZE, "Phase 5 dataset is incomplete");
assert(verifiedAssetsPhase6.length === EXPECTED_PHASE_SIZE, "Phase 6 dataset is incomplete");
assert(verifiedAssetsPhase7.length === EXPECTED_PHASE_SIZE, "Phase 7 dataset is incomplete");
assert(verifiedAssetsPhase8.length === EXPECTED_PHASE_SIZE, "Phase 8 dataset is incomplete");
assert(verifiedAssetsPhase9.length === EXPECTED_PHASE_SIZE, "Phase 9 dataset is incomplete");
assert(verifiedAssetsPhase10.length === EXPECTED_PHASE_SIZE, "Phase 10 dataset is incomplete");
assert(verifiedAssetsPhase11.length === libraryBlueprints.length, "Phase 11 dataset is incomplete");
assert(verifiedAssetsPhase11b.length === audioBlueprints.length, "Phase 11b dataset is incomplete");
assert(
  verifiedAssetsPhase11c.length === botanicalBlueprints.length,
  "Phase 11c dataset is incomplete",
);
assert(
  verifiedAssetsPhase11d.length === observatoryBlueprints.length,
  "Phase 11d dataset is incomplete",
);
assert(
  verifiedAssetsPhase11e.length === archaeologyBlueprints.length,
  "Phase 11e dataset is incomplete",
);
assert(
  verifiedAssetsPhase11f.length === geologyBlueprints.length,
  "Phase 11f dataset is incomplete",
);
assert(verifiedAssetsPhase11g.length === filmBlueprints.length, "Phase 11g dataset is incomplete");
assert(
  verifiedAssetsPhase11h.length === liveEventBlueprints.length,
  "Phase 11h dataset is incomplete",
);
assert(
  verifiedAssetsPhase11i.length === shelterBlueprints.length,
  "Phase 11i dataset is incomplete",
);
assert(
  verifiedAssetsPhase11j.length === museumLogisticsBlueprints.length,
  "Phase 11j dataset is incomplete",
);
assert(
  verifiedAssetsPhase11k.length === localizationBlueprints.length,
  "Phase 11k dataset is incomplete",
);
assert(
  verifiedAssetsPhase11l.length === garmentBlueprints.length,
  "Phase 11l dataset is incomplete",
);
assert(
  verifiedAssetsPhase11m.length === publishingBlueprints.length,
  "Phase 11m dataset is incomplete",
);
assert(
  verifiedAssetsPhase11n.length === seedProductionBlueprints.length,
  "Phase 11n dataset is incomplete",
);
assert(
  verifiedAssetsPhase4.every((asset) => asset.origin === "fabrik-original"),
  "Phase 4 must remain FABRIK-original so every copy-ready template has unambiguous reuse provenance",
);
assert(
  verifiedAssetsPhase4.every((asset) => asset.type === "template"),
  "Phase 4 must expose all 100 additions as reusable templates",
);
unique(
  verifiedAssetBlueprintsPhase4.map((item) => item.behavior),
  "Phase 4 interaction behaviors",
);
unique(
  verifiedAssetBlueprintsPhase4.map((item) => `${item.layoutFamily}:${item.variant}`),
  "Phase 4 presentation recipes",
);
assert(
  new Set(verifiedAssetBlueprintsPhase4.map((item) => item.layoutFamily)).size === 10,
  "Phase 4 must retain ten distinct presentation families",
);
for (let family = 0; family < 10; family += 1) {
  const variants = verifiedAssetBlueprintsPhase4
    .filter((item) => item.layoutFamily === family)
    .map((item) => item.variant);
  assert(
    variants.length === 10 && new Set(variants).size === 10,
    `Phase 4 presentation family ${family} must expose ten distinct structures`,
  );
}
assert(
  verifiedAssetsPhase5.every((asset) => asset.origin === "fabrik-original"),
  "Phase 5 must remain FABRIK-original",
);
assert(
  verifiedAssetsPhase5.every((asset) => asset.type === "template"),
  "Phase 5 must expose all additions as reusable templates",
);
unique(
  verifiedAssetBlueprintsPhase5.map((item) => item.behavior),
  "Phase 5 interaction behaviors",
);
unique(
  verifiedAssetBlueprintsPhase5.map((item) => `${item.layoutFamily}:${item.variant}`),
  "Phase 5 presentation recipes",
);
assert(
  new Set(verifiedAssetBlueprintsPhase5.map((item) => item.layoutFamily)).size === 10,
  "Phase 5 must retain ten distinct presentation families",
);
assert(
  verifiedAssetsPhase6.every(
    (asset) => asset.origin === "fabrik-original" && asset.type === "template",
  ),
  "Phase 6 must contain 100 FABRIK-original templates",
);
unique(
  verifiedAssetBlueprintsPhase6.map((item) => item.behavior),
  "Phase 6 interaction behaviors",
);
unique(
  verifiedAssetBlueprintsPhase6.map((item) => `${item.layoutFamily}:${item.variant}`),
  "Phase 6 presentation recipes",
);
assert(
  verifiedAssetsPhase7.every(
    (asset) => asset.origin === "fabrik-original" && asset.type === "template",
  ),
  "Phase 7 must contain 100 FABRIK-original templates",
);
unique(
  verifiedAssetBlueprintsPhase7.map((item) => item.behavior),
  "Phase 7 interaction behaviors",
);
unique(
  verifiedAssetBlueprintsPhase7.map((item) => `${item.layoutFamily}:${item.variant}`),
  "Phase 7 presentation recipes",
);
assert(
  verifiedAssetsPhase8.every(
    (asset) => asset.origin === "fabrik-original" && asset.type === "template",
  ),
  "Phase 8 must contain 100 FABRIK-original templates",
);
unique(
  verifiedAssetBlueprintsPhase8.map((item) => item.behavior),
  "Phase 8 interaction behaviors",
);
unique(
  verifiedAssetBlueprintsPhase8.map((item) => `${item.layoutFamily}:${item.variant}`),
  "Phase 8 presentation recipes",
);
assert(
  verifiedAssetsPhase9.every(
    (asset) => asset.origin === "fabrik-original" && asset.type === "template",
  ),
  "Phase 9 must contain 100 FABRIK-original templates",
);
unique(
  verifiedAssetBlueprintsPhase9.map((item) => item.behavior),
  "Phase 9 interaction behaviors",
);
unique(
  verifiedAssetBlueprintsPhase9.map((item) => `${item.layoutFamily}:${item.variant}`),
  "Phase 9 presentation recipes",
);
assert(
  verifiedAssetsPhase10.every(
    (asset) => asset.origin === "fabrik-original" && asset.type === "template",
  ),
  "Phase 10 must contain 100 FABRIK-original templates",
);
unique(
  verifiedAssetBlueprintsPhase10.map((item) => item.behavior),
  "Phase 10 interaction behaviors",
);
unique(
  verifiedAssetBlueprintsPhase10.map((item) => `${item.layoutFamily}:${item.variant}`),
  "Phase 10 presentation recipes",
);
unique(
  libraryBlueprints.map((item) => item.job),
  "Phase 11 library jobs",
);
unique(
  libraryBlueprints.map((item) => item.behavior),
  "Phase 11 interaction behaviors",
);
unique(
  audioBlueprints.map((item) => item.job),
  "Phase 11b audio jobs",
);
unique(
  audioBlueprints.map((item) => item.behavior),
  "Phase 11b interaction behaviors",
);
unique(
  botanicalBlueprints.map((item) => item.job),
  "Phase 11c botanical jobs",
);
unique(
  botanicalBlueprints.map((item) => item.behavior),
  "Phase 11c interaction behaviors",
);
unique(
  botanicalBlueprints.map((item) => item.mobile),
  "Phase 11c responsive contracts",
);
unique(
  observatoryBlueprints.map((item) => item.job),
  "Phase 11d observatory jobs",
);
unique(
  observatoryBlueprints.map((item) => item.behavior),
  "Phase 11d interaction behaviors",
);
unique(
  observatoryBlueprints.map((item) => item.mobile),
  "Phase 11d responsive contracts",
);
unique(
  archaeologyBlueprints.map((item) => item.job),
  "Phase 11e archaeology jobs",
);
unique(
  archaeologyBlueprints.map((item) => item.behavior),
  "Phase 11e interaction behaviors",
);
unique(
  archaeologyBlueprints.map((item) => item.mobile),
  "Phase 11e responsive contracts",
);
unique(
  geologyBlueprints.map((item) => item.job),
  "Phase 11f geology jobs",
);
unique(
  geologyBlueprints.map((item) => item.behavior),
  "Phase 11f geology behaviors",
);
unique(
  filmBlueprints.map((item) => item.job),
  "Phase 11g film-production jobs",
);
unique(
  filmBlueprints.map((item) => item.behavior),
  "Phase 11g film-production behaviors",
);
unique(
  liveEventBlueprints.map((item) => item.job),
  "Phase 11h live-event jobs",
);
unique(
  liveEventBlueprints.map((item) => item.behavior),
  "Phase 11h live-event behaviors",
);
unique(
  shelterBlueprints.map((item) => item.job),
  "Phase 11i emergency-shelter jobs",
);
unique(
  shelterBlueprints.map((item) => item.behavior),
  "Phase 11i emergency-shelter behaviors",
);
unique(
  museumLogisticsBlueprints.map((item) => item.job),
  "Phase 11j museum-logistics jobs",
);
unique(
  museumLogisticsBlueprints.map((item) => item.behavior),
  "Phase 11j museum-logistics behaviors",
);
unique(
  localizationBlueprints.map((item) => item.job),
  "Phase 11k localization jobs",
);
unique(
  localizationBlueprints.map((item) => item.behavior),
  "Phase 11k localization behaviors",
);
unique(
  garmentBlueprints.map((item) => item.job),
  "Phase 11l garment jobs",
);
unique(
  garmentBlueprints.map((item) => item.behavior),
  "Phase 11l garment behaviors",
);
unique(
  publishingBlueprints.map((item) => item.job),
  "Phase 11m publishing jobs",
);
unique(
  publishingBlueprints.map((item) => item.behavior),
  "Phase 11m publishing behaviors",
);
unique(
  seedProductionBlueprints.map((item) => item.job),
  "Phase 11n seed-production jobs",
);
unique(
  seedProductionBlueprints.map((item) => item.behavior),
  "Phase 11n seed-production behaviors",
);

const contentTokens = (value: string) =>
  new Set(
    value
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/\s+/)
      .filter((token) => token.length > 3),
  );
const similarity = (left: string, right: string) => {
  const a = contentTokens(left);
  const b = contentTokens(right);
  const overlap = [...a].filter((token) => b.has(token)).length;
  return overlap / Math.max(1, a.size + b.size - overlap);
};
for (let left = 0; left < verified.length; left += 1) {
  for (let right = left + 1; right < verified.length; right += 1) {
    const a = verified[left]!;
    const b = verified[right]!;
    assert(
      similarity(a.description, b.description) < 0.86,
      `Near-duplicate descriptions: ${a.id} and ${b.id}`,
    );
    assert(
      similarity(a.verification.previewBehavior, b.verification.previewBehavior) < 0.86,
      `Near-duplicate preview behaviors: ${a.id} and ${b.id}`,
    );
  }
}
const adaptedPhase3 = verifiedAssetsPhase3.filter((asset) => asset.origin === "oss-adapted");
const originalPhase3 = verifiedAssetsPhase3.filter((asset) => asset.origin === "fabrik-original");
assert(adaptedPhase3.length === 10, "Phase 3 must contain exactly 10 OSS adaptations");
assert(originalPhase3.length === 90, "Phase 3 must contain exactly 90 FABRIK originals");
unique(
  Object.values(PHASE_3_OSS_SOURCES).map((source) => source.sourcePath),
  "Phase 3 OSS source paths",
);
for (const asset of adaptedPhase3) {
  assert(
    asset.verification.source?.revision === PHASE_3_OSS_REVISION,
    `${asset.id} is not pinned to the reviewed OSS revision`,
  );
  assert(
    asset.verification.license.spdx === "MIT",
    `${asset.id} must record the MIT SPDX identifier`,
  );
  assert(
    asset.verification.license.url === PHASE_3_OSS_LICENSE_URL,
    `${asset.id} must link to the reviewed license revision`,
  );
  assert(
    Boolean(PHASE_3_OSS_SOURCES[asset.slug]),
    `${asset.id} is missing from the deterministic OSS intake manifest`,
  );
}

assert(
  categoryCounts.size === EXPECTED_CATEGORY_COUNT,
  `Expected ${EXPECTED_CATEGORY_COUNT} verified categories`,
);
for (const [category, count] of categoryCounts) {
  assert(
    count === EXPECTED_CATEGORY_SIZE,
    `${category} must contain exactly ${EXPECTED_CATEGORY_SIZE} verified assets`,
  );
}

const registeredKeys = Object.keys(VERIFIED_PREVIEW_REGISTRY);
assert(
  registeredKeys.length === EXPECTED_VERIFIED_TOTAL,
  "Preview registry must contain exactly one entry per verified asset",
);
assert(
  registeredKeys.every((key) => verified.some((asset) => asset.preview === key)),
  "Preview registry contains an orphan key",
);

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) ? [path] : [];
  });
}

for (const file of sourceFiles("src")) {
  const source = readFileSync(file, "utf8");
  assert(
    !/\b\d[\d,]*\s+(verified|Verified Designs)\b/.test(source),
    `${file} hardcodes the public verified total`,
  );
  assert(
    !/verified(?:Asset)?Count\s*=\s*\d+\b/.test(source),
    `${file} hardcodes verifiedAssetCount`,
  );
}

console.log(`Verified ${verified.length} assets across ${categoryCounts.size} categories.`);
console.log(`Confirmed ${concepts.length} concepts remain excluded from the verified predicate.`);
for (const [category, count] of [...categoryCounts].sort(([a], [b]) => a.localeCompare(b))) {
  console.log(`- ${category}: ${count}`);
}
