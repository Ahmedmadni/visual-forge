import {
  GENERATED_CATALOG_COUNT,
  generatedCatalogAssets,
} from "../src/data/generated-catalog";

const expectedCategories = [
  "buttons",
  "navigation",
  "cards",
  "forms",
  "hero",
  "pricing",
  "testimonials",
  "footers",
  "loaders",
  "tables",
  "modals",
  "tabs",
] as const;

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

assert(
  generatedCatalogAssets.length === GENERATED_CATALOG_COUNT,
  `Expected ${GENERATED_CATALOG_COUNT} generated designs, got ${generatedCatalogAssets.length}`,
);

const ids = new Set(generatedCatalogAssets.map((asset) => asset.id));
const slugs = new Set(generatedCatalogAssets.map((asset) => asset.slug));

assert(ids.size === generatedCatalogAssets.length, "Generated asset IDs must be unique");
assert(slugs.size === generatedCatalogAssets.length, "Generated asset slugs must be unique");

for (const category of expectedCategories) {
  const assets = generatedCatalogAssets.filter((asset) => asset.categorySlug === category);
  assert(assets.length === 250, `Expected 250 ${category} designs, got ${assets.length}`);
}

for (const asset of generatedCatalogAssets) {
  assert(asset.name.trim().length > 0, `${asset.id} is missing a name`);
  assert(asset.description.trim().length > 0, `${asset.id} is missing a description`);
  assert(asset.frameworks.length > 0, `${asset.id} is missing framework coverage`);
  assert(asset.tags.length >= 3, `${asset.id} has insufficient discovery tags`);
  assert(
    asset.code?.some((sample) => sample.framework === "prompt" && sample.code.trim().length > 0),
    `${asset.id} is missing an implementation prompt`,
  );
}

console.log(
  `Verified ${generatedCatalogAssets.length} generated FABRIK designs across ${expectedCategories.length} categories.`,
);
