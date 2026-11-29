import { createFileRoute } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { AssetBrowser } from "@/components/library/AssetBrowser";
import { ProjectRecommendations } from "@/components/library/ProjectRecommendations";
import { componentAssets } from "@/data/components";
import { useLocale } from "@/lib/locale";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore the library — FABRIK" },
      {
        name: "description",
        content:
          "Browse the local component, section and effect catalog with transparent concept and curated status labels.",
      },
      { property: "og:title", content: "Explore the library — FABRIK" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "Filter the current local FABRIK catalog by type, category, framework and style.",
      },
    ],
  }),
  component: Explore,
});

function Explore() {
  const { t } = useLocale();

  return (
    <PageBody>
      <PageHeader
        eyebrow={t("explore.eyebrow")}
        title={t("explore.title")}
        description={t("explore.description")}
      />
      <ProjectRecommendations />
      <AssetBrowser assets={componentAssets} showTypeFilter />
    </PageBody>
  );
}
