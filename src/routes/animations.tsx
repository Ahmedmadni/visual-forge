import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { AnimationPreview } from "@/components/library/AnimationPreview";
import { EmptyState } from "@/components/library/AssetBrowser";
import { FilterBar } from "@/components/library/FilterBar";
import { SaveButton } from "@/components/library/SaveButton";
import { animationAssets, animationCategories } from "@/data/animations";
import type { AnimationAsset } from "@/data/types";
import { Icon } from "@/lib/icon";

export const Route = createFileRoute("/animations")({
  head: () => ({
    meta: [
      { title: "Animation Library — FABRIK" },
      {
        name: "description",
        content:
          "Entrance, hover, scroll, click and text animations you can play, replay and copy as Tailwind, CSS or React.",
      },
      { property: "og:title", content: "Animation Library — FABRIK" },
      {
        property: "og:description",
        content: "Play and replay real motion previews, then copy the exact keyframes.",
      },
    ],
  }),
  component: Animations,
});

function Animations() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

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
        eyebrow="Animations"
        title="Animation Library"
        description="Every card runs the real animation — press Play to replay it, hover or click the interactive ones. Durations and easings are the shipped values, not guesses."
      />

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search animations…"
        groups={[
          {
            id: "category",
            label: "Category",
            value: category,
            onChange: setCategory,
            options: [
              { value: "all", label: "All" },
              ...animationCategories.map((c) => ({ value: c.value, label: c.label })),
            ],
          },
        ]}
      />

      <p className="label-mono">{results.length} animations</p>

      {results.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((asset) => (
            <AnimationCard key={asset.id} asset={asset} />
          ))}
        </div>
      )}
    </PageBody>
  );
}

function AnimationCard({ asset }: { asset: AnimationAsset }) {
  const [playKey, setPlayKey] = useState(0);
  const interactive = asset.preview === "magnetic-hover" || asset.preview === "ripple-click";

  return (
    <article className="panel group flex flex-col overflow-hidden">
      <div className="relative grid h-44 place-items-center border-b border-border bg-surface-muted px-5">
        <AnimationPreview kind={asset.preview} playKey={playKey} />
        {!interactive && (
          <button
            type="button"
            onClick={() => setPlayKey((k) => k + 1)}
            className="focus-ring absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-md border border-border bg-surface/90 px-2.5 py-1.5 text-[12px] font-medium opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Icon name={playKey === 0 ? "Play" : "RotateCcw"} className="size-3.5" />
            {playKey === 0 ? "Play" : "Replay"}
          </button>
        )}
        {interactive && (
          <span className="absolute bottom-2.5 right-2.5 rounded-md border border-border bg-surface/90 px-2 py-1 text-[11px] text-muted-foreground backdrop-blur">
            {asset.preview === "magnetic-hover" ? "Hover me" : "Click me"}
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
            <dt>duration</dt>
            <dd className="text-foreground">{asset.duration}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt>easing</dt>
            <dd className="text-foreground">{asset.easing}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
