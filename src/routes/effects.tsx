import { createFileRoute } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { AssetBrowser } from "@/components/library/AssetBrowser";
import { componentAssets } from "@/data/components";
import { useLocale } from "@/lib/locale";

export const Route = createFileRoute("/effects")({
  head: () => ({
    meta: [
      { title: "Visual Effects — FABRIK" },
      {
        name: "description",
        content:
          "Browse surface and motion effect records from the current local FABRIK catalog with transparent concept and curated status labels.",
      },
      { property: "og:title", content: "Visual Effects — FABRIK" },
      {
        property: "og:description",
        content: "Surface treatments and motion effect records from the current FABRIK catalog.",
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
  const { t } = useLocale();

  return (
    <PageBody>
      <PageHeader
        eyebrow={t("effects.eyebrow")}
        title={t("effects.title")}
        description={t("effects.description")}
      />
      <AssetBrowser assets={assets} />
    </PageBody>
  );
}
