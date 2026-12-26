import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { PreviewRenderer } from "@/components/library/PreviewRenderer";
import { EmptyState } from "@/components/library/AssetBrowser";
import { FilterBar } from "@/components/library/FilterBar";
import { SaveButton } from "@/components/library/SaveButton";
import { animationAssets, animationCategories, animationPrompt } from "@/data/animations";
import type { AnimationAsset } from "@/data/types";
import { Icon } from "@/lib/icon";
import { useLocale } from "@/lib/locale";

export const Route = createFileRoute("/animations")({
  head: () => ({
    meta: [
      { title: "Animation Library — FABRIK" },
      {
        name: "description",
        content:
          "Entrance, hover, scroll, click and text animation records with live previews and stored duration/easing metadata.",
      },
      { property: "og:title", content: "Animation Library — FABRIK" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "Play and replay motion previews stored in the FABRIK animation library.",
      },
    ],
  }),
  component: Animations,
});

function Animations() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const { locale, t } = useLocale();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return animationAssets.filter((asset) => {
      if (category !== "all" && asset.category !== category) return false;
      if (q && ![asset.name, asset.description, ...asset.tags].join(" ").toLowerCase().includes(q))
        return false;
      return true;
    });
  }, [query, category]);

  return (
    <PageBody>
      <PageHeader
        eyebrow={t("animations.eyebrow")}
        title={t("animations.title")}
        description={t("animations.description")}
      />

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        resultCount={results.length}
        groups={[
          {
            id: "category",
            label: t("animations.category"),
            value: category,
            onChange: setCategory,
            options: [
              { value: "all", label: t("filter.all") },
              ...animationCategories.map((item) => ({ value: item.value, label: item.label })),
            ],
          },
        ]}
      />

      <p className="label-mono">
        {t("animations.count", { count: results.length.toLocaleString(locale) })}
      </p>

      {results.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((asset) => (
            <AnimationCard key={asset.id} asset={asset} ready={ready} />
          ))}
        </div>
      )}
    </PageBody>
  );
}

function AnimationCard({ asset, ready }: { asset: AnimationAsset; ready: boolean }) {
  const [playKey, setPlayKey] = useState(0);
  const interactive = asset.preview === "magnetic-hover" || asset.preview === "ripple-click";
  const { t } = useLocale();

  return (
    <article className="panel group flex flex-col overflow-hidden">
      <div className="relative grid h-44 place-items-center border-b border-border bg-surface-muted px-5">
        <PreviewRenderer kind={asset.preview} playKey={playKey} />
        {!interactive && (
          <button
            type="button"
            onClick={() => setPlayKey((key) => key + 1)}
            data-animation-replay
            disabled={!ready}
            className="animation-replay-control focus-ring absolute bottom-2.5 end-2.5 inline-flex items-center gap-1.5 rounded-md border border-border bg-surface/90 px-2.5 py-1.5 text-[12px] font-medium opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Icon name={playKey === 0 ? "Play" : "RotateCcw"} className="size-3.5" />
            {playKey === 0 ? t("animations.play") : t("animations.replay")}
          </button>
        )}
        {interactive && (
          <span className="absolute bottom-2.5 end-2.5 rounded-md border border-border bg-surface/90 px-2 py-1 text-[11px] text-muted-foreground backdrop-blur">
            {asset.preview === "magnetic-hover" ? t("animations.hoverMe") : t("animations.clickMe")}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="font-display text-[15px] font-semibold leading-tight">{asset.name}</h2>
            <p className="label-mono mt-1">{asset.category}</p>
          </div>
          <SaveButton assetId={asset.id} />
        </div>
        <p className="text-[13px] leading-relaxed text-muted-foreground">{asset.description}</p>
        <dl className="mt-auto flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
          <div className="flex gap-1.5">
            <dt>{t("animations.duration")}</dt>
            <dd className="text-foreground">{asset.duration}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt>{t("animations.easing")}</dt>
            <dd className="text-foreground">{asset.easing}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={async () => {
            const prompt = animationPrompt(asset);
            if (typeof navigator === "undefined" || !navigator.clipboard) {
              toast.error(t("asset.copyFailed"));
              return;
            }
            try {
              await navigator.clipboard.writeText(prompt);
              toast.success(t("asset.promptCopied"));
            } catch {
              toast.error(t("asset.copyFailed"));
            }
          }}
          className="focus-ring mt-2 inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Icon name="Copy" className="size-3.5" />
          {t("asset.copyPrompt")}
        </button>
      </div>
    </article>
  );
}
