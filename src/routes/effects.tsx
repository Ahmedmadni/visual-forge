import { createFileRoute } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { AssetBrowser } from "@/components/library/AssetBrowser";
import { componentAssets } from "@/data/components";

export const Route = createFileRoute("/effects")({
  head: () => ({
    meta: [
      { title: "Visual Effects — FABRIK" },
      {
        name: "description",
        content:
          "Glass, glow, spotlight, gradient border and dock effects with the exact CSS behind each one.",
      },
      { property: "og:title", content: "Visual Effects — FABRIK" },
      {
        property: "og:description",
        content: "Surface treatments and motion effects with copy-ready CSS.",
      },
    ],
  }),
  component: Effects,
});

function Effects() {
  const assets = componentAssets.filter(
    (asset) =>
      asset.type === "effect" || asset.style === "glass" || asset.tags.includes("gradient"),
  );

  return (
    <PageBody>
      <PageHeader
        eyebrow="Effects"
        title="Visual Effects"
        description="Surface treatments — glass, spotlight, gradient borders and floating docks. Each one ships the precise CSS, not an approximation."
      />
      <AssetBrowser assets={assets} />
    </PageBody>
  );
}
