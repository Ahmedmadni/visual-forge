import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageBody, PageHeader } from "@/components/layout/AppShell";
import { EmptyState } from "@/components/library/AssetBrowser";
import { FilterBar } from "@/components/library/FilterBar";
import { iconAssets, iconFilters, type IconFilter } from "@/data/icons";
import type { IconAsset } from "@/data/types";
import { Icon } from "@/lib/icon";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/icons")({
  head: () => ({
    meta: [
      { title: "Animated Icons — FABRIK" },
      {
        name: "description",
        content:
          "Browse outline and filled icons with hover motion — spin, pulse, bounce, draw and morph — and copy the JSX in one click.",
      },
      { property: "og:title", content: "Animated Icons — FABRIK" },
      {
        property: "og:description",
        content: "Static and animated icon sets with copy-ready markup.",
      },
    ],
  }),
  component: Icons,
});

const motionClass: Record<IconAsset["motion"], string> = {
  spin: "group-hover:animate-[spin_1.2s_linear_infinite]",
  pulse: "group-hover:animate-[pulse_1s_ease-in-out_infinite]",
  bounce: "group-hover:-translate-y-1 group-hover:scale-110",
  draw: "group-hover:scale-110 group-hover:rotate-3",
  morph: "group-hover:translate-x-1 group-hover:scale-105",
  none: "",
};

function Icons() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<IconFilter>("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return iconAssets.filter((asset) => {
      if (filter === "static" && asset.animated) return false;
      if (filter === "animated" && !asset.animated) return false;
      if (filter === "outline" && asset.variant !== "outline") return false;
      if (filter === "filled" && asset.variant !== "filled") return false;
      if (q && ![asset.name, asset.motion, ...asset.tags].join(" ").toLowerCase().includes(q))
        return false;
      return true;
    });
  }, [query, filter]);

  const copy = async (asset: IconAsset) => {
    try {
      await navigator.clipboard.writeText(`<${asset.icon} className="size-5" />`);
      toast.success(`${asset.name} icon copied`);
    } catch {
      toast.error("Copy failed — copy the name manually");
    }
  };

  return (
    <PageBody>
      <PageHeader
        eyebrow="Icons"
        title="Animated Icons"
        description="Hover any tile to see its motion. Click to copy the JSX — outline and filled variants share the same names, so swapping style never breaks markup."
      />

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        resultCount={results.length}
        groups={[
          {
            id: "variant",
            label: "Set",
            value: filter,
            onChange: (value) => setFilter(value as IconFilter),
            options: iconFilters.map((f) => ({ value: f.value, label: f.label })),
          },
        ]}
      />

      {results.length === 0 ? (
        <EmptyState title="No icons match" description="Try a different name or switch the set." />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {results.map((asset) => (
            <button
              key={asset.id}
              type="button"
              onClick={() => copy(asset)}
              className="panel focus-ring group flex flex-col items-center gap-3 px-3 py-6 transition-colors hover:border-foreground/25"
            >
              <Icon
                name={asset.icon}
                className={cn(
                  "size-7 transition-transform duration-300",
                  asset.variant === "filled" ? "fill-foreground/15" : "",
                  asset.animated ? motionClass[asset.motion] : "",
                )}
                strokeWidth={1.6}
              />
              <span className="text-[13px] font-medium">{asset.name}</span>
              <span className="label-mono">
                {asset.animated ? asset.motion : asset.variant}
              </span>
            </button>
          ))}
        </div>
      )}
    </PageBody>
  );
}
