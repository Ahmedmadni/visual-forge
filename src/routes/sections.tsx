import { createFileRoute } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { AssetBrowser } from "@/components/library/AssetBrowser";
import { componentAssets } from "@/data/components";
import { useLocale } from "@/lib/locale";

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
  const { t } = useLocale();

  return (
    <PageBody>
      <PageHeader
        eyebrow={t("sections.eyebrow")}
        title={t("sections.title")}
        description={t("sections.description")}
      />
      <AssetBrowser assets={assets} />
    </PageBody>
  );
}
