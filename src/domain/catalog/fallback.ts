import type { AssetDetail, CustomizationControl } from "./types";

// TODO(catalog): Remove this module once the production catalog has been runtime-verified and
// the temporary local Magnetic Button fallback is no longer needed.
export async function getCatalogFallback(slug: string): Promise<AssetDetail | null> {
  if (!import.meta.env.DEV || slug !== "magnetic-button") return null;

  // Keep mock catalog code out of the production fallback path. Vite removes this DEV-only branch
  // from production builds; the repository never returns mock data in production.
  const { componentAssets } = await import("@/data/components");
  const asset = componentAssets.find((item) => item.slug === slug);
  if (!asset) return null;
  const controls: CustomizationControl[] = (asset.controls ?? []).map((control, index) => ({
    id: control.id,
    key: control.id,
    label: control.label,
    type:
      control.kind === "toggle"
        ? "boolean"
        : control.kind === "range"
          ? "range"
          : control.kind === "color"
            ? "color"
            : "text",
    defaultValue: control.defaultValue,
    min: control.min ?? null,
    max: control.max ?? null,
    step: control.step ?? null,
    unit: control.unit ?? null,
    helpText: null,
    sortOrder: index,
  }));
  return {
    id: asset.id,
    slug: asset.slug,
    name: asset.name,
    description: asset.description,
    longDescription: null,
    type: { id: "fallback-component", key: "component", name: "Component" },
    primaryCategory: { id: "fallback-buttons", slug: asset.categorySlug, name: asset.categoryName },
    isAnimated: asset.animated,
    supportsDarkMode: true,
    supportsRtl: true,
    supportsReducedMotion: true,
    publishedAt: asset.addedAt,
    variants: [
      {
        id: "fallback-default",
        slug: "default",
        name: "Default",
        description: null,
        isDefault: true,
        defaultValues: Object.fromEntries(
          controls.map((control) => [control.key, control.defaultValue]),
        ),
        sortOrder: 0,
      },
    ],
    tags: asset.tags.map((tag, index) => ({
      id: `fallback-${tag}`,
      slug: tag,
      name: tag,
      sortOrder: index,
    })),
    previewConfigs: [
      {
        id: "fallback-preview",
        previewKey: "magnetic-button",
        config: {},
        isPrimary: true,
        variantId: null,
        sortOrder: 0,
      },
    ],
    customizationControls: controls,
    implementations: (asset.code ?? [])
      .filter((sample) => sample.framework !== "prompt")
      .map((sample, index) => ({
        id: `fallback-code-${index}`,
        title: sample.label,
        sourceCode: sample.code,
        usageExample: null,
        filenameHint: null,
        installInstructions: null,
        frameworkVersionConstraint: null,
        target: {
          id: `fallback-target-${index}`,
          key: sample.framework,
          name: sample.label,
          framework: sample.framework,
          language: sample.language,
          sortOrder: index,
        },
        sortOrder: index,
      })),
    promptTemplates: [],
    source: "fallback",
  };
}
