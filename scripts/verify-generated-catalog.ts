import { GENERATED_CATALOG_COUNT, generatedCatalogAssets } from "../src/data/generated-catalog";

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

const expectedModes = new Set([
  "quiet",
  "glass",
  "aurora",
  "editorial",
  "neo",
  "mono",
  "kinetic",
  "spatial",
  "retro",
  "signal",
]);

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

assert(
  generatedCatalogAssets.length === GENERATED_CATALOG_COUNT,
  `Expected ${GENERATED_CATALOG_COUNT} generated concept records, got ${generatedCatalogAssets.length}`,
);

const ids = new Set(generatedCatalogAssets.map((asset) => asset.id));
const slugs = new Set(generatedCatalogAssets.map((asset) => asset.slug));

assert(ids.size === generatedCatalogAssets.length, "Generated concept IDs must be unique");
assert(slugs.size === generatedCatalogAssets.length, "Generated concept slugs must be unique");

for (const category of expectedCategories) {
  const assets = generatedCatalogAssets.filter((asset) => asset.categorySlug === category);
  assert(assets.length === 250, `Expected 250 ${category} concepts, got ${assets.length}`);

  const familyIndexes = new Set<number>();
  const modes = new Set<string>();

  for (const asset of assets) {
    const match = asset.id.match(/^gen-[a-z-]+-(\d+)-([a-z-]+)$/);
    assert(match, `${asset.id} does not follow the deterministic concept ID contract`);
    familyIndexes.add(Number(match[1]));
    modes.add(match[2]!);
  }

  assert(familyIndexes.size === 25, `${category} must contain exactly 25 concept families`);
  assert(modes.size === 10, `${category} must contain exactly 10 visual modes`);
  for (const mode of expectedModes) {
    assert(modes.has(mode), `${category} is missing visual mode ${mode}`);
  }
}

for (const asset of generatedCatalogAssets) {
  assert(asset.name.trim().length > 0, `${asset.id} is missing a name`);
  assert(asset.description.trim().length > 0, `${asset.id} is missing a description`);
  assert(asset.tags.length >= 3, `${asset.id} has insufficient discovery tags`);

  const promptSamples = asset.code?.filter((sample) => sample.framework === "prompt") ?? [];
  const implementationSamples = asset.code?.filter((sample) => sample.framework !== "prompt") ?? [];

  assert(promptSamples.length === 1, `${asset.id} must have exactly one implementation prompt`);
  assert(
    promptSamples[0]!.code.trim().length > 0,
    `${asset.id} has an empty implementation prompt`,
  );
  assert(
    implementationSamples.length === 0,
    `${asset.id} must not claim verified framework code while it remains a generated concept`,
  );
}

console.log(
  `Verified ${generatedCatalogAssets.length} generated FABRIK concept records across ${expectedCategories.length} categories (25 families × 10 visual modes each).`,
);
