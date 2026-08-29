import { createFileRoute } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { AssetBrowser } from "@/components/library/AssetBrowser";
import { componentAssets } from "@/data/components";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore the library — FABRIK" },
      {
        name: "description",
        content:
          "One browsing surface for every asset type: components, sections, effects and more, with type, category, framework and style filters.",
      },
      { property: "og:title", content: "Explore the library — FABRIK" },
      {
        property: "og:description",
        content: "Filter every FABRIK asset by type, category, framework and style.",
      },
    ],
  }),
  component: Explore,
});

function Explore() {
  return (
    <PageBody>
      <PageHeader
        eyebrow="Explore"
        title="Everything in the library"
        description="A single browsing surface across components, sections, effects and motion. Filters compose, so you can narrow to exactly the piece you need."
      />
      <AssetBrowser assets={componentAssets} showTypeFilter />
    </PageBody>
  );
}
