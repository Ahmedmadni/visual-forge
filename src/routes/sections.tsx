import { createFileRoute } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { AssetBrowser } from "@/components/library/AssetBrowser";
import { componentAssets } from "@/data/components";

export const Route = createFileRoute("/sections")({
  head: () => ({
    meta: [
      { title: "Page Sections — FABRIK" },
      {
        name: "description",
        content:
          "Full-width blocks: heroes, bento feature grids, pricing and social proof — ready to compose into a page.",
      },
      { property: "og:title", content: "Page Sections — FABRIK" },
      {
        property: "og:description",
        content: "Composable hero, feature and pricing sections with live previews.",
      },
    ],
  }),
  component: Sections,
});

function Sections() {
  const assets = componentAssets.filter((asset) => asset.type === "section");

  return (
    <PageBody>
      <PageHeader
        eyebrow="Sections"
        title="Page Sections"
        description="Larger compositions that fill a viewport band. Use them as page scaffolding, then swap in your own copy and imagery."
      />
      <AssetBrowser assets={assets} />
    </PageBody>
  );
}
