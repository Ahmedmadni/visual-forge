import { createFileRoute } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { AssetBrowser } from "@/components/library/AssetBrowser";
import { componentAssets } from "@/data/components";

export const Route = createFileRoute("/components/")({
  head: () => ({
    meta: [
      { title: "UI Components — FABRIK" },
      {
        name: "description",
        content:
          "Buttons, cards, navigation, loaders, tables, modals and tabs — each with a live preview and copy-ready code.",
      },
      { property: "og:title", content: "UI Components — FABRIK" },
      {
        property: "og:description",
        content: "Live previews of production-ready UI components with copy-ready code.",
      },
    ],
  }),
  component: ComponentsIndex,
});

function ComponentsIndex() {
  const assets = componentAssets.filter((asset) => asset.type === "component");

  return (
    <PageBody>
      <PageHeader
        eyebrow="Components"
        title="UI Components"
        description="Individual interface parts you can drop into an existing layout. Every card is a real, interactive render — hover it before you open the workspace."
      />
      <AssetBrowser assets={assets} />
    </PageBody>
  );
}
